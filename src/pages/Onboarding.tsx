import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Shield,
  Brain,
  Code2,
  Server,
} from "lucide-react";
import { toast } from "sonner";
import { PageLayout } from "@/components/layout/PageLayout";
import { useAgentConcierge } from "@/context/AgentConciergeContext";
import { EASE_OUT } from "@/hooks/useScrollAnimation";
import { useSeo } from "@/hooks/useSeo";
import { ROUTE_SEO, buildBreadcrumbSchema } from "@/lib/seo";
import { submitProposal, type SubmissionResult } from "@/lib/submissions";
import { cn } from "@/lib/utils";

const FOCUS_OPTIONS = [
  {
    id: "ai",
    label: "Applied AI & Agents",
    desc: "Multi-agent orchestration, LLM pipelines, and evaluation harnesses.",
    icon: Brain,
  },
  {
    id: "security",
    label: "Cybersecurity Audit",
    desc: "Threat modeling, code/API hardening, and compliance readiness.",
    icon: Shield,
  },
  {
    id: "web",
    label: "Web & Product Engineering",
    desc: "Type-safe full-stack applications, dashboards, and design systems.",
    icon: Code2,
  },
  {
    id: "infra",
    label: "Cloud & Infrastructure",
    desc: "Container isolation, Postgres scaling, and deployment pipelines.",
    icon: Server,
  },
];

const BUDGET_OPTIONS = [
  "< $10k (Sprint / Audit)",
  "$10k – $25k (Core Build)",
  "$25k – $60k (Full Platform)",
  "$60k+ (Dedicated Pod)",
];

const TIMELINE_OPTIONS = [
  "Immediate (1–2 weeks)",
  "4 – 8 weeks",
  "Quarter Roadmap (3+ months)",
  "Flexible / Exploratory",
];

function resolveInitialService(param: string | null): string {
  if (!param) return "ai";
  const lower = param.toLowerCase();
  if (lower.includes("sec") || lower.includes("sentinel")) return "security";
  if (lower.includes("web") || lower.includes("veda") || lower.includes("design")) return "web";
  if (lower.includes("infra")) return "infra";
  return "ai";
}

const Onboarding = () => {
  const [searchParams] = useSearchParams();
  const { onboardingPrefill } = useAgentConcierge();
  const interestParam = searchParams.get("interest");
  const serviceParam = searchParams.get("service");

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const [formData, setFormData] = useState({
    service: resolveInitialService(serviceParam || interestParam),
    budget: BUDGET_OPTIONS[1],
    timeline: TIMELINE_OPTIONS[1],
    name: "",
    email: "",
    company: "",
    details: interestParam
      ? `Interested in ${interestParam}. Looking to discuss integration and timeline.`
      : "",
  });

  useSeo({
    ...ROUTE_SEO["/onboarding"],
    jsonLd: [
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Start a Project", path: "/onboarding" },
      ]),
    ],
  });

  useEffect(() => {
    if (!onboardingPrefill) return;
    setFormData((prev) => ({
      ...prev,
      service: onboardingPrefill.serviceInterest
        ? resolveInitialService(onboardingPrefill.serviceInterest)
        : prev.service,
      name: onboardingPrefill.name || prev.name,
      email: onboardingPrefill.email || prev.email,
      company: onboardingPrefill.company || prev.company,
      details:
        [
          onboardingPrefill.phone ? `Phone/WhatsApp: ${onboardingPrefill.phone}` : null,
          onboardingPrefill.notes || prev.details,
        ]
          .filter(Boolean)
          .join("\n") || prev.details,
    }));
  }, [onboardingPrefill]);

  const selectedServiceLabel =
    FOCUS_OPTIONS.find((s) => s.id === formData.service)?.label || formData.service;

  const handleFinish = async () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error("Please enter your name and work email.");
      return;
    }

    setIsSubmitting(true);
    try {
      const submission = await submitProposal({
        ...formData,
        service: selectedServiceLabel,
      });
      setResult(submission);
      if (submission.mode === "endpoint") {
        toast.success("Project brief transmitted successfully.");
      } else {
        toast.info("Proposal packaged — dispatch via WhatsApp or Email below.");
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Submission failed. Please dispatch via WhatsApp or Email.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summaryText);
      toast.success("Project brief copied to clipboard.");
    } catch {
      toast.error("Clipboard access denied.");
    }
  };

  const progressPct = result ? 100 : Math.round((step / 3) * 100);
  const viewKey = result ? "result" : `step-${step}`;

  return (
    <PageLayout>
      <section className="section min-h-[82vh] bg-white">
        <div className="container-page max-w-3xl">
          <div className="mb-10">
            <span className="eyebrow">Project Discovery Brief</span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Scope your technical engagement.
            </h1>

            {/* Progress indicator */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-zinc-500">
                <span>{result ? "Brief Packaged" : `Step ${step} of 3`}</span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                <div
                  className="h-full rounded-full bg-zinc-950 transition-all duration-700 ease-out"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-card md:p-10">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key={viewKey}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  className="space-y-6"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-white">
                      <Check className="h-4 w-4" />
                    </span>
                    <div>
                      <h2 className="text-2xl font-bold text-zinc-950">
                        {result.mode === "endpoint"
                          ? "Proposal Brief Received"
                          : "Proposal Brief Ready to Send"}
                      </h2>
                      <p className="mt-1 text-sm text-zinc-600">
                        {result.mode === "endpoint"
                          ? "Our technical leads have received your specification and will reply within 1 business day."
                          : "Complete payload formatted below with every selected field. Send immediately via WhatsApp or Email:"}
                      </p>
                    </div>
                  </div>

                  <pre className="max-h-64 overflow-auto whitespace-pre-wrap rounded-lg border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs text-zinc-800">
                    {result.summaryText}
                  </pre>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={result.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-lift inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-xs font-semibold text-white hover:bg-zinc-800"
                    >
                      Send Complete Brief on WhatsApp
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={result.mailtoUrl}
                      className="btn-lift-outline inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-3 text-xs font-semibold text-zinc-950"
                    >
                      Open in Email Client
                      <Mail className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="btn-lift-outline inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs font-medium text-zinc-700"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy Brief
                    </button>
                  </div>

                  <div className="flex items-center justify-between border-t border-zinc-200 pt-5">
                    <button
                      type="button"
                      onClick={() => {
                        setResult(null);
                        setStep(1);
                      }}
                      className="text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-950"
                    >
                      Edit proposal details
                    </button>
                    <Link
                      to="/"
                      className="text-xs font-semibold text-zinc-950 underline-offset-4 hover:underline"
                    >
                      Return to Home
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={viewKey}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                >
                  {step === 1 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-xl font-bold text-zinc-950">
                          Select primary technical domain
                        </h2>
                        <p className="mt-1 text-sm text-zinc-600">
                          Choose the core discipline closest to your milestone.
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        {FOCUS_OPTIONS.map((option) => {
                          const Icon = option.icon;
                          const active = formData.service === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() =>
                                setFormData({ ...formData, service: option.id })
                              }
                              className={cn(
                                "group relative flex flex-col items-start overflow-hidden rounded-lg border p-5 text-left transition-all duration-200 hover:-translate-y-0.5",
                                active
                                  ? "border-zinc-950 bg-white text-zinc-950 ring-1 ring-zinc-950 shadow-[0_14px_34px_-16px_rgba(10,10,10,0.14)]"
                                  : "border-zinc-200 bg-zinc-50/70 text-zinc-950 hover:border-zinc-400 hover:bg-white hover:shadow-card",
                              )}
                            >
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "pointer-events-none absolute left-0 top-0 h-[2px] w-full origin-left bg-zinc-950 transition-transform duration-300 ease-out",
                                  active
                                    ? "scale-x-100"
                                    : "scale-x-0 group-hover:scale-x-100",
                                )}
                              />
                              <div className="flex w-full items-center justify-between gap-2">
                                <span
                                  className={cn(
                                    "inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors duration-200",
                                    active
                                      ? "border-zinc-950 bg-zinc-950 text-white"
                                      : "border-zinc-200 bg-white text-zinc-950",
                                  )}
                                >
                                  <Icon className="h-4 w-4" />
                                </span>
                                {active && (
                                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-zinc-950 text-white">
                                    <Check className="h-3 w-3" />
                                  </span>
                                )}
                              </div>
                              <span className="mt-3.5 text-sm font-bold text-zinc-950">
                                {option.label}
                              </span>
                              <span className="mt-1 text-xs leading-relaxed text-zinc-600">
                                {option.desc}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="group btn-lift inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-xs font-semibold text-white hover:bg-zinc-800"
                        >
                          Continue to Budget &amp; Timeline
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-xl font-bold text-zinc-950">
                          Scope &amp; delivery parameters
                        </h2>
                        <p className="mt-1 text-sm text-zinc-600">
                          Help us calibrate pod size and milestone sequencing.
                        </p>
                      </div>

                      <div>
                        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">
                          Estimated Engagement Budget
                        </p>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {BUDGET_OPTIONS.map((budget) => {
                            const active = formData.budget === budget;
                            return (
                              <button
                                key={budget}
                                type="button"
                                onClick={() => setFormData({ ...formData, budget })}
                                className={cn(
                                  "flex items-center justify-between gap-2 rounded-lg border px-4 py-3 text-left text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5",
                                  active
                                    ? "border-zinc-950 bg-white text-zinc-950 ring-1 ring-zinc-950 shadow-[0_14px_34px_-16px_rgba(10,10,10,0.14)]"
                                    : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-400 hover:bg-white",
                                )}
                              >
                                <span>{budget}</span>
                                {active && (
                                  <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-white">
                                    <Check className="h-2.5 w-2.5" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">
                          Target Timeline
                        </p>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {TIMELINE_OPTIONS.map((timeline) => {
                            const active = formData.timeline === timeline;
                            return (
                              <button
                                key={timeline}
                                type="button"
                                onClick={() => setFormData({ ...formData, timeline })}
                                className={cn(
                                  "flex items-center justify-between gap-2 rounded-lg border px-4 py-3 text-left text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5",
                                  active
                                    ? "border-zinc-950 bg-white text-zinc-950 ring-1 ring-zinc-950 shadow-[0_14px_34px_-16px_rgba(10,10,10,0.14)]"
                                    : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-400 hover:bg-white",
                                )}
                              >
                                <span>{timeline}</span>
                                {active && (
                                  <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-white">
                                    <Check className="h-2.5 w-2.5" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="group inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-zinc-950"
                        >
                          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="group btn-lift inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-xs font-semibold text-white hover:bg-zinc-800"
                        >
                          Continue to Technical Brief
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-xl font-bold text-zinc-950">
                          Contact &amp; system notes
                        </h2>
                        <p className="mt-1 text-sm text-zinc-600">
                          Provide your details and a brief summary of what you are building.
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="onboard-name"
                            className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-600"
                          >
                            Full Name
                          </label>
                          <input
                            id="onboard-name"
                            required
                            type="text"
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            placeholder="Alex Rivera"
                            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 transition-colors placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="onboard-email"
                            className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-600"
                          >
                            Work Email
                          </label>
                          <input
                            id="onboard-email"
                            required
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            placeholder="alex@company.com"
                            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 transition-colors placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="onboard-company"
                          className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-600"
                        >
                          Company / Organization
                        </label>
                        <input
                          id="onboard-company"
                          type="text"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({ ...formData, company: e.target.value })
                          }
                          placeholder="Acme Labs"
                          className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 transition-colors placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="onboard-details"
                          className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-600"
                        >
                          Architecture Goals &amp; Constraints
                        </label>
                        <textarea
                          id="onboard-details"
                          rows={4}
                          value={formData.details}
                          onChange={(e) =>
                            setFormData({ ...formData, details: e.target.value })
                          }
                          placeholder="Current stack, core deliverables, compliance requirements..."
                          className="w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 transition-colors placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-4">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="group inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-zinc-950"
                        >
                          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
                          Back
                        </button>
                        <button
                          type="button"
                          disabled={isSubmitting}
                          onClick={handleFinish}
                          className="group btn-lift inline-flex items-center gap-2 rounded-full bg-zinc-950 px-7 py-3 text-xs font-semibold text-white hover:bg-zinc-800 disabled:opacity-50"
                        >
                          {isSubmitting ? "Packaging Brief..." : "Submit Proposal Brief"}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Onboarding;
