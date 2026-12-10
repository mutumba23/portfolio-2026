import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-primary": "var(--bg-primary)",
        "bg-surface": "var(--bg-surface)",
        "bg-surface-hover": "var(--bg-surface-hover)",
        "bg-surface-subtle": "var(--bg-surface-subtle)",
        "text-primary": "var(--text-primary)",
        "text-muted": "var(--text-muted)",
        "accent-pine": "var(--accent-pine)",
        "accent-pine-hover": "var(--accent-pine-hover)",
        "accent-pine-text": "var(--accent-pine-text)",
        "accent-falu": "var(--accent-falu)",
        "accent-falu-text": "var(--accent-falu-text)",
        "accent-amber": "var(--accent-amber)",
        "accent-amber-text": "var(--accent-amber-text)",
        "border-subtle": "var(--border-subtle)",
        "border-strong": "var(--border-strong)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        editorial: "0 1px 2px rgba(24, 34, 38, 0.04), 0 12px 32px -12px rgba(24, 34, 38, 0.08)",
        "editorial-dark": "0 1px 2px rgba(0, 0, 0, 0.25), 0 16px 36px -12px rgba(0, 0, 0, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
