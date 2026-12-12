import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { fadeUp, stagger } from "@/hooks/useScrollAnimation";
import { SITE_CONFIG } from "@/utils/constants";

const Legal = () => {
  useEffect(() => {
    document.title = `Legal & Governance | ${SITE_CONFIG.name}`;
  }, []);

  return (
    <PageLayout>
      <section className="section bg-white">
        <div className="container-page max-w-3xl">
          <span className="eyebrow">Legal Directory</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-950">
            Legal &amp; Studio Governance
          </h1>
          <p className="mt-4 text-base text-zinc-600">
            Review how {SITE_CONFIG.name} manages confidentiality, client IP ownership, and engagement billing.
          </p>

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="mt-10 grid gap-4"
          >
            {[
              {
                title: "Privacy Policy",
                desc: "Data collection minimization, confidentiality, and NDA safeguards.",
                to: "/privacy",
              },
              {
                title: "Terms of Engagement",
                desc: "Client IP ownership, security authorization scope, and liability boundaries.",
                to: "/terms",
              },
              {
                title: "Refund & Cancellation Policy",
                desc: "Milestone billing, sprint cancellation terms, and handover guarantees.",
                to: "/refund",
              },
            ].map((item) => (
              <motion.div key={item.to} variants={fadeUp}>
                <Link
                  to={item.to}
                  className="group card-interactive flex items-center justify-between gap-4 rounded-lg border border-zinc-200 bg-zinc-50/70 p-6 hover:bg-white"
                >
                  <div>
                    <h2 className="text-base font-bold text-zinc-950">{item.title}</h2>
                    <p className="mt-1 text-xs text-zinc-600">{item.desc}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-zinc-700 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Legal;
