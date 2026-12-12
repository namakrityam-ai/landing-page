import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/utils/constants";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";

export const Wordmark = ({ size = "md" }: { size?: "md" | "lg" }) => (
  <span className="flex items-center gap-2.5">
    <span
      className={cn(
        "grid place-items-center rounded-[10px] bg-cobalt font-display font-bold text-white",
        size === "lg" ? "h-10 w-10 text-sm" : "h-8 w-8 text-xs",
      )}
      aria-hidden="true"
    >
      NK
    </span>
    <span className={cn("font-display font-semibold tracking-tight text-ink", size === "lg" ? "text-xl" : "text-[17px]")}>
      {SITE_CONFIG.name}
    </span>
  </span>
);

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-line/80 bg-white/90 backdrop-blur-md">
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <Link to="/" aria-label={`${SITE_CONFIG.name} home`} className="rounded-md">
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "text-[14px] font-medium transition-colors",
                    isActive ? "text-cobalt" : "text-mute hover:text-ink",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/onboarding"
              className="hidden rounded-full bg-cobalt px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-cobalt-deep sm:inline-flex"
            >
              Get a fixed quote
            </Link>
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
};
