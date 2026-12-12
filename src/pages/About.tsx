import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { STUDIO_ABOUT_IMG } from "@/assets/studioImages";
import { EASE_OUT } from "@/hooks/useScrollAnimation";
import { useSeo } from "@/hooks/useSeo";
import {
  ROUTE_SEO,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from "@/lib/seo";
import { STUDIO_ADVANTAGES, SITE_CONFIG } from "@/utils/constants";
import { cn } from "@/lib/utils";

const QUADRANT_PATHS = [
  "M 110 110 L 110 18 A 92 92 0 0 1 202 110 Z", // Top-Right (01)
  "M 110 110 L 202 110 A 92 92 0 0 1 110 202 Z", // Bottom-Right (02)
  "M 110 110 L 110 202 A 92 92 0 0 1 18 110 Z", // Bottom-Left (03)
  "M 110 110 L 18 110 A 92 92 0 0 1 110 18 Z", // Top-Left (04)
];

const QUADRANT_LABELS = [
  { x: 156, y: 66 },
  { x: 156, y: 160 },
  { x: 64, y: 160 },
  { x: 64, y: 66 },
];

const About = () => {
  const [activePillar, setActivePillar] = useState(0);
  const parallaxRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  useSeo({
    ...ROUTE_SEO["/about"],
    jsonLd: [
      buildOrganizationSchema(),
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  });

  const currentPillar = STUDIO_ADVANTAGES[activePillar] || STUDIO_ADVANTAGES[0];

  return (
    <PageLayout>
      <section className="border-b border-zinc-200 bg-white bg-grid-architectural pt-14 pb-14 md:pt-20 md:pb-16">
        <div className="container-page">
          <div className="max-w-4xl">
            <span className="eyebrow">About {SITE_CONFIG.name}</span>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
              Senior software engineering,{" "}
              <span className="font-serif italic font-normal text-zinc-600">
                grounded in discipline.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base md:text-lg">
              NAMA Krityam ({SITE_CONFIG.sanskrit}) is a software engineering and applied AI company headquartered in {SITE_CONFIG.location}. We partner directly with founders and product teams to ship production software that stays fast, secure, and maintainable years after launch.
            </p>
          </div>

          {/* Grounded Studio Guarantees Strip */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { value: "100%", label: "Client IP Ownership" },
              { value: "24h", label: "Engineering Response SLA" },
              { value: "Day 1", label: "Mutual NDA Protection" },
              { value: "4–8 wk", label: "Core Build Sprints" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-zinc-200 bg-white/90 px-4 py-3.5"
              >
                <span className="font-serif italic text-2xl text-zinc-950 sm:text-3xl">
                  {stat.value}
                </span>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Compact Scroll-Linked Parallax Studio Aperture */}
          <div
            ref={parallaxRef}
            className="relative mt-10 h-[230px] overflow-hidden rounded-lg border border-zinc-200/90 bg-zinc-100 shadow-[0_24px_64px_-24px_rgba(10,10,10,0.14)] sm:h-[300px]"
          >
            <motion.img
              src={STUDIO_ABOUT_IMG}
              alt="NAMA Krityam architectural engineering and research studio"
              loading="eager"
              style={{ y: imageY }}
              className="h-[118%] w-full -translate-y-[8%] object-cover contrast-[1.04] brightness-[1.02]"
            />
            <div className="pointer-events-none absolute left-4 top-4">
              <span className="surface-glass-light inline-flex items-center rounded-full px-3.5 py-1.5 font-mono text-[10px] font-semibold text-zinc-950 sm:text-[11px]">
                NAMA KRITYAM · {SITE_CONFIG.location.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Ethos — Interactive Rotating SVG Precision Compass Dial */}
      <section className="section border-b border-zinc-200 bg-zinc-50/40">
        <div className="container-page">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="eyebrow">Engineering Ethos</span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
                Why we operate as a{" "}
                <span className="font-serif italic font-normal text-zinc-600">
                  technical laboratory.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm leading-relaxed text-zinc-600">
                Modern software failures rarely come from a lack of features—they come from brittle boundaries, unguarded AI tool calls, unclear ownership, and untestable glue code.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-6 shadow-soft md:p-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              {/* Left Interactive Rotating Precision Compass Dial */}
              <div className="flex flex-col items-center justify-center lg:col-span-5">
                <svg
                  viewBox="0 0 220 220"
                  className="h-[220px] w-[220px] select-none"
                  role="img"
                  aria-label="Studio principles interactive dial"
                >
                  {/* Concentric Architectural Hairline Rings */}
                  <circle
                    cx="110"
                    cy="110"
                    r="102"
                    fill="none"
                    stroke="#E4E4E7"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="92"
                    fill="#FAFAFA"
                    stroke="#E4E4E7"
                    strokeWidth="1"
                  />

                  {/* Interactive Quadrants */}
                  {STUDIO_ADVANTAGES.map((pillar, idx) => {
                    const isActive = idx === activePillar;
                    const labelPos = QUADRANT_LABELS[idx] || QUADRANT_LABELS[0];
                    return (
                      <g
                        key={pillar.number}
                        onClick={() => setActivePillar(idx)}
                        onMouseEnter={() => setActivePillar(idx)}
                        className="cursor-pointer"
                      >
                        <path
                          d={QUADRANT_PATHS[idx]}
                          fill={isActive ? "#F4F4F5" : "#FFFFFF"}
                          stroke="#E4E4E7"
                          strokeWidth="1"
                        />
                        <text
                          x={labelPos.x}
                          y={labelPos.y}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize="12"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight={isActive ? "700" : "500"}
                          fill={isActive ? "#09090B" : "#A1A1AA"}
                        >
                          {pillar.number}
                        </text>
                      </g>
                    );
                  })}

                  {/* Rotating Obsidian Quadrant Arc + Indicator Needle */}
                  <motion.g
                    animate={{ rotate: activePillar * 90 }}
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    style={{ originX: "110px", originY: "110px" }}
                  >
                    <path
                      d="M 110 18 A 92 92 0 0 1 202 110"
                      fill="none"
                      stroke="#09090B"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <line
                      x1="110"
                      y1="110"
                      x2="152"
                      y2="68"
                      stroke="#09090B"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="152" cy="68" r="3.5" fill="#09090B" />
                  </motion.g>

                  {/* Center Hub Displaying Active Numeral */}
                  <circle
                    cx="110"
                    cy="110"
                    r="28"
                    fill="#09090B"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <text
                    x="110"
                    y="110"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="16"
                    fontStyle="italic"
                    fontFamily="Instrument Serif, Georgia, serif"
                    fill="#FFFFFF"
                  >
                    {currentPillar.number}
                  </text>
                </svg>

                <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                  Hover quadrants to rotate compass
                </span>
              </div>

              {/* Right Manifesto Readout & Compact Selector Pills */}
              <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
                <div className="min-h-[155px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentPillar.number}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                    >
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                        Operating Principle {currentPillar.number} of 0
                        {STUDIO_ADVANTAGES.length}
                      </span>
                      <h3 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">
                        {currentPillar.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-base">
                        {currentPillar.desc}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* 4 Compact Selector Pills */}
                <div className="mt-6 grid grid-cols-2 gap-2 border-t border-zinc-100 pt-5 sm:grid-cols-4">
                  {STUDIO_ADVANTAGES.map((pillar, idx) => {
                    const isActive = idx === activePillar;
                    return (
                      <button
                        key={pillar.number}
                        type="button"
                        onClick={() => setActivePillar(idx)}
                        className={cn(
                          "rounded-md border px-3 py-2 text-left transition-all duration-200",
                          isActive
                            ? "border-zinc-950 bg-zinc-950 text-white"
                            : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400 hover:bg-white hover:text-zinc-950",
                        )}
                      >
                        <span
                          className={cn(
                            "block font-mono text-[10px]",
                            isActive ? "text-zinc-400" : "text-zinc-400",
                          )}
                        >
                          {pillar.number}
                        </span>
                        <span className="mt-0.5 block truncate text-[11px] font-semibold">
                          {pillar.title.split(" ")[0]} {pillar.title.split(" ")[1]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Split Hairline Architectural Band (Zero Box Clutter) */}
      <section className="bg-white py-14 md:py-16">
        <div className="container-page">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="eyebrow">Work With Us</span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">
                Let&apos;s scope your next{" "}
                <span className="font-serif italic font-normal text-zinc-600">
                  architecture milestone.
                </span>
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-600">
                Direct technical dialogue with our engineering leads—no commission sales intermediaries.
              </p>
            </div>

            <div className="divide-y divide-zinc-200 border-y border-zinc-200 lg:col-span-6">
              <Link
                to="/onboarding"
                className="group relative flex items-center justify-between gap-4 py-5 transition-colors hover:bg-zinc-50/60"
              >
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                    01 · Structured Intake
                  </span>
                  <span className="mt-1 block text-lg font-bold text-zinc-950">
                    Start Project Brief
                  </span>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-950 transition-all duration-200 group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white">
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-zinc-950 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </Link>

              <Link
                to="/contact"
                className="group relative flex items-center justify-between gap-4 py-5 transition-colors hover:bg-zinc-50/60"
              >
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                    02 · Direct Engineering Line
                  </span>
                  <span className="mt-1 block text-lg font-bold text-zinc-950">
                    Contact Studio
                  </span>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-950 transition-all duration-200 group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-zinc-950 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default About;
