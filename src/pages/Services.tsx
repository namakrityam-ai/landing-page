import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { TiltFrame } from "@/components/common/TiltFrame";
import {
  HERO_CENTERPIECE_IMG,
  SERVICE_AI_IMG,
  SERVICE_INFRA_IMG,
  SERVICE_SECURITY_IMG,
  SERVICE_WEB_IMG,
  STUDIO_ABOUT_IMG,
} from "@/assets/studioImages";
import { EASE_OUT } from "@/hooks/useScrollAnimation";
import { useSeo } from "@/hooks/useSeo";
import {
  ROUTE_SEO,
  buildBreadcrumbSchema,
  buildServiceCatalogSchema,
} from "@/lib/seo";
import {
  ENGAGEMENT_MODELS,
  SERVICES,
  ONBOARDING_STEPS,
  type VisualVariant,
} from "@/utils/constants";
import { cn } from "@/lib/utils";

const SERVICE_IMAGES: Record<VisualVariant, string> = {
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

const SERIF_SUBTITLES: Record<string, string> = {
  ai: "Deterministic control.",
  security: "Enforced at code boundaries.",
  web: "Sub-second execution.",
  infra: "Isolated and observable.",
};

const Services = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredDeliverable, setHoveredDeliverable] = useState<string | null>(
    null,
  );
  const [phaseState, setPhaseState] = useState<{ index: number; dir: number }>({
    index: 0,
    dir: 1,
  });

  useSeo({
    ...ROUTE_SEO["/services"],
    jsonLd: [
      buildServiceCatalogSchema(),
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
    ],
  });

  const activeService = SERVICES[activeIdx] || SERVICES[0];
  const activeImg =
    SERVICE_IMAGES[activeService.visualKey] || SERVICE_AI_IMG;
  const activeSubtitle = SERIF_SUBTITLES[activeService.slug] || "";

  const activePhase = phaseState.index;
  const currentPhase = ONBOARDING_STEPS[activePhase] || ONBOARDING_STEPS[0];
  const PhaseIcon = currentPhase.icon;

  const selectPhase = (nextIndex: number) => {
    setPhaseState((prev) => ({
      index: nextIndex,
      dir: nextIndex >= prev.index ? 1 : -1,
    }));
  };

  const trackProgressPct = Math.round(
    (activeIdx / Math.max(SERVICES.length - 1, 1)) * 100,
  );
  const phaseTrackPct = Math.round(
    (activePhase / Math.max(ONBOARDING_STEPS.length - 1, 1)) * 100,
  );

  return (
    <PageLayout>
      {/* Compact Header — Immediate Full-Opacity First Paint */}
      <section className="border-b border-zinc-200 bg-white bg-grid-architectural pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="container-page max-w-4xl">
          <span className="eyebrow">Services &amp; Deliverables</span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
            Productized engineering with{" "}
            <span className="font-serif italic font-normal text-zinc-600">
              predictable delivery.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base md:text-lg">
            Whether you need custom software development, production AI agents, technical SEO &amp; digital growth engineering, or a pre-launch cybersecurity audit, every engagement ships with written milestones, automated tests, and 100% IP transfer.
          </p>
        </div>
      </section>

      {/* Section 1: Connected Pulse Node Bar + Interactive Discipline Workbench */}
      <section className="section border-b border-zinc-200 bg-white">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">What We Deliver</span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl md:text-4xl">
                Choose a practice to inspect{" "}
                <span className="font-serif italic font-normal text-zinc-600">
                  deliverables &amp; timelines.
                </span>
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
              Select a node to inspect scope
            </p>
          </div>

          {/* Connected Pulse Node Selector Rail */}
          <div className="relative mt-8">
            {/* Connecting Base Track & Animated Obsidian Fill (Desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-10 right-10 top-6 hidden h-[1px] bg-zinc-200 lg:block"
            >
              <motion.div
                className="relative h-full bg-zinc-950"
                animate={{ width: `${trackProgressPct}%` }}
                transition={{ type: "spring", stiffness: 320, damping: 30 }}
              >
                <span className="animate-pulse-beam absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-zinc-950" />
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              {SERVICES.map((service, idx) => {
                const Icon = service.icon;
                const isActive = idx === activeIdx;
                const isPassed = idx < activeIdx;

                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => {
                      setActiveIdx(idx);
                      setHoveredDeliverable(null);
                    }}
                    className={cn(
                      "group relative flex flex-col justify-between rounded-lg border p-3.5 text-left transition-all duration-200",
                      isActive
                        ? "border-zinc-950 bg-white shadow-[0_16px_38px_-18px_rgba(10,10,10,0.14)]"
                        : "border-zinc-200 bg-zinc-50/60 hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-white",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <motion.span
                        animate={{ scale: isActive ? 1.08 : 1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 26 }}
                        className={cn(
                          "relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors duration-200",
                          isActive
                            ? "border-zinc-950 bg-zinc-950 text-white"
                            : isPassed
                              ? "border-zinc-950 bg-white text-zinc-950"
                              : "border-zinc-200 bg-white text-zinc-500 group-hover:border-zinc-400 group-hover:text-zinc-950",
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </motion.span>
                      <span className="font-serif italic text-xl leading-none text-zinc-300 transition-colors group-hover:text-zinc-700">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="mt-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                        {service.group}
                      </span>
                      <p className="mt-0.5 truncate text-xs font-bold text-zinc-950 sm:text-sm">
                        {service.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact 12-Col Architectural Stage */}
          <div className="mt-5 rounded-lg border border-zinc-200 bg-white p-5 shadow-soft md:p-6">
            <div className="grid items-stretch gap-6 lg:grid-cols-12">
              {/* Left Compact Studio Stage inside 3D TiltFrame */}
              <div className="min-w-0 lg:col-span-5">
                <TiltFrame intensity={1.8} glareTone="light" className="h-full rounded-lg">
                  <div className="group relative h-[260px] overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 sm:h-[300px]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeService.slug}
                        src={activeImg}
                        alt={activeService.title}
                        initial={{ opacity: 0.4, scale: 1.07 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.4, scale: 0.98 }}
                        transition={{ duration: 0.35, ease: EASE_OUT }}
                        className="h-full w-full object-cover contrast-[1.06] brightness-[1.02]"
                      />
                    </AnimatePresence>

                    <div className="pointer-events-none absolute left-3.5 top-3.5">
                      <span className="surface-glass-light inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold text-zinc-950">
                        <span className="h-1.5 w-1.5 rounded-full bg-zinc-950" />
                        0{activeIdx + 1} · {activeService.group.toUpperCase()}
                      </span>
                    </div>

                    <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5">
                      <div className="surface-glass-light rounded-md px-3 py-2">
                        <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
                          Primary Fit
                        </span>
                        <p className="mt-0.5 line-clamp-2 text-[11px] font-medium leading-snug text-zinc-900">
                          {activeService.useCase}
                        </p>
                      </div>
                    </div>
                  </div>
                </TiltFrame>
              </div>

              {/* Right Interactive Deliverables Workbench */}
              <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.slug}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                    className="flex h-full flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl">
                          {activeService.title}
                        </h3>
                        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-800">
                          Timeline: {activeService.timeline}
                        </span>
                      </div>
                      {activeSubtitle && (
                        <p className="mt-0.5 font-serif italic text-base text-zinc-500">
                          {activeSubtitle}
                        </p>
                      )}
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                        {activeService.desc}
                      </p>
                      <p className="mt-2.5 rounded-md border border-zinc-200/80 bg-zinc-50/80 px-3 py-2 text-xs text-zinc-700">
                        <span className="font-semibold text-zinc-950">Ideal for: </span>
                        {activeService.idealFor}
                      </p>

                      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                        Core Deliverables ({activeService.deliverables.length})
                      </p>
                      <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                        {activeService.deliverables.map((item, dIdx) => {
                          const highlighted = hoveredDeliverable === item;
                          return (
                            <motion.li
                              key={item}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.24,
                                delay: dIdx * 0.05,
                                ease: EASE_OUT,
                              }}
                              onMouseEnter={() => setHoveredDeliverable(item)}
                              onMouseLeave={() => setHoveredDeliverable(null)}
                              className={cn(
                                "relative flex items-start gap-2.5 overflow-hidden rounded-md border p-3 text-xs leading-snug transition-colors duration-200",
                                highlighted
                                  ? "border-zinc-950 bg-zinc-50 text-zinc-950"
                                  : "border-zinc-200/90 bg-white text-zinc-700",
                              )}
                            >
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "absolute inset-y-0 left-0 w-[2px] bg-zinc-950 transition-transform duration-200",
                                  highlighted ? "scale-y-100" : "scale-y-0",
                                )}
                              />
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-950" />
                              <span>{item}</span>
                            </motion.li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
                      <Link
                        to={`/onboarding?service=${activeService.slug}`}
                        className="btn-lift inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
                      >
                        Scope {activeService.group}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to="/contact"
                        className="text-xs font-semibold text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline"
                      >
                        Ask engineering lead →
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Transparent Engagement Models & Investment Tiers */}
      <section className="section border-b border-zinc-200 bg-zinc-50/50">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Engagement Models</span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl md:text-4xl">
              Clear pricing &amp; scopes{" "}
              <span className="font-serif italic font-normal text-zinc-600">
                matched to your stage.
              </span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
              Start with a focused audit, ship a fixed-scope sprint, or embed a dedicated senior pod directly into your repository.
            </p>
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

                  <p className="mt-3 rounded-md bg-zinc-50 px-3 py-2 text-[11px] text-zinc-700">
                    <span className="font-semibold text-zinc-950">Best for: </span>
                    {model.bestFor}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-zinc-100 pt-4">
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

      {/* Section 3: Kinetic Milestone Track + Horizontal Sliding Stage Ticket */}
      <section className="section border-b border-zinc-200 bg-white">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Execution Process</span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950">
                How a brief moves{" "}
                <span className="font-serif italic font-normal text-zinc-600">
                  to production.
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous delivery stage"
                onClick={() =>
                  selectPhase(
                    (activePhase - 1 + ONBOARDING_STEPS.length) %
                      ONBOARDING_STEPS.length,
                  )
                }
                className="btn-lift-outline inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-950"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Next delivery stage"
                onClick={() =>
                  selectPhase((activePhase + 1) % ONBOARDING_STEPS.length)
                }
                className="btn-lift-outline inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-950"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <Link
                to="/onboarding"
                className="group btn-lift ml-2 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
              >
                Start Onboarding
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Interactive Scrubber Track */}
          <div className="relative mt-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-8 right-8 top-4 hidden h-[1px] bg-zinc-200 sm:block"
            >
              <motion.div
                className="h-full bg-zinc-950"
                animate={{ width: `${phaseTrackPct}%` }}
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {ONBOARDING_STEPS.map((step, i) => {
                const isActive = i === activePhase;
                const isCompleted = i <= activePhase;
                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => selectPhase(i)}
                    onMouseEnter={() => selectPhase(i)}
                    className="group relative flex flex-col items-start text-left"
                  >
                    <motion.span
                      animate={{ scale: isActive ? 1.15 : 1 }}
                      transition={{ type: "spring", stiffness: 380, damping: 24 }}
                      className={cn(
                        "relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border font-mono text-xs font-semibold transition-colors duration-200",
                        isActive
                          ? "border-zinc-950 bg-zinc-950 text-white shadow-sm"
                          : isCompleted
                            ? "border-zinc-950 bg-white text-zinc-950"
                            : "border-zinc-200 bg-white text-zinc-400 group-hover:border-zinc-400 group-hover:text-zinc-950",
                      )}
                    >
                      0{i + 1}
                    </motion.span>
                    <span
                      className={cn(
                        "mt-2.5 text-xs font-bold transition-colors sm:text-sm",
                        isActive
                          ? "text-zinc-950"
                          : "text-zinc-500 group-hover:text-zinc-900",
                      )}
                    >
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact Sliding Single-Row Ticket Viewport */}
          <div className="mt-5 overflow-hidden rounded-lg border border-zinc-200 bg-white p-5 shadow-card md:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPhase.title}
                initial={{ opacity: 0, x: phaseState.dir * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: phaseState.dir * -28 }}
                transition={{ duration: 0.24, ease: EASE_OUT }}
                className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-zinc-950 text-white">
                    <PhaseIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                      Phase 0{activePhase + 1} of 0{ONBOARDING_STEPS.length}
                    </span>
                    <h3 className="mt-0.5 text-lg font-bold text-zinc-950 md:text-xl">
                      {currentPhase.title}
                    </h3>
                    <p className="mt-1 max-w-2xl text-xs leading-relaxed text-zinc-600 md:text-sm">
                      {currentPhase.desc}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 border-t border-zinc-100 pt-3 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                    Completion
                  </span>
                  <span className="mt-1 block font-serif italic text-3xl text-zinc-950">
                    {Math.round(
                      ((activePhase + 1) / ONBOARDING_STEPS.length) * 100,
                    )}
                    %
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Closing CTA Band */}
      <section className="bg-zinc-50/50 py-12 md:py-16">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              Ready to Scope?
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">
              Get a written architecture &amp; milestone plan in 3–5 business days.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/onboarding"
              className="group btn-lift inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-xs font-semibold text-white hover:bg-zinc-800"
            >
              Start Project Brief
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/contact"
              className="btn-lift-outline inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3 text-xs font-semibold text-zinc-950"
            >
              Talk to Engineering Lead
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Services;
