# Project Specification: Personal Portfolio — Philip Nilsson

## 1. Vision & Core UX Principle

A focused, linear **scrollytelling personal portfolio** in **English** built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

**Key UX Rules:**

- **Zero Filter Clutter:** No category filter buttons or overwhelming menus. Visitors scroll smoothly from top to bottom.
- **Authentic & Personal:** Uses a real portrait photo of Philip in the Hero section so recruiters immediately connect with a real person, paired with real project visuals/mockups and custom isometric 3D icons in the Skills and About sections.

## 2. Tech Stack & Conventions

- **Framework:** Next.js (App Router, TypeScript, `src/` directory)
- **Styling:** Tailwind CSS with CSS custom properties (Night mode `#0B1114` as default, optional Day mode `#F6F7F5`)
- **Animations:** Framer Motion (`whileInView`, smooth 3D hover tilt/zoom on project cards, scroll-linked timeline progress line)
- **Icons:** Lucide React + Custom WebP isometric icons in `/public/assets/`
- **Data Architecture:** Centralized, strongly typed content in `/src/data/portfolioData.ts`.

## 3. Color Palette

- `--bg-primary`: `#0B1114` (Night / Deep Slate - default) | `#F6F7F5` (Day / Nordic Birch)
- `--bg-surface`: `#131D22` (Night / Dark Granite) | `#FFFFFF` (Day)
- `--border-subtle`: `#223138` (Night) | `#DCE2DF` (Day)
- `--text-primary`: `#F1F5F3` (Night) | `#182226` (Day)
- `--text-muted`: `#94A3A8` (Night) | `#526066` (Day)
- `--accent-pine`: `#2D5A43` (Primary brand accent)
- `--accent-falu`: `#9E3323` (Secondary personal accent)
- `--accent-amber`: `#E59A3C` (Warm glow / highlight metrics)

## 4. Assets (`/public/`)

- `/public/profile.webp` (Real portrait photo of Philip for Hero)
- `/public/assets/projects/win11-suite.webp` (Enterprise Windows 11 Migration Automation Suite visual)
- `/public/assets/projects/itsdtools.webp` (ITSDTools desktop app screenshot)
- `/public/assets/projects/ai-health-ecosystem.webp` (AI Metabolic Health & Nutrition Ecosystem graphic)
- `/public/assets/projects/family-xp.webp` (Family XP & Gamified Task PWA mobile mockup)
- `/public/assets/projects/alice.webp` (Dynamic Portfolio & Custom CMS screenshot)
- `/public/assets/projects/travel-planner.webp` (Collaborative Travel Planner screenshot)
- `/public/assets/skill-infra.webp` (Isometric server/network icon)
- `/public/assets/skill-automation.webp` (Isometric nodes/terminal icon)
- `/public/assets/skill-web.webp` (Isometric floating UI/code icon)
- `/public/assets/skill-data.webp` (Isometric data cube/chart icon)
- `/public/assets/about-vignette.webp` (Personal vignette: coffee mug, laptop, football by Falu red wall)
- `/public/resume.pdf` (Downloadable PDF resume)

## 5. Linear Page Flow & Sections

### A. Minimalist Sticky Header (`Header.tsx`)

- **Left:** `Philip` linking to `#home`.
- **Right:** `Projects` (`#projects`), Day/Night theme toggle, `Contact` (`#contact`), and primary button `Download CV (PDF)` (`/resume.pdf`).

### B. Hero Section (`Hero.tsx`, `#home`)

- **Left:**
  - Badge: `Älmhult, Sweden • 19+ Years in Enterprise IT`
  - Headline: `Hi, I'm Philip`
  - Subtitle: `Technical Process Specialist & Automation Developer`
  - Intro: _"Combining 19+ years in global IT operations with full-stack and AI workflow development. From leading enterprise Windows 11/Intune migrations to building internal tools like **ITSD Tools** (saving 2,000+ hours annually), I turn operational bottlenecks into scalable automation."_
  - Key metrics row: `19+ Years Enterprise IT` • `3,000+ Devices Migrated` • `2,000+ Hours Saved/Yr`
  - Buttons: `View Projects` (`#projects`) and `Download CV (PDF)` (`/resume.pdf`).
- **Right:**
  - Clean, high-craft portrait showcase displaying `/profile.webp` inside an architectural frame with subtle pine/amber ambient border glow and gentle entrance animation.

### C. Featured Projects (`Projects.tsx`, `#projects`)

- **No filter buttons.** Clean 2-column (or 3-column on wide screens) grid with staggered scroll-reveal animations.
- **Visual Showcase & Hover Effects:**
  - Each card features a sleek **App/Browser Window header bar** (subtle window controls + domain badge) framing its actual project screenshot/visual (`imagePath`).
  - **Hover interaction:** Smooth image zoom (`scale-[1.04]`), subtle interactive cursor-tracking spotlight/tilt effect, and glowing pine-green/amber border transition.
  - **Expandable Details:** Concise 2-line preview on the card + a `"Read More"` button that opens a clean, accessible **Project Details Modal** (showing the larger project image, full bulleted technical achievements, complete tech tags, and GitHub/Live links) so the grid cards always remain aligned at equal height.
- **All 6 Projects (with `imagePath`):**
  1. **Enterprise Windows 11 Migration Automation Suite** (`/assets/projects/win11-suite.webp`)
  2. **ITSDTools** (`/assets/projects/itsdtools.webp`) — GitHub: `https://github.com/mutumba23/itsdtools`
  3. **AI Metabolic Health & Nutrition Ecosystem** (`/assets/projects/ai-health-ecosystem.webp`) — GitHub: `https://github.com/mutumba23/ai-health-ecosystem-docs`
  4. **Family XP & Gamified Task PWA** (`/assets/projects/family-xp.webp`)
  5. **Dynamic Portfolio & Custom CMS (Alice Nilsdotter)** (`/assets/projects/alice.webp`) — Demo: `https://alice-nilsdotter.vercel.app`
  6. **Collaborative Travel Planner** (`/assets/projects/travel-planner.webp`) — Demo: `https://travel-planner-virid-tau.vercel.app/`

### D. Skills & Toolbox (`Skills.tsx`, `#skills`)

- **No filter buttons.**
- **Part 1 — 4 Technical Pillars** anchored by the custom isometric `.webp` icons (`skill-automation.webp`, `skill-web.webp`, `skill-data.webp`, `skill-infra.webp`).
- **Part 2 — Process & Delivery** and **Leadership & Collaboration** in a clean 2-column horizontal band below.

### E. About Me (`About.tsx`, `#about`)

- Two-column layout pairing the 3 updated paragraphs (19+ years, self-taught full-stack & automation, 2,000+ hours saved annually, Windows 11/Intune, Test Lab migrations, and legacy file share decommissioning) with `/assets/about-vignette.webp`.

### F. Career Journey (`ResumeTimeline.tsx`, `#experience`)

- Vertical timeline with scroll-linked progressive line drawing (`useScroll` + `useTransform`) covering Infosys (2024–Present), IKEA IT AB (2007–2024), and Transcom (2006–2007).

### G. Certifications & Key Courses (`CertificateGrid.tsx`, `#certificates`)

- **No filter buttons.** Grouped cleanly into Automation (6), Data (4), Frontend (5), and Professional Skills (1) with `View Credentials` links.

### H. Get In Touch & Footer (`Contact.tsx`, `#contact`)

- Contact form (`Name`, `Email`, `Message`, `Send Message`), GitHub/LinkedIn links, `Download CV (PDF)` button, and `© 2026 Philip. All rights reserved.`.
