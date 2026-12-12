import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/utils/constants";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export const MobileMenu = ({ open, onClose }: MobileMenuProps) => {
  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col bg-white text-ink md:hidden"
        >
          <div className="wrap flex h-16 items-center justify-between border-b border-line">
            <span className="font-display text-[17px] font-semibold tracking-tight text-ink">
              {SITE_CONFIG.name}
            </span>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={onClose}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink hover:bg-glaze"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav aria-label="Mobile" className="wrap flex flex-1 flex-col gap-1 py-6">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    "border-b border-line py-4 font-display text-2xl font-semibold transition-colors",
                    isActive ? "text-cobalt" : "text-ink",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-auto pt-6">
              <Link
                to="/onboarding"
                onClick={onClose}
                className="btn-primary w-full"
              >
                Get a fixed quote
              </Link>
              <p className="mt-4 text-center text-sm text-mute">
                {SITE_CONFIG.email}, {SITE_CONFIG.whatsappDisplay}
              </p>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
