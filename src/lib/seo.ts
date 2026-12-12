import type { BlogPost } from "@/data/blogPosts";

export const SEO_SITE_URL = "https://www.namakrityam.com";
export const SEO_BRAND_NAME = "NAMA Krityam";
export const SEO_DEFAULT_IMAGE = `${SEO_SITE_URL}/images/hero-centerpiece.jpg`;

export interface PageSeoConfig {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  ogType?: "website" | "article";
  robots?: string;
  publishedTime?: string;
  articleSection?: string;
  jsonLd?: Record<string, unknown>[];
}

export function normalizeCanonicalUrl(routePath: string): string {
  const cleaned = routePath.startsWith("/") ? routePath : `/${routePath}`;
  if (cleaned === "/") return `${SEO_SITE_URL}/`;
  return `${SEO_SITE_URL}${cleaned.replace(/\/+$/, "")}`;
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SEO_SITE_URL}/#organization`,
    name: SEO_BRAND_NAME,
    alternateName: "NAMA Krityam Laboratory",
    url: SEO_SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SEO_SITE_URL}/nk-logo.png`,
    },
    image: SEO_DEFAULT_IMAGE,
    description:
      "Software development, custom AI agent engineering, digital marketing & technical SEO architecture, and defensive cybersecurity studio.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      addressCountry: "IN",
    },
    areaServed: "Worldwide",
    knowsAbout: [
      "Custom Software Development",
      "AI Development & Multi-Agent Systems",
      "Digital Marketing & Technical SEO Engineering",
      "AI Search Optimization (GEO)",
      "SaaS Web Application Development",
      "Conversion Rate Optimization & AI Lead Capture",
      "Defensive Cybersecurity & Code Audits",
      "Cloud & Backend Infrastructure",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "namakrityam@gmail.com",
      telephone: "+91-73003-00481",
      contactType: "sales and technical inquiries",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SEO_SITE_URL}/#website`,
    url: SEO_SITE_URL,
    name: SEO_BRAND_NAME,
    publisher: { "@id": `${SEO_SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SEO_SITE_URL}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildServiceCatalogSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Software Development, AI Development & Technical SEO Growth Engineering",
    provider: { "@id": `${SEO_SITE_URL}/#organization` },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "NAMA Krityam Engineering & Digital Growth Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Development & Autonomous Agent Systems",
            description:
              "Production multi-agent workflows, LangGraph orchestration, AI lead-capture advisors, and LLM cost controls.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Software & SaaS Web Development",
            description:
              "Full-stack React, Next.js, TypeScript, Python, and PostgreSQL web platforms engineered for speed and scale.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Digital Marketing, Technical SEO & AI Search (GEO) Engineering",
            description:
              "Crawlable architecture, JSON-LD schema graphs, Core Web Vitals optimization, high-intent topic clusters, and automated lead conversion funnels.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cybersecurity Audits & Cloud Infrastructure",
            description:
              "OWASP ASVS code audits, API hardening, Docker container isolation, and zero-downtime CI/CD pipelines.",
          },
        },
      ],
    },
  };
}

export function buildFaqSchema(items: Array<{ q: string; a: string }>): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  crumbs: Array<{ name: string; path: string }>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: c.name,
      item: normalizeCanonicalUrl(c.path),
    })),
  };
}

export function buildBlogPostingSchema(post: BlogPost): Record<string, unknown> {
  const fullText = [
    ...post.content,
    ...(post.sections?.flatMap((s) => [s.heading, ...s.paragraphs]) || []),
  ].join(" ");
  const wordCount = fullText.split(/\s+/).filter(Boolean).length;
  const canonicalUrl = normalizeCanonicalUrl(`/blog/${post.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: SEO_DEFAULT_IMAGE,
    datePublished: post.isoDate,
    dateModified: post.isoDate,
    articleSection: post.category,
    keywords: post.keywords.join(", "),
    wordCount,
    author: {
      "@type": "Organization",
      name: post.author,
      url: SEO_SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SEO_BRAND_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SEO_SITE_URL}/nk-logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };
}

export const ROUTE_SEO: Record<string, PageSeoConfig> = {
  "/": {
    path: "/",
    title: "NAMA Krityam — Custom Software, AI Development & Technical SEO Studio",
    description:
      "NAMA Krityam builds production AI agents, custom SaaS web software, technical SEO & digital growth funnels, and security-hardened cloud platforms.",
    keywords: [
      "software development company",
      "AI development studio",
      "custom AI agents",
      "digital marketing and technical SEO",
      "SaaS web development",
      "cybersecurity audits",
      "NAMA Krityam",
    ],
  },
  "/services": {
    path: "/services",
    title: "Software Development, AI Agents & Technical SEO Services | NAMA Krityam",
    description:
      "Productized custom software development, LangGraph AI automation, digital marketing & technical SEO architecture, cybersecurity audits, and cloud DevOps.",
    keywords: [
      "custom software development services",
      "AI agent development services",
      "technical SEO & digital marketing engineering",
      "SaaS MVP development",
      "cybersecurity code audit",
    ],
  },
  "/products": {
    path: "/products",
    title: "Internal AI & Engineering Lab Systems — AgencyOS & Sentinel | NAMA Krityam",
    description:
      "Explore internal platforms built at NAMA Krityam: AgencyOS multi-agent runtime, Veda Design Architecture, Sentinel Scope Guard, and Aegis Eval Harness.",
    keywords: [
      "AgencyOS multi-agent platform",
      "AI orchestration software",
      "Sentinel Scope Guard",
      "LLM evaluation harness",
    ],
  },
  "/blog": {
    path: "/blog",
    title: "Software, AI Development & Technical SEO Blog | NAMA Krityam Journal",
    description:
      "In-depth guides on custom AI agent development, SaaS software architecture, technical SEO & AI search (GEO), digital marketing funnels, and cybersecurity.",
    keywords: [
      "AI development blog",
      "software architecture guides",
      "technical SEO playbook",
      "digital marketing lead generation",
      "LangGraph engineering articles",
    ],
  },
  "/research": {
    path: "/research",
    title: "Applied AI, Systems & Security Research Lab | NAMA Krityam",
    description:
      "Explore our research methodology across deterministic multi-agent state machines, code-enforced security scope guards, and reliable LLM evaluation gates.",
    keywords: ["applied AI research", "multi-agent systems research", "LLM safety engineering"],
  },
  "/resources": {
    path: "/resources",
    title: "Curated Software, AI & Security Engineering Resources | NAMA Krityam",
    description:
      "Reference architectures, OWASP security checklists, PostgreSQL manuals, and AI agent engineering guides used by the NAMA Krityam team.",
    keywords: ["engineering resources", "AI agent architecture references", "OWASP security guides"],
  },
  "/about": {
    path: "/about",
    title: "About NAMA Krityam — Independent AI, Software & Growth Laboratory",
    description:
      "Meet the engineering studio in Jaipur serving founders worldwide with deterministic software development, applied AI systems, technical SEO, and security.",
    keywords: [
      "NAMA Krityam about",
      "software development company India",
      "Jaipur AI development studio",
      "remote engineering lab",
    ],
  },
  "/onboarding": {
    path: "/onboarding",
    title: "Start a Software, AI or Digital Growth Project | NAMA Krityam Onboarding",
    description:
      "Scope your custom AI agent, SaaS platform, technical SEO overhaul, or security audit in 3 minutes and receive a written architecture & milestone plan.",
    keywords: ["hire software development team", "AI project estimate", "start SaaS project"],
  },
  "/contact": {
    path: "/contact",
    title: "Contact NAMA Krityam — Software, AI & Digital Growth Inquiries",
    description:
      "Reach our senior engineers directly via email, WhatsApp, or live showroom advisor to discuss custom software, AI agents, SEO engineering, or audits.",
    keywords: ["contact NAMA Krityam", "software development inquiry", "AI consultation"],
  },
  "/privacy": {
    path: "/privacy",
    title: "Privacy Policy | NAMA Krityam",
    description: "How NAMA Krityam handles client data, confidentiality, and project privacy.",
    keywords: ["NAMA Krityam privacy policy"],
  },
  "/terms": {
    path: "/terms",
    title: "Terms of Engagement | NAMA Krityam",
    description: "Engagement terms, IP ownership guarantees, and engineering delivery standards.",
    keywords: ["NAMA Krityam terms of engagement"],
  },
  "/refund": {
    path: "/refund",
    title: "Refund & Milestone Policy | NAMA Krityam",
    description: "Transparent milestone billing and refund standards for studio engagements.",
    keywords: ["NAMA Krityam refund policy"],
  },
  "/legal": {
    path: "/legal",
    title: "Legal Notice | NAMA Krityam",
    description: "Corporate legal disclosures and governance policies for NAMA Krityam.",
    keywords: ["NAMA Krityam legal notice"],
  },
};
