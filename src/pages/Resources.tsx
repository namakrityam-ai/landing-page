import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, CheckCircle2 } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { scaleIn } from "@/hooks/useScrollAnimation";
import { useSeo } from "@/hooks/useSeo";
import { ROUTE_SEO, buildBreadcrumbSchema } from "@/lib/seo";
import { RESOURCE_CATEGORIES, RESOURCES_LIST } from "@/utils/constants";
import { cn } from "@/lib/utils";

const Resources = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);

  useSeo({
    ...ROUTE_SEO["/resources"],
    jsonLd: [
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Resources", path: "/resources" },
      ]),
    ],
  });

  const filtered =
    activeCategory === "All"
      ? RESOURCES_LIST
      : RESOURCES_LIST.filter((r) => r.category === activeCategory);

  return (
    <PageLayout>
      <section className="border-b border-zinc-200 bg-white bg-grid-architectural pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="container-page max-w-4xl">
          <span className="eyebrow">Engineering Guides &amp; Library</span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
            Production checklists &amp;{" "}
            <span className="font-serif italic font-normal text-zinc-600">
              reference standards.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base md:text-lg">
            Practical launch checklists and primary engineering texts vetted by our team across distributed architecture, OWASP security verification, and AI workflows.
          </p>
        </div>
      </section>

      {/* Pre-Launch Production Checklist — High-Value Client Resource */}
      <section className="section border-b border-zinc-200 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Launch Readiness</span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              Four invariants we verify{" "}
              <span className="font-serif italic font-normal text-zinc-600">
                before every release.
              </span>
            </h2>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Auth & RBAC Audit",
                desc: "Server-side role verification, httpOnly cookies, CSRF & rate limits on every mutation route.",
              },
              {
                title: "AI Safety Boundaries",
                desc: "Strict schema validation, bounded step limits, and human approval gates on outbound actions.",
              },
              {
                title: "Automated CI Gates",
                desc: "Strict TypeScript/Python checks, lint rules, and automated E2E tests blocking broken deploys.",
              },
              {
                title: "Observability & Backups",
                desc: "Structured logs, live health probes, and tested PostgreSQL restore procedures.",
              },
            ].map((check) => (
              <div
                key={check.title}
                className="rounded-lg border border-zinc-200 bg-zinc-50/50 p-5"
              >
                <CheckCircle2 className="h-4 w-4 text-zinc-950" />
                <h3 className="mt-3 text-sm font-bold text-zinc-950">
                  {check.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                  {check.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-b border-zinc-200 bg-zinc-50/40">
        <div className="container-page">
          {/* Spring Animated Filter Pill — Clean rounded-lg on mobile */}
          <div className="mb-8 inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 shadow-card sm:rounded-full">
            {RESOURCE_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200",
                    active ? "text-white" : "text-zinc-600 hover:text-zinc-950",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="resource-category-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-zinc-950 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Compact 2-Column Architectural Shelf with Gliding Hover Backdrop */}
          <div
            onMouseLeave={() => setHoveredTitle(null)}
            className="grid gap-3 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item, idx) => {
                const hovered = hoveredTitle === item.title;
                return (
                  <motion.div
                    key={item.title}
                    layout
                    variants={scaleIn}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
                    onMouseEnter={() => setHoveredTitle(item.title)}
                    className="relative"
                  >
                    {hovered && (
                      <motion.span
                        layoutId="resource-shelf-glide"
                        transition={{ type: "spring", stiffness: 410, damping: 32 }}
                        className="pointer-events-none absolute inset-0 rounded-lg border border-zinc-950 bg-zinc-50/70 shadow-card"
                      />
                    )}

                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative z-10 flex h-full items-start justify-between gap-4 rounded-lg border border-zinc-200/80 bg-white/90 p-4 transition-colors duration-200 sm:p-5"
                    >
                      <div className="flex min-w-0 items-start gap-4">
                        <span className="mt-0.5 font-serif italic text-2xl leading-none text-zinc-300 transition-colors duration-200 group-hover:text-zinc-950">
                          0{idx + 1}
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                            <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-zinc-800">
                              {item.category}
                            </span>
                            <span className="truncate">{item.provider}</span>
                          </div>

                          <h2 className="mt-2 text-base font-bold leading-snug text-zinc-950 underline-offset-4 group-hover:underline">
                            {item.title}
                          </h2>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                            {item.desc}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end justify-between self-stretch">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-all duration-200 group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white">
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                        <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] text-zinc-400 transition-colors group-hover:text-zinc-950">
                          <BookOpen className="h-3 w-3" />
                          <span>Read</span>
                        </span>
                      </div>
                    </a>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-14">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">
              Have an engineering paper or tool worth sharing?
            </h2>
            <p className="mt-1.5 text-sm text-zinc-600">
              Send recommendations directly to our lab editorial team for review.
            </p>
          </div>
          <Link
            to="/contact?topic=Resource%20Recommendation"
            className="group btn-lift inline-flex shrink-0 items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-xs font-semibold text-white hover:bg-zinc-800"
          >
            Submit Recommendation
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};

export default Resources;
