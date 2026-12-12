export type BlogVisualKey =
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

export type BlogCategory =
  | "AI Architecture"
  | "Software Development"
  | "Digital Marketing & SEO"
  | "Cybersecurity"
  | "Engineering"
  | "Infrastructure";

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  featured: boolean;
  category: BlogCategory;
  title: string;
  time: string;
  date: string;
  isoDate: string;
  author: string;
  excerpt: string;
  keywords: string[];
  takeaways: string[];
  content: string[];
  sections?: BlogSection[];
  faqs?: BlogFaq[];
  relatedServiceSlug?: "ai" | "security" | "web" | "infra";
  visualKey: BlogVisualKey;
}

export const BLOG_CATEGORIES = [
  "All",
  "AI Architecture",
  "Software Development",
  "Digital Marketing & SEO",
  "Cybersecurity",
  "Engineering",
  "Infrastructure",
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "custom-ai-agent-development-cost-architecture-guide",
    featured: true,
    category: "AI Architecture",
    title: "Custom AI Agent Development Guide: Architecture, Cost & Production Playbook",
    time: "8 min read",
    date: "Dec 2026",
    isoDate: "2026-12-10",
    author: "NAMA Krityam Systems Lab",
    excerpt:
      "A practical engineering breakdown for founders and CTOs evaluating custom AI development: LangGraph state machines, multi-model routing, human approval gates, and real API cost math.",
    keywords: [
      "AI development company",
      "custom AI agent development",
      "AI workflow automation",
      "LangGraph production architecture",
      "AI chatbot for lead capture",
      "enterprise AI development cost",
    ],
    takeaways: [
      "Separate LLM reasoning from database state transitions using explicit finite state machines and durable checkpoints.",
      "Route routine classification and showroom chat to fast Flash-tier models while reserving frontier models for complex synthesis.",
      "Gate every outbound action (emails, CRM writes, code deploys) behind human-in-the-loop approval checkpoints.",
      "Expect $10k–$25k for a focused production AI workflow sprint (4–6 weeks) and pennies per conversation in steady-state API cost.",
    ],
    visualKey: "agencyos",
    relatedServiceSlug: "ai",
    content: [
      "Most businesses searching for AI development do not need another generic wrapper chatbot—they need deterministic AI agents that connect to real databases, execute multi-step workflows, and convert visitors or automate internal operations without hallucinating.",
    ],
    sections: [
      {
        id: "why-ai-prototypes-fail",
        heading: "Why Demo AI Chatbots Fail in Real Business Production",
        paragraphs: [
          "Off-the-shelf prompt wrappers break down as soon as a real customer asks a multi-part question, an external webhook times out, or an agent needs to update CRM records safely. Without schema validation and checkpointing, errors fail silently and teams lose trust in automation.",
          "Production AI development treats the language model as one bounded reasoning component inside a strict software architecture. Every tool call is validated with Zod or Pydantic schemas, logged with token cost accounting, and executed inside predictable retry policies.",
        ],
      },
      {
        id: "production-ai-architecture",
        heading: "The 4-Layer Architecture Behind Reliable AI Agents",
        paragraphs: [
          "At NAMA Krityam, production multi-agent systems follow four clean boundaries: (1) a persistent database state layer (PostgreSQL 16 or MongoDB Atlas) holding tasks, conversation history, and lead records; (2) an orchestration graph (such as LangGraph) enforcing legal state transitions and parallel execution; (3) a typed tool registry with role-based permissions and human approval gates; and (4) a provider-agnostic LLM router across Google Gemini, Anthropic Claude, and OpenAI.",
          "This design ensures you are never locked into a single model vendor—switching from Gemini 2.5 Flash to Gemini 3.8 Flash or Claude takes a single configuration change while keeping audit trails intact.",
        ],
      },
      {
        id: "real-ai-development-cost",
        heading: "Realistic AI Development Budgets & Monthly API Unit Economics",
        paragraphs: [
          "For startups and mid-market teams, a focused production AI agent—such as an interactive website sales concierge, automated customer triage desk, or internal research pipeline—typically ships in 4 to 8 weeks ($10k–$25k depending on third-party integrations).",
          "In live operation, smart engineering keeps ongoing token bills tiny: rendering static triggers client-side, caching system prompts, and capping thinking budgets keeps a full 8-turn sales or support conversation around $0.015–$0.04 on modern Flash-tier models.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does custom AI agent development take?",
        a: "A production-ready single-workflow AI agent or showroom lead-capture assistant typically launches in 3 to 5 weeks, while a multi-department orchestration platform takes 6 to 10 weeks.",
      },
      {
        q: "Can our AI agents work with our existing CRM, WhatsApp, or PostgreSQL database?",
        a: "Yes. Every tool is built against your existing REST/GraphQL APIs, PostgreSQL or MongoDB databases, n8n workflows, and WhatsApp or email channels with strict permission checks.",
      },
    ],
  },
  {
    slug: "technical-seo-and-ai-search-geo-playbook-for-businesses",
    featured: true,
    category: "Digital Marketing & SEO",
    title: "Technical SEO & AI Search (GEO) Playbook: Ranking High on Google & ChatGPT",
    time: "7 min read",
    date: "Dec 2026",
    isoDate: "2026-12-09",
    author: "NAMA Krityam Growth Engineering",
    excerpt:
      "Modern digital marketing requires engineering-grade SEO. Learn how crawlable route pre-rendering, JSON-LD schema graphs, Core Web Vitals, and llms.txt drive compounding organic traffic.",
    keywords: [
      "digital marketing services",
      "technical SEO engineering",
      "AI search optimization GEO",
      "how to rank website on Google",
      "React SPA SEO guide",
      "B2B SEO strategy 2026",
    ],
    takeaways: [
      "Single-page JavaScript apps lose rankings when every route shares one duplicate canonical tag and empty initial HTML.",
      "Pre-rendering unique per-route meta tags, canonicals, JSON-LD schema, and crawlable semantic HTML fixes indexing for Google and social previews.",
      "Publishing an llms.txt file alongside structured FAQPage and BlogPosting schema increases citations in ChatGPT Search, Perplexity, and Google AI Overviews.",
      "Pair high-intent topic-cluster blog articles with internal links to service pages so informational searches convert directly into qualified leads.",
    ],
    visualKey: "web",
    relatedServiceSlug: "web",
    content: [
      "Traditional digital marketing agencies often treat SEO as a copywriting checklist while ignoring the underlying web architecture. Yet Google Search and AI answer engines evaluate your site's DOM structure, Core Web Vitals, canonical integrity, and structured data before your copy ever competes for page one.",
    ],
    sections: [
      {
        id: "fixing-spa-crawlability",
        heading: "Why Beautiful Websites Fail to Rank (and How Engineering Fixes It)",
        paragraphs: [
          "Many React and Vite websites ship a single index.html file pointing every route's canonical link back to the homepage, and wrap article cards inside JavaScript onClick buttons instead of semantic anchor links. Search crawlers treat those pages as duplicates or never discover deeper blog posts.",
          "By replacing button navigation with real semantic links, generating per-route static HTML shells with self-referencing canonicals, and auto-generating sitemap.xml on every production build, every service page and blog article becomes instantly indexable.",
        ],
      },
      {
        id: "structured-data-and-geo",
        heading: "Winning Rich Results & AI Citations With JSON-LD and llms.txt",
        paragraphs: [
          "Search engines and generative AI platforms rely on machine-readable context to verify authority. Implementing connected JSON-LD graphs—Organization, WebSite SearchAction, Service OfferCatalog, BlogPosting, BreadcrumbList, and FAQPage—gives Google exact answers for featured snippets and People Also Ask boxes.",
          "Adding a clean llms.txt discovery manifest at your root domain gives AI crawlers (OAI-SearchBot, PerplexityBot, ClaudeBot) a concise, authoritative map of your software development, AI, and digital growth services.",
        ],
      },
      {
        id: "topic-cluster-content-strategy",
        heading: "Turning Organic Search Visitors Into Booked Sales Calls",
        paragraphs: [
          "High-ranking blog posts should map directly to buyer intent across three layers: educational guides that capture early research traffic, comparison and cost breakdowns that attract active buyers, and contextual calls-to-action that hand readers directly to an interactive advisor or project scoping brief.",
        ],
      },
    ],
    faqs: [
      {
        q: "How is technical SEO different from standard digital marketing?",
        a: "Technical SEO solves crawlability, Core Web Vitals, structured JSON-LD data, internal link equity, and AI search discoverability directly in your codebase—creating a foundation that multiplies every content and paid campaign.",
      },
      {
        q: "How long does it take to see search ranking improvements?",
        a: "Technical fixes (canonicals, sitemaps, pre-rendered routes, schema) are typically re-indexed by Google within 1 to 3 weeks, while high-intent topic cluster articles compound organic leads over 60 to 120 days.",
      },
    ],
  },
  {
    slug: "custom-software-development-architecture-guide-startups",
    featured: true,
    category: "Software Development",
    title: "Custom Software & SaaS Development Guide: Tech Stack, Timelines & Architecture",
    time: "7 min read",
    date: "Dec 2026",
    isoDate: "2026-12-08",
    author: "NAMA Krityam Web Group",
    excerpt:
      "How founders ship scalable custom web applications and B2B SaaS products without technical debt: choosing React, Next.js, TypeScript, PostgreSQL, and predictable sprint milestones.",
    keywords: [
      "custom software development",
      "SaaS development company",
      "full-stack web application development",
      "React Next.js TypeScript agency",
      "software development timeline and cost",
    ],
    takeaways: [
      "Choose boring, proven core infrastructure (TypeScript, React/Next.js, PostgreSQL or MongoDB, Docker) so any senior engineer can maintain it.",
      "Define domain schemas, API contracts, and RBAC security boundaries before writing UI components.",
      "Ship in verified vertical milestones with automated Vitest and Playwright coverage rather than fragile big-bang launches.",
    ],
    visualKey: "design-system",
    relatedServiceSlug: "web",
    content: [
      "Hiring a software development partner is one of the highest-leverage decisions a founder makes. Poor architecture slows feature delivery within months, whereas clean modular engineering turns your platform into a compounding business asset.",
    ],
    sections: [
      {
        id: "modern-saas-stack",
        heading: "Choosing a Production Stack That Scales Without Rewrites",
        paragraphs: [
          "Startups often lose quarters chasing hype frameworks or patching brittle no-code workarounds. A strict TypeScript frontend (React 18 / Next.js + Tailwind CSS) paired with a typed API layer (Node.js or Python FastAPI) and PostgreSQL 16 covers 95% of B2B SaaS, marketplace, and internal operations requirements cleanly.",
          "Designing with clean module boundaries and reusable component tokens ensures your marketing pages, customer dashboards, and admin consoles share identical visual precision and WCAG AA accessibility.",
        ],
      },
      {
        id: "milestones-and-ip",
        heading: "Predictable Sprint Delivery & 100% Client IP Ownership",
        paragraphs: [
          "Every custom software engagement should begin with a written technical blueprint covering data models, third-party integrations, security posture, and weekly demo checkpoints. At NAMA Krityam, clients receive full repository ownership, CI/CD automation, and clean documentation from commit one.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should we build an MVP with custom software or no-code tools?",
        a: "No-code works for quick validation surveys, but if your product involves proprietary AI workflows, role-based customer data, custom billing, or SEO-critical performance, starting on a clean TypeScript codebase avoids an expensive rebuild 6 months later.",
      },
    ],
  },
  {
    slug: "digital-marketing-conversion-funnels-ai-lead-capture",
    featured: false,
    category: "Digital Marketing & SEO",
    title: "High-Converting Digital Marketing Funnels: Pairing SEO With AI Lead Capture",
    time: "6 min read",
    date: "Dec 2026",
    isoDate: "2026-12-06",
    author: "NAMA Krityam Growth Engineering",
    excerpt:
      "Traffic without conversion wastes ad spend and SEO effort. Discover how interactive AI showroom advisors guide visitors across pages and capture 3x more qualified phone & email leads.",
    keywords: [
      "digital marketing funnel automation",
      "lead generation website optimization",
      "conversion rate optimization CRO",
      "AI sales agent for websites",
      "B2B digital marketing agency",
    ],
    takeaways: [
      "Static Contact Us forms lose over 95% of first-time website visitors who have unanswered questions about timeline or fit.",
      "Interactive showroom AI advisors engage visitors contextually based on scroll position and guide them directly to relevant services.",
      "Progressive lead capture—asking for email and WhatsApp only after delivering real architectural guidance—dramatically lifts lead quality.",
    ],
    visualKey: "journal",
    relatedServiceSlug: "ai",
    content: [
      "Businesses invest heavily in SEO, Google Ads, and LinkedIn campaigns only to drop high-intent buyers onto static landing pages with a generic contact form. Closing the conversion gap is where software engineering and digital marketing intersect.",
    ],
    sections: [
      {
        id: "showroom-conversion-model",
        heading: "Replacing Passive Forms With Guided Showroom Conversations",
        paragraphs: [
          "Think of what happens in a physical flagship showroom: a specialist notices what you are inspecting, walks you directly to the right product, answers tough questions honestly, and schedules a follow-up before you leave.",
          "Modern agentic web experiences bring that exact dynamic online. By combining behavioral page awareness with live UI scrolling, card spotlighting, and instant WhatsApp or CRM handoff, your website actively qualifies visitors 24/7.",
        ],
      },
      {
        id: "measuring-real-roi",
        heading: "Tracking Real Lead Attribution From Search Query to Closed Deal",
        paragraphs: [
          "Every captured conversation logs the landing page, sections viewed, service interest, and contact details directly into your lead pipeline—giving marketing and sales teams clear visibility into which blog articles and keywords produce real revenue.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does an AI lead capture widget slow down Core Web Vitals or hurt SEO?",
        a: "No, when built as a lightweight React component with lazy-loaded interactions and server-side API calls, it adds zero layout shift (CLS) and zero blocking impact on Largest Contentful Paint (LCP).",
      },
    ],
  },
  {
    slug: "deterministic-orchestration-for-production-ai-agents",
    featured: false,
    category: "AI Architecture",
    title: "Why Production AI Agents Need Explicit State Machines",
    time: "6 min read",
    date: "Nov 2026",
    isoDate: "2026-11-18",
    author: "NAMA Krityam Systems Lab",
    excerpt:
      "Unconstrained prompt loops fail silently in production. Wrapping LLM reasoning inside transactional state transitions makes multi-agent execution auditable and recoverable.",
    keywords: [
      "production AI agents",
      "deterministic AI orchestration",
      "AI state machine architecture",
      "human-in-the-loop AI approvals",
    ],
    takeaways: [
      "Unbounded prompt while-loops fail silently when external APIs time out or return malformed payloads.",
      "Explicit state transitions (QUEUED -> READY -> RUNNING -> WAITING_APPROVAL -> COMPLETED) make multi-agent runs inspectable and recoverable.",
      "Durable Postgres checkpoints allow process restarts without losing in-flight approvals or tool history.",
    ],
    visualKey: "ai",
    relatedServiceSlug: "ai",
    content: [
      "Early agent prototypes rely on open-ended while-loops that mix planning, tool execution, and state mutation inside a single text stream. When an external API times out or an agent misinterprets an intermediate result, teams have no deterministic checkpoint to inspect or resume from.",
      "At NAMA Krityam, we separate cognitive reasoning from state persistence. Every task moves through an explicit finite state machine (QUEUED -> READY -> RUNNING -> WAITING_APPROVAL -> COMPLETED) backed by PostgreSQL transactions.",
      "Whenever a model requests an outbound side effect—sending a client update, merging a pull request, or running an active scan—execution pauses at a durable interrupt checkpoint until a human operator inspects the structured diff and approves it.",
      "The payoff is operational clarity: engineers get replayable run timelines, per-step token accounting, and automatic recovery across process restarts without sacrificing model flexibility.",
    ],
  },
  {
    slug: "code-enforced-scope-guards-for-automated-security",
    featured: false,
    category: "Cybersecurity",
    title: "Enforcing Security Scope in Code, Not System Prompts",
    time: "5 min read",
    date: "Oct 2026",
    isoDate: "2026-10-22",
    author: "NAMA Krityam Security",
    excerpt:
      "Prompt instructions alone cannot be trusted to constrain autonomous tools. Learn how mandatory SecurityScope wrappers keep defensive tooling strictly inside authorized targets.",
    keywords: [
      "AI cybersecurity audit",
      "prompt injection defense",
      "OWASP ASVS compliance",
      "defensive security engineering",
    ],
    takeaways: [
      "System prompts cannot reliably defend against untrusted content or indirect prompt injection.",
      "Authorization boundaries must be enforced in deterministic code wrappers outside the LLM.",
      "Every permitted tool invocation should write to an append-only audit ledger for compliance review.",
    ],
    visualKey: "security",
    relatedServiceSlug: "security",
    content: [
      "Telling an AI agent 'only inspect authorized domains' inside a markdown prompt creates a false sense of security. Untrusted web content, repository READMEs, and tool outputs can inject conflicting instructions that override soft prompt boundaries.",
      "Security boundaries must live in deterministic application code outside the language model's control. Before any assessment task starts, our runtime requires a signed SecurityScope manifest listing exact targets, allowed non-destructive methods, exclusions, and time windows.",
      "Every network and filesystem tool passes through a validation wrapper that rejects out-of-scope hostnames, blocks credential-brute-forcing calls outright, and appends every permitted action to an immutable audit log.",
    ],
  },
  {
    slug: "eliminating-fake-state-in-realtime-engineering-uis",
    featured: false,
    category: "Engineering",
    title: "Zero-Simulation Interfaces: Binding Product UI Directly to Execution",
    time: "4 min read",
    date: "Sep 2026",
    isoDate: "2026-09-14",
    author: "NAMA Krityam Web Group",
    excerpt:
      "Progress bars that animate blindly erode operator trust. Replacing optimistic guesses with Postgres LISTEN/NOTIFY streams delivers honest, low-latency feedback.",
    keywords: [
      "real-time web dashboards",
      "Server-Sent Events SSE",
      "PostgreSQL LISTEN NOTIFY",
      "SaaS UI engineering",
    ],
    takeaways: [
      "Fake progress timers destroy user confidence whenever background queues stall.",
      "Bridging PostgreSQL LISTEN/NOTIFY to Server-Sent Events streams real worker transitions in milliseconds.",
      "Honest empty and error states cut operational debugging time dramatically.",
    ],
    visualKey: "web",
    relatedServiceSlug: "web",
    content: [
      "Many modern dashboards rely on arbitrary timers to simulate work while a background job executes blindly. When something stalls, the UI displays 95% complete indefinitely.",
      "In our product engineering practice, every badge, queue counter, and activity timeline must trace back to a persisted database event. Using PostgreSQL LISTEN/NOTIFY bridged to Server-Sent Events (SSE), UI views update within milliseconds of actual worker transitions.",
      "Equally important is designing honest empty and failure states: when an API key is absent or a dependency fails, surfacing exact remediation context immediately saves hours of blind debugging.",
    ],
  },
  {
    slug: "strict-typescript-boundaries-in-monorepos",
    featured: false,
    category: "Engineering",
    title: "Architectural Dependency Rules That Scale With Your Team",
    time: "5 min read",
    date: "Aug 2026",
    isoDate: "2026-08-19",
    author: "NAMA Krityam Engineering",
    excerpt:
      "How unidirectional package boundaries and automated AST checks prevent circular imports before they stall feature velocity.",
    keywords: [
      "TypeScript monorepo architecture",
      "pnpm workspaces best practices",
      "software architecture scalability",
    ],
    takeaways: [
      "Unidirectional package imports prevent framework churn from leaking into core domain logic.",
      "Automated ESLint cycle detection catches architectural regressions in CI before merge.",
    ],
    visualKey: "design-system",
    relatedServiceSlug: "web",
    content: [
      "Speed early in a codebase's life often degrades within six months because domain logic, HTTP handlers, and UI state become tightly entangled.",
      "Enforcing clean dependency rules via TypeScript project references and ESLint boundary plugins keeps core domain logic isolated from framework churn, making upgrades and testing straightforward.",
    ],
  },
  {
    slug: "isolated-docker-workspaces-for-ai-code-generation",
    featured: false,
    category: "Infrastructure",
    title: "Sandboxing Coding Agents With Ephemeral Containers",
    time: "7 min read",
    date: "Jul 2026",
    isoDate: "2026-07-11",
    author: "NAMA Krityam Platform",
    excerpt:
      "Running agent-authored tests directly on a shared host risks filesystem corruption and secret leakage. Here is our pattern for single-task container isolation.",
    keywords: [
      "Docker container sandboxing",
      "AI coding agent infrastructure",
      "DevOps security best practices",
    ],
    takeaways: [
      "Never run AI-generated build or test commands directly on a shared production host.",
      "Provision single-task ephemeral containers with CPU, memory, and network egress limits.",
    ],
    visualKey: "infra",
    relatedServiceSlug: "infra",
    content: [
      "Autonomous engineering workflows frequently install packages, build artifacts, and run test suites. Executing untrusted or experimental generated commands on a host machine violates basic operational hygiene.",
      "By provisioning an ephemeral workspace container per task—mounted strictly to a cloned feature branch with CPU, memory, and egress caps—test failures and rogue scripts stay completely contained and disappear upon teardown.",
    ],
  },
  {
    slug: "cost-observability-for-multi-model-pipelines",
    featured: false,
    category: "AI Architecture",
    title: "Token & Latency Budgeting Across Heterogeneous LLM Providers",
    time: "4 min read",
    date: "Jun 2026",
    isoDate: "2026-06-15",
    author: "NAMA Krityam Systems Lab",
    excerpt:
      "How routing routine classification to compact models while reserving frontier reasoning for complex synthesis keeps AI unit economics predictable.",
    keywords: [
      "LLM cost optimization",
      "multi-model AI routing",
      "Gemini Claude OpenAI architecture",
    ],
    takeaways: [
      "Tiered model routing slashes LLM API bills by 60–80% without sacrificing answer quality.",
      "Per-call token accounting and budget hard-stops prevent runaway production cloud spend.",
    ],
    visualKey: "agencyos",
    relatedServiceSlug: "ai",
    content: [
      "Blindly sending every background task to the largest available reasoning model multiplies cloud spend without improving accuracy on structured extraction or routing.",
      "A unified provider adapter with explicit pricing tables, per-department caps, and automatic hard-stop alerts lets engineering leaders scale AI features with predictable monthly budgets.",
    ],
  },
];
