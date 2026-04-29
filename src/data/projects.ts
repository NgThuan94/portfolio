export interface Project {
  id: string;
  name: string;
  description: string;
  highlight: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const projects: Project[] = [
  {
    id: "valprovia",
    name: "Valprovia",
    description:
      "Full-stack monorepo web application with headless CMS, internationalization, and cloud deployment pipeline.",
    highlight:
      "Turborepo monorepo — Next.js 16 frontend + Strapi v5 CMS + PostgreSQL database, deployed via Docker on Azure App Service with CI/CD pipeline.",
    tags: ["Next.js", "TypeScript", "React 19", "Strapi", "PostgreSQL", "Docker", "Azure", "Turborepo"],
    demo: "https://www.valprovia.com/en/",
    featured: true,
  },
  {
    id: "undivided",
    name: "Undivided Real Estate",
    description:
      "Premium HubSpot CMS theme for a real estate company with immersive scroll animations and advanced visual effects.",
    highlight:
      "37 custom modules with GSAP ScrollTrigger text reveals, SplitText animations, Swiper carousels, and a fields.js → fields.json bundling system.",
    tags: ["HubSpot CMS", "GSAP", "Sass", "HubL", "JavaScript", "Swiper"],
    demo: "https://www.undividedre.com/",
    featured: true,
  },
  {
    id: "agileops",
    name: "Agileops",
    description:
      "Responsive HubSpot blog theme with component-based design and React-powered interactive modules.",
    highlight:
      "19 module types, 48 HTML templates, React modules bundled with Webpack, and centralized 244KB fields.json configuration.",
    tags: ["HubSpot CMS", "React", "Webpack", "Sass", "HubL", "JavaScript"],
    demo: "https://agileops.vn/",
    featured: true,
  },
  {
    id: "codio",
    name: "Codio",
    description:
      "Modern HubSpot CMS theme with a clean architecture and automated code quality toolchain.",
    highlight:
      "Full linting pipeline with ESLint, StyleLint, Prettier, Husky pre-commit hooks, and commitlint for consistent delivery.",
    tags: ["HubSpot CMS", "Sass", "ESLint", "Husky", "HubL"],
    demo: "https://www.codio.com/",
    featured: false,
  },
  {
    id: "roomstay",
    name: "Roomstay",
    description:
      "Hotel booking platform with a modern, conversion-optimized HubSpot CMS website.",
    highlight:
      "HubSpot CMS theme with custom modules, responsive layouts, and performance-optimized templates for a SaaS hotel tech brand.",
    tags: ["HubSpot CMS", "Sass", "HubL", "JavaScript"],
    demo: "https://www.roomstay.io/",
    featured: false,
  },
  {
    id: "afterpay",
    name: "Afterpay",
    description:
      "HubSpot CMS website for one of the world's leading buy-now-pay-later fintech platforms.",
    highlight:
      "Large-scale HubSpot CMS theme with multi-locale support, custom marketing modules, and strict brand consistency across pages.",
    tags: ["HubSpot CMS", "Sass", "HubL", "JavaScript"],
    demo: "https://www.afterpay.com/en-US",
    featured: false,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    category: "Styling & Animation",
    skills: ["Sass / SCSS", "Tailwind CSS", "GSAP", "CSS Modules", "Framer Motion"],
  },
  {
    category: "CMS & Backend",
    skills: ["HubSpot CMS", "HubL", "Strapi", "PostgreSQL"],
  },
  {
    category: "Tools & DevOps",
    skills: ["Webpack", "Turborepo", "Docker", "Git", "Husky", "ESLint"],
  },
  {
    category: "Deploy & Cloud",
    skills: ["Vercel", "Azure", "HubSpot CLI"],
  },
];
