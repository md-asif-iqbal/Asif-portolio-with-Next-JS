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

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: string[];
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
      "Software Engineer with 4+ years of professional experience building production-grade web applications using the MERN stack, Next.js, TypeScript, and Nest.js across 3 technology companies. Skilled in developing AI-driven SaaS products, enterprise POS/ERP systems, and large-scale community platforms. Focused on writing clean, maintainable code, architecting secure REST APIs, responsive design, and cross-browser compatibility. Proven ability in database optimization, RBAC security, and CI/CD workflows within Agile/Scrum teams.",
    social: {
      github: "https://github.com/md-asif-iqbal",
      linkedin: "https://linkedin.com/in/md-asif-iqbal-652473185/",
      portfolio: "https://asif-portfolio-three.vercel.app/",
      resumePdf: "/Md_Asif_Iqbal_CV.pdf",
    },
  },

  stats: [
    { label: "Years Experience", value: 4, suffix: "+", description: "Production web applications" },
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
    { label: "4+ Years Experience", icon: "Clock" },
    { label: "Next.js 15 & React 19", icon: "Zap" },
    { label: "Google Gemini AI SaaS", icon: "Cpu" },
    { label: "RBAC & Enterprise ERP", icon: "ShieldCheck" },
  ],

  aboutTags: [
    "Production MERN",
    "Next.js App Router",
    "TypeScript Strict",
    "Nest.js",
    "Google Gemini AI",
    "MongoDB Optimization",
    "Granular RBAC",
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
        { name: "JavaScript (ES6+)", level: "Expert", hot: true },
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
        { name: "Next.js (App Router, SSR)", level: "Expert", hot: true },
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
        { name: "Role-Based Access Control (RBAC)", level: "Expert", hot: true },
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
      period: "Nov 2025 – Present",
      current: true,
      highlights: [
        "Contribute to the design and development of scalable web applications using JavaScript, TypeScript, React, Next.js, Node.js, and modern cloud technologies.",
        "Developed and optimized the frontend architecture for Bridge to Bangladesh (bridgetobd.org), a large-scale community engagement platform serving thousands of active users.",
        "Built dynamic, responsive user interfaces, real-time notification systems, and interactive dashboards using Next.js, React.js, and Tailwind CSS.",
        "Collaborated with backend teams to integrate REST APIs seamlessly, ensuring high-performance, accessible, and secure user experiences.",
      ],
      technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Node.js", "REST APIs", "WebSocket"],
    },
    {
      company: "Naasmind",
      role: "Software Engineer",
      location: "Dhaka, Bangladesh",
      period: "Nov 2025 – Nov 2026",
      highlights: [
        "Owned end-to-end development of multiple SaaS products using Next.js, React, Node.js, and MongoDB, serving hundreds of active enterprise users.",
        "Designed and shipped an AI-powered interview platform leveraging Google Gemini for automated resume parsing, contextual question generation, and candidate evaluation.",
        "Architected an enterprise POS/ERP system with real-time billing, inventory management, HR payroll, multi-branch reporting, and financial ledgers.",
        "Implemented JWT, Google OAuth, and granular RBAC across all products; managed Vercel deployments with CI/CD pipelines maintaining 80%+ test coverage.",
      ],
      technologies: ["Next.js", "React", "Node.js", "MongoDB", "Google Gemini AI", "WebRTC", "RBAC", "CI/CD"],
    },
    {
      company: "BulipeTech Ltd.",
      role: "Software Engineer",
      location: "Dhaka, Bangladesh",
      period: "Feb 2023 – Sep 2025",
      highlights: [
        "Shipped three full-stack enterprise applications from scratch, each optimized for performance, scalability, and data security.",
        "Led frontend and backend development of an enterprise POS product with real-time billing, stock tracking, and analytical reporting dashboards.",
        "Mentored two junior developers through code reviews, pair programming, and structured technical onboarding sessions.",
        "Built reusable React components with Context API for state management, cutting new-feature development turnaround time by ~25%.",
        "Integrated REST APIs and third-party services into dashboards; improved MongoDB query performance by 30% via schema indexing and caching; reduced page load times by roughly 35%.",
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
        "Bridge to Bangladesh (bridgetobd.org) connects thousands of expatriates and global professionals with grassroots development projects, knowledge exchange circles, and philanthropic channels across Bangladesh. Engineered with Next.js App Router and Tailwind CSS, the platform delivers instant navigation, dynamic member directories, real-time activity feeds, and bank-grade authentication flows while ensuring pristine mobile responsiveness across diverse bandwidth conditions.",
      liveUrl: "https://bridgetobd.org/",
      isCommercial: true,
      accentColor: "#7CF2D4",
      tags: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "REST APIs", "Dynamic Directory"],
      features: [
        "Engineered scalable frontend architecture connecting thousands of global diaspora members.",
        "Implemented secure authentication flows, dynamic member directories, and interactive community circles.",
        "Built real-time notification drops and interactive dashboards for community organizers.",
        "Optimized media delivery, Web Vital metrics, and cross-browser accessibility.",
      ],
      metrics: [
        { label: "Community Reach", value: "Thousands" },
        { label: "Page Speed Score", value: "95+" },
        { label: "Architecture", value: "SSR / Edge" },
      ],
      images: [
        "/projects/bridge-to-bd-1.webp",
        "/projects/bridge-to-bd-2.webp",
        "/projects/bridge-to-bd-3.webp",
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
        "Dual role-based dashboards for Recruiters (job posting, evaluation) and Candidates (practice & testing).",
      ],
      metrics: [
        { label: "Evaluation Time", value: "-75%" },
        { label: "AI Accuracy", value: "94%" },
        { label: "Proctoring Integrity", value: "100%" },
      ],
      images: [
        "/projects/ai-interview-1.webp",
        "/projects/ai-interview-2.webp",
        "/projects/ai-interview-3.webp",
      ],
    },
    {
      id: "bd-shoes",
      slug: "bd-shoes",
      title: "BD Shoes — Footwear E-Commerce",
      subtitle: "High-Performance Next.js 16 Storefront",
      category: "Modern E-Commerce Storefront",
      description:
        "High-performance modern e-commerce footwear platform featuring real-time inventory tracking, multi-facet filtering, instant search, and fluid checkout flows.",
      fullDescription:
        "BD Shoes (bdshoe.com) is a high-speed e-commerce solution engineered with Next.js 16, React 19, and Tailwind CSS. Built to handle heavy mobile shopping traffic with near-zero latency, it incorporates Zustand for lightweight state management across cart, wishlist, and checkout flows. Features dynamic product filtering, instant search, animated product sliders, real-time stock indicators, and SEO-optimized product schemas.",
      liveUrl: "https://bdshoe.com",
      isCommercial: true,
      accentColor: "#FF8A5B",
      tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Zustand", "TanStack Query", "REST APIs"],
      features: [
        "High-performance storefront with instant category filtering, price sliders, and predictive search.",
        "Seamless shopping cart, wishlist, and multi-step checkout engineered with Zustand.",
        "Mobile-first touch sliders, real-time stock availability badges, and customer review submission.",
        "Rich JSON-LD product schema metadata for maximum search engine indexation.",
      ],
      metrics: [
        { label: "Conversion Rate", value: "+28%" },
        { label: "Time to Interactive", value: "<0.8s" },
        { label: "Cart Abandonment", value: "-22%" },
      ],
      images: [
        "/projects/bd-shoes-1.webp",
        "/projects/bd-shoes-2.webp",
        "/projects/bd-shoes-3.webp",
      ],
    },
  ] as Project[],

  education: [
    {
      degree: "B.Sc. in Software Engineering",
      institution: "United International University (UIU)",
      location: "Dhaka, Bangladesh",
      period: "2019 – 2024",
      major: "Software Engineering",
      details: "Comprehensive coursework in Data Structures, Algorithms, Software Architecture, Database Systems, Web Engineering, and Agile Methodologies.",
    },
    {
      degree: "Higher Secondary Certificate (HSC) — Science",
      institution: "Adhyapak Abdul Majid College",
      location: "Cumilla, Bangladesh",
      period: "2017 – 2019",
      grade: "GPA: 5.00 / 5.00",
      details: "Graduated with perfect GPA 5.00 in Science division with distinction in Mathematics and Physics.",
    },
  ] as Education[],

  achievements: [
    {
      title: "1st Runner-up — UIU CSE Project Show Competition",
      organization: "United International University",
      year: "2023",
      description: "Awarded 1st Runner-up among university engineering teams for designing and pitching an innovative, high-impact software system.",
      badgeImage: "/achievements/cse-project-show.webp",
    },
    {
      title: "HackerRank — JavaScript (Intermediate)",
      organization: "HackerRank",
      year: "Certified",
      description: "Demonstrated mastery in advanced JavaScript ES6+ features, closures, event loop, prototype inheritance, and async programming.",
      badgeImage: "/achievements/hackerrank-javascript.webp",
    },
    {
      title: "HackerRank — Problem Solving (Basic)",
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
};
