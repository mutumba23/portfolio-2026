import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Philip Nilsson — Technical Process Specialist & Automation Developer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const badges = [
  "Windows 11 & Intune",
  "PowerShell & Python",
  "Full-Stack & AI Workflows",
];

export default async function Image() {
  const imagePath = path.join(process.cwd(), "public", "profile-og.jpg");
  const imageBuffer = fs.readFileSync(imagePath);
  const profileSrc = `data:image/jpeg;base64,${imageBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#0B1114",
          backgroundImage:
            "radial-gradient(circle at 12% 18%, rgba(45, 90, 67, 0.30) 0%, transparent 50%), radial-gradient(circle at 88% 85%, rgba(229, 154, 60, 0.16) 0%, transparent 45%)",
          padding: "28px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Subtle SVG grid overlay */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          <defs>
            <pattern
              id="grid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="#223138"
                strokeWidth="1"
                strokeOpacity="0.45"
              />
            </pattern>
          </defs>
          <rect width="1200" height="630" fill="url(#grid)" />
        </svg>

        {/* Framed main card */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            justifyContent: "space-between",
            border: "1px solid #223138",
            borderRadius: "24px",
            backgroundColor: "rgba(19, 29, 34, 0.62)",
            padding: "44px 48px",
            position: "relative",
          }}
        >
          {/* Left column (~65%) */}
          <div
            style={{
              width: "65%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              paddingRight: "32px",
            }}
          >
            {/* Top: >_ icon + location/experience badge */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <svg
                width="44"
                height="44"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="36" height="36" rx="8" fill="#2D5A43" />
                <path
                  d="M10.5 13L16 18L10.5 23"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M18.5 23H25.5"
                  stroke="#E59A3C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "8px 16px",
                  borderRadius: "9999px",
                  backgroundColor: "#131D22",
                  border: "1px solid #223138",
                  color: "#94A3A8",
                  fontSize: "17px",
                  fontWeight: 500,
                }}
              >
                Älmhult, Sweden • 19+ Years in Enterprise IT
              </div>
            </div>

            {/* Middle: Title & Subtitle */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <div
                style={{
                  fontSize: "68px",
                  fontWeight: 700,
                  color: "#F1F5F3",
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                  display: "flex",
                }}
              >
                Philip Nilsson
              </div>

              <div
                style={{
                  fontSize: "27px",
                  fontWeight: 600,
                  lineHeight: 1.3,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                <span style={{ color: "#4E9A74" }}>
                  Technical Process Specialist
                </span>
                <span style={{ color: "#94A3A8" }}>&amp;</span>
                <span style={{ color: "#E59A3C" }}>Automation Developer</span>
              </div>
            </div>

            {/* Bottom: 3 key badges on one row */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "10px",
              }}
            >
              {badges.map((badge) => (
                <div
                  key={badge}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "9px 14px",
                    borderRadius: "10px",
                    backgroundColor: "#131D22",
                    border: "1px solid #223138",
                    color: "#F1F5F3",
                    fontSize: "15px",
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                  }}
                >
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Right column (~35%): Portrait photo */}
          <div
            style={{
              width: "35%",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
            }}
          >
            <div
              style={{
                width: "366px",
                height: "486px",
                display: "flex",
                borderRadius: "24px",
                overflow: "hidden",
                border: "1px solid #31454F",
                backgroundColor: "#131D22",
              }}
            >
              <img
                src={profileSrc}
                alt="Philip Nilsson"
                width={366}
                height={486}
                style={{
                  width: "366px",
                  height: "486px",
                  objectFit: "cover",
                  objectPosition: "center top",
                  borderRadius: "24px",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
