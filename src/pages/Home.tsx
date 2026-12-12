import { useState, useEffect, useRef, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, MessageSquare, Plus } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/submissions";
import { PageLayout } from "@/components/layout/PageLayout";
import { HeroSection } from "@/components/sections/HeroSection";
import { CapabilitiesShowcase } from "@/components/sections/CapabilitiesShowcase";
import { LabSystemsShowcase } from "@/components/sections/LabSystemsShowcase";
import {
  HERO_CENTERPIECE_IMG,
  SERVICE_AI_IMG,
  SERVICE_SECURITY_IMG,
  SERVICE_WEB_IMG,
  STUDIO_ABOUT_IMG,
} from "@/assets/studioImages";
import {
  EASE_OUT,
  fadeUp,
  viewportOnce,
} from "@/hooks/useScrollAnimation";
import { useSeo } from "@/hooks/useSeo";
import {
  ROUTE_SEO,
  buildFaqSchema,
  buildOrganizationSchema,
  buildServiceCatalogSchema,
  buildWebSiteSchema,
} from "@/lib/seo";
import {
  BLOG_POSTS,
  ENGAGEMENT_MODELS,
  FAQS,
  STUDIO_ADVANTAGES,
  type VisualVariant,
} from "@/utils/constants";
import { cn } from "@/lib/utils";

const FEATURED_POSTS = BLOG_POSTS.filter((p) => p.featured).slice(0, 3);

const PRINCIPLE_IMAGES = [
  STUDIO_ABOUT_IMG,
  SERVICE_SECURITY_IMG,
  SERVICE_AI_IMG,
  SERVICE_WEB_IMG,
];

const POST_IMAGES: Record<VisualVariant, string> = {
  ai: SERVICE_AI_IMG,
  security: SERVICE_SECURITY_IMG,
  web: SERVICE_WEB_IMG,
  infra: STUDIO_ABOUT_IMG,
  agencyos: HERO_CENTERPIECE_IMG,
  "design-system": SERVICE_WEB_IMG,
  sentinel: SERVICE_SECURITY_IMG,
  aegis: SERVICE_AI_IMG,
  research: HERO_CENTERPIECE_IMG,
  journal: STUDIO_ABOUT_IMG,
};

const NEXT_STEPS = [
  "A senior engineer reviews your brief within 24h",
  "30-minute architecture call under mutual NDA",
  "Fixed milestones & pricing within 3–5 business days",
];

const MARQUEE_TICKERS = [
  "Deterministic Multi-Agent Systems",
  "Code-Enforced Security Boundaries",
  "Type-Safe Web Architecture",
  "100% Client IP Ownership",
  "Zero Black-Box Codebases",
  "Mutual NDA From Day One",
];

const Home = () => {
  const [activePrinciple, setActivePrinciple] = useState(0);
  const [hoveredPostIdx, setHoveredPostIdx] = useState<number | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0]?.id ?? "");

  const journalListRef = useRef<HTMLDivElement>(null);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 300, damping: 28, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 300, damping: 28, mass: 0.4 });
  const previewTilt = useTransform(smoothX, [0, 900], [-3.5, 3.5]);

  useSeo({
    ...ROUTE_SEO["/"],
    jsonLd: [
      buildOrganizationSchema(),
      buildWebSiteSchema(),
      buildServiceCatalogSchema(),
      buildFaqSchema(FAQS),
    ],
  });

  const handleJournalMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!journalListRef.current) return;
    const rect = journalListRef.current.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  const currentPrinciple =
    STUDIO_ADVANTAGES[activePrinciple] || STUDIO_ADVANTAGES[0];
  const principleImage =
    PRINCIPLE_IMAGES[activePrinciple] || STUDIO_ABOUT_IMG;
  const activeHoverPost =
    hoveredPostIdx !== null ? FEATURED_POSTS[hoveredPostIdx] : null;

  return (
    <PageLayout>
      <div id="hero">
        <HeroSection />
      </div>

      {/* 1. Interactive Capabilities Matrix — What We Deliver */}
      <CapabilitiesShowcase />

      {/* 2. Clear Commercial Engagement Models (SaaS-Grade Clarity) */}
      <section className="section border-b border-zinc-200 bg-white">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">How We Engage</span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-5xl">
                Predictable scopes,{" "}
                <span className="font-serif italic font-normal text-zinc-600">
                  zero guesswork.
                </span>
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 underline-offset-4 hover:underline"
            >
              Compare full service deliverables
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.id}
                className={cn(
                  "flex flex-col justify-between rounded-lg border bg-white p-6 transition-all duration-300 hover:-translate-y-1",
                  model.featured
                    ? "border-zinc-950 shadow-[0_22px_50px_-24px_rgba(10,10,10,0.18)]"
                    : "border-zinc-200 hover:border-zinc-400 hover:shadow-soft",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em]",
                        model.featured
                          ? "bg-zinc-950 text-white"
                          : "border border-zinc-200 bg-zinc-50 text-zinc-700",
                      )}
                    >
                      {model.badge}
                    </span>
                    <span className="font-mono text-xs font-medium text-zinc-500">
                      {model.timeline}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-zinc-950">
                    {model.name}
                  </h3>
                  <p className="mt-1 font-serif italic text-2xl text-zinc-900">
                    {model.investment}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                    {model.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-zinc-100 pt-4">
                    {model.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-snug text-zinc-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-950" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-zinc-100 pt-4">
                  <Link
                    to={`/onboarding?service=${model.serviceParam}`}
                    className={cn(
                      "inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-200",
                      model.featured
                        ? "btn-lift bg-zinc-950 text-white hover:bg-zinc-800"
                        : "btn-lift-outline border border-zinc-300 bg-white text-zinc-950 hover:border-zinc-950",
                    )}
                  >
                    {model.ctaLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Production Platforms & Accelerators (3D Layered Deck) */}
      <LabSystemsShowcase />

      {/* 3. Studio Operating Principles — Compact Split-Curtain Reveal Stage */}
      <section id="principles" className="section border-b border-zinc-200 bg-white">
        <div className="container-page">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <span className="eyebrow">Operating Principles</span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-5xl">
                Built like an internal{" "}
                <span className="font-serif italic font-normal text-zinc-600">
                  research team.
                </span>
              </h2>
            </div>
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 underline-offset-4 hover:underline"
            >
              About the Laboratory
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-8 grid items-stretch gap-6 lg:grid-cols-12"
          >
            {/* Left Compact 4-Row Vertical Selector with Spring Accent Rail */}
            <div className="flex flex-col justify-between divide-y divide-zinc-200 border-y border-zinc-200 lg:col-span-5">
              {STUDIO_ADVANTAGES.map((pillar, idx) => {
                const isActive = idx === activePrinciple;
                return (
                  <button
                    key={pillar.number}
                    type="button"
                    onMouseEnter={() => setActivePrinciple(idx)}
                    onFocus={() => setActivePrinciple(idx)}
                    onClick={() => setActivePrinciple(idx)}
                    className={cn(
                      "group relative flex w-full items-start gap-4 px-4 py-4 text-left transition-colors duration-200",
                      isActive ? "bg-zinc-50/90" : "bg-white hover:bg-zinc-50/50",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="home-principle-rail"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-y-0 left-0 w-[3px] bg-zinc-950"
                      />
                    )}
                    <span
                      className={cn(
                        "font-serif italic text-2xl leading-none transition-colors duration-200",
                        isActive
                          ? "text-zinc-950"
                          : "text-zinc-300 group-hover:text-zinc-600",
                      )}
                    >
                      {pillar.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-zinc-950 md:text-base">
                          {pillar.title}
                        </h3>
                        <ArrowUpRight
                          className={cn(
                            "h-3.5 w-3.5 shrink-0 transition-all duration-200",
                            isActive
                              ? "translate-x-0.5 -translate-y-0.5 text-zinc-950"
                              : "text-zinc-300 group-hover:text-zinc-700",
                          )}
                        />
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                        {pillar.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Compact Split-Curtain Studio Stage */}
            <div className="relative h-[280px] overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 shadow-soft sm:h-[320px] lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPrinciple.number}
                  initial={{
                    clipPath: "inset(0 0 100% 0)",
                    scale: 1.08,
                  }}
                  animate={{
                    clipPath: "inset(0 0 0% 0)",
                    scale: 1,
                  }}
                  exit={{
                    clipPath: "inset(100% 0 0 0)",
                    opacity: 0.7,
                  }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                  className="absolute inset-0"
                >
                  <img loading="lazy" decoding="async"
                    src={principleImage}
                    alt={currentPrinciple.title}
                    className="h-full w-full object-cover contrast-[1.05] brightness-[1.02]"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Floating Glass Coordinate Readout Chip Shifting Horizontally per Index */}
              <motion.div
                animate={{ x: activePrinciple * 10 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="pointer-events-none absolute left-3 top-3 z-10 max-w-[calc(100%-2.5rem)] sm:left-4 sm:top-4"
              >
                <span className="surface-glass-light inline-flex max-w-full items-center gap-2 truncate rounded-full px-3 py-1.5 font-mono text-[10px] font-semibold text-zinc-950 sm:px-3.5 sm:text-[11px]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-950" />
                  <span className="truncate">
                    {currentPrinciple.number} / 0{STUDIO_ADVANTAGES.length} ·{" "}
                    {currentPrinciple.title.toUpperCase()}
                  </span>
                </span>
              </motion.div>

              <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-3">
                <span className="surface-glass-light rounded-full px-3.5 py-1.5 font-mono text-[10px] font-medium text-zinc-800">
                  JAIPUR LAB · REMOTE WORLDWIDE
                </span>
                <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-white/70 bg-white/85 px-2.5 py-1.5 backdrop-blur-md">
                  {STUDIO_ADVANTAGES.map((item, idx) => (
                    <button
                      key={item.number}
                      type="button"
                      aria-label={`Select principle ${item.title}`}
                      onClick={() => setActivePrinciple(idx)}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        idx === activePrinciple
                          ? "w-5 bg-zinc-950"
                          : "w-1.5 bg-zinc-300 hover:bg-zinc-600",
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Engineering Journal — Compact Cursor-Following Floating Preview Index */}
      <section className="section border-b border-zinc-200 bg-zinc-50/40">
        <div className="container-page">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div>
              <span className="eyebrow">Engineering Journal</span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-5xl">
                Field notes on{" "}
                <span className="font-serif italic font-normal text-zinc-600">
                  systems &amp; security.
                </span>
              </h2>
            </div>
            <Link
              to="/blog"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 underline-offset-4 hover:underline"
            >
              Read all articles
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <div
            ref={journalListRef}
            onMouseMove={handleJournalMouseMove}
            onMouseLeave={() => setHoveredPostIdx(null)}
            className="relative mt-8 divide-y divide-zinc-200 border-y border-zinc-200"
          >
            {FEATURED_POSTS.map((post, idx) => {
              const thumbSrc = POST_IMAGES[post.visualKey] || SERVICE_AI_IMG;
              const isHovered = hoveredPostIdx === idx;
              return (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  onMouseEnter={() => setHoveredPostIdx(idx)}
                  onFocus={() => setHoveredPostIdx(idx)}
                  className={cn(
                    "group relative flex flex-col justify-between gap-4 px-2 py-5 transition-colors duration-200 md:flex-row md:items-center md:px-4",
                    isHovered ? "bg-white/90" : "bg-transparent",
                  )}
                >
                  <div className="flex items-center gap-4 md:gap-6">
                    {/* Mobile Compact Inline Thumbnail */}
                    <div className="h-14 w-20 shrink-0 overflow-hidden rounded-md border border-zinc-200 bg-zinc-100 lg:hidden">
                      <img
                        src={thumbSrc}
                        alt={post.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <span className="hidden font-serif italic text-3xl leading-none text-zinc-300 transition-colors duration-200 group-hover:text-zinc-950 lg:inline-block">
                      0{idx + 1}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                        <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-zinc-800">
                          {post.category}
                        </span>
                        <span>{post.time}</span>
                        <span>·</span>
                        <span>{post.date}</span>
                      </div>
                      <h3 className="mt-1.5 text-base font-bold leading-snug text-zinc-950 transition-transform duration-300 group-hover:translate-x-2 md:text-xl">
                        {post.title}
                      </h3>
                      <p className="mt-1 line-clamp-1 max-w-2xl text-xs text-zinc-600">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 self-end md:self-center">
                    <span className="hidden font-mono text-[11px] text-zinc-500 sm:inline">
                      {post.author}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-all duration-200 group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}

            {/* Desktop Floating Spring Image Preview Following Cursor */}
            <AnimatePresence>
              {activeHoverPost && (
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  style={{
                    x: smoothX,
                    y: smoothY,
                    rotate: previewTilt,
                    translateX: "24px",
                    translateY: "-65%",
                  }}
                  className="pointer-events-none absolute left-0 top-0 z-30 hidden h-40 w-64 overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-[0_24px_60px_-18px_rgba(10,10,10,0.28)] lg:block"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeHoverPost.slug}
                      src={
                        POST_IMAGES[activeHoverPost.visualKey] || SERVICE_AI_IMG
                      }
                      alt=""
                      initial={{ opacity: 0.6, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.6 }}
                      transition={{ duration: 0.22, ease: EASE_OUT }}
                      className="h-full w-full object-cover contrast-[1.06] brightness-[1.02]"
                    />
                  </AnimatePresence>
                  <span className="surface-glass-light absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-950">
                    {activeHoverPost.category}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. Open Hairline FAQ — Compact & Scannable */}
      <section id="faq" className="section border-b border-zinc-200 bg-white">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="lg:col-span-4"
            >
              <span className="eyebrow">Engagement FAQ</span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950">
                Clear answers before we write a single line.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Direct answers covering IP ownership, AI safety constraints, security scope, and sprint turnaround.
              </p>
              <Link
                to="/contact"
                className="group mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 underline-offset-4 hover:underline"
              >
                Ask a specific technical question
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="divide-y divide-zinc-200 border-y border-zinc-200 lg:col-span-8"
            >
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const panelId = `faq-panel-${faq.id}`;
                return (
                  <div key={faq.id} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                      className="group flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="text-sm font-semibold text-zinc-950 transition-colors group-hover:text-zinc-600 md:text-base">
                        {faq.q}
                      </span>
                      <span
                        className={cn(
                          "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200",
                          isOpen
                            ? "border-zinc-950 bg-zinc-950 text-white"
                            : "border-zinc-200 text-zinc-700 group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white",
                        )}
                      >
                        <Plus
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-200",
                            isOpen && "rotate-45",
                          )}
                        />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2.5 pr-10 text-sm leading-relaxed text-zinc-600">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Compact Kinetic Marquee-Top Architectural CTA Banner */}
      <section className="bg-white py-12 md:py-14">
        <div className="container-page">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-[0_18px_48px_-24px_rgba(10,10,10,0.12)]"
          >
            {/* Kinetic Architectural Ticker Strip */}
            <div className="overflow-hidden border-b border-zinc-100 bg-zinc-50/70 py-2">
              <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                {[...MARQUEE_TICKERS, ...MARQUEE_TICKERS].map((item, i) => (
                  <span key={`${item}-${i}`} className="inline-flex items-center gap-3">
                    <span className="h-1 w-1 rounded-full bg-zinc-400" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 px-6 py-8 md:flex-row md:items-center md:px-10 md:py-10">
              <div className="max-w-xl">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  Start an Engagement
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 md:text-4xl">
                  Tell us what you&apos;re building.{" "}
                  <span className="font-serif italic font-normal text-zinc-600">
                    Get a fixed scope &amp; price in days.
                  </span>
                </h2>
                <ol className="mt-5 grid gap-2.5 text-xs text-zinc-600 sm:grid-cols-3 sm:gap-4">
                  {NEXT_STEPS.map((step, i) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="mt-px inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-100 font-mono text-[10px] font-semibold text-zinc-950">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  to="/onboarding"
                  className="group btn-lift inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-xs font-semibold text-white hover:bg-zinc-800 md:text-sm"
                >
                  Start a Project
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    "Hello NAMA Krityam team — I would like to discuss an engineering or AI project.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lift-outline inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3 text-xs font-semibold text-zinc-950 md:text-sm"
                >
                  <MessageSquare className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Home;
