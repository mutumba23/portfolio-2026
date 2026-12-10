import os
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

# Konfigurera sökvägar relativt till projektroten
BASE_DIR = Path(__file__).resolve().parent.parent
RAW_DIR = BASE_DIR / "raw_assets"
OUT_DIR = BASE_DIR / "public" / "assets"

# Filer som INTE ska ha greenscreen-borttagning (t.ex. hero-scener med gröna träd)
SKIP_CHROMA_KEY_PREFIXES = ("hero-",)

# Inställningar för utdata
PADDING = 20          # Marginal i pixlar runt frilagda ikoner
MAX_ICON_SIZE = 800   # Max bredd/höjd för ikoner (px)
MAX_HERO_SIZE = 1600  # Max bredd/höjd för hero-bilder (px)
WEBP_QUALITY = 90     # Kvalitet för WebP (0-100)


def remove_green_screen(img: Image.Image) -> Image.Image:
    """
    Tar bort grön bakgrund med mjuk kantövergång och minskar grönt färgspill.
    """
    rgba = img.convert("RGBA")
    data = np.array(rgba, dtype=np.float32)

    r, g, b, a = data[:, :, 0], data[:, :, 1], data[:, :, 2], data[:, :, 3]

    # Konvertera till HSV via Pillow för att hitta grön nyans (Hue)
    hsv = np.array(img.convert("RGB").convert("HSV"), dtype=np.float32)
    h, s, v = hsv[:, :, 0], hsv[:, :, 1], hsv[:, :, 2]

    # Grönt i Pillows HSV (0-255) ligger runt ~85 (motsvarar ~120 grader)
    # Vi fångar nyanser mellan 55 och 115 med tillräcklig färgmättnad och ljusstyrka
    hue_dist = np.abs(h - 85.0)
    is_green_hue = hue_dist < 30.0
    is_saturated = s > 70.0
    is_bright = v > 60.0

    # Beräkna hur mycket grönt dominerar över rött och blått
    green_excess = g - np.maximum(r, b)

    # Skapa en mjuk alfamask baserat på gröndominans
    # Pixlar med green_excess > 45 blir helt transparenta, 15-45 blir halvtransparenta
    mask = np.clip((green_excess - 15.0) / 30.0, 0.0, 1.0)
    green_mask = np.where(is_green_hue & is_saturated & is_bright, mask, 0.0)

    new_alpha = a * (1.0 - green_mask)

    # Despill: Dämpa grönt färgstick längs halvtransparenta kanter
    edge_pixels = (new_alpha > 0) & (new_alpha < 255)
    g_despilled = np.where(
        edge_pixels,
        np.minimum(g, np.maximum(r, b)),
        g
    )

    result = np.stack([r, g_despilled, b, new_alpha], axis=-1).astype(np.uint8)
    out_img = Image.fromarray(result, mode="RGBA")

    # Mjuka upp alfakanalen ytterst lite för att ta bort eventuella taggiga pixlar
    alpha_channel = out_img.split()[3].filter(ImageFilter.GaussianBlur(radius=0.6))
    out_img.putalpha(alpha_channel)

    return out_img


def trim_and_pad(img: Image.Image, padding: int = 20) -> Image.Image:
    """
    Beskär transparenta kanter runt objektet och lägger till en jämn marginal.
    """
    # Hitta bounding box baserat på alfakanalen (ignorera nästan osynligt brus < 10)
    alpha = img.split()[3]
    mask = alpha.point(lambda p: 255 if p > 10 else 0)
    bbox = mask.getbbox()

    if not bbox:
        return img

    cropped = img.crop(bbox)
    new_w = cropped.width + (padding * 2)
    new_h = cropped.height + (padding * 2)

    canvas = Image.new("RGBA", (new_w, new_h), (0, 0, 0, 0))
    canvas.paste(cropped, (padding, padding))
    return canvas


def resize_if_needed(img: Image.Image, max_dim: int) -> Image.Image:
    """
    Skalar ner bilden proportionerligt om den överstiger max_dim.
    """
    if max(img.width, img.height) <= max_dim:
        return img
    img.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
    return img


def process_all():
    if not RAW_DIR.exists():
        print(f"Mappen {RAW_DIR} hittades inte. Skapar den nu...")
        RAW_DIR.mkdir(parents=True, exist_ok=True)
        print("Lägg dina genererade bilder i raw_assets/ och kör skriptet igen.")
        return

    OUT_DIR.mkdir(parents=True, exist_ok=True)

    supported_ext = {".png", ".jpg", ".jpeg", ".webp"}
    files = [f for f in RAW_DIR.iterdir() if f.is_file() and f.suffix.lower() in supported_ext]

    if not files:
        print(f"Inga bildfiler hittades i {RAW_DIR}.")
        return

    print(f"Bearbetar {len(files)} filer från {RAW_DIR} -> {OUT_DIR}\n")

    for file_path in sorted(files):
        stem = file_path.stem
        out_path = OUT_DIR / f"{stem}.webp"
        is_hero = any(stem.startswith(prefix) for prefix in SKIP_CHROMA_KEY_PREFIXES)

        try:
            with Image.open(file_path) as img:
                if is_hero:
                    processed = img.convert("RGB")
                    processed = resize_if_needed(processed, MAX_HERO_SIZE)
                    processed.save(out_path, "WEBP", quality=WEBP_QUALITY, method=6)
                    print(f"[HERO] {file_path.name} -> {out_path.name} ({processed.width}x{processed.height})")
                else:
                    processed = remove_green_screen(img)
                    processed = trim_and_pad(processed, padding=PADDING)
                    processed = resize_if_needed(processed, MAX_ICON_SIZE)
                    processed.save(out_path, "WEBP", quality=WEBP_QUALITY, method=6)
                    print(f"[ICON] {file_path.name} -> {out_path.name} ({processed.width}x{processed.height}, transparent)")
        except Exception as e:
            print(f"[FEL] Kunde inte bearbeta {file_path.name}: {e}")

    print("\nKlart!")


if __name__ == "__main__":
    process_all()