import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { BLOG_POSTS } from "@/data/blogPosts";
import {
  ROUTE_SEO,
  buildBlogPostingSchema,
  buildOrganizationSchema,
  buildServiceCatalogSchema,
  normalizeCanonicalUrl,
} from "@/lib/seo";

describe("Technical SEO & AI Search (GEO) Architecture", () => {
  it("normalizes canonical URLs cleanly without duplicate trailing slashes", () => {
    expect(normalizeCanonicalUrl("/")).toBe("https://www.namakrityam.com/");
    expect(normalizeCanonicalUrl("/services/")).toBe("https://www.namakrityam.com/services");
    expect(normalizeCanonicalUrl("blog/test-slug/")).toBe(
      "https://www.namakrityam.com/blog/test-slug",
    );
  });

  it("ships rich search-engineered metadata across all blog topic clusters", () => {
    expect(BLOG_POSTS.length).toBeGreaterThanOrEqual(10);

    const categories = new Set(BLOG_POSTS.map((p) => p.category));
    expect(categories.has("AI Architecture")).toBe(true);
    expect(categories.has("Software Development")).toBe(true);
    expect(categories.has("Digital Marketing & SEO")).toBe(true);
    expect(categories.has("Cybersecurity")).toBe(true);

    for (const post of BLOG_POSTS) {
      expect(post.isoDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(post.keywords.length).toBeGreaterThanOrEqual(3);
      expect(post.takeaways.length).toBeGreaterThanOrEqual(2);
      const schema = buildBlogPostingSchema(post);
      expect(schema["@type"]).toBe("BlogPosting");
      expect(schema.headline).toBe(post.title);
    }
  });

  it("emits valid Organization and Service JSON-LD schemas covering software, AI, and SEO", () => {
    const org = buildOrganizationSchema();
    const services = buildServiceCatalogSchema();
    expect(JSON.stringify(org)).toContain("Custom Software Development");
    expect(JSON.stringify(org)).toContain("Digital Marketing & Technical SEO Engineering");
    expect(JSON.stringify(services)).toContain("OfferCatalog");
    expect(ROUTE_SEO["/blog"].title.length).toBeLessThanOrEqual(75);
  });

  it("generates complete sitemap.xml, robots.txt, llms.txt, and per-route pre-rendered HTML shells", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    const distDir = path.resolve(process.cwd(), "dist");

    const sitemap = fs.readFileSync(path.join(publicDir, "sitemap.xml"), "utf-8");
    const robots = fs.readFileSync(path.join(publicDir, "robots.txt"), "utf-8");
    const llms = fs.readFileSync(path.join(publicDir, "llms.txt"), "utf-8");

    for (const post of BLOG_POSTS) {
      expect(sitemap).toContain(`https://www.namakrityam.com/blog/${post.slug}`);
      expect(llms).toContain(`/blog/${post.slug}`);
    }

    expect(robots).toContain("Sitemap: https://www.namakrityam.com/sitemap.xml");
    expect(robots).toContain("OAI-SearchBot");
    expect(robots).toContain("PerplexityBot");

    if (fs.existsSync(path.join(distDir, "index.html"))) {
      const samplePost = BLOG_POSTS[0];
      const postHtmlPath = path.join(distDir, "blog", samplePost.slug, "index.html");
      expect(fs.existsSync(postHtmlPath)).toBe(true);
      const postHtml = fs.readFileSync(postHtmlPath, "utf-8");
      expect(postHtml).toContain(
        `<link rel="canonical" href="https://www.namakrityam.com/blog/${samplePost.slug}" />`,
      );
      expect(postHtml).toContain('property="og:type" content="article"');
      expect(postHtml).toContain('"@type":"BlogPosting"');
      expect(postHtml).toContain("<noscript>");

      const servicesHtmlPath = path.join(distDir, "services", "index.html");
      expect(fs.existsSync(servicesHtmlPath)).toBe(true);
      const servicesHtml = fs.readFileSync(servicesHtmlPath, "utf-8");
      expect(servicesHtml).toContain(
        '<link rel="canonical" href="https://www.namakrityam.com/services" />',
      );
    }
  });
});
