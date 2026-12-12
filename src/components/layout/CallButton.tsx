import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/submissions";

export const CallButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    "Hello NAMA Krityam team — I would like to discuss an engineering or AI project.",
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message NAMA Krityam on WhatsApp"
          title="Message on WhatsApp"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-4 text-xs font-semibold text-white shadow-soft transition-colors hover:bg-zinc-800 md:bottom-8 md:right-8"
        >
          <MessageSquare className="h-4 w-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
};
