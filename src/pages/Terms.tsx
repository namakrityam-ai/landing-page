import { useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SITE_CONFIG } from "@/utils/constants";

const sections = [
  {
    title: "1. Scope of Website & Services",
    body: `This website provides architectural information and discovery intake for ${SITE_CONFIG.name} ("Studio"). Software development, applied AI engineering, and security auditing engagements are governed by written Master Services Agreements (MSA) and Statements of Work (SOW) signed between both parties.`,
  },
  {
    title: "2. Intellectual Property",
    body: `Upon full settlement of agreed project milestones, intellectual property rights to custom source code, documentation, and infrastructure manifests authored under a client SOW transfer completely to the client. Pre-existing studio frameworks or open-source libraries remain governed by their respective licenses.`,
  },
  {
    title: "3. Authorized Cybersecurity Assessments",
    body: `Security audits and vulnerability verifications are performed strictly on explicitly listed client-owned infrastructure and repositories documented in a signed authorization scope. NAMA Krityam declines any request targeting unauthorized third-party systems.`,
  },
  {
    title: "4. Limitation of Liability",
    body: `Information published on our journal and resources library is provided for technical reference. Contractual warranties, SLAs, and liability limits for production software systems are established exclusively within each client's executed agreement.`,
  },
  {
    title: "5. Contact",
    body: `For contractual or legal inquiries, write to ${SITE_CONFIG.email}.`,
  },
];

const Terms = () => {
  useEffect(() => {
    document.title = `Terms of Engagement | ${SITE_CONFIG.name}`;
  }, []);

  return (
    <PageLayout>
      <section className="section bg-white">
        <div className="container-page max-w-3xl">
          <span className="eyebrow">Governance &amp; Engagement</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-950">
            Terms of Engagement
          </h1>
          <p className="mt-2 font-mono text-xs text-zinc-500">
            Last updated: December 9, 2026
          </p>

          <p className="mt-8 border-b border-zinc-200 pb-8 text-base leading-relaxed text-zinc-600">
            Clear terms governing use of {SITE_CONFIG.url} and engineering engagements with {SITE_CONFIG.name}.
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

export default Terms;
