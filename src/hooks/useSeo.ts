import { useEffect } from "react";
import {
  SEO_DEFAULT_IMAGE,
  normalizeCanonicalUrl,
  type PageSeoConfig,
} from "@/lib/seo";

function upsertMeta(attrName: "name" | "property", attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Synchronizes document title, meta tags, canonical URL, OpenGraph/Twitter cards,
 * and route-specific JSON-LD structured data on every client navigation.
 */
export function useSeo(config: PageSeoConfig) {
  const serializedJsonLd = config.jsonLd ? JSON.stringify(config.jsonLd) : "";
  const keywordsStr = config.keywords.join(", ");

  useEffect(() => {
    const canonical = normalizeCanonicalUrl(config.path);
    const ogType = config.ogType || "website";

    document.title = config.title;
    upsertCanonical(canonical);

    upsertMeta("name", "title", config.title);
    upsertMeta("name", "description", config.description);
    upsertMeta("name", "keywords", keywordsStr);
    upsertMeta("name", "robots", config.robots || "index, follow, max-image-preview:large");

    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:title", config.title);
    upsertMeta("property", "og:description", config.description);
    upsertMeta("property", "og:image", SEO_DEFAULT_IMAGE);

    if (config.publishedTime) {
      upsertMeta("property", "article:published_time", config.publishedTime);
    }
    if (config.articleSection) {
      upsertMeta("property", "article:section", config.articleSection);
    }

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:url", canonical);
    upsertMeta("name", "twitter:title", config.title);
    upsertMeta("name", "twitter:description", config.description);
    upsertMeta("name", "twitter:image", SEO_DEFAULT_IMAGE);

    // Replace route-managed JSON-LD blocks cleanly
    document.head
      .querySelectorAll('script[data-seo-jsonld="true"]')
      .forEach((node) => node.remove());

    if (serializedJsonLd) {
      const blocks = JSON.parse(serializedJsonLd) as Record<string, unknown>[];
      for (const block of blocks) {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.setAttribute("data-seo-jsonld", "true");
        script.textContent = JSON.stringify(block);
        document.head.appendChild(script);
      }
    }
  }, [
    config.path,
    config.title,
    config.description,
    config.ogType,
    config.robots,
    config.publishedTime,
    config.articleSection,
    keywordsStr,
    serializedJsonLd,
  ]);
}
