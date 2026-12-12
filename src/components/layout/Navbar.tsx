import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Menu } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/utils/constants";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-white/85 backdrop-blur-md transition-colors">
        <div className="container-page flex h-16 items-center justify-between gap-6">
          {/* Architectural Wordmark */}
          <Link
            to="/"
            className="group flex items-center gap-3 text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 rounded-md"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 font-mono text-xs font-semibold tracking-tight text-white transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:shadow-md">
              NK
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-tight text-zinc-950 sm:text-base transition-colors group-hover:text-zinc-700">
                {SITE_CONFIG.name}
              </span>
              <span className="font-mono text-[10px] tracking-widest text-zinc-500">
                {SITE_CONFIG.sanskrit}
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50/80 p-1 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 hover:-translate-y-[1px]",
                    isActive
                      ? "bg-zinc-950 text-white shadow-sm"
                      : "text-zinc-600 hover:bg-white hover:text-zinc-950 hover:shadow-sm",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/onboarding"
              className="group btn-lift hidden sm:inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2"
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="btn-lift-outline grid h-10 w-10 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-950 md:hidden"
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
