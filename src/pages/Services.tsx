import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Faq, FinalCta, OfferDetails, Pricing, ProcessBand } from "@/components/story/Sections";
import { OFFERS } from "@/data/offer";
import { useSeo } from "@/hooks/useSeo";
import { ROUTE_SEO, buildBreadcrumbSchema, buildServiceCatalogSchema } from "@/lib/seo";

const Services = () => {
  useSeo({
    ...ROUTE_SEO["/services"],
    jsonLd: [
      buildServiceCatalogSchema(),
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
    ],
  });

  return (
    <PageLayout>
      <section className="pb-16 pt-14 sm:pt-20 lg:pb-24">
        <div className="wrap">
          <h1 className="display-xl max-w-[16ch]">What we build, what it costs, how long it takes.</h1>
          <p className="lede mt-6 max-w-2xl">
            Four kinds of work, each delivered by senior engineers on a fixed price. Pick the one closest
            to your problem, or tell us what you need and we'll suggest the right shape.
          </p>
          <nav aria-label="Services on this page" className="mt-10 flex flex-wrap gap-2">
            {OFFERS.map((o) => (
              <a
                key={o.slug}
                href={`#${o.slug}`}
                className="rounded-full border border-line px-4 py-2 text-[14px] font-semibold text-ink transition-colors hover:border-ink"
              >
                {o.name}
              </a>
            ))}
            <Link to="/onboarding" className="rounded-full px-4 py-2 text-[14px] font-semibold text-cobalt">
              Not sure? Describe your project
            </Link>
          </nav>
        </div>
      </section>
      <OfferDetails />
      <div className="mt-24 lg:mt-32">
        <ProcessBand />
      </div>
      <Pricing />
      <Faq />
      <FinalCta />
    </PageLayout>
  );
};

export default Services;
