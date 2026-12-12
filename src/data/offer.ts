// Plain-language offer content shared by the Home and Services pages.
// Prices and timelines come from the engagement models the studio already publishes.

export type ScreenKey = "agent" | "saas" | "audit" | "cloud";

export interface Offer {
  slug: "ai" | "web" | "security" | "infra";
  screen: ScreenKey;
  name: string;
  outcome: string;
  forWho: string;
  youGet: string[];
  timeline: string;
  price: string;
}

export const OFFERS: Offer[] = [
  {
    slug: "ai",
    screen: "agent",
    name: "AI agents & automation",
    outcome: "Put repetitive work on autopilot, with a person approving anything that matters.",
    forWho: "Ops, support and sales teams drowning in manual work.",
    youGet: [
      "An agent connected to your tools: email, CRM, Slack, your database",
      "Approval steps before it sends, pays or changes anything",
      "A log of every action the agent took and what it cost",
    ],
    timeline: "4–8 weeks",
    price: "$10k–$25k fixed",
  },
  {
    slug: "web",
    screen: "saas",
    name: "SaaS & web products",
    outcome: "Go from an idea to a product customers can sign up for and pay for.",
    forWho: "Founders launching a first version or rebuilding one that stalled.",
    youGet: [
      "Product design, frontend and backend, built to launch",
      "Accounts, billing and an admin panel your team can run",
      "A fast marketing site that ranks on Google and AI search",
    ],
    timeline: "4–10 weeks",
    price: "$10k–$25k fixed",
  },
  {
    slug: "security",
    screen: "audit",
    name: "Security audits",
    outcome: "Find and fix the holes before a customer, auditor or attacker does.",
    forWho: "SaaS teams heading into enterprise deals or a SOC 2 review.",
    youGet: [
      "A review of your code, APIs, logins and cloud setup",
      "Fixes merged by us, not just a PDF of problems",
      "A plain-English report you can hand to enterprise buyers",
    ],
    timeline: "2–3 weeks",
    price: "From $8k",
  },
  {
    slug: "infra",
    screen: "cloud",
    name: "Cloud & backend",
    outcome: "Keep your product fast and online as more people use it.",
    forWho: "Growing teams fighting slow pages, outages or scary deploys.",
    youGet: [
      "One-click deploys with no downtime",
      "A database tuned for speed, with tested backups",
      "Alerts that reach you before your users notice",
    ],
    timeline: "2–6 weeks",
    price: "Fixed quote after a call",
  },
];

export const FAILURES = [
  {
    problem: "The agency missed the deadline.",
    answer:
      "We agree a fixed scope and price up front, then demo working software every week. You see progress, not status reports.",
  },
  {
    problem: "The AI demo broke with real users.",
    answer:
      "Our agents are tested against your real data, stay inside strict limits, and ask a person before doing anything risky.",
  },
  {
    problem: "Nobody can maintain the code.",
    answer:
      "The repository is yours from day one, with tests and documentation, so any good engineer can pick it up after us.",
  },
];

export const PROCESS = [
  {
    when: "Day 1",
    title: "Tell us what you need",
    text: "Send a short brief. A senior engineer reads it and you talk for 30 minutes, under NDA.",
  },
  {
    when: "Within 5 days",
    title: "Get a fixed plan and price",
    text: "Milestones, timeline and cost in writing. No hourly billing, no surprises later.",
  },
  {
    when: "Weeks 1–8",
    title: "Watch it get built",
    text: "A live demo every week on a link you can click. Change priorities between milestones.",
  },
  {
    when: "Launch",
    title: "Go live and own it",
    text: "We deploy and hand over the code, docs and tests. Stay on with a monthly team if you want.",
  },
];

export const PLANS = [
  {
    id: "audit",
    name: "Audit",
    tagline: "Know exactly where you stand.",
    price: "From $8k",
    timeline: "2–3 weeks",
    bestFor: "Before a launch, a funding round or an enterprise security review.",
    includes: [
      "Code, API, login and cloud review",
      "Written risk list, ranked by impact",
      "Critical fixes merged by us",
      "Walkthrough with your team",
    ],
    cta: "Book an audit",
    service: "security",
  },
  {
    id: "sprint",
    name: "Build sprint",
    tagline: "Ship a complete product or feature.",
    price: "$10k–$25k",
    timeline: "4–8 weeks",
    bestFor: "A first version, an AI workflow, or a big feature you need live.",
    includes: [
      "Fixed scope, milestones and price",
      "Weekly demos on a live link",
      "Tests, deploy pipeline and docs",
      "All code and IP transferred to you",
    ],
    cta: "Plan a build sprint",
    service: "ai",
    featured: true,
  },
  {
    id: "team",
    name: "Monthly team",
    tagline: "Senior engineers on your roadmap.",
    price: "From $25k",
    timeline: "Per month, cancel anytime",
    bestFor: "Funded teams who need to move faster than hiring allows.",
    includes: [
      "Engineers working in your Slack and repo",
      "Frontend, backend, AI and security",
      "Ongoing hardening and speed work",
      "Cancel any month, no lock-in",
    ],
    cta: "Talk about a team",
    service: "web",
  },
];

export const ALWAYS_INCLUDED = [
  "Mutual NDA before we see anything",
  "You own 100% of the code and IP",
  "Fixed price for fixed scope",
  "A senior engineer on every project",
];

export const HOME_FAQS = [
  {
    id: "cost",
    q: "How much does a project cost?",
    a: "Audits start at $8k. Most products and AI builds land between $10k and $25k for a 4–8 week sprint. You get a fixed price in writing before any work starts.",
  },
  {
    id: "ownership",
    q: "Who owns the code?",
    a: "You do. The repository lives in your account, and every line of code, design file and document belongs to your company.",
  },
  {
    id: "speed",
    q: "How fast can you start?",
    a: "You get a written plan and price within 3–5 business days of your brief. Building usually starts the week after you approve it.",
  },
  {
    id: "ai-safety",
    q: "How do you stop AI agents from making mistakes?",
    a: "Every agent works inside strict rules, checks its output against a schema, and asks a person to approve sensitive actions like sending emails, spending money or changing data.",
  },
  {
    id: "timezone",
    q: "You're in India. How does working together feel?",
    a: "We work 09:30–19:00 IST, which overlaps with Europe's morning. For US teams we hold calls early in your morning, and you wake up to the day's progress. We reply within 24 hours and demo every week.",
  },
];
