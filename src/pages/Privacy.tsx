import { useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SITE_CONFIG } from "@/utils/constants";

const sections = [
  {
    title: "1. Information We Collect",
    body: `We collect contact and project scoping information that you voluntarily provide when submitting an inquiry, scheduling a technical consultation, or engaging NAMA Krityam for engineering services. This typically includes your name, work email address, organization name, and technical project requirements.`,
  },
  {
    title: "2. How We Use Information",
    body: `Information shared with our studio is used exclusively to evaluate technical feasibility, execute signed Statements of Work (SOW), uphold mutual NDA obligations, and communicate regarding active engagements. We never sell or rent contact records to third parties.`,
  },
  {
    title: "3. Repository & Model Confidentiality",
    body: `Client source code, infrastructure configurations, and proprietary documents remain segregated inside authorized repositories. Unless explicitly contracted in writing, NAMA Krityam never feeds client source code or private datasets into public third-party LLM training pipelines.`,
  },
  {
    title: "4. Security & Data Retention",
    body: `We apply least-privilege access controls, encrypted transport (TLS), and minimal retention practices. You may request deletion of pre-contract inquiry records or repository access credentials at any time by emailing ${SITE_CONFIG.email}.`,
  },
];

const Privacy = () => {
  useEffect(() => {
    document.title = `Privacy Policy | ${SITE_CONFIG.name}`;
  }, []);

  return (
    <PageLayout>
      <section className="section bg-white">
        <div className="container-page max-w-3xl">
          <span className="eyebrow">Governance &amp; Data Privacy</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-950">
            Privacy Policy
          </h1>
          <p className="mt-2 font-mono text-xs text-zinc-500">
            Last updated: December 9, 2026
          </p>

          <p className="mt-8 border-b border-zinc-200 pb-8 text-base leading-relaxed text-zinc-600">
            {SITE_CONFIG.name} handles client inquiries and technical specifications with strict data minimization and security discipline.
          </p>

          <div className="mt-10 space-y-10">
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

export default Privacy;
