import { AnimatePresence, motion } from "framer-motion";
import { Compass } from "lucide-react";
import { useAgentConcierge } from "@/context/AgentConciergeContext";
import { EASE_OUT } from "@/hooks/useScrollAnimation";

export const AgentSpotlightOverlay = () => {
  const { spotlight } = useAgentConcierge();

  return (
    <AnimatePresence>
      {spotlight && (
        <motion.div
          initial={{ opacity: 0, y: -16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.96 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
          className="pointer-events-none fixed left-1/2 top-20 z-50 -translate-x-1/2"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-950/95 px-4 py-2 text-xs font-medium text-white shadow-[0_20px_50px_-14px_rgba(0,0,0,0.45)] backdrop-blur-md">
            <span className="animate-pulse-beam h-2 w-2 rounded-full bg-white" />
            <Compass className="h-3.5 w-3.5 text-zinc-300" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
              Live Guide
            </span>
            <span className="text-zinc-100">{spotlight.caption}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
