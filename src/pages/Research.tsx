import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, FlaskConical } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import {
  HERO_CENTERPIECE_IMG,
  SERVICE_AI_IMG,
  SERVICE_INFRA_IMG,
  SERVICE_SECURITY_IMG,
} from "@/assets/studioImages";
import { EASE_OUT } from "@/hooks/useScrollAnimation";
import { useSeo } from "@/hooks/useSeo";
import { ROUTE_SEO, buildBreadcrumbSchema } from "@/lib/seo";
import {
  RESEARCH_METHODOLOGY,
  RESEARCH_TOOLS,
  RESEARCH_TOPICS,
} from "@/utils/constants";
import { cn } from "@/lib/utils";

const STEP_IMAGES = [
  SERVICE_AI_IMG,
  SERVICE_SECURITY_IMG,
  SERVICE_INFRA_IMG,
  HERO_CENTERPIECE_IMG,
];

const STEP_TAGS = [
  "Bottleneck Isolation · Criteria",
  "State Machines · RBAC Boundaries",
  "Docker Sandbox · Failure Injection",
  "Reusable Modules · Briefs",
];

const STAIR_OFFSETS = ["lg:mt-8", "lg:mt-5", "lg:mt-2", "lg:mt-0"];

const Research = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [hoveredTrackIdx, setHoveredTrackIdx] = useState<number | null>(null);

  useSeo({
    ...ROUTE_SEO["/research"],
    jsonLd: [
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Research", path: "/research" },
      ]),
    ],
  });

  const currentStep =
    RESEARCH_METHODOLOGY[activeStep] || RESEARCH_METHODOLOGY[0];
  const currentImg = STEP_IMAGES[activeStep] || HERO_CENTERPIECE_IMG;
  const currentTag = STEP_TAGS[activeStep] || STEP_TAGS[0];

  return (
    <PageLayout>
      <section className="border-b border-zinc-200 bg-white bg-grid-architectural pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="container-page max-w-4xl">
          <span className="eyebrow">Applied Systems Research</span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
            From formal constraints to{" "}
            <span className="font-serif italic font-normal text-zinc-600">
              verified runtime architecture.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base md:text-lg">
            We do not treat research as isolated slide decks. Every experiment is tested against real Postgres workloads, isolated containers, and failure injection harnesses.
          </p>
        </div>
      </section>

      {/* Section 1: Methodology — Stepped Kinetic Elevation Cascade */}
      <section className="section border-b border-zinc-200 bg-zinc-50/40">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Methodology</span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
                How hypotheses become{" "}
                <span className="font-serif italic font-normal text-zinc-600">
                  production modules.
                </span>
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
              Hover or select any research stage
            </p>
          </div>

          {/* Desktop Ascending 4-Card Kinetic Cascade */}
          <div className="relative mt-10 hidden lg:block">
            {/* Animated SVG Vector Connector Line Behind Cards */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-10 top-12 h-24 w-[calc(100%-5rem)]"
            >
              <motion.path
                d="M 40 86 L 345 64 L 655 40 L 960 18"
                fill="none"
                stroke="#D4D4D8"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                animate={{ strokeDashoffset: [0, -24] }}
                transition={{ repeat: Infinity, duration: 2.6, ease: "linear" }}
              />
            </svg>

            <div className="relative z-10 grid grid-cols-4 items-start gap-4">
              {RESEARCH_METHODOLOGY.map((step, idx) => {
                const isActive = idx === activeStep;
                const stairOffset = STAIR_OFFSETS[idx] || "";
                const tag = STEP_TAGS[idx] || "";

                return (
                  <motion.button
                    key={step.number}
                    type="button"
                    onMouseEnter={() => setActiveStep(idx)}
                    onFocus={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    animate={{
                      y: isActive ? -10 : 0,
                      scale: isActive ? 1.02 : 1,
                      opacity: isActive ? 1 : 0.82,
                    }}
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className={cn(
                      "group relative flex h-[185px] flex-col justify-between rounded-lg border bg-white p-5 text-left transition-colors duration-200",
                      stairOffset,
                      isActive
                        ? "border-zinc-950 shadow-[0_22px_50px_-20px_rgba(10,10,10,0.18)]"
                        : "border-zinc-200 hover:border-zinc-400 hover:opacity-100",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "font-serif italic text-3xl leading-none transition-colors duration-200",
                          isActive
                            ? "text-zinc-950"
                            : "text-zinc-300 group-hover:text-zinc-700",
                        )}
                      >
                        {step.number}
                      </span>
                      <span
                        className={cn(
                          "inline-flex h-2.5 w-2.5 rounded-full transition-colors",
                          isActive
                            ? "animate-pulse-beam bg-zinc-950"
                            : "bg-zinc-200 group-hover:bg-zinc-400",
                        )}
                      />
                    </div>

                    <div>
                      <span className="block truncate font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                        {tag.split("·")[0].trim()}
                      </span>
                      <h3 className="mt-1 text-base font-bold leading-snug text-zinc-950">
                        {step.title}
                      </h3>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Mobile Compact Stage Selector */}
          <div className="mt-8 grid grid-cols-2 gap-2.5 lg:hidden">
            {RESEARCH_METHODOLOGY.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={cn(
                    "rounded-lg border p-3.5 text-left transition-all",
                    isActive
                      ? "border-zinc-950 bg-white shadow-sm"
                      : "border-zinc-200 bg-white/70",
                  )}
                >
                  <span className="font-mono text-[10px] font-semibold text-zinc-500">
                    STAGE {step.number}
                  </span>
                  <p className="mt-1 text-xs font-bold text-zinc-950">
                    {step.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Compact Readout Bar Directly Beneath Cascade */}
          <div className="mt-5 rounded-lg border border-zinc-200 bg-white p-5 shadow-card md:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: EASE_OUT }}
                className="grid items-center gap-6 lg:grid-cols-12"
              >
                <div className="h-[155px] min-w-0 overflow-hidden rounded-md border border-zinc-200 bg-zinc-100 lg:col-span-4">
                  <img loading="lazy" decoding="async"
                    src={currentImg}
                    alt={currentStep.title}
                    className="h-full w-full object-cover contrast-[1.06] brightness-[1.02]"
                  />
                </div>

                <div className="flex min-w-0 flex-col justify-between lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                      Stage {currentStep.number} of 0{RESEARCH_METHODOLOGY.length} ·{" "}
                      {currentTag}
                    </span>
                    <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-0.5 font-mono text-[10px] font-medium text-zinc-800">
                      Verified Workflow
                    </span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-zinc-950 md:text-2xl">
                    {currentStep.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {currentStep.desc}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Section 2: Active Tracks — Compact 2-Column Telemetry Pill Grid with Gliding Hover Frame */}
      <section className="section border-b border-zinc-200 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Active Tracks</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950">
              Current areas of{" "}
              <span className="font-serif italic font-normal text-zinc-600">
                investigation.
              </span>
            </h2>
          </div>

          <div
            onMouseLeave={() => setHoveredTrackIdx(null)}
            className="mt-8 grid gap-3 md:grid-cols-2"
          >
            {RESEARCH_TOPICS.map((topic, idx) => {
              const hovered = hoveredTrackIdx === idx;
              return (
                <div
                  key={topic.title}
                  onMouseEnter={() => setHoveredTrackIdx(idx)}
                  className="relative flex items-center justify-between gap-4 rounded-lg border border-zinc-200 bg-white p-4 transition-colors duration-200"
                >
                  {hovered && (
                    <motion.span
                      layoutId="research-track-hover"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="pointer-events-none absolute inset-0 rounded-lg border border-zinc-950 bg-zinc-50/70"
                    />
                  )}

                  <div className="relative z-10 flex items-center gap-3.5">
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors duration-200",
                        hovered
                          ? "border-zinc-950 bg-zinc-950 text-white"
                          : "border-zinc-200 bg-zinc-50 text-zinc-950",
                      )}
                    >
                      <FlaskConical className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-zinc-950">
                        {topic.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                        {topic.area}
                      </p>
                    </div>
                  </div>

                  <span className="relative z-10 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-[10px] font-medium text-zinc-800">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        topic.status === "Completed" ? "bg-zinc-400" : "bg-zinc-950",
                      )}
                    />
                    {topic.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Standards & Ecosystem — Compact Corner-Bracket Reveal Cards */}
      <section className="section bg-zinc-50/40">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Standards &amp; Ecosystem</span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950">
                Foundational standards{" "}
                <span className="font-serif italic font-normal text-zinc-600">
                  our team builds upon.
                </span>
              </h2>
            </div>
            <Link
              to="/resources"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 underline-offset-4 hover:underline"
            >
              Browse Engineering Library
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RESEARCH_TOOLS.map((tool, idx) => (
              <a
                key={tool.name}
                href={tool.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col justify-between rounded-lg border border-zinc-200/80 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-card"
              >
                {/* Animated Architectural L-Brackets in All 4 Corners */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2 top-2 h-2 w-2 border-l-2 border-t-2 border-zinc-950 opacity-0 transition-all duration-300 group-hover:left-1.5 group-hover:top-1.5 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-2 h-2 w-2 border-r-2 border-t-2 border-zinc-950 opacity-0 transition-all duration-300 group-hover:right-1.5 group-hover:top-1.5 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-2 h-2 w-2 border-b-2 border-l-2 border-zinc-950 opacity-0 transition-all duration-300 group-hover:bottom-1.5 group-hover:left-1.5 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 right-2 h-2 w-2 border-b-2 border-r-2 border-zinc-950 opacity-0 transition-all duration-300 group-hover:bottom-1.5 group-hover:right-1.5 group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif italic text-2xl leading-none text-zinc-300 transition-colors duration-200 group-hover:text-zinc-950">
                      0{idx + 1}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-950" />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-zinc-950">
                    {tool.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                    {tool.desc}
                  </p>
                </div>

                <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 transition-colors group-hover:text-zinc-950">
                  Reference Standard
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Research;
