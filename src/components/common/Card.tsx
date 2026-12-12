// File: Card.tsx
// Purpose: Two card surfaces — light (default) and dark — used throughout the site.
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: "light" | "dark";
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, tone = "light", ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-lg p-6 md:p-8 transition-shadow",
        tone === "light"
          ? "bg-card text-card-foreground border border-border shadow-card"
          : "bg-surface-dark text-surface-dark-foreground",
        className,
      )}
      {...props}
    />
  ),
);
Card.displayName = "Card";
