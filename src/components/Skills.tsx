"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type {
  ProfessionalSkillCategory,
  SkillPillar,
} from "@/data/portfolioData";

interface SkillsProps {
  pillars: SkillPillar[];
  professionalCategories: ProfessionalSkillCategory[];
}

export function Skills({ pillars, professionalCategories }: SkillsProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-border-subtle bg-bg-primary py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-pine-text">
            SKILLS
          </p>
          <h2
            id="skills-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
          >
            Technical Toolbox
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-muted sm:text-base">
            The tools, languages, and platforms I have used across IT operations, automation, and web development.
          </p>
        </motion.div>

        {/* Part 1: 2x2 Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {pillars.map((pillar, index) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-bg-surface p-6 shadow-editorial transition-all duration-300 hover:-translate-y-1 hover:border-border-strong sm:p-7 dark:shadow-editorial-dark"
            >
              {/* Top: Isometric 3D Icon + Title & Description */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 rounded-full bg-accent-pine/15 blur-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-accent-pine/25"
                  />
                  <Image
                    src={pillar.iconPath}
                    alt={`${pillar.title} isometric icon`}
                    width={pillar.width}
                    height={pillar.height}
                    sizes="80px"
                    className="relative h-20 w-20 object-contain drop-shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-105"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold tracking-tight text-text-primary">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                    {pillar.description}
                  </p>
                </div>
              </div>

              {/* Bottom: Skill Pills */}
              <div className="mt-6 w-full border-t border-border-subtle pt-4">
                <div className="flex flex-wrap gap-2">
                  {pillar.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border-subtle bg-bg-primary/70 px-2.5 py-1 text-xs font-medium text-text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Part 2: Process & Leadership (2-column horizontal band below the 4 pillars) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 rounded-2xl border border-accent-falu/25 border-l-4 border-l-accent-falu bg-bg-surface p-6 shadow-editorial dark:shadow-editorial-dark"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent-falu-text">
                19+ Years Operational Foundation
              </p>
              <h3 className="mt-0.5 text-base font-bold text-text-primary">
                Process &amp; Leadership Strengths
              </h3>
            </div>
            <span className="rounded-full border border-accent-falu/25 bg-accent-falu/10 px-3 py-1 font-mono text-[11px] font-medium text-accent-falu-text">
              Process &amp; Delivery • Leadership
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {professionalCategories.map((category, idx) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-xl border border-border-subtle bg-bg-primary/50 p-4 sm:p-5"
              >
                <h4 className="mb-3 text-sm font-semibold text-text-primary">
                  {category.title}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-accent-falu/20 bg-bg-surface px-2.5 py-1 text-xs font-medium text-text-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
