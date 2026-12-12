import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, type PanInfo } from "framer-motion";
import { useAgentConcierge } from "@/context/AgentConciergeContext";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
} from "lucide-react";
import {
  HERO_CENTERPIECE_IMG,
  SERVICE_AI_IMG,
  SERVICE_INFRA_IMG,
  SERVICE_SECURITY_IMG,
  SERVICE_WEB_IMG,
  STUDIO_ABOUT_IMG,
} from "@/assets/studioImages";
import { fadeUp, viewportOnce } from "@/hooks/useScrollAnimation";
import { PRODUCTS, type VisualVariant } from "@/utils/constants";
import { cn } from "@/lib/utils";

const LAB_IMAGES: Record<VisualVariant, string> = {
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
  agencyos: "Multi-agent virtual company runtime.",
  "veda-design-system": "Monochrome gallery-grade primitives.",
  "sentinel-scope-guard": "Signed authorization boundaries.",
  "aegis-eval-harness": "Deterministic LLM regression gates.",
};

export const LabSystemsShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { showcaseSelection } = useAgentConcierge();
  const total = PRODUCTS.length;

  useEffect(() => {
    if (!showcaseSelection.lab) return;
    const idx = PRODUCTS.findIndex((p) => p.slug === showcaseSelection.lab);
    if (idx !== -1) setActiveIndex(idx);
  }, [showcaseSelection.lab, showcaseSelection.nonce]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -65 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 65 || info.velocity.x > 300) {
      goPrev();
    }
  };

  return (
    <section id="lab-systems" className="section overflow-hidden border-b border-zinc-200 bg-zinc-50/50 text-zinc-950">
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
            <span className="eyebrow">Products &amp; Accelerators</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-5xl">
              Production platforms{" "}
              <span className="font-serif italic font-normal text-zinc-600">
                ready for deployment.
              </span>
            </h2>
          </div>
          <Link
            to="/products"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 hover:underline underline-offset-4"
          >
            Explore all platforms
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Left Index Rail + Right Interactive 3D Layered Perspective Card Deck */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left Typographic Hairline Rail */}
          <div className="lg:col-span-4">
            <div className="divide-y divide-zinc-200 border-y border-zinc-200">
              {PRODUCTS.map((product, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={product.slug}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "group relative flex w-full items-center justify-between gap-3 py-4 pl-4 pr-2 text-left transition-colors duration-200",
                      isActive ? "bg-white/90" : "hover:bg-white/60",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="lab-deck-rail"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        aria-hidden="true"
                        className="absolute inset-y-2 left-0 w-[2px] bg-zinc-950"
                      />
                    )}

                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "font-serif italic text-xl leading-none transition-colors",
                            isActive
                              ? "text-zinc-950"
                              : "text-zinc-400 group-hover:text-zinc-700",
                          )}
                        >
                          0{idx + 1}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                          {product.category}
                        </span>
                      </div>
                      <h3
                        className={cn(
                          "mt-1 truncate text-sm font-bold transition-colors md:text-base",
                          isActive
                            ? "text-zinc-950"
                            : "text-zinc-600 group-hover:text-zinc-950",
                        )}
                      >
                        {product.name}
                      </h3>
                    </div>

                    <ArrowRight
                      className={cn(
                        "h-3.5 w-3.5 shrink-0 transition-all duration-200",
                        isActive
                          ? "translate-x-0 text-zinc-950 opacity-100"
                          : "-translate-x-1 text-zinc-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                      )}
                    />
                  </button>
                );
              })}
            </div>

            {/* Deck Controls */}
            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous lab system"
                  className="btn-lift-outline inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next lab system"
                  className="btn-lift-outline inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <span className="ml-2 font-mono text-xs font-medium text-zinc-500">
                  0{activeIndex + 1} / 0{total}
                </span>
              </div>

              <span className="font-mono text-[11px] text-zinc-500">
                Swipe card or click stack
              </span>
            </div>
          </div>

          {/* Right Interactive Card — Zero-Overflow Mobile Card + 3D Perspective Deck on sm+ */}
          <div className="min-w-0 lg:col-span-8">
            {/* Mobile Clean Single Active Card (No horizontal overflow or clipping) */}
            {(() => {
              const mobileProduct = PRODUCTS[activeIndex] || PRODUCTS[0];
              const mobileImg =
                LAB_IMAGES[mobileProduct.visualKey] || HERO_CENTERPIECE_IMG;
              const mobileSubtitle =
                SERIF_SUBTITLES[mobileProduct.slug] || mobileProduct.status;
              return (
                <div className="overflow-hidden rounded-lg border border-zinc-950/90 bg-white shadow-soft sm:hidden">
                  <div className="relative h-44 w-full overflow-hidden bg-zinc-100">
                    <img loading="lazy" decoding="async"
                      src={mobileImg}
                      alt={mobileProduct.name}
                      className="h-full w-full object-cover contrast-[1.06] brightness-[1.02]"
                    />
                    <span className="surface-glass-light absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold text-zinc-950">
                      <Layers className="h-3 w-3" />
                      0{activeIndex + 1} · {mobileProduct.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                      {mobileProduct.status}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-zinc-950">
                      {mobileProduct.name}
                    </h3>
                    <p className="font-serif italic text-sm text-zinc-500">
                      {mobileSubtitle}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                      {mobileProduct.desc}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3.5">
                      <Link
                        to={`/onboarding?interest=${mobileProduct.slug}`}
                        className="btn-lift inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white"
                      >
                        Request Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to="/products"
                        className="text-xs font-semibold text-zinc-600 hover:text-zinc-950"
                      >
                        Specs →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Tablet & Desktop 3D Perspective Layered Deck */}
            <div
              className="relative hidden h-[420px] sm:block lg:h-[430px] lg:pr-16"
              style={{ perspective: "1200px" }}
            >
              {PRODUCTS.map((product, idx) => {
                const offset = (idx - activeIndex + total) % total;
                const isFront = offset === 0;
                const imgSrc = LAB_IMAGES[product.visualKey] || HERO_CENTERPIECE_IMG;
                const serifSubtitle = SERIF_SUBTITLES[product.slug] || product.status;
                const stackParts = product.architecture
                  .split("·")
                  .map((s) => s.trim())
                  .slice(0, 3);

                return (
                  <motion.div
                    key={product.slug}
                    initial={false}
                    animate={{
                      x: offset * 24,
                      y: offset * 9,
                      scale: 1 - offset * 0.055,
                      rotateY: -offset * 2.4,
                      opacity: isFront ? 1 : Math.max(0.45, 1 - offset * 0.19),
                    }}
                    whileHover={
                      isFront
                        ? undefined
                        : {
                            x: offset * 24 + 8,
                            y: offset * 9 - 4,
                          }
                    }
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    drag={isFront ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.22}
                    onDragEnd={isFront ? handleDragEnd : undefined}
                    onClick={() => {
                      if (!isFront) setActiveIndex(idx);
                    }}
                    style={{
                      zIndex: total * 10 - offset * 10,
                      transformOrigin: "left center",
                    }}
                    className={cn(
                      "group absolute inset-y-0 left-0 right-0 overflow-hidden rounded-lg border bg-white lg:right-16",
                      isFront
                        ? "cursor-grab border-zinc-950/90 shadow-[0_28px_64px_-24px_rgba(10,10,10,0.18)] active:cursor-grabbing"
                        : "cursor-pointer border-zinc-200 shadow-card",
                    )}
                  >
                    <div className="grid h-full min-h-0 sm:grid-cols-12">
                      {/* Left Unobstructed Studio Visual */}
                      <div className="image-sheen relative h-44 overflow-hidden bg-zinc-100 sm:col-span-6 sm:h-full">
                        <img
                          src={imgSrc}
                          alt={product.name}
                          loading={idx === 0 ? "eager" : "lazy"}
                          draggable={false}
                          className="h-full w-full object-cover contrast-[1.06] brightness-[1.02] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />

                        <div className="pointer-events-none absolute left-3.5 top-3.5">
                          <span className="surface-glass-light inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 font-mono text-[10px] font-semibold text-zinc-950">
                            <Layers className="h-3 w-3" />
                            0{idx + 1} · {product.category}
                          </span>
                        </div>

                        <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 hidden sm:block">
                          <span className="surface-glass-light inline-flex flex-wrap items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium text-zinc-900">
                            <span className="animate-pulse-beam h-1.5 w-1.5 rounded-full bg-zinc-950" />
                            {stackParts.map((part, sIdx) => (
                              <span key={part} className="inline-flex items-center gap-1.5">
                                <span>{part}</span>
                                {sIdx < stackParts.length - 1 && (
                                  <span aria-hidden="true" className="text-zinc-400">
                                    ·
                                  </span>
                                )}
                              </span>
                            ))}
                          </span>
                        </div>
                      </div>

                      {/* Right Concise Editorial Spec Panel */}
                      <div className="flex min-h-0 flex-col justify-between border-t border-zinc-100 bg-white p-5 sm:col-span-6 sm:border-l sm:border-t-0 xl:p-6">
                        <div className="min-w-0">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                            {product.status}
                          </span>
                          <h3 className="mt-1 text-xl font-bold leading-snug text-zinc-950">
                            {product.name}
                          </h3>
                          <p className="font-serif italic text-sm text-zinc-500 xl:text-base">
                            {serifSubtitle}
                          </p>
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                            {product.desc}
                          </p>

                          <div className="mt-3.5 hidden flex-col gap-1.5 sm:flex">
                            {product.highlights.slice(0, 2).map((item) => (
                              <span
                                key={item}
                                className="flex items-center gap-2 rounded-md border border-zinc-200/90 bg-zinc-50 px-2.5 py-1.5 text-[11px] font-medium text-zinc-700"
                              >
                                <CheckCircle2 className="h-3 w-3 shrink-0 text-zinc-950" />
                                <span className="truncate">{item}</span>
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-3">
                          <Link
                            to={`/onboarding?interest=${product.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="btn-lift inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
                          >
                            Request Demo
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                          <Link
                            to="/products"
                            onClick={(e) => e.stopPropagation()}
                            className="text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-950"
                          >
                            Specs →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
