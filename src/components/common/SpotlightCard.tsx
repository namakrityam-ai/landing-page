import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}

export const SpotlightCard = ({
  children,
  className,
  tone = "light",
}: SpotlightCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  const spotlightGradient =
    tone === "dark"
      ? "radial-gradient(460px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,255,255,0.12), transparent 65%)"
      : "radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(10,10,10,0.065), transparent 65%)";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative overflow-hidden",
        tone === "dark" ? "card-interactive-dark" : "card-interactive",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlightGradient }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
