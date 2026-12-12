import { useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SITE_CONFIG } from "@/utils/constants";

const sections = [
  {
    title: "1. Milestone & Retainer Billing",
    body: `Engineering engagements are billed per signed Statement of Work (SOW), typically split between a project initiation deposit and verifiable milestone deliveries reviewed in client repositories.`,
  },
  {
    title: "2. Cancellation Before Sprint Kickoff",
    body: `If an engagement is cancelled in writing prior to sprint kickoff and prior to repository onboarding, unused initiation deposits are refunded within 7 business days minus any direct third-party provisioning costs already incurred.`,
  },
  {
    title: "3. Active Milestone Termination",
    body: `If an active sprint is paused or terminated mid-milestone, billing covers engineering hours and deliverables completed up to the notice date, and all verified code produced up to that point is handed over to the client.`,
  },
  {
    title: "4. Billing Disputes & Contact",
    body: `For duplicate charges or invoice clarifications, contact ${SITE_CONFIG.email} with your invoice reference number and we will resolve the inquiry within 2 business days.`,
  },
];

const Refund = () => {
  useEffect(() => {
    document.title = `Refund & Cancellation Policy | ${SITE_CONFIG.name}`;
  }, []);

  return (
    <PageLayout>
      <section className="section bg-white">
        <div className="container-page max-w-3xl">
          <span className="eyebrow">Financial Transparency</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-950">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="mt-2 font-mono text-xs text-zinc-500">
            Last updated: December 9, 2026
          </p>

          <div className="mt-10 space-y-10 border-t border-zinc-200 pt-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-lg font-bold text-zinc-950">{section.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 whitespace-pre-line">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Refund;
