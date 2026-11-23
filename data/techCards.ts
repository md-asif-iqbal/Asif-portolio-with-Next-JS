export interface TechSide {
  name: string;
  tag: string; // monogram / symbol
  role: string;
  terminalCommand: string;
  usedInProjects: string[];
  accent?: string;
}

export interface TechCardData {
  id: string;
  front: TechSide;
  back: TechSide;
}

export const TECH_CARDS: TechCardData[] = [
  {
    id: "card-1",
    front: {
      name: "React.js",
      tag: "REACT",
      role: "Component Architecture & Hooks",
      terminalCommand: "const [state, set] = useState()",
      usedInProjects: ["BulipeTech Multi-Branch POS", "Naasmind Recruitment Platform", "BD Shoes E-Commerce"],
      accent: "#7CF2D4",
    },
    back: {
      name: "Next.js",
      tag: "NEXT",
      role: "SSR, App Router & Server Actions",
      terminalCommand: "npx create-next-app@latest",
      usedInProjects: ["Bridge to Bangladesh Diaspora Platform", "AI Interview Proctoring System"],
      accent: "#7CF2D4",
    },
  },
  {
    id: "card-2",
    front: {
      name: "TypeScript",
      tag: "TS",
      role: "Strict Typing & Enterprise Contracts",
      terminalCommand: "tsc --strict --noEmit",
      usedInProjects: ["Enterprise ERP System", "Bridge to Bangladesh", "AI Interview Proctoring System"],
      accent: "#A98BFF",
    },
    back: {
      name: "Node.js",
      tag: "NODE",
      role: "High-Throughput Asynchronous Runtime",
      terminalCommand: "node --watch server.js",
      usedInProjects: ["POS Multi-Branch Server", "Naasmind Microservices", "RESTful API Layer"],
      accent: "#7CF2D4",
    },
  },
  {
    id: "card-3",
    front: {
      name: "MongoDB",
      tag: "MDB",
      role: "Compound Indexing & Aggregations",
      terminalCommand: "db.orders.createIndex({ createdAt: 1 })",
      usedInProjects: ["BulipeTech ERP (30% faster queries)", "Bridge to Bangladesh", "BD Shoes"],
      accent: "#7CF2D4",
    },
    back: {
      name: "PostgreSQL",
      tag: "SQL",
      role: "ACID Relational Ledgers & Schemas",
      terminalCommand: "SELECT * FROM invoices;",
      usedInProjects: ["Multi-Branch POS Ledgers", "Financial Inventory Auditing"],
      accent: "#A98BFF",
    },
  },
  {
    id: "card-4",
    front: {
      name: "Gemini AI",
      tag: "AI",
      role: "Candidate Analysis & Real-time Scoring",
      terminalCommand: "model.generateContent(resume)",
      usedInProjects: ["AI Interview Proctoring Platform", "Naasmind Screening Engine"],
      accent: "#FF8A5B",
    },
    back: {
      name: "OpenAI API",
      tag: "OAI",
      role: "Contextual Embeddings & Similarity",
      terminalCommand: "client.responses.create(...)",
      usedInProjects: ["Automated Resume Parser", "Semantic Job Matching Engine"],
      accent: "#A98BFF",
    },
  },
  {
    id: "card-5",
    front: {
      name: "Nest.js",
      tag: "NEST",
      role: "Modular Architecture & RBAC Guards",
      terminalCommand: "nest g resource users",
      usedInProjects: ["Enterprise POS / ERP Backend", "Granular Role-Based Security Services"],
      accent: "#A98BFF",
    },
    back: {
      name: "Express.js",
      tag: "EXPR",
      role: "Lightweight High-Speed API Gateway",
      terminalCommand: "app.use(express.json())",
      usedInProjects: ["WebRTC Signaling Server", "Auth Token Verification Service"],
      accent: "#7CF2D4",
    },
  },
  {
    id: "card-6",
    front: {
      name: "Tailwind CSS",
      tag: "TW",
      role: "Pixel-Perfect Design Systems",
      terminalCommand: "npx tailwindcss init",
      usedInProjects: ["Bridge to Bangladesh", "BD Shoes", "Naasmind Recruitment UI"],
      accent: "#7CF2D4",
    },
    back: {
      name: "Docker",
      tag: "DOCKER",
      role: "Containerized Microservices & CI/CD",
      terminalCommand: "docker compose up -d",
      usedInProjects: ["CI/CD Automated Deployments", "Containerized Cloud Clusters"],
      accent: "#A98BFF",
    },
  },
];
