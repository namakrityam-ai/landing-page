import { describe, it, expect, vi, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  BLOG_POSTS,
  FAQS,
  PRODUCTS,
  SERVICES,
  SITE_CONFIG,
} from "@/utils/constants";
import {
  buildWhatsAppUrl,
  formatProposalSummary,
  submitContact,
  submitProposal,
} from "@/lib/submissions";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("NAMA Krityam site configuration & data integrity", () => {
  it("uses canonical www.namakrityam.com domain and normalized WhatsApp digits", () => {
    expect(SITE_CONFIG.url).toBe("https://www.namakrityam.com");
    expect(SITE_CONFIG.whatsappNumber).toMatch(/^\d{10,15}$/);
    expect(SITE_CONFIG.email).toContain("@");
  });

  it("contains zero external Unsplash hotlinks or fake placeholder product domains", () => {
    const serialized = JSON.stringify({ BLOG_POSTS, PRODUCTS, SERVICES, FAQS });
    expect(serialized).not.toContain("unsplash.com");
    expect(serialized).not.toContain("grainy-gradients");
    expect(serialized).not.toContain("nexus-cli.dev");
    expect(serialized).not.toContain("veda-ui.com");
    expect(serialized).not.toContain("krishi-ai.com");
    expect(serialized).not.toContain("sentrymesh.io");
  });

  it("ships all bespoke bundled studio WebP images in src/assets/images/ and OG image in public/images/", () => {
    const assetImagesDir = path.resolve(process.cwd(), "src/assets/images");
    const requiredFiles = [
      "hero-centerpiece.webp",
      "service-ai.webp",
      "service-security.webp",
      "service-web.webp",
      "service-infra.webp",
      "studio-about.webp",
    ];
    for (const file of requiredFiles) {
      expect(fs.existsSync(path.join(assetImagesDir, file))).toBe(true);
    }
    expect(
      fs.existsSync(path.resolve(process.cwd(), "public/images/hero-centerpiece.jpg")),
    ).toBe(true);
  });

  it("keeps product, service, and blog slugs unique", () => {
    const productSlugs = new Set(PRODUCTS.map((p) => p.slug));
    const serviceSlugs = new Set(SERVICES.map((s) => s.slug));
    const postSlugs = new Set(BLOG_POSTS.map((p) => p.slug));

    expect(productSlugs.size).toBe(PRODUCTS.length);
    expect(serviceSlugs.size).toBe(SERVICES.length);
    expect(postSlugs.size).toBe(BLOG_POSTS.length);
  });
});

describe("submission helpers", () => {
  it("formats full onboarding brief into WhatsApp handoff URL", () => {
    const payload = {
      service: "Applied AI & Agents",
      budget: "$25k – $60k (Full Platform)",
      timeline: "4 – 8 weeks",
      name: "Alex Rivera",
      email: "alex@company.com",
      company: "Acme Systems",
      details: "Multi-agent workflow with approval gates.",
    };

    const summary = formatProposalSummary(payload);
    expect(summary).toContain("Alex Rivera");
    expect(summary).toContain("alex@company.com");
    expect(summary).toContain("Acme Systems");
    expect(summary).toContain("Applied AI & Agents");
    expect(summary).toContain("$25k – $60k");
    expect(summary).toContain("4 – 8 weeks");

    const whatsappUrl = buildWhatsAppUrl(summary);
    expect(whatsappUrl).toContain(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=`);
    expect(decodeURIComponent(whatsappUrl)).toContain("Acme Systems");
  });

  it("returns honest handoff mode when no endpoint is configured", async () => {
    const res = await submitContact(
      {
        name: "Sam",
        email: "sam@example.com",
        subject: "Security Audit",
        message: "Need OWASP ASVS review.",
      },
      "",
    );

    expect(res.mode).toBe("handoff");
    expect(res.mailtoUrl).toContain(`mailto:${SITE_CONFIG.email}`);
    expect(res.whatsappUrl).toContain("https://wa.me/");
  });

  it("posts JSON payload when an endpoint is explicitly configured", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", fetchMock);

    const res = await submitProposal(
      {
        service: "Cybersecurity Audit",
        budget: "$10k – $25k",
        timeline: "Immediate",
        name: "Sam",
        email: "sam@example.com",
        company: "Acme",
        details: "API hardening",
      },
      "https://api.example.com/onboarding",
    );

    expect(res.mode).toBe("endpoint");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.example.com/onboarding",
      expect.objectContaining({ method: "POST" }),
    );
  });
});
