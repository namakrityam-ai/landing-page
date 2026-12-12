import { PageLayout } from "@/components/layout/PageLayout";
import {
  Faq,
  FinalCta,
  LabProof,
  OfferList,
  Pricing,
  ProcessBand,
  StoryHero,
  WhyUs,
} from "@/components/story/Sections";
import { HOME_FAQS } from "@/data/offer";
import { useSeo } from "@/hooks/useSeo";
import {
  ROUTE_SEO,
  buildFaqSchema,
  buildOrganizationSchema,
  buildServiceCatalogSchema,
  buildWebSiteSchema,
} from "@/lib/seo";

// The page reads as one argument: what we promise, why projects usually fail and how we
// avoid it, what we build, how it runs, what it costs, proof, answers, and one next step.
const Home = () => {
  useSeo({
    ...ROUTE_SEO["/"],
    jsonLd: [
      buildOrganizationSchema(),
      buildWebSiteSchema(),
      buildServiceCatalogSchema(),
      buildFaqSchema(HOME_FAQS),
    ],
  });

  return (
    <PageLayout>
      <div id="hero">
        <StoryHero />
      </div>
      <WhyUs />
      <OfferList />
      <ProcessBand />
      <Pricing />
      <LabProof />
      <Faq />
      <FinalCta />
    </PageLayout>
  );
};

export default Home;
