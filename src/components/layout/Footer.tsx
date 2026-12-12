import { Link } from "react-router-dom";
import { FOOTER_LINKS, SITE_CONFIG } from "@/utils/constants";
import { Wordmark } from "./Navbar";

export const Footer = () => (
  <footer className="bg-ink text-white">
    <div className="wrap pb-28 pt-16 md:pb-16 lg:pt-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link to="/" aria-label={`${SITE_CONFIG.name} home`} className="inline-block rounded-md [&_span]:!text-white">
            <Wordmark size="lg" />
          </Link>
          <p lang="sa" className="mt-2 text-sm text-white/50">
            {SITE_CONFIG.sanskrit}
          </p>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/70">
            An independent engineering studio building AI agents, SaaS products and secure backends for
            founders worldwide.
          </p>
          <div className="mt-6 space-y-1 text-[15px]">
            <a href={`mailto:${SITE_CONFIG.email}`} className="block w-fit font-semibold text-white hover:underline">
              {SITE_CONFIG.email}
            </a>
            <p className="text-white/60">{SITE_CONFIG.location}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
          {FOOTER_LINKS.map((group) => (
            <div key={group.group}>
              <h3 className="text-sm font-semibold text-white/50">{group.group}</h3>
              <ul className="mt-4 space-y-3 text-[15px]">
                {group.items.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-white/85 transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/15 pt-8 text-sm text-white/50 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </p>
        <p>Made in Jaipur, India.</p>
      </div>
    </div>
  </footer>
);
