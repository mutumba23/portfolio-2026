"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Cpu,
  Database,
  ExternalLink,
  Globe,
  GraduationCap,
} from "lucide-react";
import type {
  CertificateCategory,
  CertificateItem,
  CertificateProvider,
} from "@/data/portfolioData";

interface CertificateGridProps {
  certificates: CertificateItem[];
}

type CertificateGroupKey = Exclude<CertificateCategory, "infra">;

const CERTIFICATE_GROUPS: {
  key: CertificateGroupKey;
  title: string;
  subtitle: string;
  icon: ReactNode;
}[] = [
  {
    key: "automation",
    title: "Automation",
    subtitle: "Intune, Python automation, Power Automate & generative AI workflows",
    icon: <Cpu className="h-4 w-4 text-accent-amber-text" aria-hidden="true" />,
  },
  {
    key: "data",
    title: "Data",
    subtitle: "Google data analytics, Azure AI essentials & cloud fundamentals",
    icon: (
      <Database className="h-4 w-4 text-accent-pine-text" aria-hidden="true" />
    ),
  },
  {
    key: "web",
    title: "Frontend",
    subtitle: "University web development, Electron desktop apps & UX craft",
    icon: <Globe className="h-4 w-4 text-accent-falu-text" aria-hidden="true" />,
  },
  {
    key: "professional",
    title: "Professional Skills",
    subtitle: "Enterprise service proficiency & stakeholder excellence",
    icon: (
      <Briefcase className="h-4 w-4 text-accent-pine-text" aria-hidden="true" />
    ),
  },
];

function ProviderIcon({ provider }: { provider: CertificateProvider }) {
  const iconClass = "h-3.5 w-3.5 shrink-0 text-accent-pine-text";

  switch (provider) {
    case "Google":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={iconClass}
          aria-hidden="true"
        >
          <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
        </svg>
      );
    case "Microsoft":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={iconClass}
          aria-hidden="true"
        >
          <rect x="2" y="2" width="9" height="9" rx="1" />
          <rect x="13" y="2" width="9" height="9" rx="1" />
          <rect x="2" y="13" width="9" height="9" rx="1" />
          <rect x="13" y="13" width="9" height="9" rx="1" />
        </svg>
      );
    case "Coursera":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={iconClass}
          aria-hidden="true"
        >
          <path d="M11.37 22.02c-5.95 0-10.17-4.43-10.17-10.02S5.42 1.98 11.37 1.98c3.92 0 7.12 1.78 8.95 4.78l-3.79 2.26c-1.16-1.84-2.97-2.88-5.16-2.88-3.48 0-5.87 2.55-5.87 5.86s2.39 5.86 5.87 5.86c2.19 0 4-1.04 5.16-2.88l3.79 2.26c-1.83 3-5.03 4.78-8.95 4.78z" />
        </svg>
      );
    case "Pluralsight":
      return (
        <svg
          viewBox="0 0 24 24"
          className={iconClass}
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="9.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M10 8.2v7.6l6.2-3.8L10 8.2z" fill="currentColor" />
        </svg>
      );
    case "Infosys":
      return (
        <svg
          viewBox="0 0 24 24"
          className={iconClass}
          aria-hidden="true"
        >
          <path
            d="M12 2.5 20.5 7.25v9.5L12 21.5 3.5 16.75v-9.5L12 2.5z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12 8v8M9.5 8h5M9.5 16h5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Luleå University":
    case "Blekinge Institute of Technology":
      return <GraduationCap className={iconClass} aria-hidden="true" />;
  }
}

export function CertificateGrid({ certificates }: CertificateGridProps) {
  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="border-b border-border-subtle bg-bg-surface/40 py-16 dark:bg-[#142026] sm:py-20 md:dark:bg-bg-surface/40"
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
            Continuous Learning
          </p>
          <h2
            id="certificates-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
          >
            Certifications &amp; Courses
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-muted sm:text-base">
            University courses and industry certifications in automation, data analytics, cloud, and web development.
          </p>
        </motion.div>

        {/* 4 Visual Domain Groups */}
        <div className="mt-12 space-y-12">
          {CERTIFICATE_GROUPS.map((group) => {
            const groupCerts = certificates.filter(
              (cert) => cert.category === group.key
            );
            if (groupCerts.length === 0) return null;

            return (
              <div key={group.key}>
                {/* Group Header */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-bg-surface dark:border-[#243640] dark:bg-[#0D1519] md:dark:border-border-subtle md:dark:bg-bg-surface">
                      {group.icon}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-text-primary">
                        {group.title}
                      </h3>
                      <p className="text-xs text-text-muted">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-border-subtle bg-bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-text-muted dark:border-[#243640] dark:bg-[#0D1519] md:dark:border-border-subtle md:dark:bg-bg-surface">
                    {groupCerts.length}{" "}
                    {groupCerts.length === 1 ? "Credential" : "Credentials"}
                  </span>
                </motion.div>

                {/* Group Certificates Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {groupCerts.map((cert, idx) => {
                    const hasCredentialUrl = Boolean(
                      cert.credentialUrl && cert.credentialUrl !== "#"
                    );

                    return (
                      <motion.article
                        key={cert.id}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{
                          duration: 0.4,
                          delay: (idx % 3) * 0.07,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg-surface p-4 shadow-editorial transition-colors hover:border-border-strong dark:border-[#243640] dark:bg-[#0D1519] dark:shadow-editorial-dark md:dark:border-border-subtle md:dark:bg-bg-surface"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-bg-primary/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-text-primary">
                              <ProviderIcon provider={cert.providerBadge} />
                              <span>{cert.providerBadge}</span>
                            </span>

                            <span className="font-mono text-xs font-semibold text-text-muted">
                              {cert.year}
                            </span>
                          </div>

                          <h4 className="mt-2.5 text-sm font-bold leading-snug text-text-primary">
                            {cert.title}
                          </h4>

                          <p className="mt-1 text-xs text-text-muted">
                            {cert.issuer}
                            {cert.credentialCode
                              ? ` • ${cert.credentialCode}`
                              : ""}
                          </p>
                        </div>

                        {hasCredentialUrl && (
                          <div className="mt-3 flex items-center justify-end border-t border-border-subtle pt-2.5">
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-accent-pine-text hover:underline"
                            >
                              <span>View Credentials</span>
                              <ExternalLink
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        )}
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
