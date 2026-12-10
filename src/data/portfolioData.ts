export type PillarDomain = "infra" | "automation" | "web" | "data";
export type CertificateCategory = PillarDomain | "professional";
export type DomainKey = "all" | PillarDomain | "professional";

export interface NavLink {
  label: string;
  href: string;
}

export interface HeroStat {
  label: string;
  value: string;
}

export interface TextSegment {
  text: string;
  highlight?: boolean;
}

export interface SkillPillar {
  id: PillarDomain;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  iconPath: string;
  width: number;
  height: number;
  skills: string[];
}

export interface ProfessionalSkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  domains: PillarDomain[];
  highlight: string;
  imagePath: string;
  imageAlt: string;
  windowLabel: string;
  summary: string;
  /** Supports **bold** inline syntax and "- " bullet lines */
  fullDescription: string[];
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface TimelineSubRole {
  id: string;
  period: string;
  role: string;
  description: string;
  highlights?: string[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  role?: string;
  company: string;
  location: string;
  badge?: string;
  description?: string;
  subRoles?: TimelineSubRole[];
  tags: string[];
}

export type CertificateProvider =
  | "Google"
  | "Microsoft"
  | "Coursera"
  | "Luleå University"
  | "Blekinge Institute of Technology"
  | "Infosys"
  | "Pluralsight";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  providerBadge: CertificateProvider;
  year: string;
  category: Exclude<CertificateCategory, "infra">;
  domains: DomainKey[];
  credentialCode?: string;
  credentialUrl?: string;
}

export interface ContactInfo {
  heading: string;
  description: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  resumeUrl: string;
}

export interface SiteData {
  name: string;
  brandName: string;
  monogram: string;
  tagline: string;
  resumeUrl: string;
  navLinks: NavLink[];
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    intro: TextSegment[];
    stats: HeroStat[];
    portrait: {
      imagePath: string;
      width: number;
      height: number;
      alt: string;
      badge: string;
    };
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: TextSegment[][];
    highlights: { label: string; value: string }[];
  };
  contact: ContactInfo;
  footerCopyright: string;
}

export const DOMAIN_LABELS: Record<DomainKey, string> = {
  all: "All",
  infra: "Infrastructure",
  automation: "Automation",
  web: "Web & Apps",
  data: "Data & APIs",
  professional: "Professional Skills",
};

export const siteData: SiteData = {
  name: "Philip Nilsson",
  brandName: "Philip Nilsson",
  monogram: "PN",
  tagline: "IT Operations & Automation",
  resumeUrl: "/resume.pdf",
  navLinks: [
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "Älmhult, Sweden • 19+ Years in Enterprise IT",
    headline: "Hi, I'm Philip",
    subtitle: "Technical Process Specialist & Automation Developer",
    intro: [
      {
        text: "Combining 19+ years in global IT operations with hands-on automation and full-stack development. From leading large-scale ",
      },
      { text: "Windows 11 and Intune migrations", highlight: true },
      {
        text: " to building PowerShell/Python pipelines, AI workflows, and web apps, I replace repetitive manual work with reliable software.",
      },
    ],
    stats: [
      { value: "19+ Years", label: "Enterprise IT" },
      { value: "3,000+", label: "Devices Migrated" },
      { value: "2,000+ Hours", label: "Saved/Yr" },
    ],
    portrait: {
      imagePath: "/profile.webp",
      width: 800,
      height: 800,
      alt: "Portrait of Philip Nilsson, Technical Process Specialist and Automation Developer",
      badge: "Älmhult • SE",
    },
  },
  about: {
    eyebrow: "About Me",
    heading:
      "19+ years of hands-on IT operations, automation, and full-stack development",
    paragraphs: [
      [
        { text: "I have spent " },
        { text: "19+ years", highlight: true },
        {
          text: " working in global IT operations, device migrations, and support processes. Working inside large enterprise environments has taught me how technical systems and everyday workflows actually behave in practice, and where the real friction usually sits.",
        },
      ],
      [
        { text: "To fix repetitive manual work, I " },
        {
          text: "taught myself full-stack development and automation",
          highlight: true,
        },
        {
          text: " using Python, PowerShell, Vue.js, Next.js, Electron, and n8n. One of the main results was building and deploying an internal desktop tool that streamlined daily admin tasks, saving my team ",
        },
        { text: "over 2,000 hours annually", highlight: true },
        { text: "." },
      ],
      [
        { text: "Today, my work spans large-scale " },
        { text: "Windows 11 and Intune rollouts", highlight: true },
        { text: ", specialized " },
        { text: "Test Lab migrations", highlight: true },
        { text: ", and leading the cleanup and decommissioning of " },
        { text: "legacy file shares", highlight: true },
        {
          text: ". Alongside that, I build practical software, data pipelines, and AI workflows. I am looking for roles where I can combine hands-on operational experience with automation and development.",
        },
      ],
    ],
    highlights: [
      { label: "Location", value: "Älmhult, Småland" },
      { label: "Core Focus", value: "Enterprise IT, Automation & Full-Stack" },
      { label: "Documented Impact", value: "2,000+ Hours Saved / Yr" },
      { label: "Outside Work", value: "Football, Home Lab & Side Projects" },
    ],
  },
  contact: {
    heading: "Get In Touch",
    description:
      "Interested in working together or have a question? Feel free to reach out using the form below.",
    email: "philip.nilsson23@gmail.com",
    githubUrl: "https://github.com/mutumba23",
    githubHandle: "github.com/mutumba23",
    linkedinUrl: "https://www.linkedin.com/in/philip-nilsson23",
    linkedinHandle: "linkedin.com/in/philip-nilsson23",
    resumeUrl: "/resume.pdf",
  },
  footerCopyright: "© 2026 Philip. All rights reserved.",
};

export const skillPillars: SkillPillar[] = [
  {
    id: "automation",
    title: "Automation & AI",
    shortTitle: "Automation",
    subtitle: "Pillar 01",
    description:
      "Workflow orchestration, multi-agent AI architectures, and operational scripting that eliminate manual bottlenecks.",
    iconPath: "/assets/skill-automation.webp",
    width: 800,
    height: 650,
    skills: [
      "n8n Workflow Design",
      "AI Agent Architecture",
      "Prompt Engineering",
      "PowerShell",
      "Python",
    ],
  },
  {
    id: "web",
    title: "Frontend & App Development",
    shortTitle: "Frontend",
    subtitle: "Pillar 02",
    description:
      "Full-stack web applications, Progressive Web Apps, and cross-platform Electron desktop tools built for daily reliability.",
    iconPath: "/assets/skill-web.webp",
    width: 709,
    height: 800,
    skills: [
      "JavaScript",
      "Vue.js",
      "React / Next.js",
      "Electron",
      "Tailwind CSS",
      "HTML & CSS",
    ],
  },
  {
    id: "data",
    title: "Backend, Data & APIs",
    shortTitle: "Backend & Data",
    subtitle: "Pillar 03",
    description:
      "Structured querying, relational and NoSQL modeling, API integrations, and high-volume reconciliation pipelines.",
    iconPath: "/assets/skill-data.webp",
    width: 673,
    height: 800,
    skills: [
      "Node.js & Express",
      "REST APIs & Webhooks",
      "PostgreSQL / Supabase",
      "Firebase / Firestore",
    ],
  },
  {
    id: "infra",
    title: "Cloud, Endpoint & Infrastructure",
    shortTitle: "Infrastructure",
    subtitle: "Pillar 04",
    description:
      "Enterprise device migrations, identity directories, messaging platforms, and global software rollouts.",
    iconPath: "/assets/skill-infra.webp",
    width: 567,
    height: 800,
    skills: [
      "Microsoft Intune & Autopilot",
      "Entra ID & Active Directory",
      "Microsoft 365 & Exchange",
      "Azure Fundamentals",
      "Global Software Rollouts",
    ],
  },
];

export const professionalSkillCategories: ProfessionalSkillCategory[] = [
  {
    id: "process-delivery",
    title: "Process & Delivery",
    skills: [
      "Root Cause Analysis",
      "Incident & Problem Management",
      "ITIL Process Management",
      "Continuous Process Improvement",
      "Data-Driven Decision Making",
    ],
  },
  {
    id: "leadership-collaboration",
    title: "Leadership & Collaboration",
    skills: [
      "Stakeholder Management",
      "Cross-Functional Collaboration",
      "Technical Training & Documentation",
      "Vendor Coordination",
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "win11-migration-suite",
    title: "Enterprise Windows 11 Migration Automation Suite",
    domains: ["infra", "automation", "data"],
    highlight: "3,000+ Devices • Intune & Autopilot",
    imagePath: "/assets/projects/win11-suite.webp",
    imageAlt:
      "Enterprise Windows 11 migration automation dashboard showing Intune rollout metrics, PowerShell checks, and DuckDB reconciliation",
    windowLabel: "win11-migration.ops",
    summary:
      "End-to-end automation suite orchestrating an enterprise Windows 11 migration across 3,000+ devices with PowerShell, Playwright, DuckDB, and live dashboards.",
    fullDescription: [
      "**Overview:** Engineered a suite of internal automation and analytical tools supporting IKEA of Sweden's transition of 3,000+ client devices to Windows 11 using Microsoft Intune and Autopilot.",
      "**Key Technical Components:**",
      "- **Pre-Migration Backup & Share Discovery (PowerShell):** Automated discovery of network shares, local profiles, and pre-migration backup checks prior to device provisioning.",
      "- **Automated Daily Tech Bar Checklists (Python & Playwright):** Headless browser automation generating and verifying daily technician readiness checklists across migration waves.",
      "- **Data Reconciliation & Deduplication (Python & DuckDB):** High-performance analytical pipelines reconciling and deduplicating telemetry, asset, and user records across **1M+ rows**.",
      "- **Live Migration & Test Lab Dashboards (JavaScript, SheetJS & Tailwind CSS):** Interactive web dashboards parsing spreadsheet exports via SheetJS for real-time migration and Test Lab tracking.",
    ],
    techStack: [
      "PowerShell",
      "Python",
      "DuckDB",
      "Playwright",
      "JavaScript",
      "Intune / Autopilot",
      "Automation",
    ],
  },
  {
    id: "itsdtools",
    title: "ITSDTools",
    domains: ["automation", "web", "infra"],
    highlight: "2,000+ Hours Saved/Yr",
    imagePath: "/assets/projects/itsdtools.webp",
    imageAlt:
      "ITSDTools Electron desktop application interface showing multi-tenant Microsoft 365 and Exchange mailbox automation controls",
    windowLabel: "ITSDTools — Electron App",
    summary:
      "Desktop application built with Electron and Vue.js to streamline multi-tenant Microsoft 365 and Exchange support workflows, saving 2,000+ hours annually.",
    fullDescription: [
      "**Challenge:** Support specialists spent hours every week executing repetitive, error-prone administration workflows across multi-tenant Microsoft 365, Exchange, and directory systems.",
      "**Solution & Technical Achievements:**",
      "- **Multi-Tenant M365 & Exchange Automation:** Built an **Electron** and **Vue.js** desktop application integrating **PowerShell** automation to manage users, distribution lists, and mailboxes seamlessly.",
      "- **Responsive Operator UI:** Crafted with **Vuetify**, **Vite**, and **Firebase** to standardize troubleshooting checklists and accelerate daily support routines.",
      "- **Documented Impact:** Deployed across the support organization, saving over **2,000+ hours annually** while reducing manual administration errors.",
    ],
    techStack: [
      "Electron",
      "Vue.js",
      "JavaScript",
      "PowerShell",
      "Vuetify",
      "Vite",
      "Firebase",
    ],
    githubUrl: "https://github.com/mutumba23/itsdtools",
  },
  {
    id: "ai-metabolic-health",
    title: "AI Metabolic Health & Nutrition Ecosystem",
    domains: ["automation", "data", "infra"],
    highlight: "Multi-Agent n8n & Docker",
    imagePath: "/assets/projects/ai-health-ecosystem.webp",
    imageAlt:
      "Architecture graphic of the self-hosted AI Metabolic Health and Nutrition Ecosystem connecting wearables, multi-agent orchestration, and cloud analytics",
    windowLabel: "ai-health-ecosystem.n8n",
    summary:
      "Self-hosted multi-agent health and nutrition tracking ecosystem orchestrated with n8n, Gemini AI, Docker, MS Graph/Google Fit telemetry, and Gotenberg PDF reporting.",
    fullDescription: [
      "**Overview:** A privacy-first, self-hosted personal health intelligence platform uniting wearable telemetry, structured nutrition logging, and multi-agent AI reasoning.",
      "**Key Technical Achievements:**",
      "- **Three-Tier Agent Architecture:** Cleanly separates data ingestion, analytical computation, and conversational coaching across specialized agent layers.",
      "- **Multi-Agent Orchestration (n8n, Gemini 2.5 Pro & Gemini 3 Flash):** Coordinates automated **n8n** pipelines pairing **Gemini 2.5 Pro** deep reasoning with fast **Gemini 3 Flash** execution.",
      "- **Predictive Milestone Forecasting:** Integrates **MS Graph API** and **Google Fit API** metrics to project metabolic trends and target milestones.",
      "- **Recursive Context Management:** Maintains concise rolling memory across conversations for accurate, low-token long-term guidance.",
      "- **Secure Document Pipeline (Gotenberg & Docker):** Generates formatted summary reports and PDFs automatically via containerized **Gotenberg**.",
      "- **Robust Cloud Infrastructure:** Hosted on a **Linux VPS** using **Docker Compose** and a hardened reverse proxy.",
    ],
    techStack: [
      "n8n",
      "Gemini AI",
      "VPS",
      "MS Graph API",
      "Google Fit API",
      "Quantified Self",
      "Docker",
      "Gotenberg",
      "Linux",
    ],
    githubUrl: "https://github.com/mutumba23/ai-health-ecosystem-docs",
  },
  {
    id: "family-xp-pwa",
    title: "Family XP & Gamified Task PWA",
    domains: ["web", "data"],
    highlight: "Next.js 15 & Supabase PWA",
    imagePath: "/assets/projects/family-xp.webp",
    imageAlt:
      "Family XP and Gamified Task Progressive Web App mobile interface showing chores, XP progress, and SEK reward tracking",
    windowLabel: "family-xp.pwa",
    summary:
      "Full-stack gamified family task PWA built with Next.js 15 and Supabase featuring PostgreSQL RLS/RPC transactions, native VAPID push, and a 1:1 SEK economy.",
    fullDescription: [
      "**Overview:** Production Progressive Web App designed to make daily household chores, routines, and goals rewarding and transparent for the whole family.",
      "**Key Technical Achievements:**",
      "- **Database Security & Atomic Transactions (PostgreSQL RLS & RPC):** Enforces strict row-level security policies and atomic **PostgreSQL RPC** functions to keep balances and approvals consistent.",
      "- **Native Web Push & Service Workers:** Delivers **VAPID-encrypted** push notifications directly via custom Service Workers with zero reliance on third-party SaaS providers.",
      "- **Multi-Role Economy & Audience Filtering:** Implements parent/child roles, audience-filtered task lists, a **1:1 SEK** reward economy, and optimistic **0ms UI** state updates.",
      "- **Media Proof Pipeline:** Integrates **Supabase Storage** for photo completion proofs paired with automated retention cleanup.",
    ],
    techStack: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL / RLS",
      "PWA / Web Push",
      "Full-Stack",
    ],
  },
  {
    id: "alice-nilsdotter-cms",
    title: "Dynamic Portfolio & Custom CMS (Alice Nilsdotter)",
    domains: ["web", "data"],
    highlight: "Full-Stack Custom CMS",
    imagePath: "/assets/projects/alice.webp",
    imageAlt:
      "Alice Nilsdotter dynamic portfolio website screenshot with full-bleed hero and navigation bar",
    windowLabel: "alice-nilsdotter.vercel.app",
    summary:
      "Full-stack portfolio website paired with a bespoke Vue.js/Vuetify CMS admin page and Google Firestore backend for instant dynamic content updates.",
    fullDescription: [
      "**Overview:** Custom-built web presence and content management system empowering the site owner to curate projects, copy, and visual galleries independently.",
      "**Key Technical Achievements:**",
      "- **Full-Stack Implementation:** Crafted with **Vue.js**, **Vuetify**, and **JavaScript**, deployed cleanly on Vercel.",
      "- **Custom CMS Admin Page:** Dedicated authenticated admin dashboard protected by **Firebase Auth** for instant publishing and content editing.",
      "- **Dynamic Content Loading via Google Firestore:** Fetches and updates structured portfolio data in real time from **Google Firestore** without code redeployments.",
    ],
    techStack: [
      "Vue.js",
      "Vuetify",
      "JavaScript",
      "Firestore",
      "Firebase Auth",
      "Full-Stack",
      "CMS",
    ],
    demoUrl: "https://alice-nilsdotter.vercel.app",
  },
  {
    id: "collaborative-travel-planner",
    title: "Collaborative Travel Planner",
    domains: ["web", "data"],
    highlight: "Real-Time Sync & Routing",
    imagePath: "/assets/projects/travel-planner.webp",
    imageAlt:
      "Collaborative Travel Planner web application showing interactive Google Maps routing, itinerary cards, calendar, and trip budget",
    windowLabel: "travel-planner.vercel.app",
    summary:
      "Interactive multi-user trip planning application built with Vue.js, Vuetify, Google Maps API routing, real-time Firestore sync, and shared trip budgeting.",
    fullDescription: [
      "**Overview:** Designed to replace scattered spreadsheets and chat threads with a unified, real-time collaborative workspace for planning multi-stop journeys.",
      "**Key Technical Features:**",
      "- **Geospatial & Routing (Google Maps API):** Interactive map visualization, location search, and multi-stop itinerary routing.",
      "- **Real-Time Collaboration (Google Firestore):** Live multi-user synchronization across stops, schedules, and shared trip notes.",
      "- **Comprehensive Budgeting:** Built-in budget tracking and expense breakdowns across trip categories.",
      "- **Intuitive Itinerary Builder (Vue.js/Vuetify):** Clean, responsive day-by-day trip builder powered by **Vue.js**, **Vuetify**, and **Vite**.",
      "- **Secure User Management (Firebase Auth):** Authenticated trip access and collaborator permissions.",
    ],
    techStack: [
      "Vue.js",
      "Vuetify",
      "Vite",
      "Firestore",
      "Firebase Auth",
      "Google Maps API",
      "JavaScript",
    ],
    demoUrl: "https://travel-planner-virid-tau.vercel.app/",
  },
];

export const timelineData: TimelineEntry[] = [
  {
    id: "exp-infosys",
    period: "2024 – Present",
    role: "Technical Process Specialist",
    company: "Infosys",
    location: "Älmhult, Sweden",
    badge: "Current Role",
    description:
      "Leading technical execution for IKEA of Sweden's Windows 11 migration (3,000+ clients) using Microsoft Intune and Autopilot, including complex Test Lab transitions, vendor coordination, and custom PowerShell/Python automation tools. Expanding scope to lead the analysis, categorization, and decommissioning roadmap for legacy common and project network shares.",
    tags: [
      "Windows 11",
      "Intune & Autopilot",
      "PowerShell",
      "Python",
      "Test Lab Migrations",
      "Vendor Coordination",
      "Legacy Share Decommissioning",
    ],
  },
  {
    id: "exp-ikea",
    period: "2007 – 2024",
    company: "IKEA IT AB",
    location: "Älmhult, Sweden",
    badge: "17 Years • Progression",
    subRoles: [
      {
        id: "ikea-specialist",
        period: "2021 – 2024",
        role: "Support Specialist",
        description:
          "Developed full-stack automation tools using Vue.js and Electron, saving over 2,000+ work hours. Contributed significantly to data analysis initiatives to drive team efficiency.",
        highlights: [
          "Saved 2,000+ work hours annually through internal Vue.js + Electron automation tooling (ITSDTools).",
          "Contributed to operational data analysis initiatives driving team efficiency and quality.",
        ],
      },
      {
        id: "ikea-analyst",
        period: "2007 – 2021",
        role: "Support Analyst",
        description:
          "Served as a Technical SME across specialized infrastructure. Selected for an International Training Assignment in the USA (2009) to train global teams.",
        highlights: [
          "Served as Technical SME across specialized enterprise infrastructure and messaging services.",
          "Selected for an International Training Assignment in the USA (2009) to train global teams.",
        ],
      },
    ],
    tags: [
      "Vue.js",
      "Electron",
      "AD & LDAP",
      "VPN / SMTP",
      "Data Analysis",
      "Global Training",
    ],
  },
  {
    id: "exp-transcom",
    period: "2006 – 2007",
    role: "Customer Support",
    company: "Transcom",
    location: "Strömsnäsbruk, Sweden",
    badge: "Foundation",
    description:
      "Provided tier-1 customer support, honing multitasking skills and a customer-centric problem-solving approach.",
    tags: [
      "Tier-1 Support",
      "Troubleshooting",
      "Multitasking",
      "Customer Focus",
    ],
  },
];

export const certificatesData: CertificateItem[] = [
  // Automation (7)
  {
    id: "cert-bth-genai-prompt",
    title: "Generative AI and Prompt Engineering | 7.5 hp",
    issuer: "Blekinge Institute of Technology",
    providerBadge: "Blekinge Institute of Technology",
    year: "2026",
    category: "automation",
    domains: ["automation"],
    credentialCode: "7.5 hp",
  },
  {
    id: "cert-intune",
    title: "Managing Security & Enrollment with Intune Certificate",
    issuer: "Packt • Coursera",
    providerBadge: "Coursera",
    year: "2025",
    category: "automation",
    domains: ["automation", "infra"],
    credentialUrl:
      "https://coursera.org/share/51ceaf0d945d7a6fa20f915af931f6c0",
  },
  {
    id: "cert-genai-automation",
    title: "Generative AI for Automation Certificate",
    issuer: "Edureka • Coursera",
    providerBadge: "Coursera",
    year: "2025",
    category: "automation",
    domains: ["automation"],
    credentialUrl:
      "https://coursera.org/share/45879b498a122185abce5436cd0b66b7",
  },
  {
    id: "cert-google-it-python",
    title: "Google IT Automation with Python Professional Certificate",
    issuer: "Google • Coursera",
    providerBadge: "Google",
    year: "2025",
    category: "automation",
    domains: ["automation"],
    credentialUrl:
      "https://coursera.org/share/62d8a9ee68781ae1b13be102649dd491",
  },
  {
    id: "cert-copilot-productivity",
    title: "Microsoft Copilot for Productivity Certificate",
    issuer: "Microsoft • LinkedIn Learning",
    providerBadge: "Microsoft",
    year: "2025",
    category: "automation",
    domains: ["automation"],
    credentialUrl: "https://lnkd.in/dji4PKaC",
  },
  {
    id: "cert-genai-landscape",
    title: "Generative AI Landscape",
    issuer: "Infosys • LEX Certificates",
    providerBadge: "Infosys",
    year: "2025",
    category: "automation",
    domains: ["automation"],
    credentialUrl:
      "https://media.licdn.com/dms/image/v2/D4E2DAQFeBbWHoNK0ow/profile-treasury-document-images_1280/B4EZT.GP1gHgAY-/1/1739429841015?e=1766016000&v=beta&t=219FLua6kkF1Z37bhdr94UESPolSzc1hEJHzjgXBMrQ",
  },
  {
    id: "cert-pl100",
    title: "Microsoft Power Automate (PL-100)",
    issuer: "Pluralsight",
    providerBadge: "Pluralsight",
    year: "2024",
    category: "automation",
    domains: ["automation"],
    credentialCode: "PL-100",
  },

  // Data (4)
  {
    id: "cert-google-adv-data",
    title: "Google Advanced Data Analytics Certificate",
    issuer: "Google • Coursera",
    providerBadge: "Google",
    year: "2025",
    category: "data",
    domains: ["data"],
    credentialUrl:
      "https://coursera.org/share/e5c2f66843ce3df7e4da709c00c625dc",
  },
  {
    id: "cert-google-data",
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google • Coursera",
    providerBadge: "Google",
    year: "2025",
    category: "data",
    domains: ["data"],
    credentialUrl:
      "https://coursera.org/share/8b01b7f5a755534cfd0ec47c409c4c6c",
  },
  {
    id: "cert-azure-ai-essentials",
    title: "Microsoft Azure AI Essentials Professional Certificate",
    issuer: "Microsoft • LinkedIn Learning",
    providerBadge: "Microsoft",
    year: "2025",
    category: "data",
    domains: ["data", "automation"],
    credentialUrl: "https://lnkd.in/d_TiQqv6",
  },
  {
    id: "cert-az900",
    title: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Pluralsight",
    providerBadge: "Pluralsight",
    year: "2024",
    category: "data",
    domains: ["data", "infra"],
    credentialCode: "AZ-900",
  },

  // Frontend (5)
  {
    id: "cert-ltu-web1",
    title: "Web Development I - Introduction | 7.5 hp",
    issuer: "Luleå University",
    providerBadge: "Luleå University",
    year: "2018",
    category: "web",
    domains: ["web"],
    credentialCode: "7.5 hp",
  },
  {
    id: "cert-ltu-web2",
    title: "Web Development II - Script languages and databases | 7.5 hp",
    issuer: "Luleå University",
    providerBadge: "Luleå University",
    year: "2020",
    category: "web",
    domains: ["web", "data"],
    credentialCode: "7.5 hp",
  },
  {
    id: "cert-ux-design-tips",
    title: "UX Design Tips for Developers",
    issuer: "Infosys • LEX Certificates",
    providerBadge: "Infosys",
    year: "2025",
    category: "web",
    domains: ["web"],
    credentialUrl:
      "https://media.licdn.com/dms/image/v2/D4D2DAQF5_bDiLagxng/profile-treasury-document-images_1280/B4DZWtDGKFHAAc-/1/1742365028187?e=1766016000&v=beta&t=_3zr2i4NtaIO1wkryAKQ6CECk5tJQsdODZBWQkEDrP4",
  },
  {
    id: "cert-html-css-js",
    title: "Building Websites with HTML, CSS, and JavaScript",
    issuer: "Pluralsight",
    providerBadge: "Pluralsight",
    year: "2022",
    category: "web",
    domains: ["web"],
  },
  {
    id: "cert-electron-fundamentals",
    title: "Electron Fundamentals",
    issuer: "Pluralsight",
    providerBadge: "Pluralsight",
    year: "2024",
    category: "web",
    domains: ["web"],
  },

  // Professional Skills (1)
  {
    id: "cert-cs200",
    title: "CS200 Customer Service Proficiency",
    issuer: "Infosys • LEX Certificates",
    providerBadge: "Infosys",
    year: "2025",
    category: "professional",
    domains: ["professional"],
    credentialCode: "CS200",
  },
];
