import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltFrameProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
  glareTone?: "light" | "dark";
}

export const TiltFrame = ({
  children,
  className,
  intensity = 3.2,
  glareTone = "light",
}: TiltFrameProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(rawX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawY, { stiffness: 220, damping: 24 });
  const smoothGlareX = useSpring(glareX, { stiffness: 220, damping: 26 });
  const smoothGlareY = useSpring(glareY, { stiffness: 220, damping: 26 });
  const smoothOpacity = useSpring(glareOpacity, { stiffness: 220, damping: 26 });

  const glareBg = useMotionTemplate`radial-gradient(520px circle at ${smoothGlareX}% ${smoothGlareY}%, ${
    glareTone === "dark" ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.45)"
  }, transparent 62%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawX.set((0.5 - py) * intensity * 2);
    rawY.set((px - 0.5) * intensity * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    glareOpacity.set(0);
  };

  return (
    <div style={{ perspective: "1100px" }} className={cn("w-full", className)}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          reducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="relative h-full w-full will-change-transform"
      >
        {children}

        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
            style={{
              background: glareBg,
              opacity: smoothOpacity,
            }}
          />
        )}
      </motion.div>
    </div>
  );
};
