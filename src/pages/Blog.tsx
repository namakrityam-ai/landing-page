import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Search,
  Share2,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { PageLayout } from "@/components/layout/PageLayout";
import { ArchitecturalVisual } from "@/components/common/ArchitecturalVisual";
import { useAgentConcierge } from "@/context/AgentConciergeContext";
import {
  HERO_CENTERPIECE_IMG,
  SERVICE_AI_IMG,
  SERVICE_INFRA_IMG,
  SERVICE_SECURITY_IMG,
  SERVICE_WEB_IMG,
  STUDIO_ABOUT_IMG,
} from "@/assets/studioImages";
import { fadeUp, scaleIn, stagger } from "@/hooks/useScrollAnimation";
import { useSeo } from "@/hooks/useSeo";
import {
  ROUTE_SEO,
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/seo";
import { BLOG_CATEGORIES, BLOG_POSTS, type VisualVariant } from "@/utils/constants";
import { cn } from "@/lib/utils";

const POST_IMAGES: Record<VisualVariant, string> = {
  ai: SERVICE_AI_IMG,
  security: SERVICE_SECURITY_IMG,
  web: SERVICE_WEB_IMG,
  infra: SERVICE_INFRA_IMG,
  agencyos: HERO_CENTERPIECE_IMG,
  "design-system": SERVICE_WEB_IMG,
  sentinel: SERVICE_SECURITY_IMG,
  aegis: SERVICE_AI_IMG,
  research: HERO_CENTERPIECE_IMG,
  journal: STUDIO_ABOUT_IMG,
};

const Blog = () => {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { openWithPrompt } = useAgentConcierge();

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>(() => searchParams.get("q") || "");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const activePost = slug ? BLOG_POSTS.find((p) => p.slug === slug) : undefined;

  useEffect(() => {
    const urlQuery = searchParams.get("q");
    if (urlQuery !== null && urlQuery !== query) {
      setQuery(urlQuery);
    }
  }, [searchParams, query]);

  const seoConfig = activePost
    ? {
        path: `/blog/${activePost.slug}`,
        title: `${activePost.title} | NAMA Krityam`,
        description: activePost.excerpt,
        keywords: activePost.keywords,
        ogType: "article" as const,
        publishedTime: activePost.isoDate,
        articleSection: activePost.category,
        jsonLd: [
          buildBlogPostingSchema(activePost),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Journal", path: "/blog" },
            { name: activePost.title, path: `/blog/${activePost.slug}` },
          ]),
          ...(activePost.faqs && activePost.faqs.length > 0
            ? [buildFaqSchema(activePost.faqs)]
            : []),
        ],
      }
    : {
        ...ROUTE_SEO["/blog"],
        jsonLd: [
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Journal", path: "/blog" },
          ]),
        ],
      };

  useSeo(seoConfig);

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Article URL copied to clipboard.");
    } catch {
      toast.info("Copy URL directly from your browser address bar.");
    }
  };

  if (activePost) {
    const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== activePost.slug)
      .sort((a, b) => {
        const aSame = a.category === activePost.category ? 1 : 0;
        const bSame = b.category === activePost.category ? 1 : 0;
        return bSame - aSame;
      })
      .slice(0, 3);

    return (
      <PageLayout>
        <motion.article
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="bg-white py-12 md:py-18"
        >
          <div className="container-page max-w-3xl">
            {/* Semantic Breadcrumbs */}
            <motion.nav
              variants={fadeUp}
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-zinc-500"
            >
              <Link to="/" className="hover:text-zinc-950">
                Home
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-400" />
              <Link to="/blog" className="hover:text-zinc-950">
                Journal
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-400" />
              <span className="truncate text-zinc-900">{activePost.category}</span>
            </motion.nav>

            <motion.div variants={fadeUp} className="mt-5">
              <Link
                to="/blog"
                className="group inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 transition-colors hover:text-zinc-950"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                Back to all guides
              </Link>
            </motion.div>

            <motion.header variants={fadeUp} className="mt-7">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-500">
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-zinc-800">
                  {activePost.category}
                </span>
                <time dateTime={activePost.isoDate}>{activePost.date}</time>
                <span>·</span>
                <span>{activePost.time}</span>
              </div>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl md:text-5xl">
                {activePost.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                {activePost.excerpt}
              </p>

              <div className="mt-7 flex items-center justify-between border-y border-zinc-200 py-4 text-xs text-zinc-600">
                <span className="font-medium text-zinc-950">By {activePost.author}</span>
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="btn-lift-outline inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 font-medium text-zinc-700"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  Copy link
                </button>
              </div>
            </motion.header>

            <motion.div variants={fadeUp} className="mt-8">
              <ArchitecturalVisual
                variant={activePost.visualKey}
                badgeText={`${activePost.category} · ${activePost.date}`}
                priority
              />
            </motion.div>

            {/* Key Takeaways Box (Featured Snippet & AI Overview Structure) */}
            {activePost.takeaways.length > 0 && (
              <motion.aside
                variants={fadeUp}
                aria-label="Key takeaways"
                className="mt-8 rounded-xl border border-zinc-200 bg-zinc-50/80 p-5 sm:p-6"
              >
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                  Executive Summary · Key Takeaways
                </div>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-800">
                  {activePost.takeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.aside>
            )}

            {/* Table of Contents Jump Links */}
            {activePost.sections && activePost.sections.length > 0 && (
              <motion.nav
                variants={fadeUp}
                aria-label="Table of contents"
                className="mt-6 rounded-xl border border-zinc-200 bg-white p-5"
              >
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                  In This Guide
                </div>
                <ol className="mt-2.5 space-y-1.5 text-sm">
                  {activePost.sections.map((section, i) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="inline-flex items-center gap-2 font-medium text-zinc-700 hover:text-zinc-950 hover:underline underline-offset-4"
                      >
                        <span className="font-mono text-xs text-zinc-400">0{i + 1}</span>
                        <span>{section.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </motion.nav>
            )}

            {/* Intro & Structured H2 Sections */}
            <motion.div
              variants={fadeUp}
              className="mt-9 space-y-6 text-base leading-relaxed text-zinc-700"
            >
              {activePost.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              {activePost.sections?.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 pt-4 space-y-4">
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-950">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </section>
              ))}
            </motion.div>

            {/* Article-Specific People Also Ask FAQs */}
            {activePost.faqs && activePost.faqs.length > 0 && (
              <motion.section
                variants={fadeUp}
                aria-label="Frequently asked questions"
                className="mt-12 rounded-xl border border-zinc-200 bg-zinc-50/50 p-6"
              >
                <h2 className="text-xl font-bold tracking-tight text-zinc-950">
                  Frequently Asked Questions
                </h2>
                <div className="mt-4 divide-y divide-zinc-200">
                  {activePost.faqs.map((item) => (
                    <div key={item.q} className="py-4 first:pt-1 last:pb-0">
                      <h3 className="text-sm font-bold text-zinc-950">{item.q}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{item.a}</p>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Topic Tags */}
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-2">
              {activePost.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[10px] text-zinc-600"
                >
                  #{kw}
                </span>
              ))}
            </motion.div>

            {/* Contextual Reader-to-Lead Conversion Banner */}
            <motion.div
              variants={fadeUp}
              className="mt-12 rounded-xl border border-zinc-950 bg-zinc-950 p-6 sm:p-8 text-white"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                Build With NAMA Krityam
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight">
                Want to implement this architecture for your business?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Get a written architecture blueprint, timeline, and investment estimate from our
                senior engineers—or discuss your goals live with our Showroom Advisor right now.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to={`/onboarding?service=${activePost.relatedServiceSlug || "ai"}`}
                  className="btn-lift inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
                >
                  Start Project Brief
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openWithPrompt(
                      `I just read "${activePost.title}" and want to discuss implementing this for my business.`,
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Talk to Advisor Live
                </button>
              </div>
            </motion.div>

            {/* Related Articles Internal Linking Cluster */}
            <motion.section variants={fadeUp} className="mt-14 border-t border-zinc-200 pt-10">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-zinc-950">Related Guides</h2>
                <Link
                  to="/blog"
                  className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 hover:underline"
                >
                  View all →
                </Link>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/blog/${rel.slug}`}
                    className="group flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-950"
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-400">
                        {rel.category}
                      </span>
                      <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-zinc-950 group-hover:underline">
                        {rel.title}
                      </h3>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] text-zinc-500">
                      {rel.time}
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </motion.section>
          </div>
        </motion.article>
      </PageLayout>
    );
  }

  const filtered = BLOG_POSTS.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.keywords.some((k) => k.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const showLeadFeature =
    selectedCategory === "All" && !query.trim() && filtered.length > 1;
  const leadPost = showLeadFeature ? filtered[0] : null;
  const gridPosts = showLeadFeature ? filtered.slice(1) : filtered;

  return (
    <PageLayout>
      <section className="border-b border-zinc-200 bg-white bg-grid-architectural pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="container-page max-w-4xl">
          <span className="eyebrow">Engineering &amp; Growth Journal</span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
            Playbooks on{" "}
            <span className="font-serif italic font-normal text-zinc-600">
              AI, software &amp; technical SEO.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base md:text-lg">
            Actionable guides from our engineers covering custom software development, production AI
            agents, digital marketing &amp; technical SEO rankings, and defensive security.
          </p>
        </div>
      </section>

      <section className="section bg-zinc-50/40">
        <div className="container-page">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 shadow-card sm:rounded-full">
              {BLOG_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200",
                      active ? "text-white" : "text-zinc-600 hover:text-zinc-950",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="blog-category-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-zinc-950 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                aria-label="Search engineering and SEO articles"
                value={query}
                onChange={(e) => {
                  const next = e.target.value;
                  setQuery(next);
                  if (next.trim()) {
                    setSearchParams({ q: next }, { replace: true });
                  } else {
                    setSearchParams({}, { replace: true });
                  }
                }}
                placeholder="Search AI, SEO, SaaS, security..."
                className="w-full rounded-full border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-xs text-zinc-950 shadow-card transition-colors placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-10 text-center">
              <p className="text-sm font-medium text-zinc-700">
                No articles match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                  setSearchParams({}, { replace: true });
                }}
                className="btn-lift-outline mt-4 rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-950"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Crawlable Semantic Link for Lead Feature */}
              {leadPost && (
                <Link
                  to={`/blog/${leadPost.slug}`}
                  className="group block w-full text-left"
                >
                  <article className="relative overflow-hidden rounded-lg border border-zinc-200 bg-white p-5 transition-all duration-300 hover:border-zinc-400 hover:shadow-soft">
                    <div className="grid items-center gap-6 lg:grid-cols-12">
                      <div className="relative h-[200px] min-w-0 overflow-hidden rounded-md border border-zinc-200 bg-zinc-100 sm:h-[225px] lg:col-span-5">
                        <img
                          src={POST_IMAGES[leadPost.visualKey] || SERVICE_AI_IMG}
                          alt={leadPost.title}
                          loading="eager"
                          className="h-full w-full object-cover contrast-[1.05] brightness-[1.02] transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <span className="surface-glass-light absolute left-3 top-3 rounded-full px-3 py-1 font-mono text-[10px] font-semibold text-zinc-950">
                          Featured · {leadPost.category}
                        </span>
                      </div>

                      <div className="flex min-w-0 flex-col justify-between space-y-4 lg:col-span-7">
                        <div>
                          <div className="flex items-center gap-2.5 font-mono text-[11px] text-zinc-500">
                            <span>{leadPost.time}</span>
                            <span>·</span>
                            <time dateTime={leadPost.isoDate}>{leadPost.date}</time>
                          </div>
                          <h2 className="mt-2 text-2xl font-bold leading-snug text-zinc-950 underline-offset-4 group-hover:underline md:text-3xl">
                            {leadPost.title}
                          </h2>
                          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                            {leadPost.excerpt}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-zinc-100 pt-3.5 font-mono text-[11px] text-zinc-500">
                          <span>{leadPost.author}</span>
                          <span className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-zinc-950">
                            Read guide
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              )}

              {/* Crawlable Semantic Links for 2-Column Essay Cards */}
              <div
                onMouseLeave={() => setHoveredSlug(null)}
                className="grid gap-4 md:grid-cols-2"
              >
                <AnimatePresence mode="popLayout">
                  {gridPosts.map((post) => {
                    const thumbSrc = POST_IMAGES[post.visualKey] || SERVICE_AI_IMG;
                    const hovered = hoveredSlug === post.slug;

                    return (
                      <motion.div
                        key={post.slug}
                        layout
                        variants={scaleIn}
                        initial="hidden"
                        animate="visible"
                        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
                        onMouseEnter={() => setHoveredSlug(post.slug)}
                        className="relative"
                      >
                        {hovered && (
                          <motion.span
                            layoutId="blog-card-glide"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                            className="pointer-events-none absolute inset-0 rounded-lg border border-zinc-950 bg-zinc-50/70 shadow-card"
                          />
                        )}

                        <Link
                          to={`/blog/${post.slug}`}
                          className="group relative z-10 flex w-full items-stretch gap-4 rounded-lg border border-zinc-200/80 bg-white/90 p-4 text-left transition-colors duration-200"
                        >
                          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border border-zinc-200 bg-zinc-100 sm:w-28">
                            <img
                              src={thumbSrc}
                              alt={post.title}
                              loading="lazy"
                              className="h-full w-full object-cover contrast-[1.05] brightness-[1.02] transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-zinc-500">
                                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-zinc-800">
                                  {post.category}
                                </span>
                                <span>{post.time}</span>
                              </div>
                              <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-zinc-950 underline-offset-4 group-hover:underline sm:text-base">
                                {post.title}
                              </h3>
                              <p className="mt-1 line-clamp-1 text-xs text-zinc-600">
                                {post.excerpt}
                              </p>
                            </div>

                            <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-zinc-400">
                              <time dateTime={post.isoDate}>{post.date}</time>
                              <span className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-zinc-950">
                                Read
                                <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                              </span>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default Blog;
