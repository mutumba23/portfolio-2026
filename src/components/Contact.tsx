"use client";

import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  Mail,
  Send,
} from "lucide-react";
import type { SiteData } from "@/data/portfolioData";

interface ContactProps {
  site: SiteData;
}

export function Contact({ site }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [state, handleSubmit, reset] = useForm("mdkqljdp");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(site.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${site.contact.email}`;
    }
  }

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="bg-bg-primary py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-border-subtle bg-bg-surface p-6 shadow-editorial sm:p-10 dark:shadow-editorial-dark"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Heading + Accessible Contact Form */}
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-falu-text">
                  Contact
                </p>
                <h2
                  id="contact-heading"
                  className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
                >
                  {site.contact.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                  {site.contact.description}
                </p>

                <AnimatePresence mode="wait">
                  {state.succeeded ? (
                    <motion.div
                      key="contact-confirmation"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      role="status"
                      aria-live="polite"
                      className="mt-6 rounded-xl border border-accent-pine/35 bg-accent-pine/10 p-6"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-accent-pine-text"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="text-base font-bold text-text-primary">
                            Message sent
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                            Thank you! Your message has been sent and I will get back to you as soon as possible.
                          </p>
                          <div className="mt-4">
                            <button
                              type="button"
                              onClick={reset}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-bg-surface px-3.5 py-2 text-xs font-semibold text-text-primary transition-colors hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
                            >
                              Send another message
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="contact-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="mt-6 space-y-4"
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-text-primary"
                          >
                            Name
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            autoComplete="name"
                            placeholder="Your name"
                            className="w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/60 transition-colors focus:border-accent-pine focus:outline-none focus:ring-2 focus:ring-accent-pine/25"
                          />
                          <ValidationError
                            prefix="Name"
                            field="name"
                            errors={state.errors}
                            className="mt-1.5 text-xs font-medium text-accent-falu-text"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-text-primary"
                          >
                            Email
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="you@example.com"
                            className="w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/60 transition-colors focus:border-accent-pine focus:outline-none focus:ring-2 focus:ring-accent-pine/25"
                          />
                          <ValidationError
                            prefix="Email"
                            field="email"
                            errors={state.errors}
                            className="mt-1.5 text-xs font-medium text-accent-falu-text"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-text-primary"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          required
                          placeholder="Tell me about the role, project, or question..."
                          className="w-full resize-y rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/60 transition-colors focus:border-accent-pine focus:outline-none focus:ring-2 focus:ring-accent-pine/25"
                        />
                        <ValidationError
                          prefix="Message"
                          field="message"
                          errors={state.errors}
                          className="mt-1.5 text-xs font-medium text-accent-falu-text"
                        />
                      </div>

                      <ValidationError
                        errors={state.errors}
                        className="text-xs font-medium text-accent-falu-text"
                      />

                      <div className="pt-1">
                        <button
                          type="submit"
                          disabled={state.submitting}
                          className="inline-flex items-center gap-2 rounded-lg bg-accent-pine px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-pine-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {state.submitting ? "Sending..." : "Send Message"}
                          </span>
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {/* Right Column: Direct Links & CV Download */}
              <div className="flex flex-col justify-between gap-6 rounded-xl border border-border-subtle bg-bg-primary/60 p-6 lg:col-span-5">
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-pine-text">
                    Direct Channels
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    Prefer connecting directly or reviewing my full work history offline? Reach out via email, GitHub, or LinkedIn, or download my CV.
                  </p>

                  <div className="mt-5 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${site.contact.email}`}
                        className="inline-flex flex-1 items-center gap-2 rounded-lg border border-border-subtle bg-bg-surface px-3.5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
                      >
                        <Mail
                          className="h-4 w-4 shrink-0 text-accent-pine-text"
                          aria-hidden="true"
                        />
                        <span className="truncate">{site.contact.email}</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address to clipboard"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-surface px-3 py-2.5 text-xs font-semibold text-text-primary transition-colors hover:border-border-strong hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
                      >
                        {copied ? (
                          <>
                            <Check
                              className="h-3.5 w-3.5 text-accent-pine-text"
                              aria-hidden="true"
                            />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy
                              className="h-3.5 w-3.5 text-text-muted"
                              aria-hidden="true"
                            />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        href={site.contact.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-subtle bg-bg-surface px-3.5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
                      >
                        <Code2
                          className="h-4 w-4 text-accent-pine-text"
                          aria-hidden="true"
                        />
                        <span>GitHub</span>
                      </a>

                      <a
                        href={site.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-subtle bg-bg-surface px-3.5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4 text-accent-pine-text"
                          aria-hidden="true"
                        >
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                          <rect width="4" height="12" x="2" y="9" />
                          <circle cx="4" cy="4" r="2" />
                        </svg>
                        <span>LinkedIn</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border-subtle pt-5">
                  <a
                    href={site.contact.resumeUrl}
                    download
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-accent-pine px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-pine-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download CV (PDF)</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border-subtle bg-bg-surface py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-text-muted sm:flex-row sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="font-semibold text-text-primary">
              {site.footerCopyright}
            </span>
            <span aria-hidden="true">·</span>
            <span>{site.tagline}</span>
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium text-text-primary transition-colors hover:bg-bg-surface-hover"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
