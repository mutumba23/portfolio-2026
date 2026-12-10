"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Building2, MapPin } from "lucide-react";
import type { TimelineEntry } from "@/data/portfolioData";

interface ResumeTimelineProps {
  timeline: TimelineEntry[];
}

export function ResumeTimeline({ timeline }: ResumeTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-border-subtle bg-bg-primary py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-pine-text">
            Career Journey
          </p>
          <h2
            id="experience-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
          >
            19+ years of enterprise IT &amp; operational impact
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-muted sm:text-base">
            From frontline customer support and global technical SME roles to full-stack internal automation and process specialization.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div ref={timelineRef} className="relative mt-12">
          {/* Background guide track */}
          <div
            className="absolute bottom-2 left-2.5 top-2 w-0.5 rounded-full bg-border-subtle md:left-8"
            aria-hidden="true"
          />

          {/* Scroll-linked Pine-Green Progress Line */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: "50% 0%" }}
            className="absolute bottom-2 left-2.5 top-2 w-0.5 rounded-full bg-gradient-to-b from-accent-pine via-accent-pine-text to-accent-amber shadow-[0_0_12px_rgba(45,90,67,0.45)] will-change-transform md:left-8"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {timeline.map((entry, idx) => {
              const isCurrent = idx === 0;
              return (
                <motion.article
                  key={entry.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative pl-7 md:pl-16"
                >
                  {/* Milestone node illuminated when entering view */}
                  <motion.span
                    initial={{ scale: 0.7, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`absolute left-0.5 top-6 z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 border-bg-primary shadow-xs md:left-6 ${
                      isCurrent
                        ? "bg-accent-pine ring-4 ring-accent-pine/25"
                        : "bg-accent-pine ring-4 ring-accent-pine/15"
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isCurrent ? "bg-accent-amber" : "bg-white"
                      }`}
                    />
                  </motion.span>

                  <div className="rounded-2xl border border-border-subtle bg-bg-surface p-4 shadow-editorial dark:shadow-editorial-dark md:p-6">
                    {/* Top Row */}
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          {entry.badge && (
                            <span
                              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                                isCurrent
                                  ? "bg-accent-amber/20 text-accent-amber-text"
                                  : "bg-accent-pine/15 text-accent-pine-text"
                              }`}
                            >
                              <Briefcase
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              {entry.badge}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 text-xs text-text-muted">
                            <MapPin className="h-3 w-3" aria-hidden="true" />
                            {entry.location}
                          </span>
                          <span className="rounded-md border border-border-subtle bg-bg-primary px-2 py-0.5 font-mono text-[11px] font-semibold text-text-primary md:hidden">
                            {entry.period}
                          </span>
                        </div>

                        {entry.role ? (
                          <>
                            <h3 className="mt-2.5 text-lg font-bold text-text-primary">
                              {entry.role}
                            </h3>
                            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-pine-text">
                              <Building2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>{entry.company}</span>
                            </p>
                          </>
                        ) : (
                          <h3 className="mt-2.5 inline-flex items-center gap-2 text-lg font-bold text-text-primary">
                            <Building2
                              className="h-4 w-4 text-accent-pine-text"
                              aria-hidden="true"
                            />
                            <span>{entry.company}</span>
                          </h3>
                        )}
                      </div>

                      <span className="hidden self-start rounded-lg border border-border-subtle bg-bg-primary px-3 py-1 font-mono text-xs font-semibold text-text-primary md:inline-block">
                        {entry.period}
                      </span>
                    </div>

                    {/* Single-role description */}
                    {entry.description && (
                      <p className="mt-3 text-sm leading-relaxed text-text-muted">
                        {entry.description}
                      </p>
                    )}

                    {/* Nested Progression Roles (e.g., IKEA IT AB) */}
                    {entry.subRoles && entry.subRoles.length > 0 && (
                      <div className="mt-4 space-y-4 md:mt-5 md:border-l-2 md:border-accent-pine/40 md:pl-5">
                        {entry.subRoles.map((sub) => (
                          <div
                            key={sub.id}
                            className="border-l-2 border-slate-800 py-1 pl-3.5 md:rounded-xl md:border md:border-border-subtle md:bg-bg-primary/50 md:p-5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h4 className="text-base font-bold text-text-primary">
                                {sub.role}
                              </h4>
                              <span className="rounded-md border border-border-subtle bg-bg-surface px-2.5 py-0.5 font-mono text-xs font-semibold text-accent-pine-text">
                                {sub.period}
                              </span>
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-text-muted">
                              {sub.description}
                            </p>
                            {sub.highlights && sub.highlights.length > 0 && (
                              <ul className="mt-3 space-y-1.5 text-xs text-text-primary">
                                {sub.highlights.map((bullet) => (
                                  <li
                                    key={bullet}
                                    className="flex items-start gap-2"
                                  >
                                    <span
                                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-amber"
                                      aria-hidden="true"
                                    />
                                    <span className="leading-relaxed">
                                      {bullet}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border-subtle pt-4">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border-subtle bg-bg-primary/60 px-2 py-0.5 font-mono text-[11px] text-text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
