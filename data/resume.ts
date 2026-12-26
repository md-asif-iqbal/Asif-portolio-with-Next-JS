export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  fullDescription: string;
  liveUrl: string;
  repoUrl?: string;
  isCommercial?: boolean;
  accentColor: string;
  tags: string[];
  features: string[];
  metrics: { label: string; value: string }[];
  images: string[];
}

export interface ExperienceHighlight {
  text: string;
  icon: string;
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: ExperienceHighlight[];
  technologies: string[];
}

export interface SkillCategory {
  name: string;
  iconName: string;
  skills: { name: string; level?: 'Expert' | 'Advanced' | 'Proficient'; hot?: boolean }[];
}

export interface Achievement {
  title: string;
  organization: string;
  year: string;
  description: string;
  badgeImage?: string;
  link?: string;
}

export interface Education {
  degree: string;
  institution: string;
  location?: string;
  period: string;
  grade?: string;
  major?: string;
  details?: string;
}

export interface Reference {
  name: string;
  role: string;
  company: string;
  email: string;
}

export const RESUME_DATA = {
  personal: {
    name: "MD. ASIF IQBAL",
    role: "Software Engineer",
    title: "Software Engineer",
    location: "Dhaka, Bangladesh",
    address: "Badda, Dhaka, Bangladesh",
    email: "md.asifiqbal2008@gmail.com",
    phone: "+88 01715-779924",
    availability: "Available for high-impact opportunities",
    tagline: "I build web products that feel weightless: AI-driven SaaS, enterprise POS/ERP systems and community platforms.",
    summary:
      "Software Engineer with 3+ years of professional experience building production-grade web applications using the MERN stack, Next.js, TypeScript, and Nest.js across 3 technology companies. Skilled in developing AI-driven SaaS products, enterprise POS/ERP systems, and large-scale community platforms. Focused on writing clean, maintainable code, architecting secure REST APIs, responsive design, and cross-browser compatibility. Proven ability in database optimization, RBAC security, and CI/CD workflows within Agile/Scrum teams.",
    social: {
      github: "https://github.com/md-asif-iqbal",
      linkedin: "https://linkedin.com/in/md-asif-iqbal-652473185/",
      portfolio: "https://asif-portfolio-three.vercel.app/",
      resumePdf: "/Md_Asif_Iqbal_CV.pdf",
    },
  },

  stats: [
    { label: "Years Experience", value: 3, suffix: "+ Years", description: "Production web applications" },
    { label: "Tech Companies", value: 3, suffix: "", description: "Agile engineering teams" },
    { label: "MongoDB Query Speedup", value: 30, suffix: "%", description: "Query optimization & cache" },
    { label: "Faster Page Loads", value: 35, suffix: "%", description: "SSR & bundle optimization" },
    { label: "Test Coverage", value: 80, suffix: "%+", description: "Unit & integration testing" },
  ],

  heroChips: [
    { name: "Next.js", color: "#7CF2D4" },
    { name: "TypeScript", color: "#A98BFF" },
    { name: "Node.js", color: "#7CF2D4" },
    { name: "MongoDB", color: "#A98BFF" },
    { name: "Gemini AI", color: "#FF8A5B" },
    { name: "React", color: "#7CF2D4" },
  ],

  quickBadges: [
    { label: "3+ Years Experience", shortLabel: "3+ Years Exp", icon: "Clock" },
    { label: "Next.js 15 & React 19", shortLabel: "Next.js 15 & React", icon: "Layers" },
    { label: "Google Gemini AI SaaS", shortLabel: "Gemini AI SaaS", icon: "Cpu" },
    { label: "RBAC & Enterprise ERP", shortLabel: "RBAC & Enterprise", icon: "ShieldCheck" },
  ],

  aboutTags: [
    "Production MERN",
    "Next.js",
    "TypeScript Strict",
    "Nest.js",
    "Google Gemini AI",
    "MongoDB Optimization",
    "RBAC",
    "CI/CD",
    "Agile/Scrum",
  ],

  skillSphereTags: [
    { name: "React.js", category: "frontend" },
    { name: "Next.js 15", category: "frontend" },
    { name: "TypeScript", category: "languages" },
    { name: "Node.js", category: "backend" },
    { name: "Nest.js", category: "backend" },
    { name: "Google Gemini", category: "ai" },
    { name: "MongoDB", category: "database" },
    { name: "PostgreSQL", category: "database" },
    { name: "Tailwind CSS", category: "frontend" },
    { name: "REST APIs", category: "backend" },
    { name: "Docker", category: "devops" },
    { name: "Redis", category: "database" },
    { name: "WebRTC", category: "ai" },
    { name: "Zustand", category: "frontend" },
    { name: "Redux", category: "frontend" },
    { name: "Express.js", category: "backend" },
    { name: "JWT / RBAC", category: "security" },
    { name: "OAuth 2.0", category: "security" },
    { name: "Jest", category: "testing" },
    { name: "CI/CD", category: "devops" },
    { name: "Vercel", category: "devops" },
    { name: "GitHub Actions", category: "devops" },
    { name: "Python", category: "languages" },
    { name: "C++", category: "languages" },
    { name: "Postman", category: "testing" },
    { name: "Mongoose", category: "database" },
    { name: "SSR / SSG", category: "frontend" },
    { name: "OWASP", category: "security" },
  ],

  skillCategories: [
    {
      name: "Languages",
      iconName: "Code2",
      skills: [
        { name: "JavaScript", level: "Expert", hot: true },
        { name: "TypeScript", level: "Expert", hot: true },
        { name: "Python", level: "Proficient" },
        { name: "C++", level: "Proficient" },
        { name: "HTML5", level: "Expert" },
        { name: "CSS3", level: "Expert" },
      ],
    },
    {
      name: "Frontend",
      iconName: "Layout",
      skills: [
        { name: "React.js", level: "Expert", hot: true },
        { name: "Next.js (SSR)", level: "Expert", hot: true },
        { name: "Tailwind CSS", level: "Expert" },
        { name: "Shadcn UI", level: "Advanced" },
        { name: "Bootstrap & MUI", level: "Advanced" },
        { name: "Redux Toolkit", level: "Advanced" },
        { name: "Zustand", level: "Advanced" },
      ],
    },
    {
      name: "Backend",
      iconName: "Server",
      skills: [
        { name: "Node.js", level: "Expert", hot: true },
        { name: "Express.js", level: "Expert" },
        { name: "Nest.js", level: "Advanced", hot: true },
        { name: "Django", level: "Proficient" },
        { name: "REST API Design", level: "Expert" },
        { name: "Server-Side Rendering (SSR)", level: "Advanced" },
      ],
    },
    {
      name: "Databases",
      iconName: "Database",
      skills: [
        { name: "MongoDB", level: "Expert", hot: true },
        { name: "PostgreSQL", level: "Advanced" },
        { name: "MySQL", level: "Advanced" },
        { name: "Mongoose ODM", level: "Expert" },
        { name: "Redis Caching", level: "Advanced" },
        { name: "Query Optimization & Indexing", level: "Expert" },
      ],
    },
    {
      name: "Auth & Security",
      iconName: "ShieldCheck",
      skills: [
        { name: "JWT", level: "Expert" },
        { name: "OAuth 2.0 & Google Auth", level: "Expert" },
        { name: "Firebase Auth", level: "Advanced" },
        { name: "RBAC", level: "Expert", hot: true },
        { name: "OWASP Security Practices", level: "Advanced" },
      ],
    },
    {
      name: "Testing & QA",
      iconName: "CheckCircle2",
      skills: [
        { name: "Jest", level: "Advanced" },
        { name: "React Testing Library", level: "Advanced" },
        { name: "Postman API Testing", level: "Expert" },
        { name: "Unit & Integration Testing", level: "Advanced" },
        { name: "Manual QA & Edge Cases", level: "Expert" },
      ],
    },
    {
      name: "DevOps & Tools",
      iconName: "Wrench",
      skills: [
        { name: "Git & GitHub", level: "Expert" },
        { name: "GitHub Actions CI/CD", level: "Advanced" },
        { name: "Vercel & Netlify", level: "Expert" },
        { name: "Docker", level: "Proficient" },
        { name: "Figma (Dev Hand-off)", level: "Advanced" },
        { name: "Jira / Agile Scrum", level: "Advanced" },
      ],
    },
    {
      name: "AI & APIs",
      iconName: "Cpu",
      skills: [
        { name: "Google Gemini AI", level: "Expert", hot: true },
        { name: "OpenAI API", level: "Advanced" },
        { name: "WebRTC Video/Audio", level: "Advanced" },
        { name: "RESTful Web Services", level: "Expert" },
        { name: "Third-party SDK Integration", level: "Expert" },
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      company: "Revinr",
      role: "Software Engineer",
      location: "Dhaka, Bangladesh",
      period: "May 2026 – Present",
      current: true,
      summary:
        "Contributed heavily to Bridge to Bangladesh (B2B) along with core modules for OMS v2 (Enterprise ERP) and Samspay / SAMS 360 (University Portal).",
      highlights: [
        {
          text: "Developed core features for Bridge to Bangladesh (B2B), a global diaspora community platform connecting overseas members with local initiatives, including member directories, interest circles, and real-time notifications.",
          icon: "Layers",
        },
        {
          text: "Implemented secure account onboarding, verification workflows, RBAC permissions, and responsive layouts across Bridge to Bangladesh for smooth desktop and mobile engagement.",
          icon: "ShieldCheck",
        },
        {
          text: "Built subscription billing, company lifecycle tracking, HR attendance, and leave calendar modules for OMS v2, an enterprise HR, payroll, CRM, and accounting ERP.",
          icon: "Activity",
        },
        {
          text: "Refactored accounting, invoicing, and employee document workflows in OMS v2, while adding two-factor authentication, audit log filtering, and bulk agent onboarding for Samspay / SAMS 360.",
          icon: "Cpu",
        },
      ],
      technologies: ["Next.js", "React 19", "Nest.js", "TypeORM", "PostgreSQL", "Zustand", "Redux Toolkit", "Socket.io"],
    },
    {
      company: "Naasmind",
      role: "Software Engineer (Contract)",
      location: "Dhaka, Bangladesh",
      period: "Nov 2025 – Apr 2026",
      summary:
        "Contract software engineer building an AI-powered candidate-screening platform and a multi-branch retail POS and ERP system.",
      highlights: [
        {
          text: "Developed an AI-powered candidate-screening platform on contract that automates resume evaluation, weighted job matching, and structured hiring workflows.",
          icon: "Cpu",
        },
        {
          text: "Implemented live interview assessment flows featuring real-time video monitoring, session integrity checks, and structured evaluation reports.",
          icon: "Database",
        },
        {
          text: "Built multi-branch POS and ERP modules covering live billing, inventory tracking, employee payroll, RBAC permissions, and financial reporting.",
          icon: "Lock",
        },
      ],
      technologies: ["Next.js", "React", "Node.js", "MongoDB", "Google Gemini AI", "WebRTC", "RBAC", "CI/CD"],
    },
    {
      company: "BulipeTech Ltd.",
      role: "Software Engineer",
      location: "Dhaka, Bangladesh",
      period: "Feb 2023 – Sep 2025",
      summary:
        "Developed and delivered three enterprise business web applications and core retail POS workflows from initial planning to launch.",
      highlights: [
        {
          text: "Developed and delivered three enterprise business web applications from initial planning through production launch, focusing on scalability and reliability.",
          icon: "Terminal",
        },
        {
          text: "Built transaction handling, stock reconciliation, and payment processing workflows for a multi-branch retail POS platform supporting daily store operations.",
          icon: "TrendingUp",
        },
        {
          text: "Improved application responsiveness and standardized reusable interface patterns while mentoring two junior developers through structured code reviews.",
          icon: "Code2",
        },
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "Context API", "REST APIs"],
    },
  ] as Experience[],

  projects: [
    {
      id: "bridge-to-bd",
      slug: "bridge-to-bd",
      title: "Bridge to Bangladesh",
      subtitle: "Global Diaspora Community Engagement Platform",
      category: "Community SaaS & Diaspora Platform",
      description:
        "Comprehensive community platform connecting the global Bangladeshi diaspora with local development initiatives, impact projects, and professional networks.",
      fullDescription:
        "Bridge to Bangladesh (bridgetobd.org) connects expatriates and global professionals with grassroots development projects, knowledge exchange circles, and philanthropic channels across Bangladesh. Engineered with Next.js and Tailwind CSS, the platform delivers instant navigation, dynamic member directories, real-time activity feeds, and secure authentication flows while ensuring pristine mobile responsiveness across diverse bandwidth conditions.",
      liveUrl: "https://bridgetobd.org/",
      isCommercial: true,
      accentColor: "#7CF2D4",
      tags: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "REST APIs", "Dynamic Directory"],
      features: [
        "Engineered scalable frontend architecture connecting global diaspora members with local initiatives.",
        "Implemented secure authentication flows, dynamic member directories, and interactive community circles.",
        "Built real-time notification drops and interactive dashboards for community organizers.",
        "Optimized media delivery, Web Vital metrics, and cross-browser accessibility.",
        "Added RBAC permission controls for community moderators, organizers, and verified members.",
        "Integrated multi-criteria member search and profile filtering across low-bandwidth mobile devices.",
      ],
      metrics: [
        { label: "Community Reach", value: "Thousands" },
        { label: "Page Speed Score", value: "95+" },
        { label: "Architecture", value: "SSR / Edge" },
      ],
      images: [
        "/projects/bridge-to-bd-1.webp",
      ],
    },
    {
      id: "ai-interview",
      slug: "ai-interview",
      title: "AI-Based Interview System",
      subtitle: "Autonomous AI Candidate Screening & Proctoring SaaS",
      category: "AI SaaS & Video Proctoring",
      description:
        "Next-generation hiring platform utilizing Google Gemini AI for automated resume parsing, dynamic question generation, live answer scoring, and anti-cheat video proctoring.",
      fullDescription:
        "An end-to-end intelligent recruitment platform that autonomously interviews candidates at scale. Powered by Google Gemini AI, it deeply parses uploaded resumes, matches them against job requisitions with weighted scoring, and dynamically crafts contextual interview questions. During live video sessions via WebRTC, real-time proctoring monitors tab-switches, full-screen compliance, and face presence to prevent cheating, generating comprehensive AI evaluation scorecards for hiring managers.",
      liveUrl: "https://ai-based-interview-systems.vercel.app",
      isCommercial: true,
      accentColor: "#A98BFF",
      tags: ["Next.js", "React", "Node.js", "MongoDB", "Google Gemini AI", "WebRTC", "Tailwind CSS"],
      features: [
        "Gemini-powered contextual resume parsing, intelligent question generation, and live answer scoring.",
        "Secure WebRTC video interviews with face detection, tab-switch monitoring, and full-screen enforcement.",
        "Intelligent resume-to-job matching engine with weighted multi-skill gap analysis.",
        "Dual RBAC dashboards for Recruiters (job posting, evaluation) and Candidates (practice & testing).",
        "Automated evaluation scorecards, interview transcripts, and structured feedback reports saved to MongoDB.",
        "Time-boxed assessment workflows with real-time session state recovery and audio/video device checks.",
      ],
      metrics: [
        { label: "Evaluation Time", value: "-75%" },
        { label: "AI Accuracy", value: "94%" },
        { label: "Proctoring Integrity", value: "100%" },
      ],
      images: [
        "/projects/ai-interview-1.webp",
      ],
    },
    {
      id: "bd-shoes",
      slug: "bd-shoes",
      title: "BD Shoes - Footwear E-Commerce",
      subtitle: "High-Performance Next.js 16 Storefront",
      category: "Modern E-Commerce Storefront",
      description:
        "High-performance modern e-commerce footwear platform featuring real-time inventory tracking, multi-facet filtering, instant search, and fluid checkout flows.",
      fullDescription:
        "BD Shoes (bdshoe.com) is a decoupled e-commerce storefront combining a high-speed Next.js frontend with a Python / Django REST Framework backend. Built for heavy mobile shopping traffic, it uses Zustand and TanStack Query across cart, wishlist, promo voucher, and checkout flows, along with multi-facet filtering, predictive search, a multi-branch physical outlet stock locator, and SEO-ready JSON-LD schemas.",
      liveUrl: "https://bdshoe.com",
      isCommercial: true,
      accentColor: "#FF8A5B",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "TanStack Query", "Django REST"],
      features: [
        "Decoupled Next.js storefront integrated with a Python / Django REST Framework backend.",
        "Instant category filtering by size, color, gender, and price alongside predictive product search.",
        "Persistent shopping cart, wishlist, promo voucher validation, and multi-step checkout with Zustand.",
        "Geolocation-assisted physical outlet locator and multi-branch stock availability checker.",
        "Mobile-first touch sliders, sticky mobile navigation, and verified customer review submissions.",
        "Rich JSON-LD product schema metadata and TanStack Query caching for fast repeat browsing.",
      ],
      metrics: [
        { label: "Conversion Rate", value: "+28%" },
        { label: "Time to Interactive", value: "<0.8s" },
        { label: "Cart Abandonment", value: "-22%" },
      ],
      images: [
        "/projects/bd-shoes-1.webp",
      ],
    },
  ] as Project[],

  education: [
    {
      degree: "B.Sc. in Software Engineering",
      institution: "United International University (UIU)",
      location: "Dhaka, Bangladesh",
      period: "2019 – 2023",
      major: "Software Engineering",
      details: "Comprehensive coursework in Data Structures, Algorithms, Software Architecture, Database Systems, Web Engineering, and Agile Methodologies.",
    },
    {
      degree: "Higher Secondary Certificate (HSC) - Science",
      institution: "Adhyapak Abdul Majid College",
      location: "Cumilla, Bangladesh",
      period: "2016 – 2018",
      grade: "GPA: 4.20 / 5.00",
      details: "Graduated with GPA 4.20 in Science division with distinction in Mathematics and Physics.",
    },
  ] as Education[],

  achievements: [
    {
      title: "1st Runner-up - UIU CSE Project Show Competition",
      organization: "United International University",
      year: "2023",
      description: "Awarded 1st Runner-up among university engineering teams for designing and pitching an innovative, high-impact software system.",
      badgeImage: "/achievements/cse-project-show.webp",
    },
    {
      title: "HackerRank - JavaScript (Intermediate)",
      organization: "HackerRank",
      year: "Certified",
      description: "Demonstrated mastery in advanced JavaScript features, closures, event loop, prototype inheritance, and async programming.",
      badgeImage: "/achievements/hackerrank-javascript.webp",
    },
    {
      title: "HackerRank - Problem Solving (Basic)",
      organization: "HackerRank",
      year: "Certified",
      description: "Validated algorithmic reasoning, data structures, and computational problem-solving efficiency.",
      badgeImage: "/achievements/hackerrank-problem-solving.webp",
    },
  ] as Achievement[],

  languages: [
    { name: "Bangla", proficiency: "Native" },
    { name: "English", proficiency: "Fluent (Professional working proficiency)" },
  ],

  references: [
    {
      name: "Sk Zobaid Ur Rahman",
      role: "Sr. AI Engineer",
      company: "OfficeCrave",
      email: "zobaid@officecrave.com",
    },
  ] as Reference[],
};
