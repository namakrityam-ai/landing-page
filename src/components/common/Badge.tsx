// File: Badge.tsx
// Purpose: Small label/chip for categories and statuses.
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "default" | "accent" | "dark";
}

export const Badge = ({ className, tone = "default", ...props }: BadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
      tone === "default" && "bg-secondary text-secondary-foreground",
      tone === "accent" && "bg-accent/15 text-accent-foreground",
      tone === "dark" && "bg-surface-dark-muted text-surface-dark-foreground",
      className,
    )}
    {...props}
  />
);
