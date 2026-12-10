"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Globe,
  Server,
  TrendingUp,
  X,
} from "lucide-react";
import {
  DOMAIN_LABELS,
  type PillarDomain,
  type ProjectItem,
} from "@/data/portfolioData";

interface ProjectsProps {
  projects: ProjectItem[];
}

const MAX_VISIBLE_TAGS = 4;

const DOMAIN_BADGE_STYLES: Record<
  PillarDomain,
  { badge: string; icon: ReactNode }
> = {
  infra: {
    badge: "border-accent-pine/30 bg-accent-pine/10 text-accent-pine-text",
    icon: <Server className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  automation: {
    badge: "border-accent-amber/35 bg-accent-amber/15 text-accent-amber-text",
    icon: <Cpu className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  web: {
    badge: "border-accent-falu/30 bg-accent-falu/10 text-accent-falu-text",
    icon: <Globe className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  data: {
    badge: "border-border-strong bg-bg-surface-hover text-text-primary",
    icon: <Database className="h-3.5 w-3.5" aria-hidden="true" />,
  },
};

function renderInlineBold(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-text-primary">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function RichDescription({ blocks }: { blocks: string[] }) {
  const grouped: Array<
    | { type: "paragraph"; content: string }
    | { type: "list"; items: string[] }
  > = [];

  for (const line of blocks) {
    if (line.startsWith("- ")) {
      const itemText = line.slice(2);
      const last = grouped[grouped.length - 1];
      if (last && last.type === "list") {
        last.items.push(itemText);
      } else {
        grouped.push({ type: "list", items: [itemText] });
      }
    } else {
      grouped.push({ type: "paragraph", content: line });
    }
  }

  return (
    <div className="space-y-3 text-sm leading-relaxed text-text-muted sm:text-[15px]">
      {grouped.map((block, idx) =>
        block.type === "paragraph" ? (
          <p key={idx}>{renderInlineBold(block.content)}</p>
        ) : (
          <ul key={idx} className="space-y-2 pl-1">
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-pine-text"
                  aria-hidden="true"
                />
                <span>{renderInlineBold(item)}</span>
              </li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onOpenModal: (project: ProjectItem, triggerEl: HTMLElement | null) => void;
}

function ProjectCard({ project, index, onOpenModal }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);

  const primaryDomain = project.domains[0];
  const primaryStyle = DOMAIN_BADGE_STYLES[primaryDomain];
  const hasGithub = Boolean(project.githubUrl && project.githubUrl !== "#");
  const hasDemo = Boolean(project.demoUrl && project.demoUrl !== "#");

  const visibleTags = project.techStack.slice(0, MAX_VISIBLE_TAGS);
  const remainingTagsCount = Math.max(
    0,
    project.techStack.length - MAX_VISIBLE_TAGS
  );

  // Interactive spotlight & subtle 3D tilt values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const spotlightBackground = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(45, 90, 67, 0.16), rgba(229, 154, 60, 0.08) 45%, transparent 75%)`;

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    const normX = x / rect.width - 0.5;
    const normY = y / rect.height - 0.5;
    rawRotateX.set(-normY * 4.5);
    rawRotateY.set(normX * 4.5);
  }

  function handleMouseLeave() {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.45,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface shadow-editorial transition-[border-color,box-shadow] duration-300 hover:border-accent-pine/60 hover:shadow-[0_18px_42px_-16px_rgba(45,90,67,0.35)] dark:border-[#243640] dark:bg-[#0D1519] dark:shadow-editorial-dark dark:hover:border-accent-pine-text/45 dark:hover:shadow-[0_20px_44px_-16px_rgba(45,90,67,0.48)] md:dark:border-border-subtle md:dark:bg-bg-surface"
      >
        {/* Interactive cursor spotlight overlay */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBackground }}
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        {/* Glowing top edge accent on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-accent-pine-text/80 to-accent-amber/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative z-10 flex flex-1 flex-col">
          {/* App / Browser Window Header Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-border-subtle bg-bg-primary/75 px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-accent-falu/75 transition-colors group-hover:bg-accent-falu" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent-amber/75 transition-colors group-hover:bg-accent-amber" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent-pine/75 transition-colors group-hover:bg-accent-pine-text" />
              </div>
              <span className="truncate font-mono text-[11px] text-text-muted">
                {project.windowLabel}
              </span>
            </div>

            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${primaryStyle.badge}`}
            >
              {primaryStyle.icon}
              <span>{DOMAIN_LABELS[primaryDomain]}</span>
            </span>
          </div>

          {/* Framed Project Screenshot / Visual */}
          <div
            onClick={(e) => onOpenModal(project, e.currentTarget)}
            className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-border-subtle bg-bg-primary"
          >
            <Image
              src={project.imagePath}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40"
            />
          </div>

          {/* Card Body */}
          <div className="flex flex-1 flex-col p-5">
            <div className="mb-2.5 inline-flex w-fit items-center gap-1.5 rounded-md border border-accent-amber/35 bg-accent-amber/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent-amber-text">
              <TrendingUp className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{project.highlight}</span>
            </div>

            <h3 className="text-base font-bold leading-snug text-text-primary transition-colors group-hover:text-accent-pine-text sm:text-lg">
              {project.title}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-muted">
              {project.summary}
            </p>

            {/* Compact Tech Stack Tags */}
            <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
              {visibleTags.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border-subtle bg-bg-primary/60 px-2 py-0.5 font-mono text-[11px] text-text-muted"
                >
                  {tech}
                </span>
              ))}
              {remainingTagsCount > 0 && (
                <span className="rounded-md border border-border-subtle bg-bg-primary/60 px-2 py-0.5 font-mono text-[11px] text-text-muted">
                  +{remainingTagsCount}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle bg-bg-primary/35 px-5 py-3">
          <button
            type="button"
            onClick={(e) => onOpenModal(project, e.currentTarget)}
            className="inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 text-xs font-semibold text-accent-pine-text transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
          >
            <span>Read More</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-bg-surface px-2.5 py-1 text-xs font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            {hasDemo && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-accent-pine px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-accent-pine-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
              >
                <span>Website</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus to modal close button for keyboard accessibility
    const frameId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frameId);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const hasGithub = Boolean(
    project?.githubUrl && project.githubUrl !== "#"
  );
  const hasDemo = Boolean(project?.demoUrl && project.demoUrl !== "#");

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border-strong bg-bg-surface shadow-2xl"
          >
            {/* Modal Browser / App Window Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border-subtle bg-bg-primary/90 px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent-falu" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent-amber" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent-pine-text" />
                </div>
                <span className="truncate font-mono text-xs text-text-muted">
                  {project.windowLabel}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-surface text-text-muted transition-colors hover:border-border-strong hover:bg-bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="flex-1 overflow-y-auto">
              {/* Large Visual Showcase */}
              <div className="relative aspect-[16/10] w-full border-b border-border-subtle bg-bg-primary">
                <Image
                  src={project.imagePath}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain p-2 sm:p-4"
                />
              </div>

              <div className="space-y-6 p-5 sm:p-7">
                {/* Domains & Highlight */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.domains.map((domain) => {
                      const style = DOMAIN_BADGE_STYLES[domain];
                      return (
                        <span
                          key={domain}
                          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium ${style.badge}`}
                        >
                          {style.icon}
                          <span>{DOMAIN_LABELS[domain]}</span>
                        </span>
                      );
                    })}
                  </div>

                  <div className="inline-flex items-center gap-1.5 rounded-md border border-accent-amber/35 bg-accent-amber/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-accent-amber-text">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{project.highlight}</span>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <h3
                    id="project-modal-title"
                    className="text-xl font-bold tracking-tight text-text-primary sm:text-2xl"
                  >
                    {project.title}
                  </h3>
                </div>

                {/* Full Technical Description & Bullet Points */}
                <div className="border-t border-border-subtle pt-5">
                  <RichDescription blocks={project.fullDescription} />
                </div>

                {/* Complete Tech Stack Tags */}
                <div className="border-t border-border-subtle pt-5">
                  <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                    Technologies & Architecture
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border-subtle bg-bg-primary/70 px-2.5 py-1 font-mono text-xs text-text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer Links */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border-subtle bg-bg-primary/60 px-5 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-2.5">
                {hasGithub && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-bg-surface px-3.5 py-2 text-xs font-semibold text-text-primary transition-colors hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    <span>View on GitHub</span>
                  </a>
                )}
                {hasDemo && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-accent-pine px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-pine-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
                  >
                    <span>Visit Website</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="ml-auto rounded-lg border border-border-subtle bg-bg-surface px-3.5 py-2 text-xs font-medium text-text-muted transition-colors hover:border-border-strong hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pine"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Projects({ projects }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const triggerRef = useRef<HTMLElement | null>(null);

  function handleOpenModal(project: ProjectItem, triggerEl: HTMLElement | null) {
    triggerRef.current = triggerEl;
    setSelectedProject(project);
  }

  function handleCloseModal() {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
      triggerRef.current = null;
    });
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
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
            Featured Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
          >
            Practical Automation & Web Apps
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-muted sm:text-base">
            A mix of internal enterprise tools, automation scripts, and full-stack side projects built to solve real problems.
          </p>
        </motion.div>

        {/* Equal-Height Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenModal={handleOpenModal}
            />
          ))}
        </div>
      </div>

      {/* Accessible Project Details Modal */}
      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </section>
  );
}
