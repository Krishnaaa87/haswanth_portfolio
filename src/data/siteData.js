import {
  Hexagon,
  Code2,
  Server,
  Database,
  Terminal,
  FileCode,
  Component,
  Atom,
  Smartphone,
  LineChart,
  BarChart3,
  Palette,
  Network,
  GitBranch,
  GitMerge,
  Package,
  FlaskConical,
  Sparkles,
  Workflow,
  Bot,
  LayoutGrid,
  GraduationCap,
} from "lucide-react";
import { GithubIcon } from "../components/ui/BrandIcons";

export const profile = {
  name: "Haswanth Krishna Deshaboyana",
  role: "Full-Stack / Frontend Software Developer",
  tagline: "I design and build robust, scalable data-driven systems.",
  email: "haswanthkrishnad@gmail.com",
  location: "United States",
  github: "https://github.com/Krishnaaa87",
  linkedin: "https://www.linkedin.com/in/haswanth-krishna-1a4b782a5/",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const skillCategories = [
  {
    id: "backend",
    title: "Backend",
    description: "Server-side systems & APIs",
    span: "lg:col-span-2",
    categoryIcon: Server,
    accent: "from-emerald-500/15 via-emerald-500/5 to-transparent",
    skills: [
      { name: ".NET", icon: Hexagon },
      { name: "C#", icon: Code2 },
      { name: "ASP.NET 8", icon: Server },
      { name: "Entity Framework", icon: Database },
      { name: "Node.js", icon: Hexagon },
      { name: "Python", icon: Terminal },
    ],
  },
  {
    id: "frontend",
    title: "Frontend & UI",
    description: "Interfaces & data visualization",
    span: "lg:col-span-2",
    categoryIcon: LayoutGrid,
    accent: "from-sky-500/15 via-sky-500/5 to-transparent",
    skills: [
      { name: "JavaScript (ES13)", icon: FileCode },
      { name: "Angular", icon: Component },
      { name: "React", icon: Atom },
      { name: "React Native", icon: Smartphone },
      { name: "Highcharts", icon: LineChart },
      { name: "D3.js", icon: BarChart3 },
      { name: "Tailwind CSS", icon: Palette },
    ],
  },
  {
    id: "databases",
    title: "Databases & Tools",
    description: "Persistence & data access",
    span: "lg:col-span-1",
    categoryIcon: Database,
    accent: "from-indigo-500/15 via-indigo-500/5 to-transparent",
    skills: [
      { name: "MS SQL Server", icon: Database },
      { name: "MySQL", icon: Database },
      { name: "Oracle", icon: Database },
      { name: "REST APIs", icon: Network },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Workflows",
    description: "Build, version control & testing",
    span: "lg:col-span-1",
    categoryIcon: GitBranch,
    accent: "from-amber-500/15 via-amber-500/5 to-transparent",
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: GithubIcon },
      { name: "BitBucket", icon: GitMerge },
      { name: "Webpack", icon: Package },
      { name: "Jest", icon: FlaskConical },
    ],
  },
  {
    id: "ai",
    title: "AI & Agentic Tech",
    description: "Modern agentic engineering",
    span: "lg:col-span-2",
    categoryIcon: Sparkles,
    featured: true,
    accent: "from-emerald-400/20 via-teal-500/5 to-transparent",
    skills: [
      { name: "Claude Code", icon: Sparkles },
      { name: "Model Context Protocol", icon: Workflow },
      { name: "Anthropic API", icon: Bot },
    ],
  },
];

export const experience = [
  {
    id: "kyyba",
    role: "Frontend Developer",
    company: "Kyyba",
    period: "01/2026 — Present",
    current: true,
    summary:
      "Engineering advanced UI and data-visualization experiences for enterprise clients, working across Angular and React Native to ship cross-platform, data-rich interfaces.",
    highlights: [
      "Architected reusable Angular component libraries to standardize enterprise UI patterns across teams",
      "Built cross-platform mobile experiences with React Native, sharing logic between web and mobile clients",
      "Developed advanced, interactive data-visualization dashboards driving key business decisions",
      "Partnered with backend and design teams to translate complex datasets into intuitive visual stories",
    ],
    stack: ["Angular", "React Native", "TypeScript", "D3.js", "Highcharts"],
  },
  {
    id: "invisage",
    role: "Software Developer",
    company: "Invisage",
    period: "06/2022 — 11/2024",
    current: false,
    summary:
      "Built and optimized state-of-the-art enterprise web applications end-to-end, owning C#/.NET backend services and SQL Server schema design alongside modern frontend delivery.",
    highlights: [
      "Designed and shipped enterprise-grade web applications used by thousands of daily active users",
      "Optimized C#/.NET backend services, improving response times and reducing infrastructure load",
      "Designed normalized SQL Server schemas and tuned queries for high-volume transactional workloads",
      "Collaborated cross-functionally to deliver scalable REST APIs powering core product features",
    ],
    stack: ["C#", "ASP.NET", "SQL Server", "Entity Framework", "JavaScript"],
  },
];

export const projects = [
  {
    id: "viz-dashboard",
    title: "Enterprise Data Visualization Dashboard",
    description:
      "A real-time analytics dashboard rendering millions of data points through interactive D3.js and Highcharts visualizations, giving enterprise stakeholders instant insight into operational metrics.",
    tags: ["React", "D3.js", "Highcharts", "REST APIs", "Tailwind CSS"],
    icon: BarChart3,
    accent: "emerald",
    metrics: [
      { label: "Data points rendered", value: "2.4M+" },
      { label: "Avg. load time", value: "<800ms" },
    ],
  },
  {
    id: "data-pipeline",
    title: "High-Volume Data Processing System",
    description:
      "A .NET-based ingestion and processing pipeline engineered to normalize, validate, and persist high-throughput transactional data into SQL Server with strict consistency guarantees.",
    tags: [".NET", "C#", "Entity Framework", "SQL Server", "ASP.NET 8"],
    icon: Database,
    accent: "indigo",
    metrics: [
      { label: "Records / day", value: "5M+" },
      { label: "Uptime SLA", value: "99.95%" },
    ],
  },
  {
    id: "ai-agent-workflow",
    title: "AI-Agent Automation Workflow",
    description:
      "An agentic automation system built on the Model Context Protocol and Anthropic API, orchestrating Claude-powered agents to autonomously execute multi-step engineering workflows.",
    tags: ["Claude Code", "MCP", "Anthropic API", "Node.js", "Python"],
    icon: Bot,
    accent: "sky",
    metrics: [
      { label: "Manual steps removed", value: "80%" },
      { label: "Agent tool calls", value: "12+" },
    ],
  },
];

export const education = [
  {
    id: "trine",
    type: "degree",
    title: "M.S. in Information Studies",
    institution: "Trine University",
    period: "2026",
    gpa: "3.9",
    icon: GraduationCap,
  },
  {
    id: "btech",
    type: "degree",
    title: "B.Tech in Computer Engineering",
    institution: "",
    period: "",
    icon: GraduationCap,
  },
];

export const certifications = [
  {
    id: "claude-code-cert",
    title: "Claude Code Certification",
    issuer: "Anthropic",
    year: "2026",
    icon: Sparkles,
  },
  {
    id: "mcp-cert",
    title: "Model Context Protocol (MCP) Certification",
    issuer: "Anthropic",
    year: "2026",
    icon: Workflow,
  },
  {
    id: "agent-skills-cert",
    title: "Agent Skills Certification",
    issuer: "Anthropic",
    year: "2026",
    icon: Bot,
  },
];
