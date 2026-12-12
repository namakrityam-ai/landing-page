import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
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
          className="fixed inset-0 z-[100] flex flex-col bg-white text-zinc-950 md:hidden"
        >
          <div className="container-page flex h-16 items-center justify-between border-b border-zinc-200">
            <span className="text-sm font-bold tracking-tight text-zinc-950">
              {SITE_CONFIG.name}
            </span>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={onClose}
              className="grid h-10 w-10 place-items-center rounded-full border border-zinc-200 text-zinc-950 hover:bg-zinc-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav aria-label="Mobile" className="container-page flex flex-1 flex-col gap-1 py-6">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    "rounded-lg px-4 py-3.5 text-base font-medium transition-colors",
                    isActive
                      ? "bg-zinc-950 text-white"
                      : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-auto border-t border-zinc-200 pt-6">
              <Link
                to="/onboarding"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 py-3.5 text-sm font-semibold text-white hover:bg-zinc-800"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="mt-4 text-center font-mono text-[11px] text-zinc-500">
                {SITE_CONFIG.email} · {SITE_CONFIG.whatsappDisplay}
              </p>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
