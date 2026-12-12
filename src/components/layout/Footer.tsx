import { Link } from "react-router-dom";
import { FOOTER_LINKS, SITE_CONFIG } from "@/utils/constants";

export const Footer = () => (
  <footer className="border-t border-zinc-200 bg-white text-zinc-950">
    <div className="container-page pt-14 pb-24 md:py-16 lg:py-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Studio Brand Column */}
        <div className="lg:col-span-5">
          <Link to="/" className="group inline-flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-950 font-mono text-xs font-semibold text-white transition-transform duration-200 group-hover:-translate-y-0.5">
              NK
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-base font-bold tracking-tight text-zinc-950">
                {SITE_CONFIG.name}
              </span>
              <span className="font-mono text-[11px] text-zinc-500">
                {SITE_CONFIG.sanskrit}
              </span>
            </div>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-600">
            {SITE_CONFIG.description}
          </p>

          <div className="mt-6 flex flex-col gap-1.5 text-xs text-zinc-600">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="w-fit font-mono font-medium text-zinc-900 transition-all duration-200 hover:translate-x-1 hover:underline underline-offset-4"
            >
              {SITE_CONFIG.email}
            </a>
            <span className="font-mono text-zinc-500">{SITE_CONFIG.location}</span>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
          {FOOTER_LINKS.map((group) => (
            <div key={group.group}>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                {group.group}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {group.items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-block text-zinc-600 transition-all duration-200 hover:translate-x-1 hover:text-zinc-950"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Legal & System Bar */}
      <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-zinc-200 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
        <p className="font-mono text-[11px] text-zinc-400">
          Crafted in India · Deterministic Engineering &amp; Applied AI
        </p>
      </div>
    </div>
  </footer>
);
