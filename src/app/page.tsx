import { PortfolioApp } from "@/components/PortfolioApp";
import {
  certificatesData,
  professionalSkillCategories,
  projectsData,
  siteData,
  skillPillars,
  timelineData,
} from "@/data/portfolioData";

export default function HomePage() {
  return (
    <PortfolioApp
      site={siteData}
      skillPillars={skillPillars}
      professionalCategories={professionalSkillCategories}
      projects={projectsData}
      timeline={timelineData}
      certificates={certificatesData}
    />
  );
}
