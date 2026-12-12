import type { LucideIcon } from "lucide-react";
import {
  Shield,
  Brain,
  Code2,
  Server,
  Cpu,
  Globe,
  Rocket,
  Users,
} from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
  type BlogFaq,
  type BlogPost,
  type BlogSection,
} from "@/data/blogPosts";

export {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
  type BlogFaq,
  type BlogPost,
  type BlogSection,
};

export type VisualVariant =
  | "ai"
  | "security"
  | "web"
  | "infra"
  | "agencyos"
  | "design-system"
  | "sentinel"
  | "aegis"
  | "research"
  | "journal";

export interface NavItem {
  label: string;
  to: string;
}

export interface FooterGroup {
  group: string;
  items: NavItem[];
}

export interface ServiceItem {
  slug: string;
  group: string;
  title: string;
  desc: string;
  useCase: string;
  timeline: string;
  idealFor: string;
  deliverables: string[];
  icon: LucideIcon;
  visualKey: VisualVariant;
}

export interface EngagementModel {
  id: string;
  badge: string;
  name: string;
  timeline: string;
  investment: string;
  summary: string;
  bestFor: string;
  highlights: string[];
  ctaLabel: string;
  serviceParam: string;
  featured?: boolean;
}

export interface ProductItem {
  slug: string;
  category: "Systems" | "Frameworks";
  name: string;
  status: string;
  tagline: string;
  desc: string;
  highlights: string[];
  architecture: string;
  visualKey: VisualVariant;
}

export interface ResearchStep {
  number: string;
  title: string;
  desc: string;
}

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export interface ResourceItem {
  category: "Architecture" | "Security" | "AI Systems" | "Tools";
  title: string;
  provider: string;
  desc: string;
  link: string;
}

const rawWhatsapp = import.meta.env.VITE_WHATSAPP_NUMBER || "917300300481";
const normalizedWhatsapp = rawWhatsapp.replace(/[^\d]/g, "") || "917300300481";

export const SITE_CONFIG = {
  name: "NAMA Krityam",
  sanskrit: "नमा कृत्यम्",
  short: "NK",
  tagline: "Software Development, AI Systems & Technical SEO Growth Studio.",
  description:
    "An independent engineering studio and applied AI laboratory building custom software, deterministic multi-agent systems, high-ranking SEO & digital growth web platforms, and hardened cloud infrastructure.",
  url: import.meta.env.VITE_SITE_URL || "https://www.namakrityam.com",
  email: import.meta.env.VITE_CONTACT_EMAIL || "namakrityam@gmail.com",
  whatsappNumber: normalizedWhatsapp,
  whatsappDisplay: "+91 73003 00481",
  location: "Jaipur, India — Remote Worldwide",
  hours: "Mon – Sat · 09:30 – 19:00 IST",
  contactEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT || "").trim(),
  onboardingEndpoint: (import.meta.env.VITE_ONBOARDING_ENDPOINT || "").trim(),
} as const;

export const BRAND = {
  name: SITE_CONFIG.name,
  short: SITE_CONFIG.short,
  tagline: SITE_CONFIG.tagline,
};

export const NAV_LINKS: NavItem[] = [
  { label: "Services", to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Research", to: "/research" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export const FOOTER_LINKS: FooterGroup[] = [
  {
    group: "Capabilities",
    items: [
      { label: "Services", to: "/services" },
      { label: "Lab Systems", to: "/products" },
      { label: "Start a Project", to: "/onboarding" },
      { label: "Research", to: "/research" },
    ],
  },
  {
    group: "Studio",
    items: [
      { label: "About", to: "/about" },
      { label: "Journal", to: "/blog" },
      { label: "Resources", to: "/resources" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    group: "Governance",
    items: [
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms of Engagement", to: "/terms" },
      { label: "Refund Policy", to: "/refund" },
      { label: "Legal Notice", to: "/legal" },
    ],
  },
];

export const TECH_STACK: string[] = [
  "TypeScript",
  "Python",
  "Go",
  "Rust",
  "React",
  "Next.js",
  "PostgreSQL",
  "LangGraph",
  "Google Gemini",
  "Docker",
  "Kubernetes",
  "AWS",
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "ai",
    icon: Brain,
    group: "AI Systems",
    title: "AI Agents & Workflow Automation",
    desc: "We build production AI agents and automated internal workflows with approval gates, strict schema validation, and predictable LLM cost controls.",
    useCase: "Automating operations, customer support triage, sales research, and internal engineering copilots.",
    timeline: "4 – 8 Weeks",
    idealFor: "Founders & Ops Teams automating repetitive workflows with reliable AI.",
    deliverables: [
      "Production multi-agent orchestration (LangGraph / FastAPI)",
      "Multi-model routing across Gemini, Claude & OpenAI",
      "Human-in-the-loop approval gates & safety guardrails",
      "Per-call token accounting, audit logs & evaluation tests",
    ],
    visualKey: "ai",
  },
  {
    slug: "security",
    icon: Shield,
    group: "Security",
    title: "Cybersecurity & Code Audits",
    desc: "Pre-launch security reviews, API and authentication hardening, automated vulnerability scanning, and remediation engineering for SaaS teams.",
    useCase: "Pre-launch security sign-off for SaaS apps, fintech APIs, and enterprise procurement reviews.",
    timeline: "2 – 3 Weeks",
    idealFor: "CTOs & SaaS Teams preparing for enterprise customers or SOC 2 / ISO.",
    deliverables: [
      "Full threat model, RBAC & auth boundary audit",
      "Automated SAST, dependency & cloud config hardening",
      "Hands-on remediation PRs & regression security tests",
      "Executive risk report & compliance readiness checklist",
    ],
    visualKey: "security",
  },
  {
    slug: "web",
    icon: Code2,
    group: "SaaS & Growth Web",
    title: "Custom Software, Web & Technical SEO",
    desc: "End-to-end TypeScript web applications, B2B SaaS portals, and search-engineered websites combining Core Web Vitals speed, technical SEO, and AI lead-capture funnels.",
    useCase: "Launching B2B SaaS MVPs, ranking high on Google & AI search, and converting organic visitors into booked demos.",
    timeline: "4 – 10 Weeks",
    idealFor: "Founders & Growth Teams scaling core software and organic inbound pipeline.",
    deliverables: [
      "Production React, Next.js & TypeScript web applications",
      "Technical SEO, JSON-LD schema & AI Search (GEO) architecture",
      "Conversion funnels & interactive AI showroom lead capture",
      "Automated Playwright E2E, Core Web Vitals & Vitest coverage",
    ],
    visualKey: "web",
  },
  {
    slug: "infra",
    icon: Server,
    group: "Cloud & DevOps",
    title: "Cloud & Backend Infrastructure",
    desc: "Reliable PostgreSQL architectures, containerized deployments, CI/CD pipelines, and real-time observability that keep your product fast under load.",
    useCase: "Stabilizing growing backends, migrating fragile deployments, and setting up zero-downtime CI/CD.",
    timeline: "2 – 6 Weeks",
    idealFor: "Scaling Teams eliminating downtime, slow queries, and manual deploys.",
    deliverables: [
      "Docker & Kubernetes container isolation with limits",
      "PostgreSQL schema optimization, indexing & backups",
      "Structured logging, health checks & uptime alerts",
      "Zero-downtime CI/CD pipelines & recovery runbooks",
    ],
    visualKey: "infra",
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "audit",
    badge: "Fast Start",
    name: "Architecture & Security Audit",
    timeline: "2 – 3 Weeks",
    investment: "From $8k",
    summary: "Deep code, security, and scalability review with a prioritized remediation roadmap.",
    bestFor: "Pre-launch SaaS apps, enterprise security reviews, or scaling bottlenecks.",
    highlights: [
      "Full codebase, API & auth boundary audit",
      "Written risk register & architecture blueprint",
      "Critical vulnerability fixes merged via PR",
      "Executive walkthrough with your engineering team",
    ],
    ctaLabel: "Book an Audit",
    serviceParam: "security",
  },
  {
    id: "sprint",
    badge: "Most Popular",
    name: "Fixed-Scope Build Sprint",
    timeline: "4 – 8 Weeks",
    investment: "$10k – $25k",
    summary: "End-to-end delivery of an AI agent workflow, SaaS MVP, or production web platform.",
    bestFor: "Founders shipping a v1 product, AI automation pipeline, or major feature.",
    highlights: [
      "Fixed milestone schedule & written technical spec",
      "Weekly live demos deployed to staging",
      "Automated tests, CI/CD & clean documentation",
      "100% source code & IP transferred on completion",
    ],
    ctaLabel: "Scope a Build Sprint",
    serviceParam: "ai",
    featured: true,
  },
  {
    id: "pod",
    badge: "Scale",
    name: "Dedicated Engineering Pod",
    timeline: "Monthly Retainer",
    investment: "$25k+ / Platform",
    summary: "Senior full-stack, AI, and security engineers embedded directly into your repository.",
    bestFor: "Funded teams accelerating multi-quarter roadmaps without 6-month hiring delays.",
    highlights: [
      "Direct Slack/Linear collaboration with senior leads",
      "Continuous shipping across frontend, backend & AI",
      "Ongoing security hardening & performance tuning",
      "Flexible monthly cadence with zero lock-in",
    ],
    ctaLabel: "Reserve a Pod",
    serviceParam: "web",
  },
];

export const STUDIO_ADVANTAGES = [
  {
    number: "01",
    title: "Zero Black-Box Delivery",
    desc: "Every architectural decision, API contract, test case, and cost budget is documented inside your repository—never locked inside proprietary agency templates.",
  },
  {
    number: "02",
    title: "Security Enforced in Code",
    desc: "We treat authorization, input validation, audit logging, and scope isolation as compiler-enforced invariants rather than post-launch checklists.",
  },
  {
    number: "03",
    title: "Deterministic AI Execution",
    desc: "Our AI systems pair flexible reasoning models with strict schema validation, replayable checkpoints, and explicit founder approval checkpoints.",
  },
  {
    number: "04",
    title: "100% Client IP Ownership",
    desc: "On completion of every milestone, full source code, infrastructure-as-code, design tokens, and documentation transfer cleanly to your organization.",
  },
];

export const PRODUCT_CATEGORIES = ["All", "Systems", "Frameworks"] as const;

export const PRODUCTS: ProductItem[] = [
  {
    slug: "agencyos",
    category: "Systems",
    name: "AgencyOS",
    status: "Active Lab System",
    tagline: "Multi-agent company orchestration built on LangGraph & PostgreSQL.",
    desc: "An operational virtual company runtime where departments, managers, and specialist AI employees execute real tasks with dependency DAGs, founder approval gates, and per-call cost accounting.",
    highlights: [
      "State-machine orchestrated task routing & escalation",
      "PostgreSQL checkpointing with SSE live execution stream",
      "Human-in-the-loop interrupt() approval workflows",
    ],
    architecture: "FastAPI · LangGraph · PostgreSQL 16 · Next.js",
    visualKey: "agencyos",
  },
  {
    slug: "veda-design-system",
    category: "Frameworks",
    name: "Veda Design Architecture",
    status: "Internal Design System",
    tagline: "Monochrome gallery-grade tokens and accessible React primitives.",
    desc: "Our internal UI foundation combining architectural spacing, hairline border discipline, semantic Radix primitives, and strict WCAG AA contrast invariants.",
    highlights: [
      "Strict light/dark token parity via CSS variables",
      "Keyboard-navigable menus, modals, and form primitives",
      "Zero-runtime CSS footprint via Tailwind utilities",
    ],
    architecture: "React 18 · TypeScript · Radix UI · Tailwind CSS",
    visualKey: "design-system",
  },
  {
    slug: "sentinel-scope-guard",
    category: "Frameworks",
    name: "Sentinel Scope Guard",
    status: "Security Framework",
    tagline: "Authorization boundary verification for authorized defensive assessments.",
    desc: "A code-level guardrail layer that blocks automated scanners and agent tools from executing against any host, endpoint, or repository outside a signed SecurityScope record.",
    highlights: [
      "Cryptographic scope manifest verification before execution",
      "Explicit blocklist enforcement & non-destructive validation",
      "Tamper-evident Finding & Remediation evidence trail",
    ],
    architecture: "Python · Pydantic · AST Verification · Audit Log",
    visualKey: "sentinel",
  },
  {
    slug: "aegis-eval-harness",
    category: "Systems",
    name: "Aegis Eval Harness",
    status: "Private Beta",
    tagline: "Regression & cost benchmarking suite for structured LLM pipelines.",
    desc: "Deterministic evaluation runner that replays production prompts across model upgrades, validates JSON schema adherence, and tracks latency/cost drift before deployment.",
    highlights: [
      "Side-by-side latency & token cost variance reporting",
      "Zero-mock database replay in isolated containers",
      "CI/CD release gate blocking degraded model outputs",
    ],
    architecture: "Vitest · Pytest · Docker · Structured Telemetry",
    visualKey: "aegis",
  },
];

export const RESEARCH_METHODOLOGY: ResearchStep[] = [
  {
    number: "01",
    title: "Problem Framing & Invariants",
    desc: "We isolate the concrete engineering bottleneck—latency ceilings, non-deterministic tool calls, or privilege escalation paths—and define falsifiable acceptance criteria.",
  },
  {
    number: "02",
    title: "Formal Modeling & Constraints",
    desc: "Before writing application code, we specify state machines, SQL schemas, dependency DAG rules, and RBAC permission boundaries.",
  },
  {
    number: "03",
    title: "Isolated Prototyping",
    desc: "We validate hypotheses inside reproducible Docker sandboxes against real API payloads, stress-testing failure modes, retries, and edge cases.",
  },
  {
    number: "04",
    title: "Verification & Transfer",
    desc: "Findings graduate into reusable modules, security guardrails, and architectural essays shared across client deliveries and technical briefs.",
  },
];

export const RESEARCH_TOOLS = [
  {
    name: "LangGraph",
    desc: "Stateful, cyclic agent workflow runtime with durable execution checkpoints and human interrupts.",
    link: "https://langchain-ai.github.io/langgraph/",
  },
  {
    name: "OWASP ASVS",
    desc: "Application Security Verification Standard guiding every auth, session, and API audit we perform.",
    link: "https://owasp.org/www-project-application-security-verification-standard/",
  },
  {
    name: "arXiv cs.SE & cs.CR",
    desc: "Primary computer science preprints we track across formal verification, LLM safety, and distributed systems.",
    link: "https://arxiv.org/archive/cs",
  },
  {
    name: "Martin Fowler Architecture",
    desc: "Reference patterns for evolutionary architecture, microservices, and resilient data pipelines.",
    link: "https://martinfowler.com/architecture/",
  },
];

export const RESEARCH_TOPICS = [
  { title: "Deterministic Multi-Agent State Machines", area: "Applied AI", status: "Active" },
  { title: "Code-Enforced Authorization Scope Guards", area: "Cybersecurity", status: "Active" },
  { title: "Transactional Outbox & LISTEN/NOTIFY Telemetry", area: "Distributed Systems", status: "Completed" },
  { title: "Automated Regression Gates for Model Upgrades", area: "AI Reliability", status: "Ongoing" },
];

export const RESOURCE_CATEGORIES = ["All", "Architecture", "Security", "AI Systems", "Tools"] as const;

export const RESOURCES_LIST: ResourceItem[] = [
  {
    category: "Architecture",
    title: "Designing Data-Intensive Applications",
    provider: "Martin Kleppmann",
    desc: "Essential mental models for replication, partitioning, transactions, and consistency in scalable backends.",
    link: "https://dataintensive.net/",
  },
  {
    category: "Security",
    title: "OWASP Cheat Sheet Series",
    provider: "OWASP Foundation",
    desc: "Practical implementation guidance for authentication, CSRF, input validation, and secrets hygiene.",
    link: "https://cheatsheetseries.owasp.org/",
  },
  {
    category: "AI Systems",
    title: "Building Effective Agents",
    provider: "Anthropic Engineering",
    desc: "Clear architectural patterns separating predictable workflows from autonomous tool-calling agent loops.",
    link: "https://www.anthropic.com/research/building-effective-agents",
  },
  {
    category: "Architecture",
    title: "Operating Systems: Three Easy Pieces",
    provider: "University of Wisconsin",
    desc: "Comprehensive reference covering virtualization, concurrency primitives, and persistent storage mechanics.",
    link: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
  },
  {
    category: "Tools",
    title: "PostgreSQL Official Documentation",
    provider: "PostgreSQL Global Development Group",
    desc: "Canonical manual for MVCC, JSONB indexing, advisory locks, and LISTEN/NOTIFY event streams.",
    link: "https://www.postgresql.org/docs/current/",
  },
  {
    category: "Tools",
    title: "Playwright End-to-End Verification",
    provider: "Microsoft Open Source",
    desc: "Cross-browser deterministic UI testing framework with trace inspection and visual assertions.",
    link: "https://playwright.dev/",
  },
];

export const ONBOARDING_STEPS = [
  { icon: Users, title: "Discovery Brief", desc: "Share your system goals, constraints, and existing stack." },
  { icon: Globe, title: "Architecture Audit", desc: "We map deliverables, milestones, security posture, and timeline." },
  { icon: Cpu, title: "Dedicated Pod", desc: "Engineers and verification tooling integrate with your repository." },
  { icon: Rocket, title: "Production Launch", desc: "Verified releases, test evidence, and clean IP handover." },
];

export const FAQS: FaqItem[] = [
  {
    id: "engagement-models",
    q: "How does NAMA Krityam structure client engagements?",
    a: "We work either in fixed-scope build sprints (4–10 weeks for MVPs, security audits, or AI pipeline builds) or dedicated senior engineering pods for ongoing product and infrastructure delivery. Every engagement starts with a written technical specification and milestone schedule.",
  },
  {
    id: "ip-ownership",
    q: "Do we retain 100% ownership of the source code and architecture?",
    a: "Yes. Every line of application code, infrastructure manifest, prompt template, and design system token created for your project belongs entirely to your organization upon milestone completion.",
  },
  {
    id: "ai-reliability",
    q: "How do you prevent AI agent systems from hallucinating or taking unsafe actions?",
    a: "We isolate reasoning from execution using strict schema validation (Zod/Pydantic), bounded step budgets, per-tool authorization checks, and mandatory human-in-the-loop approval gates for sensitive outbound actions like database mutations, deployments, or customer communications.",
  },
  {
    id: "security-nda",
    q: "Can engagements begin under a mutual NDA and strict repository isolation?",
    a: "Always. We sign mutual NDAs prior to architecture review, enforce least-privilege repository access, never place client secrets or proprietary datasets into unapproved third-party training pipelines, and deliver verifiable audit trails.",
  },
  {
    id: "timelines",
    q: "How quickly can a discovery call convert into active engineering?",
    a: "We typically deliver an initial architecture scope and milestone plan within 3–5 business days of your onboarding brief, with active repository work starting the following week.",
  },
  {
    id: "seo-digital-growth",
    q: "Do you handle technical SEO, AI search optimization (GEO), and lead-generation funnels?",
    a: "Yes. Every web platform we build includes crawlable route pre-rendering, clean canonicals, structured JSON-LD schema (Service, FAQPage, BlogPosting), llms.txt AI search indexing, Core Web Vitals optimization, and optional AI showroom lead-capture workflows.",
  },
];

// Backward-compatible export alias where existing code reads POSTS
export const POSTS = BLOG_POSTS;
