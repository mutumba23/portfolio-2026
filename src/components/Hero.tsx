"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ChevronDown, Download, MapPin } from "lucide-react";
import type { SiteData } from "@/data/portfolioData";

interface HeroProps {
  site: SiteData;
}

export function Hero({ site }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle hardware-accelerated scroll parallax on portrait container
  const frameY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden border-b border-border-subtle bg-bg-primary"
    >
      {/* Subtle architectural background texture */}
      <div
        className="pointer-events-none absolute inset-0 bg-nordic-grid opacity-30 dark:opacity-100 md:dark:opacity-30"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Narrative Intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 [overflow-anchor:none]"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-surface px-3.5 py-1.5 text-xs font-medium text-text-muted shadow-xs sm:mb-5">
              <MapPin
                className="h-3.5 w-3.5 text-accent-falu-text"
                aria-hidden="true"
              />
              <span>{site.hero.eyebrow}</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="shrink-0 md:hidden">
                <Image
                  src={site.hero.portrait.imagePath}
                  alt={site.hero.portrait.alt}
                  width={80}
                  height={80}
                  priority
                  className="h-16 w-16 rounded-2xl border-2 border-[#2D5A43] object-cover object-top shadow-md sm:h-20 sm:w-20"
                />
              </div>
              <div>
                <h1
                  id="hero-heading"
                  className="text-3xl font-bold tracking-tight text-text-primary sm:text-5xl lg:leading-[1.1]"
                >
                  {site.hero.headline}
                </h1>

                <p className="mt-1.5 text-base font-semibold tracking-tight text-accent-pine-text sm:mt-2.5 sm:text-xl">
                  {site.hero.subtitle}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-text-muted sm:mt-5 sm:text-[17px]">
              {site.hero.intro.map((segment, idx) =>
                segment.highlight ? (
                  <strong
                    key={idx}
                    className="font-semibold text-text-primary"
                  >
                    {segment.text}
                  </strong>
                ) : (
                  <span key={idx}>{segment.text}</span>
                )
              )}
            </p>

            {/* Key Metrics Row */}
            <dl className="mt-5 grid max-w-xl grid-cols-3 gap-2.5 sm:mt-7 sm:gap-3">
              {site.hero.stats.map((stat, idx) => (
                <motion.div
                  key={stat.value}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.15 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-xl border border-border-subtle bg-bg-surface px-3 py-2.5"
                >
                  <dt className="font-mono text-xs font-bold text-accent-amber-text sm:text-sm">
                    {stat.value}
                  </dt>
                  <dd className="mt-0.5 text-[11px] font-medium text-text-muted sm:text-xs">
                    {stat.label}
                  </dd>
                </motion.div>
              ))}
            </dl>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent-pine px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-pine-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine sm:px-5 sm:py-3"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={site.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-bg-surface px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine sm:py-3"
              >
                <Download
                  className="h-4 w-4 text-accent-pine-text"
                  aria-hidden="true"
                />
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ y: frameY, overflowAnchor: "none" }}
            className="mx-auto hidden w-full max-w-[360px] md:block lg:col-span-5"
          >
            <div className="relative w-full max-w-[360px] aspect-[4/5] rounded-2xl overflow-hidden border border-[#223138] shadow-2xl">
              <Image
                src={site.hero.portrait.imagePath}
                alt={site.hero.portrait.alt}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 360px"
                className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
              />

              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0B1114]/90 via-[#0B1114]/20 to-transparent"
                aria-hidden="true"
              />

              {/* Portrait Footer Label */}
              <div className="pointer-events-none absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full bg-accent-pine-text shadow-[0_0_8px_rgba(98,181,138,0.85)]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium tracking-tight text-white sm:text-sm">
                    {site.name}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-white/80 sm:text-xs">
                  {site.hero.portrait.badge}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        style={{ opacity: scrollIndicatorOpacity, overflowAnchor: "none" }}
        className="relative z-10 flex justify-center pb-4 md:absolute md:inset-x-0 md:bottom-5 md:pb-0"
      >
        <a
          href="#projects"
          className="inline-flex flex-col items-center gap-1 font-mono text-[11px] font-medium tracking-wider text-text-muted/80 transition-colors hover:text-accent-pine-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-pine"
        >
          <span>Scroll to explore</span>
          <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
}
