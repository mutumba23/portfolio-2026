"use client";

import { MotionConfig } from "framer-motion";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { About } from "@/components/About";
import { ResumeTimeline } from "@/components/ResumeTimeline";
import { CertificateGrid } from "@/components/CertificateGrid";
import { Contact } from "@/components/Contact";
import type {
  CertificateItem,
  ProfessionalSkillCategory,
  ProjectItem,
  SiteData,
  SkillPillar,
  TimelineEntry,
} from "@/data/portfolioData";

interface PortfolioAppProps {
  site: SiteData;
  skillPillars: SkillPillar[];
  professionalCategories: ProfessionalSkillCategory[];
  projects: ProjectItem[];
  timeline: TimelineEntry[];
  certificates: CertificateItem[];
}

export function PortfolioApp({
  site,
  skillPillars,
  professionalCategories,
  projects,
  timeline,
  certificates,
}: PortfolioAppProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <Header site={site} />
        <main className="flex-1">
          <Hero site={site} />
          <Projects projects={projects} />
          <Skills
            pillars={skillPillars}
            professionalCategories={professionalCategories}
          />
          <About site={site} />
          <ResumeTimeline timeline={timeline} />
          <CertificateGrid certificates={certificates} />
          <Contact site={site} />
        </main>
      </div>
    </MotionConfig>
  );
}
