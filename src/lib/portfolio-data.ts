export type Project = {
  title: string;
  repository: string;
  summary: string;
  technologies: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
};

export const projects: Record<string, Project> = {
  yfsElectronics: {
    title: "YFS Electronics",
    repository: "https://github.com/qlemon-56/YFSProjects",
    summary: "A collection of things I've made for formula student",
    technologies: "KiCad, Analog circuit design, PCB Design"
  },
  opamp: {
    title: "Operational Amplifier",
    repository: "",
    summary: "Three stage op amp I designed for my analog circuit design class (link to be shared soon)",
    technologies: "Analog circuit design, EDA Simulation and Testing, LTSpice"
  },
  projectiles: {
    title: "Projectile engine (in progress)",
    repository: "https://github.com/qlemon-56/Projectiles",
    summary: "Attempting to replicate my professors projectiles quiz app",
    technologies: "C++ - OpenGL",
  }, 
  loggingservice: {
    title: "Logging Service",
    repository: "https://github.com/qlemon-56/loggingservice",
    summary: "Logging service in C#",
    technologies: "C# - .NET Framework",
  },
  arvid: {
    title: "Arvid",
    repository: "https://github.com/DungeonsInteractive/arvid",
    summary: "1st year electronics project 1 submission",
    technologies: "C++ - STM32 - PCB Design",
  },
  modelToMarket: {
    title: "Model To Market",
    repository: "https://github.com/qlemon-56/model-to-market-2026",
    summary: "Trading hackathon where I created a mean reversion trading strategy.",
    technologies: "Python - MT5 API - Claude Agents",
  },
};

export const experiences: Record<string, Experience> = {
  zetron: {
    company: "Zetron UK",
    role: "Software Developer Intern",
    period: "August 2026 - October 2026",
  },
  ycc: {
    company: "York Community Consulting",
    role: "Software Developer",
    period: "March 2026 - Present",
  },
  yfs: {
    company: "York Formula Student",
    role: "Electronics team member",
    period: "September 2025 - Present"
  }
};

export const insightDays = [
  "Meet UBS - London",
  "Bank of America Quant Strats and Data Group Event", 
  "Deutsche Bank: Inspiring Future Leaders",
  "JPMC: Your Future in Tech",
  "JLR Summer Insight Programme"
];

export const extracurriculars = [
  "AI Engine's Model to Market Hackathon",
  "Manchester Formula Fusion 2026",
  "Silverstone - Formula Student UK 2026",
];