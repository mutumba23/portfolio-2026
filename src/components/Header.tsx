"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Download, Mail, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import type { SiteData } from "@/data/portfolioData";

interface HeaderProps {
  site: SiteData;
}

export function Header({ site }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-primary/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Name linking to #home */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-pine"
        >
          <svg
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="h-8 w-8 shrink-0 rounded-lg shadow-sm transition-transform duration-200 group-hover:scale-[1.03] sm:h-9 sm:w-9"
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
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-text-primary">
              Philip Nilsson
            </span>
            <span className="hidden text-xs text-text-muted sm:block">
              IT Operations &amp; Automation
            </span>
          </div>
        </a>

        {/* Right: Minimalist Essential Actions */}
        <nav
          aria-label="Primary actions"
          className="flex items-center gap-2 sm:gap-2.5"
        >
          <a
            href="#projects"
            className="hidden items-center rounded-lg px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:bg-bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine sm:inline-flex"
          >
            Projects
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to Day mode (light theme)"
                : "Switch to Night mode (dark theme)"
            }
            aria-pressed={theme === "dark"}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-surface px-2.5 text-xs font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
          >
            <Sun
              className="h-4 w-4 text-accent-amber dark:hidden"
              aria-hidden="true"
            />
            <Moon
              className="hidden h-4 w-4 text-accent-amber dark:inline"
              aria-hidden="true"
            />
            <span className="hidden md:inline dark:hidden">Day</span>
            <span className="hidden md:dark:inline">Night</span>
          </button>

          <a
            href="#contact"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-strong bg-bg-surface px-3 text-xs font-semibold text-text-primary transition-colors hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine sm:px-3.5"
          >
            <Mail
              className="hidden h-3.5 w-3.5 text-accent-falu-text sm:inline"
              aria-hidden="true"
            />
            <span>Contact</span>
          </a>

          <a
            href={site.resumeUrl}
            download
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent-pine px-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-accent-pine-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine sm:px-3.5"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">CV</span>
            <span className="hidden sm:inline">Download CV (PDF)</span>
          </a>
        </nav>
      </div>

      {/* Subtle Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent-pine via-accent-pine-text to-accent-amber"
      />
    </header>
  );
}
