"use client";

import { motion } from "framer-motion";
import type { SiteData } from "@/data/portfolioData";

interface AboutProps {
  site: SiteData;
}

export function About({ site }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="overflow-hidden border-b border-border-subtle bg-bg-surface/40 py-16 dark:bg-[#142026] sm:py-20 md:dark:bg-bg-surface/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-falu-text">
              {site.about.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
            >
              {site.about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-text-muted sm:text-base">
              {site.about.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx}>
                  {paragraph.map((segment, sIdx) =>
                    segment.highlight ? (
                      <strong
                        key={sIdx}
                        className="font-semibold text-accent-pine-text"
                      >
                        {segment.text}
                      </strong>
                    ) : (
                      <span key={sIdx}>{segment.text}</span>
                    )
                  )}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Key Facts */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.5,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <dl className="space-y-3">
              {site.about.highlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.12 + idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-xl border border-border-subtle bg-bg-surface px-5 py-3.5 shadow-xs dark:border-[#243640] dark:bg-[#0D1519] md:dark:border-border-subtle md:dark:bg-bg-surface"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-text-primary">
                    {item.value}
                  </dd>
                </motion.div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
