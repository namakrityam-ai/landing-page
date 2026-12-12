import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Eye, Layers, X } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { ArchitecturalVisual } from "@/components/common/ArchitecturalVisual";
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
import { ROUTE_SEO, buildBreadcrumbSchema } from "@/lib/seo";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductItem,
  type VisualVariant,
} from "@/utils/constants";
import { cn } from "@/lib/utils";

const PRODUCT_IMAGES: Record<VisualVariant, string> = {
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

const NODE_COORDS = [
  { x: 95, y: 80 },
  { x: 305, y: 80 },
  { x: 305, y: 205 },
  { x: 95, y: 205 },
];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeSlug, setActiveSlug] = useState<string>(PRODUCTS[0]?.slug ?? "agencyos");
  const [viewportMode, setViewportMode] = useState<"visual" | "blueprint">("visual");
  const [hoveredNodeIdx, setHoveredNodeIdx] = useState<number | null>(null);
  const [selectedModal, setSelectedModal] = useState<ProductItem | null>(null);

  useSeo({
    ...ROUTE_SEO["/products"],
    jsonLd: [
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Lab Systems", path: "/products" },
      ]),
    ],
  });

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const activeProduct =
    filtered.find((p) => p.slug === activeSlug) || filtered[0] || PRODUCTS[0];

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    const nextList =
      cat === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);
    if (nextList.length > 0 && !nextList.some((p) => p.slug === activeSlug)) {
      setActiveSlug(nextList[0].slug);
    }
  };

  const stackNodes = activeProduct.architecture
    .split("·")
    .map((s) => s.trim())
    .slice(0, 4);
  const productImg = PRODUCT_IMAGES[activeProduct.visualKey] || HERO_CENTERPIECE_IMG;

  return (
    <PageLayout>
      {/* Compact Header — Immediate Full-Opacity First Paint */}
      <section className="border-b border-zinc-200 bg-white bg-grid-architectural pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="container-page max-w-4xl">
          <span className="eyebrow">Products &amp; Engineering Accelerators</span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
            Production platforms ready for{" "}
            <span className="font-serif italic font-normal text-zinc-600">
              client deployment.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base md:text-lg">
            Alongside bespoke engineering, we ship battle-tested multi-agent runtimes, security scope validators, and UI frameworks that cut months off your build timeline.
          </p>
        </div>
      </section>

      {/* Compact Spring Selector Dock + Dual-Mode Interactive Architecture Stage */}
      <section className="section border-b border-zinc-200 bg-zinc-50/40">
        <div className="container-page">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <span className="eyebrow">Systems Workbench</span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">
                Explore platforms &amp;{" "}
                <span className="font-serif italic font-normal text-zinc-600">
                  live system topology.
                </span>
              </h2>
            </div>

            {/* Spring Pill Category Filter */}
            <div className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 shadow-card sm:rounded-full">
              {PRODUCT_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={cn(
                      "relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200",
                      active ? "text-white" : "text-zinc-600 hover:text-zinc-950",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="products-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-zinc-950 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact Horizontal Spring Selector Dock */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => {
                const isSelected = product.slug === activeProduct.slug;
                const thumb =
                  PRODUCT_IMAGES[product.visualKey] || HERO_CENTERPIECE_IMG;
                return (
                  <motion.button
                    key={product.slug}
                    layout
                    type="button"
                    onClick={() => {
                      setActiveSlug(product.slug);
                      setHoveredNodeIdx(null);
                    }}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-lg border bg-white p-3 text-left transition-all duration-200",
                      isSelected
                        ? "border-transparent shadow-[0_14px_34px_-16px_rgba(10,10,10,0.14)]"
                        : "border-zinc-200 hover:-translate-y-0.5 hover:border-zinc-400",
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="product-dock-active"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="pointer-events-none absolute inset-0 rounded-lg border-2 border-zinc-950"
                      />
                    )}
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-md border border-zinc-200 bg-zinc-100">
                      <img loading="lazy" decoding="async"
                        src={thumb}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block truncate font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
                        {product.status}
                      </span>
                      <span className="mt-0.5 block truncate text-xs font-bold text-zinc-950 sm:text-sm">
                        {product.name}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Main Interactive Dual-Mode Workbench Stage */}
          <div className="mt-5 rounded-lg border border-zinc-200 bg-white p-5 shadow-soft md:p-6">
            <div className="grid items-stretch gap-6 lg:grid-cols-12">
              {/* Left Dual-Mode Viewport: Studio Visual OR Live SVG Architecture Blueprint */}
              <div className="relative h-[280px] min-w-0 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 sm:h-[320px] lg:col-span-6">
                {/* Floating Mode Toggle */}
                <div className="absolute right-3.5 top-3.5 z-20 inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white/90 p-1 shadow-sm backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setViewportMode("visual")}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors",
                      viewportMode === "visual"
                        ? "bg-zinc-950 text-white"
                        : "text-zinc-600 hover:text-zinc-950",
                    )}
                  >
                    <Eye className="h-3 w-3" />
                    Visual
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewportMode("blueprint")}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors",
                      viewportMode === "blueprint"
                        ? "bg-zinc-950 text-white"
                        : "text-zinc-600 hover:text-zinc-950",
                    )}
                  >
                    <Layers className="h-3 w-3" />
                    Blueprint
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {viewportMode === "visual" ? (
                    <motion.div
                      key={`visual-${activeProduct.slug}`}
                      initial={{ opacity: 0.4, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.4 }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      className="relative h-full w-full"
                    >
                      <img loading="lazy" decoding="async"
                        src={productImg}
                        alt={activeProduct.name}
                        className="h-full w-full object-cover contrast-[1.06] brightness-[1.02]"
                      />
                      <span className="surface-glass-light pointer-events-none absolute left-3.5 top-3.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold text-zinc-950">
                        {activeProduct.category} · {activeProduct.status}
                      </span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`blueprint-${activeProduct.slug}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                      className="relative flex h-full w-full flex-col justify-between bg-grid-architectural bg-white p-4"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                        Live System Topology · {activeProduct.name}
                      </span>

                      <svg
                        viewBox="0 0 400 265"
                        className="h-full w-full select-none"
                        role="img"
                        aria-label={`${activeProduct.name} architecture graph`}
                      >
                        {/* Animated Dashed Data-Flow Paths */}
                        <motion.path
                          d="M 95 80 L 305 80 L 305 205 L 95 205 Z"
                          fill="none"
                          stroke="#D4D4D8"
                          strokeWidth="1.5"
                          strokeDasharray="6 6"
                          animate={{ strokeDashoffset: [0, -24] }}
                          transition={{
                            repeat: Infinity,
                            duration: 2.4,
                            ease: "linear",
                          }}
                        />
                        <motion.line
                          x1="95"
                          y1="80"
                          x2="305"
                          y2="205"
                          stroke="#18181B"
                          strokeOpacity="0.22"
                          strokeWidth="1.25"
                          strokeDasharray="4 4"
                          animate={{ strokeDashoffset: [0, -16] }}
                          transition={{
                            repeat: Infinity,
                            duration: 2,
                            ease: "linear",
                          }}
                        />

                        {/* Architecture Stack Nodes */}
                        {stackNodes.map((node, nIdx) => {
                          const pos = NODE_COORDS[nIdx] || NODE_COORDS[0];
                          const isHovered = hoveredNodeIdx === nIdx;
                          return (
                            <g
                              key={node}
                              onMouseEnter={() => setHoveredNodeIdx(nIdx)}
                              onMouseLeave={() => setHoveredNodeIdx(null)}
                              className="cursor-pointer"
                            >
                              <rect
                                x={pos.x - 68}
                                y={pos.y - 24}
                                width={136}
                                height={48}
                                rx={8}
                                fill={isHovered ? "#09090B" : "#FFFFFF"}
                                stroke={isHovered ? "#09090B" : "#D4D4D8"}
                                strokeWidth={isHovered ? 2 : 1.25}
                              />
                              <text
                                x={pos.x - 54}
                                y={pos.y - 6}
                                fontSize="9"
                                fontFamily="JetBrains Mono, monospace"
                                fill={isHovered ? "#A1A1AA" : "#71717A"}
                              >
                                NODE 0{nIdx + 1}
                              </text>
                              <text
                                x={pos.x - 54}
                                y={pos.y + 12}
                                fontSize="12"
                                fontWeight="700"
                                fontFamily="Plus Jakarta Sans, sans-serif"
                                fill={isHovered ? "#FFFFFF" : "#09090B"}
                              >
                                {node}
                              </text>
                            </g>
                          );
                        })}
                      </svg>

                      <span className="font-mono text-[10px] text-zinc-500">
                        Hover any module node to inspect system boundaries
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right Compact Specification Panel */}
              <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProduct.slug}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                    className="flex h-full flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                          {activeProduct.category} · {activeProduct.status}
                        </span>
                        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-700">
                          {stackNodes.length} Modules
                        </span>
                      </div>

                      <h3 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">
                        {activeProduct.name}
                      </h3>
                      <p className="mt-1 font-serif italic text-base text-zinc-600">
                        {activeProduct.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                        {activeProduct.desc}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-zinc-100 pt-4">
                        {activeProduct.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs leading-snug text-zinc-800 sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-950" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedModal(activeProduct)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 underline-offset-4 transition-transform duration-200 hover:translate-x-0.5 hover:underline"
                      >
                        Inspect Full Architecture →
                      </button>
                      <Link
                        to={`/onboarding?interest=${activeProduct.slug}`}
                        className="btn-lift inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
                      >
                        Request Access
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deployment & Licensing Guarantees — Complete SaaS Context */}
      <section className="section border-b border-zinc-200 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Deployment &amp; Licensing</span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              How teams adopt our{" "}
              <span className="font-serif italic font-normal text-zinc-600">
                platforms &amp; accelerators.
              </span>
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Self-Hosted in Your Cloud",
                desc: "Every system deploys cleanly inside your own AWS, GCP, or on-prem Docker / Kubernetes infrastructure—zero forced vendor SaaS lock-in.",
              },
              {
                num: "02",
                title: "Full Source Code & Docs",
                desc: "Licensed deployments include clean TypeScript/Python repositories, database migrations, automated tests, and architecture runbooks.",
              },
              {
                num: "03",
                title: "Custom Integration Sprint",
                desc: "Our engineers wire authentication, internal APIs, RBAC policies, and approval workflows directly into your existing stack in 2–4 weeks.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-lg border border-zinc-200 bg-zinc-50/40 p-6 transition-colors hover:border-zinc-400 hover:bg-white"
              >
                <span className="font-serif italic text-3xl text-zinc-300">
                  {item.num}
                </span>
                <h3 className="mt-3 text-base font-bold text-zinc-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Walkthrough CTA Band */}
      <section className="bg-zinc-50/40 py-12 md:py-16">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              Live Architecture Demo
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">
              Want a live walkthrough of {activeProduct.name}?
            </h2>
          </div>
          <Link
            to={`/onboarding?interest=${activeProduct.slug}`}
            className="btn-lift inline-flex shrink-0 items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-xs font-semibold text-white hover:bg-zinc-800"
          >
            Schedule Technical Walkthrough
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Architecture Inspection Modal */}
      <AnimatePresence>
        {selectedModal && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="w-full max-w-2xl rounded-lg border border-zinc-200 bg-white p-6 shadow-2xl md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                    {selectedModal.category} · {selectedModal.status}
                  </span>
                  <h2
                    id="product-modal-title"
                    className="mt-1 text-2xl font-bold text-zinc-950"
                  >
                    {selectedModal.name}
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setSelectedModal(null)}
                  className="btn-lift-outline inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5">
                <ArchitecturalVisual
                  variant={selectedModal.visualKey}
                  badgeText={selectedModal.architecture}
                  compact
                />

                <p className="text-sm leading-relaxed text-zinc-600">
                  {selectedModal.desc}
                </p>

                <div>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                    Key Capabilities
                  </p>
                  <ul className="space-y-2">
                    {selectedModal.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-800"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-5">
                  <span className="font-mono text-xs text-zinc-500">
                    {selectedModal.architecture}
                  </span>
                  <Link
                    to={`/onboarding?interest=${selectedModal.slug}`}
                    className="btn-lift inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
                  >
                    Schedule Walkthrough
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
};

export default Products;
