#!/usr/bin/env node
/**
 * Build-Time Technical SEO & AI Search (GEO) Generator for NAMA Krityam
 * Runs automatically after `vite build` to emit:
 *  1. Complete sitemap.xml (all static routes + all /blog/:slug articles)
 *  2. Crawl-friendly robots.txt (Search engines + AI Search bots)
 *  3. llms.txt (AI Search / GEO discovery manifest)
 *  4. Per-route static HTML shells in dist/<route>/index.html with unique
 *     <title>, <meta description>, self-referencing <link rel="canonical">,
 *     OpenGraph/Twitter tags, route JSON-LD, and crawlable <noscript> HTML.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BLOG_POSTS } from "../src/data/blogPosts.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const DIST_DIR = path.join(ROOT, "dist");

const SITE_URL = "https://www.namakrityam.com";
const DEFAULT_IMG = `${SITE_URL}/images/hero-centerpiece.jpg`;
const TODAY = "2026-12-11";

const STATIC_ROUTES = [
  {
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
    ],
    changefreq: "weekly",
    priority: "1.0",
    heading: "Custom Software, AI Development & Technical SEO Studio",
  },
  {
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
    changefreq: "weekly",
    priority: "0.9",
    heading: "Software Development, AI Agents & Technical SEO Services",
  },
  {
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
    changefreq: "monthly",
    priority: "0.9",
    heading: "Internal AI & Engineering Lab Systems",
  },
  {
    path: "/blog",
    title: "Software, AI Development & Technical SEO Blog | NAMA Krityam Journal",
    description:
      "In-depth guides on custom AI agent development, SaaS software architecture, technical SEO & AI search (GEO), digital marketing funnels, and cybersecurity.",
    keywords: [
      "AI development blog",
      "software architecture guides",
      "technical SEO playbook",
      "digital marketing lead generation",
    ],
    changefreq: "weekly",
    priority: "0.9",
    heading: "Engineering & Growth Journal — Software, AI & Technical SEO Playbooks",
  },
  {
    path: "/research",
    title: "Applied AI, Systems & Security Research Lab | NAMA Krityam",
    description:
      "Explore our research methodology across deterministic multi-agent state machines, code-enforced security scope guards, and reliable LLM evaluation gates.",
    keywords: ["applied AI research", "multi-agent systems research", "LLM safety engineering"],
    changefreq: "monthly",
    priority: "0.8",
    heading: "Applied Systems, AI & Security Research Lab",
  },
  {
    path: "/resources",
    title: "Curated Software, AI & Security Engineering Resources | NAMA Krityam",
    description:
      "Reference architectures, OWASP security checklists, PostgreSQL manuals, and AI agent engineering guides used by the NAMA Krityam team.",
    keywords: ["engineering resources", "AI agent architecture references", "OWASP security guides"],
    changefreq: "monthly",
    priority: "0.7",
    heading: "Curated Software, AI & Security Engineering Resources",
  },
  {
    path: "/about",
    title: "About NAMA Krityam — Independent AI, Software & Growth Laboratory",
    description:
      "Meet the engineering studio in Jaipur serving founders worldwide with deterministic software development, applied AI systems, technical SEO, and security.",
    keywords: [
      "NAMA Krityam about",
      "software development company India",
      "Jaipur AI development studio",
    ],
    changefreq: "monthly",
    priority: "0.8",
    heading: "About NAMA Krityam — Independent Engineering & AI Laboratory",
  },
  {
    path: "/onboarding",
    title: "Start a Software, AI or Digital Growth Project | NAMA Krityam Onboarding",
    description:
      "Scope your custom AI agent, SaaS platform, technical SEO overhaul, or security audit in 3 minutes and receive a written architecture & milestone plan.",
    keywords: ["hire software development team", "AI project estimate", "start SaaS project"],
    changefreq: "monthly",
    priority: "0.8",
    heading: "Start a Software, AI or Technical SEO Project",
  },
  {
    path: "/contact",
    title: "Contact NAMA Krityam — Software, AI & Digital Growth Inquiries",
    description:
      "Reach our senior engineers directly via email, WhatsApp, or live showroom advisor to discuss custom software, AI agents, SEO engineering, or audits.",
    keywords: ["contact NAMA Krityam", "software development inquiry", "AI consultation"],
    changefreq: "monthly",
    priority: "0.7",
    heading: "Contact NAMA Krityam",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | NAMA Krityam",
    description: "How NAMA Krityam handles client data, confidentiality, and project privacy.",
    keywords: ["NAMA Krityam privacy policy"],
    changefreq: "yearly",
    priority: "0.3",
    heading: "Privacy Policy",
  },
  {
    path: "/terms",
    title: "Terms of Engagement | NAMA Krityam",
    description: "Engagement terms, IP ownership guarantees, and engineering delivery standards.",
    keywords: ["NAMA Krityam terms of engagement"],
    changefreq: "yearly",
    priority: "0.3",
    heading: "Terms of Engagement",
  },
  {
    path: "/refund",
    title: "Refund & Milestone Policy | NAMA Krityam",
    description: "Transparent milestone billing and refund standards for studio engagements.",
    keywords: ["NAMA Krityam refund policy"],
    changefreq: "yearly",
    priority: "0.3",
    heading: "Refund Policy",
  },
  {
    path: "/legal",
    title: "Legal Notice | NAMA Krityam",
    description: "Corporate legal disclosures and governance policies for NAMA Krityam.",
    keywords: ["NAMA Krityam legal notice"],
    changefreq: "yearly",
    priority: "0.3",
    heading: "Legal Notice",
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function canonicalFor(routePath) {
  if (routePath === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${routePath.replace(/\/+$/, "")}`;
}

function buildSitemapXml() {
  const staticUrls = STATIC_ROUTES.map(
    (r) => `  <url>
    <loc>${canonicalFor(r.path)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
  );

  const blogUrls = BLOG_POSTS.map(
    (post) => `  <url>
    <loc>${canonicalFor(`/blog/${post.slug}`)}</loc>
    <lastmod>${post.isoDate || TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${post.featured ? "0.85" : "0.8"}</priority>
  </url>`,
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticUrls, ...blogUrls].join("\n")}
</urlset>
`;
}

function buildRobotsTxt() {
  return `User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: LinkedInBot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

function buildLlmsTxt() {
  const blogList = BLOG_POSTS.map(
    (p) => `- [${p.title}](${canonicalFor(`/blog/${p.slug}`)}) — ${p.excerpt}`,
  ).join("\n");

  return `# NAMA Krityam

> Independent software development, applied AI agent engineering, digital marketing & technical SEO architecture, and defensive cybersecurity studio (Jaipur, India — Remote Worldwide).

## Core Services
- **Custom Software & SaaS Web Development**: Production React, Next.js, TypeScript, Python/FastAPI, PostgreSQL & MongoDB platforms ([Services](${SITE_URL}/services)).
- **AI Development & Multi-Agent Automation**: Deterministic LangGraph workflows, multi-model Gemini/Claude/OpenAI routing, human approval gates, and interactive AI showroom lead-capture agents.
- **Digital Marketing, Technical SEO & AI Search (GEO)**: Crawlable pre-rendered architecture, JSON-LD schema graphs, Core Web Vitals optimization, topic-cluster content systems, and high-converting inbound funnels.
- **Defensive Cybersecurity & Cloud DevOps**: OWASP ASVS code audits, code-enforced authorization scope guards, Docker container isolation, and CI/CD pipelines.

## Internal Lab Systems
- **AgencyOS**: Multi-agent virtual company orchestration platform ([Products](${SITE_URL}/products)).
- **Veda Design Architecture**: Monochrome gallery-grade design tokens and accessible React primitives.
- **Sentinel Scope Guard**: Cryptographic authorization boundary verification for defensive assessments.
- **Aegis Eval Harness**: Regression and token-cost benchmarking suite for production LLM pipelines.

## Key Pages
- [Home](${SITE_URL}/)
- [Services](${SITE_URL}/services)
- [Lab Systems & Products](${SITE_URL}/products)
- [Engineering & SEO Journal](${SITE_URL}/blog)
- [Start a Project / Onboarding](${SITE_URL}/onboarding)
- [About NAMA Krityam](${SITE_URL}/about)
- [Contact](${SITE_URL}/contact)

## Published Guides & Playbooks
${blogList}

## Contact
- Website: ${SITE_URL}
- Email: namakrityam@gmail.com
- WhatsApp / Phone: +91 73003 00481
`;
}

function injectRouteSeoIntoHtml(baseHtml, { title, description, keywords, canonical, ogType, publishedTime, jsonLd, noscriptHtml }) {
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta name="title" content="[^"]*"\s*\/?>/,
    `<meta name="title" content="${escapeHtml(title)}" />`,
  );
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  );
  html = html.replace(
    /<meta name="keywords" content="[^"]*"\s*\/?>/,
    `<meta name="keywords" content="${escapeHtml(keywords.join(", "))}" />`,
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${escapeHtml(ogType || "website")}" />`,
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  );
  html = html.replace(
    /<meta name="twitter:url" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:url" content="${escapeHtml(canonical)}" />`,
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  );

  const extraHead = [];
  if (publishedTime) {
    extraHead.push(`  <meta property="article:published_time" content="${escapeHtml(publishedTime)}" />`);
  }
  if (jsonLd && jsonLd.length > 0) {
    for (const block of jsonLd) {
      extraHead.push(
        `  <script type="application/ld+json" data-prerendered-jsonld="true">${JSON.stringify(block)}</script>`,
      );
    }
  }
  if (extraHead.length > 0) {
    html = html.replace("</head>", `${extraHead.join("\n")}\n</head>`);
  }

  if (noscriptHtml) {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n  <noscript>${noscriptHtml}</noscript>`,
    );
  }

  return html;
}

function buildBlogNoscriptHtml(post) {
  const sectionsHtml = (post.sections || [])
    .map(
      (s) =>
        `<section><h2>${escapeHtml(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}</section>`,
    )
    .join("");
  const takeawaysHtml =
    post.takeaways && post.takeaways.length > 0
      ? `<ul>${post.takeaways.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>`
      : "";
  const faqsHtml =
    post.faqs && post.faqs.length > 0
      ? `<section><h2>Frequently Asked Questions</h2>${post.faqs
          .map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`)
          .join("")}</section>`
      : "";

  return `<main><article><nav><a href="/">Home</a> / <a href="/blog">Journal</a></nav><h1>${escapeHtml(post.title)}</h1><p>${escapeHtml(post.excerpt)}</p>${takeawaysHtml}${post.content
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("")}${sectionsHtml}${faqsHtml}<p><a href="/services">Explore NAMA Krityam Services</a> · <a href="/onboarding">Start a Project</a></p></article></main>`;
}

function main() {
  const sitemapXml = buildSitemapXml();
  const robotsTxt = buildRobotsTxt();
  const llmsTxt = buildLlmsTxt();

  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), sitemapXml, "utf-8");
  fs.writeFileSync(path.join(PUBLIC_DIR, "robots.txt"), robotsTxt, "utf-8");
  fs.writeFileSync(path.join(PUBLIC_DIR, "llms.txt"), llmsTxt, "utf-8");

  if (!fs.existsSync(path.join(DIST_DIR, "index.html"))) {
    console.log("Updated public/sitemap.xml, robots.txt, and llms.txt (dist/ not built yet).");
    return;
  }

  fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), sitemapXml, "utf-8");
  fs.writeFileSync(path.join(DIST_DIR, "robots.txt"), robotsTxt, "utf-8");
  fs.writeFileSync(path.join(DIST_DIR, "llms.txt"), llmsTxt, "utf-8");

  const baseHtml = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf-8");

  // 1. Pre-render crawlable route HTML shells for all non-root static pages
  for (const route of STATIC_ROUTES) {
    if (route.path === "/") {
      const homeNoscript = `<main><h1>${escapeHtml(route.heading)}</h1><p>${escapeHtml(route.description)}</p><nav><a href="/services">Software, AI &amp; SEO Services</a> · <a href="/products">Lab Systems</a> · <a href="/blog">Engineering &amp; SEO Blog</a> · <a href="/onboarding">Start a Project</a></nav><ul>${BLOG_POSTS.map(
        (p) => `<li><a href="/blog/${p.slug}">${escapeHtml(p.title)}</a></li>`,
      ).join("")}</ul></main>`;
      const updatedHome = baseHtml.includes("<noscript>")
        ? baseHtml
        : baseHtml.replace('<div id="root"></div>', `<div id="root"></div>\n  <noscript>${homeNoscript}</noscript>`);
      fs.writeFileSync(path.join(DIST_DIR, "index.html"), updatedHome, "utf-8");
      continue;
    }

    const outDir = path.join(DIST_DIR, route.path.replace(/^\//, ""));
    fs.mkdirSync(outDir, { recursive: true });

    const navLinks =
      route.path === "/blog"
        ? `<ul>${BLOG_POSTS.map(
            (p) =>
              `<li><a href="/blog/${p.slug}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.excerpt)}</li>`,
          ).join("")}</ul>`
        : `<nav><a href="/">Home</a> · <a href="/services">Services</a> · <a href="/products">Products</a> · <a href="/blog">Blog</a> · <a href="/onboarding">Start a Project</a></nav>`;

    const pageHtml = injectRouteSeoIntoHtml(baseHtml, {
      title: route.title,
      description: route.description,
      keywords: route.keywords,
      canonical: canonicalFor(route.path),
      ogType: "website",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: route.heading,
              item: canonicalFor(route.path),
            },
          ],
        },
      ],
      noscriptHtml: `<main><h1>${escapeHtml(route.heading)}</h1><p>${escapeHtml(route.description)}</p>${navLinks}</main>`,
    });

    fs.writeFileSync(path.join(outDir, "index.html"), pageHtml, "utf-8");
  }

  // 2. Pre-render every individual /blog/:slug article HTML shell with BlogPosting + FAQPage JSON-LD
  for (const post of BLOG_POSTS) {
    const canonical = canonicalFor(`/blog/${post.slug}`);
    const outDir = path.join(DIST_DIR, "blog", post.slug);
    fs.mkdirSync(outDir, { recursive: true });

    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        image: DEFAULT_IMG,
        datePublished: post.isoDate,
        dateModified: post.isoDate,
        articleSection: post.category,
        keywords: post.keywords.join(", "),
        author: { "@type": "Organization", name: post.author, url: SITE_URL },
        publisher: {
          "@type": "Organization",
          name: "NAMA Krityam",
          logo: { "@type": "ImageObject", url: `${SITE_URL}/nk-logo.png` },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: canonical },
        ],
      },
    ];

    if (post.faqs && post.faqs.length > 0) {
      jsonLd.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      });
    }

    const postHtml = injectRouteSeoIntoHtml(baseHtml, {
      title: `${post.title} | NAMA Krityam`,
      description: post.excerpt,
      keywords: post.keywords,
      canonical,
      ogType: "article",
      publishedTime: post.isoDate,
      jsonLd,
      noscriptHtml: buildBlogNoscriptHtml(post),
    });

    fs.writeFileSync(path.join(outDir, "index.html"), postHtml, "utf-8");
  }

  console.log(
    `SEO assets generated: ${STATIC_ROUTES.length} core routes + ${BLOG_POSTS.length} blog articles (sitemap.xml, robots.txt, llms.txt, and static route HTML shells).`,
  );
}

main();
