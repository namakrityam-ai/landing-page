import type { VisualVariant } from "@/utils/constants";
import {
  HERO_CENTERPIECE_IMG,
  SERVICE_AI_IMG,
  SERVICE_INFRA_IMG,
  SERVICE_SECURITY_IMG,
  SERVICE_WEB_IMG,
  STUDIO_ABOUT_IMG,
} from "@/assets/studioImages";
import { cn } from "@/lib/utils";

interface ArchitecturalVisualProps {
  variant: VisualVariant;
  className?: string;
  compact?: boolean;
  priority?: boolean;
  badgeText?: string;
}

const VISUAL_MEDIA: Record<
  VisualVariant,
  {
    src: string;
    alt: string;
    code: string;
  }
> = {
  ai: {
    src: SERVICE_AI_IMG,
    alt: "Frosted crystal cubes and obsidian spheres representing applied AI orchestration",
    code: "01 · Intelligence",
  },
  security: {
    src: SERVICE_SECURITY_IMG,
    alt: "Precision-machined concentric obsidian vault rings for defensive security architecture",
    code: "02 · Security",
  },
  web: {
    src: SERVICE_WEB_IMG,
    alt: "Floating frosted architectural glass planes representing production web engineering",
    code: "03 · Engineering",
  },
  infra: {
    src: SERVICE_INFRA_IMG,
    alt: "Suspended obsidian monolithic blocks representing isolated cloud infrastructure",
    code: "04 · Platform",
  },
  agencyos: {
    src: HERO_CENTERPIECE_IMG,
    alt: "Sculpted obsidian and brushed titanium architectural centerpiece for AgencyOS",
    code: "Lab · AgencyOS",
  },
  "design-system": {
    src: SERVICE_WEB_IMG,
    alt: "Layered frosted glass geometric study for Veda Design System",
    code: "Lab · Veda UI",
  },
  sentinel: {
    src: SERVICE_SECURITY_IMG,
    alt: "Obsidian vault rings representing Sentinel Scope Guard authorization framework",
    code: "Lab · Sentinel",
  },
  aegis: {
    src: SERVICE_AI_IMG,
    alt: "Glass prism optical matrix for Aegis LLM evaluation harness",
    code: "Lab · Aegis Eval",
  },
  research: {
    src: HERO_CENTERPIECE_IMG,
    alt: "Architectural prism render representing applied systems research",
    code: "R&D · Systems",
  },
  journal: {
    src: STUDIO_ABOUT_IMG,
    alt: "Minimalist architectural engineering studio interior",
    code: "Journal",
  },
};

export const ArchitecturalVisual = ({
  variant,
  className,
  compact = false,
  priority = false,
  badgeText,
}: ArchitecturalVisualProps) => {
  const meta = VISUAL_MEDIA[variant] || VISUAL_MEDIA.ai;
  const label = badgeText ?? meta.code;

  return (
    <div
      className={cn(
        "image-sheen relative overflow-hidden rounded-md border border-zinc-200/80 bg-zinc-100 select-none",
        compact ? "aspect-[16/10]" : "aspect-[16/9]",
        className,
      )}
    >
      <img
        src={meta.src}
        alt={meta.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover contrast-[1.05] brightness-[1.02] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      />

      {label && (
        <div className="pointer-events-none absolute left-3.5 top-3.5 z-10">
          <span className="inline-flex items-center whitespace-nowrap rounded-full border border-white/70 bg-white/85 px-3 py-1 font-mono text-[10px] font-semibold text-zinc-950 shadow-sm backdrop-blur-md">
            {label}
          </span>
        </div>
      )}
    </div>
  );
};
