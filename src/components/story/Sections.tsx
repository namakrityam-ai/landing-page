import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { ALWAYS_INCLUDED, FAILURES, HOME_FAQS, OFFERS, PLANS, PROCESS, type Offer } from "@/data/offer";
import { PRODUCTS, SITE_CONFIG } from "@/utils/constants";
import { buildWhatsAppUrl } from "@/lib/submissions";
import { BrowserFrame, ProductShowcase, ScreenBody } from "./ProductScreens";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
const WHATSAPP = buildWhatsAppUrl("Hello NAMA Krityam team, I'd like to talk about a project.");

const quoteLink = (service?: string) => (service ? `/onboarding?service=${service}` : "/onboarding");

/* ---------------- Hero ---------------- */

export const StoryHero = () => (
  <section className="relative overflow-hidden pb-16 pt-14 sm:pt-20 lg:pb-24">
    <div className="wrap">
      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="display-xl max-w-[15ch]"
      >
        Senior engineers who ship your product in weeks, not quarters.
      </motion.h1>

      <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="lg:col-span-4 lg:pt-14"
        >
          <p className="lede max-w-md">
            We design and build AI agents, SaaS products and secure backends for founders. You get a fixed
            price, a working demo every week, and the code is yours.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
            <Link to={quoteLink()} className="btn-primary">
              Get a fixed quote
            </Link>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-quiet">
              Message us on WhatsApp
            </a>
          </div>
          <p className="mt-5 text-sm text-mute">
            A senior engineer replies within 24 hours. Based in Jaipur, working with teams worldwide.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          className="lg:col-span-8"
        >
          <ProductShowcase />
        </motion.div>
      </div>
    </div>
  </section>
);

/* ---------------- Why us: the three ways projects fail ---------------- */

export const WhyUs = () => (
  <section className="border-t border-line bg-glaze py-20 lg:py-28">
    <div className="wrap">
      <h2 className="display-lg max-w-[20ch]">Most software projects go wrong in one of three ways.</h2>
      <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
        {FAILURES.map((f) => (
          <div key={f.problem}>
            <p className="display-md text-mute line-through decoration-cobalt/50 decoration-2">{f.problem}</p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink">{f.answer}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------------- What we build ---------------- */

const OfferRow = ({ offer }: { offer: Offer }) => (
  <article className="grid gap-6 border-t border-line py-10 lg:grid-cols-12 lg:gap-10">
    <div className="lg:col-span-5">
      <h3 className="display-md">{offer.name}</h3>
      <p className="mt-3 text-[17px] leading-relaxed text-ink">{offer.outcome}</p>
      <p className="mt-2 text-sm text-mute">{offer.forWho}</p>
    </div>
    <ul className="space-y-2.5 lg:col-span-4">
      {offer.youGet.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-snug text-ink">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" strokeWidth={2.5} />
          {item}
        </li>
      ))}
    </ul>
    <div className="flex flex-row items-end justify-between gap-4 lg:col-span-3 lg:flex-col lg:items-end lg:text-right">
      <div>
        <p className="font-display text-xl font-semibold text-ink">{offer.price}</p>
        <p className="text-sm text-mute">{offer.timeline}</p>
      </div>
      <Link to={quoteLink(offer.slug)} className="link-ink text-[15px]">
        Plan this project
      </Link>
    </div>
  </article>
);

export const OfferList = ({ heading = true }: { heading?: boolean }) => (
  <section id="capabilities" className="scroll-mt-20 py-20 lg:py-28">
    <div className="wrap">
      {heading && (
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="display-lg max-w-[16ch]">Four things we build, and build well.</h2>
          <Link to="/services" className="link-ink text-[15px]">
            See full service details
          </Link>
        </div>
      )}
      <div className="border-b border-line">
        {OFFERS.map((o) => (
          <OfferRow key={o.slug} offer={o} />
        ))}
      </div>
    </div>
  </section>
);

/* Detailed version for the Services page: each offer with its product screen. */
const SCREEN_URL: Record<Offer["screen"], string> = {
  agent: "ops.yourcompany.com/agents",
  saas: "app.fieldnote.io/overview",
  audit: "docs.yourcompany.com/security-review",
  cloud: "deploy.yourcompany.com/production",
};

export const OfferDetails = () => (
  <section className="pb-8">
    <div className="wrap space-y-24 lg:space-y-32">
      {OFFERS.map((o, i) => (
        <article key={o.slug} id={o.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12">
          <div className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-2 lg:col-start-8")}>
            <h2 className="display-lg">{o.name}</h2>
            <p className="lede mt-4">{o.outcome}</p>
            <p className="mt-6 text-sm font-semibold text-ink">Who it's for</p>
            <p className="mt-1 text-[15px] text-mute">{o.forWho}</p>
            <p className="mt-6 text-sm font-semibold text-ink">What you get</p>
            <ul className="mt-2 space-y-2.5">
              {o.youGet.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-snug text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div>
                <p className="font-display text-xl font-semibold text-ink">{o.price}</p>
                <p className="text-sm text-mute">{o.timeline}</p>
              </div>
              <Link to={quoteLink(o.slug)} className="btn-primary">
                Plan this project
              </Link>
            </div>
          </div>
          <div className={cn("lg:col-span-7", i % 2 === 1 && "lg:order-1 lg:col-start-1")}>
            <BrowserFrame url={SCREEN_URL[o.screen]}>
              <div className="h-[400px] sm:h-[380px]">
                <ScreenBody screen={o.screen} animate={false} />
              </div>
            </BrowserFrame>
          </div>
        </article>
      ))}
    </div>
  </section>
);

/* ---------------- How a project runs ---------------- */

export const ProcessBand = () => (
  <section id="process" className="bg-cobalt py-20 text-white lg:py-28">
    <div className="wrap">
      <h2 className="display-lg max-w-[18ch] !text-white">From first message to launch, in four steps.</h2>
      <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {PROCESS.map((step, i) => (
          <li key={step.title} className="border-t border-white/25 pt-6">
            <span className="font-display text-5xl font-semibold text-white/35">{i + 1}</span>
            <p className="mt-4 text-sm font-semibold text-[#9FD8D5]">{step.when}</p>
            <h3 className="mt-1 font-display text-xl font-semibold">{step.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/80">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

/* ---------------- Pricing ---------------- */

export const Pricing = () => (
  <section id="pricing" className="py-20 lg:py-28">
    <div className="wrap">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <h2 className="display-lg max-w-[16ch]">Clear prices, agreed before we start.</h2>
        <p className="max-w-sm text-[15px] text-mute">
          Every project gets a fixed written quote after a 30-minute call. These are typical ranges.
        </p>
      </div>

      <div className="mt-12 grid overflow-hidden rounded-2xl border border-line lg:grid-cols-3">
        {PLANS.map((p) => (
          <div
            key={p.id}
            className={cn(
              "flex flex-col border-line p-7 sm:p-9 [&:not(:first-child)]:border-t lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-t-0",
              p.featured && "bg-glaze",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-2xl font-semibold text-ink">{p.name}</h3>
              {p.featured && <span className="text-sm font-semibold text-cobalt">Most popular</span>}
            </div>
            <p className="mt-1 text-[15px] text-mute">{p.tagline}</p>
            <p className="mt-8 font-display text-4xl font-semibold tracking-tight text-ink">{p.price}</p>
            <p className="mt-1 text-sm text-mute">{p.timeline}</p>
            <ul className="mt-8 space-y-3">
              {p.includes.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mb-8 mt-8 text-sm leading-relaxed text-mute">Best for: {p.bestFor}</p>
            <Link
              to={quoteLink(p.service)}
              className={cn("mt-auto", p.featured ? "btn-primary" : "btn-quiet")}
            >
              {p.cta}
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
        <p className="text-sm font-semibold text-ink">Every project includes</p>
        {ALWAYS_INCLUDED.map((item) => (
          <span key={item} className="flex items-center gap-2 text-sm text-mute">
            <Check className="h-4 w-4 text-turq" strokeWidth={2.5} />
            {item}
          </span>
        ))}
      </div>
    </div>
  </section>
);

/* ---------------- Proof: products built in-house ---------------- */

const PLAIN_PRODUCT_LINES: Record<string, string> = {
  agencyos:
    "A team of AI agents that plans, assigns and finishes company tasks, with founders approving the key steps.",
  "veda-design-system": "The design system behind our interfaces: accessible components and consistent styling.",
  "sentinel-scope-guard": "Stops security tools from touching anything outside an approved, signed scope.",
  "aegis-eval-harness":
    "Replays real AI prompts before every model upgrade to catch drops in quality or rising costs.",
};

export const LabProof = () => (
  <section id="lab-systems" className="border-t border-line py-20 lg:py-28">
    <div className="wrap grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="display-lg">We run our own products on the same stack.</h2>
        <p className="lede mt-5">
          Before we build for clients, we build for ourselves. These systems are where our methods get
          tested first.
        </p>
        <Link to="/products" className="link-ink mt-6 inline-block text-[15px]">
          Explore our products
        </Link>
      </div>
      <ul className="divide-y divide-line border-y border-line lg:col-span-7">
        {PRODUCTS.map((p) => (
          <li key={p.slug} className="grid gap-1 py-6 sm:grid-cols-[200px_1fr] sm:gap-6">
            <div>
              <p className="font-display text-lg font-semibold text-ink">{p.name}</p>
              <p className="text-sm text-mute">{p.status}</p>
            </div>
            <p className="text-[15px] leading-relaxed text-ink">{PLAIN_PRODUCT_LINES[p.slug] ?? p.tagline}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ---------------- FAQ ---------------- */

export const Faq = ({ items = HOME_FAQS }: { items?: { id: string; q: string; a: string }[] }) => (
  <section id="faq" className="bg-glaze py-20 lg:py-28">
    <div className="wrap grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 className="display-lg">Questions founders ask.</h2>
        <p className="mt-5 text-[15px] text-mute">
          Something else on your mind?{" "}
          <Link to="/contact" className="link-ink">
            Ask us directly
          </Link>
          .
        </p>
      </div>
      <div className="divide-y divide-line border-y border-line lg:col-span-8">
        {items.map((f, i) => (
          <details key={f.id} className="group py-1" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
              <span className="font-display text-lg font-semibold text-ink sm:text-xl">{f.q}</span>
              <Plus className="h-5 w-5 shrink-0 text-cobalt transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-mute">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/* ---------------- Final call to action ---------------- */

const Rosette = ({ className }: { className?: string }) => (
  // Eight-petal motif after Jaipur blue pottery, drawn as fine cobalt line work.
  <svg viewBox="0 0 200 200" className={className} aria-hidden="true" fill="none" stroke="currentColor">
    {Array.from({ length: 8 }).map((_, i) => (
      <g key={i} transform={`rotate(${i * 45} 100 100)`}>
        <path d="M100 100 C 86 72, 88 40, 100 18 C 112 40, 114 72, 100 100 Z" strokeWidth="1.2" />
        <path d="M100 88 C 94 70, 95 52, 100 38 C 105 52, 106 70, 100 88 Z" strokeWidth="0.8" />
      </g>
    ))}
    <circle cx="100" cy="100" r="12" strokeWidth="1.2" />
    <circle cx="100" cy="100" r="92" strokeWidth="0.8" />
    <circle cx="100" cy="100" r="97" strokeWidth="0.5" />
  </svg>
);

export const FinalCta = () => (
  <section className="relative overflow-hidden py-24 lg:py-32">
    <Rosette className="pointer-events-none absolute -right-24 top-1/2 hidden h-[520px] w-[520px] -translate-y-1/2 text-cobalt/15 md:block" />
    <div className="wrap relative">
      <h2 className="display-xl max-w-[14ch]">Tell us what you're building.</h2>
      <p className="lede mt-6 max-w-xl">
        Send a short brief. Within five days you'll have a written plan, a timeline and a fixed price,
        whether or not you work with us.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link to="/onboarding" className="btn-primary">
          Get a fixed quote
        </Link>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-quiet">
          Message us on WhatsApp
        </a>
      </div>
      <p className="mt-6 text-sm text-mute">
        Prefer email? Write to{" "}
        <a href={`mailto:${SITE_CONFIG.email}`} className="link-ink">
          {SITE_CONFIG.email}
        </a>
      </p>
    </div>
  </section>
);
