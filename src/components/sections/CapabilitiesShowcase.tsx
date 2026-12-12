import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useAgentConcierge } from "@/context/AgentConciergeContext";
import { SERVICES, type VisualVariant } from "@/utils/constants";
import {
  HERO_CENTERPIECE_IMG,
  SERVICE_AI_IMG,
  SERVICE_INFRA_IMG,
  SERVICE_SECURITY_IMG,
  SERVICE_WEB_IMG,
  STUDIO_ABOUT_IMG,
} from "@/assets/studioImages";
import { EASE_OUT, fadeUp, viewportOnce } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const VARIANT_IMAGES: Record<VisualVariant, string> = {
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

const PIPELINE_TRACES: Record<string, string[]> = {
  ai: ["Intent Parse", "Schema Guard", "Human Gate"],
  security: ["Signed Scope", "SAST & Threat", "Audit Ledger"],
  web: ["Strict TS", "SSE Stream", "Playwright E2E"],
  infra: ["Docker Sandbox", "Postgres 16", "Telemetry"],
};

const SERIF_SUBTITLES: Record<string, string> = {
  ai: "Deterministic control.",
  security: "Enforced at code boundaries.",
  web: "Sub-second execution.",
  infra: "Isolated and observable.",
};

export const CapabilitiesShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { showcaseSelection } = useAgentConcierge();

  useEffect(() => {
    if (!showcaseSelection.capabilities) return;
    const idx = SERVICES.findIndex((s) => s.slug === showcaseSelection.capabilities);
    if (idx !== -1) setActiveIndex(idx);
  }, [showcaseSelection.capabilities, showcaseSelection.nonce]);

  const isRightCol = activeIndex % 2 === 1;
  const isBottomRow = activeIndex >= 2;

  return (
    <section id="capabilities" className="section border-b border-zinc-200 bg-white">
      <div className="container-page">
        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="eyebrow">Capabilities</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-5xl">
              Four disciplines under{" "}
              <span className="font-serif italic font-normal text-zinc-600">
                one technical roof.
              </span>
            </h2>
          </div>
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 hover:underline underline-offset-4"
          >
            View full service matrix
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Desktop 2D Auto-Resizing 2x2 Architectural Matrix */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 hidden h-[520px] gap-3.5 lg:grid"
          style={{
            gridTemplateColumns: isRightCol ? "1fr 1.9fr" : "1.9fr 1fr",
            gridTemplateRows: isBottomRow ? "1fr 2.05fr" : "2.05fr 1fr",
            transition:
              "grid-template-columns 520ms cubic-bezier(0.22, 1, 0.36, 1), grid-template-rows 520ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {SERVICES.map((service, idx) => {
            const isActive = idx === activeIndex;
            const Icon = service.icon;
            const imgSrc = VARIANT_IMAGES[service.visualKey] || SERVICE_AI_IMG;
            const pipeline = PIPELINE_TRACES[service.slug] || PIPELINE_TRACES.ai;
            const serifSubtitle = SERIF_SUBTITLES[service.slug] || "";

            return (
              <div
                key={service.slug}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={cn(
                  "group relative min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-lg border bg-white text-left outline-none transition-[border-color,box-shadow] duration-300 focus-visible:ring-2 focus-visible:ring-zinc-950",
                  isActive
                    ? "border-zinc-950/90 shadow-[0_24px_56px_-24px_rgba(10,10,10,0.16)]"
                    : "border-zinc-200 hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-[0_14px_32px_-16px_rgba(10,10,10,0.12)]",
                )}
              >
                {isActive ? (
                  <motion.div
                    key={`expanded-${service.slug}`}
                    initial={{ opacity: 0.65, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: EASE_OUT }}
                    className="grid h-full min-h-0 grid-cols-12"
                  >
                    {/* Left Unobstructed Studio Visual Stage */}
                    <div className="image-sheen relative col-span-6 h-full min-h-0 overflow-hidden bg-zinc-100">
                      <img loading="lazy" decoding="async"
                        src={imgSrc}
                        alt={service.title}
                        className="h-full w-full object-cover contrast-[1.06] brightness-[1.02] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="pointer-events-none absolute left-3.5 top-3.5">
                        <span className="surface-glass-light inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 font-mono text-[10px] font-semibold text-zinc-950">
                          <Icon className="h-3 w-3" />
                          0{idx + 1} · {service.group}
                        </span>
                      </div>

                      <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5">
                        <span className="surface-glass-light inline-flex flex-wrap items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium text-zinc-900">
                          <span className="animate-pulse-beam h-1.5 w-1.5 rounded-full bg-zinc-950" />
                          {pipeline.map((step, sIdx) => (
                            <span key={step} className="inline-flex items-center gap-1.5">
                              <span>{step}</span>
                              {sIdx < pipeline.length - 1 && (
                                <span aria-hidden="true" className="text-zinc-400">
                                  →
                                </span>
                              )}
                            </span>
                          ))}
                        </span>
                      </div>
                    </div>

                    {/* Right Clean Editorial Spec Column — Sized cleanly with zero clipping */}
                    <div className="col-span-6 flex min-h-0 flex-col justify-between border-l border-zinc-100 bg-white p-5 xl:p-6">
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                          0{idx + 1} · {service.group}
                        </span>
                        <h3 className="mt-1 text-lg font-bold leading-snug text-zinc-950 xl:text-xl">
                          {service.title}
                        </h3>
                        <p className="font-serif italic text-sm text-zinc-500 xl:text-base">
                          {serifSubtitle}
                        </p>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                          {service.desc}
                        </p>

                        <div className="mt-3 flex flex-col gap-1.5">
                          {service.deliverables.slice(0, 2).map((item) => (
                            <span
                              key={item}
                              className="truncate rounded-md border border-zinc-200/90 bg-zinc-50 px-2.5 py-1.5 text-[11px] font-medium text-zinc-700"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-3">
                        <Link
                          to={`/onboarding?service=${service.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="btn-lift inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
                        >
                          Scope {service.group}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          to="/services"
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-950"
                        >
                          Specs →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  /* Premium Seamless Masked Shrunk Card */
                  <motion.div
                    key={`shrunk-${service.slug}`}
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.28, ease: EASE_OUT }}
                    className="relative flex h-full min-h-0 flex-col justify-between overflow-hidden bg-white p-5"
                  >
                    {/* Right Seamless Masked Architectural Visual */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 w-[56%] overflow-hidden"
                      style={{
                        WebkitMaskImage:
                          "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 38%, black 85%)",
                        maskImage:
                          "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 38%, black 85%)",
                      }}
                    >
                      <img
                        src={imgSrc}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover opacity-85 contrast-[1.06] brightness-[1.03] transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-100"
                      />
                    </div>

                    {/* Top Row: Editorial Numeral + Crisp Circular Hover Arrow */}
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="font-serif italic text-2xl leading-none text-zinc-400 transition-colors duration-200 group-hover:text-zinc-950">
                        0{idx + 1}
                      </span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 bg-white/90 text-zinc-700 shadow-sm backdrop-blur-sm transition-all duration-200 group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white">
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    {/* Bottom Block: Clean Foreground Typography over White Left Side */}
                    <div className="relative z-10 max-w-[74%]">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                        {service.group}
                      </span>
                      <h3 className="mt-0.5 truncate text-sm font-bold text-zinc-950 xl:text-base">
                        {service.title}
                      </h3>
                      <p className="truncate font-serif italic text-xs text-zinc-500">
                        {serifSubtitle}
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </motion.div>

        {/* Mobile / Tablet Responsive Accordion Matrix */}
        <div className="mt-8 space-y-3 lg:hidden">
          {SERVICES.map((service, idx) => {
            const isActive = idx === activeIndex;
            const Icon = service.icon;
            const imgSrc = VARIANT_IMAGES[service.visualKey] || SERVICE_AI_IMG;
            return (
              <div
                key={service.slug}
                className={cn(
                  "overflow-hidden rounded-lg border bg-white transition-colors",
                  isActive ? "border-zinc-950 shadow-card" : "border-zinc-200",
                )}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border",
                        isActive
                          ? "border-zinc-950 bg-zinc-950 text-white"
                          : "border-zinc-200 bg-zinc-50 text-zinc-700",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                        0{idx + 1} · {service.group}
                      </span>
                      <span className="text-sm font-bold text-zinc-950">
                        {service.title}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" />
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: EASE_OUT }}
                      className="overflow-hidden border-t border-zinc-100"
                    >
                      <div className="space-y-4 p-4">
                        <div className="h-44 w-full overflow-hidden rounded-md border border-zinc-200 bg-zinc-100">
                          <img loading="lazy" decoding="async"
                            src={imgSrc}
                            alt={service.title}
                            className="h-full w-full object-cover contrast-[1.05] brightness-[1.02]"
                          />
                        </div>
                        <p className="text-xs leading-relaxed text-zinc-600">
                          {service.desc}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {service.deliverables.slice(0, 2).map((item) => (
                            <span
                              key={item}
                              className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                        <Link
                          to={`/onboarding?service=${service.slug}`}
                          className="btn-lift inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white"
                        >
                          Scope {service.group}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
