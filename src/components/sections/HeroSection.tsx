import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Layers,
  RotateCcw,
  Shield,
} from "lucide-react";
import { TECH_STACK } from "@/utils/constants";
import { Hero3DCanvas } from "@/components/sections/Hero3DCanvas";
import { cn } from "@/lib/utils";

const BLUEPRINTS = [
  {
    id: "ai",
    shortLabel: "AI",
    label: "AI Orchestration",
    icon: Cpu,
  },
  {
    id: "security",
    shortLabel: "Security",
    label: "Security Audits",
    icon: Shield,
  },
  {
    id: "web",
    shortLabel: "Web",
    label: "Production Web",
    icon: Layers,
  },
] as const;

export const HeroSection = () => {
  const [activeTab, setActiveTab] = useState<(typeof BLUEPRINTS)[number]["id"]>("ai");
  const [resetSignal, setResetSignal] = useState(0);

  return (
    <section className="relative flex flex-col justify-between overflow-hidden border-b border-zinc-200 bg-white lg:min-h-[calc(100vh-4rem)]">
      {/* Subtle architectural line grid + soft ambient studio glow */}
      <div className="bg-grid-architectural pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_45%,transparent_85%)]" />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 right-[10%] h-[420px] w-[420px] rounded-full bg-zinc-200/45 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute bottom-10 left-[5%] h-[300px] w-[300px] rounded-full bg-zinc-100/80 blur-[90px]"
      />

      {/* Centered Single-Viewport Hero Stage */}
      <div className="container-page relative z-10 flex flex-1 items-center py-8 md:py-10 lg:py-8">
        <div className="grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column — Immediate Full-Opacity First Paint */}
          <div className="min-w-0 lg:col-span-6">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-950 animate-pulse" />
              AI Agents · SaaS Engineering · Security
            </span>

            <h1 className="mt-5 text-[2.15rem] font-bold leading-[1.08] tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
              We build production AI &amp; web software{" "}
              <span className="font-serif italic font-normal text-zinc-700">
                that ships on schedule.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base md:text-[17px]">
              NAMA Krityam partners with founders and engineering teams to deliver custom AI agent workflows, full-stack SaaS platforms, and security-hardened backends—with fixed milestones and full IP ownership.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/onboarding"
                className="group btn-lift inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 sm:px-7 sm:py-3.5"
              >
                Start a Project
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/services"
                className="group btn-lift-outline inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-950 sm:px-7 sm:py-3.5"
              >
                See Services &amp; Pricing
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-950" />
              </Link>
            </div>

            <p className="mt-3 text-xs text-zinc-500">
              Senior engineer replies within 24h · 30-min architecture call under NDA
            </p>

            {/* Grounded Engineering Guarantees */}
            <div className="mt-6 grid max-w-xl grid-cols-1 gap-2.5 border-t border-zinc-200/80 pt-5 sm:grid-cols-3 sm:gap-3">
              {[
                "100% Client IP Ownership",
                "4–8 Week Delivery Sprints",
                "Mutual NDA From Day One",
              ].map((item) => (
                <div
                  key={item}
                  className="group flex items-center gap-2 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-950 transition-colors duration-200 group-hover:bg-zinc-950 group-hover:text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Open Unbounded 3D Sculpture + Sleek Pill Dock */}
          <div className="flex min-w-0 flex-col items-center lg:col-span-6">
            <Hero3DCanvas
              mode={activeTab}
              resetSignal={resetSignal}
              className="w-full max-w-[320px] sm:max-w-[440px] lg:max-w-none"
            />

            {/* Clean Apple-Style Floating Segmented Pill */}
            <div className="-mt-2 flex justify-center">
              <div
                role="tablist"
                aria-label="Interactive 3D Architecture Modes"
                className="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-white/95 p-1 shadow-[0_10px_30px_-12px_rgba(10,10,10,0.14)] backdrop-blur-md"
              >
                {BLUEPRINTS.map((bp) => {
                  const Icon = bp.icon;
                  const active = bp.id === activeTab;
                  return (
                    <button
                      key={bp.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(bp.id)}
                      className={cn(
                        "relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200",
                        active ? "text-white" : "text-zinc-600 hover:text-zinc-950",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="blueprint-active-tab"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-zinc-950 shadow-sm"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                      <span className="relative z-10 sm:hidden">{bp.shortLabel}</span>
                      <span className="relative z-10 hidden sm:inline">{bp.label}</span>
                    </button>
                  );
                })}

                <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-zinc-200" />

                <button
                  type="button"
                  onClick={() => setResetSignal((prev) => prev + 1)}
                  title="Reset 3D orientation"
                  aria-label="Reset 3D orientation"
                  className="group inline-flex h-7 w-7 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
                >
                  <RotateCcw className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-90" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Elevated Pill Tech Marquee Pinned Cleanly at Hero Bottom */}
      <div className="relative z-10 border-t border-zinc-200 bg-zinc-50/75 py-3">
        <div className="container-page flex items-center gap-3 overflow-hidden sm:gap-6">
          <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500 sm:text-[11px]">
            Core Stack
          </span>
          <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="flex w-max animate-marquee items-center gap-3 whitespace-nowrap hover:[animation-play-state:paused]">
              {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
                <span
                  key={`${tech}-${idx}`}
                  className="cursor-default rounded-full border border-zinc-200 bg-white px-3.5 py-1 font-mono text-xs font-medium text-zinc-700 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
