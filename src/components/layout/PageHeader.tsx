// File: PageHeader.tsx
// Purpose: Reusable page intro block (eyebrow + heading + lede).
import { motion } from "framer-motion";
import { fadeUp } from "@/hooks/useScrollAnimation";

interface Props { eyebrow?: string; title: string; lede?: string }

export const PageHeader = ({ eyebrow, title, lede }: Props) => (
  <section className="border-b border-border bg-hero">
    <div className="container-page py-20 md:py-28">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-3xl">
        {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
        <h1 className="font-display text-4xl leading-[1.05] md:text-6xl">{title}</h1>
        {lede && <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">{lede}</p>}
      </motion.div>
    </div>
  </section>
);
