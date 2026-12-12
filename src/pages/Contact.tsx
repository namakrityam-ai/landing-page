import { useState, useEffect, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { PageLayout } from "@/components/layout/PageLayout";
import { EASE_OUT } from "@/hooks/useScrollAnimation";
import { useSeo } from "@/hooks/useSeo";
import { ROUTE_SEO, buildBreadcrumbSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/utils/constants";
import { submitContact, type SubmissionResult } from "@/lib/submissions";

const Contact = () => {
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get("topic") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: initialTopic,
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  useSeo({
    ...ROUTE_SEO["/contact"],
    jsonLd: [
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    setIsSubmitting(true);
    try {
      const submission = await submitContact(formData);
      setResult(submission);
      if (submission.mode === "endpoint") {
        toast.success("Inquiry transmitted to NAMA Krityam.");
      } else {
        toast.info("Your message is ready — send it via WhatsApp or email below.");
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to reach submission endpoint. Please use direct email or WhatsApp.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summaryText);
      toast.success("Inquiry text copied to clipboard.");
    } catch {
      toast.error("Clipboard access denied by browser.");
    }
  };

  return (
    <PageLayout>
      <section className="border-b border-zinc-200 bg-white bg-grid-architectural pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="container-page max-w-4xl">
          <span className="eyebrow">Direct Communication</span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
            Speak directly with{" "}
            <span className="font-serif italic font-normal text-zinc-600">
              our engineering team.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base md:text-lg">
            Whether scoping a software product, requesting a security audit, or evaluating an AI automation system, you connect directly with senior technical leads.
          </p>
        </div>
      </section>

      <section className="section border-b border-zinc-200 bg-white">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Channels */}
            <div className="space-y-4 lg:col-span-5">
              <div className="group relative overflow-hidden card-interactive rounded-lg border border-zinc-200 bg-zinc-50/70 p-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-zinc-950 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-950 transition-colors duration-300 group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                      Studio Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="mt-1 block text-sm font-semibold text-zinc-950 hover:underline underline-offset-4"
                    >
                      {SITE_CONFIG.email}
                    </a>
                    <p className="mt-1 text-xs text-zinc-500">
                      Typical response within 1 business day.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden card-interactive rounded-lg border border-zinc-200 bg-zinc-50/70 p-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-zinc-950 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-950 transition-colors duration-300 group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white">
                    <MessageSquare className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                      Direct Line / WhatsApp
                    </p>
                    <a
                      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm font-semibold text-zinc-950 hover:underline underline-offset-4"
                    >
                      {SITE_CONFIG.whatsappDisplay}
                    </a>
                    <p className="mt-1 text-xs text-zinc-500">
                      Priority channel for active clients and fast briefs.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden card-interactive rounded-lg border border-zinc-200 bg-zinc-50/70 p-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-zinc-950 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-950 transition-colors duration-300 group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                      Laboratory Location
                    </p>
                    <p className="mt-1 text-sm font-semibold text-zinc-950">
                      {SITE_CONFIG.location}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-zinc-500">
                      <Clock className="h-3 w-3" />
                      {SITE_CONFIG.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form or Honest Dispatch Card */}
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-card md:p-8">
                <AnimatePresence mode="wait">
                  {result ? (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                      className="space-y-6"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-zinc-950" />
                        <div>
                          <h2 className="text-xl font-bold text-zinc-950">
                            {result.mode === "endpoint"
                              ? "Inquiry Received"
                              : "Almost done — send your message"}
                          </h2>
                          <p className="mt-1 text-sm text-zinc-600">
                            {result.mode === "endpoint"
                              ? "Your message has been delivered to our studio inbox. Keep a copy below if needed."
                              : "One last step — send it the way you prefer. A senior engineer replies within 1 business day."}
                          </p>
                        </div>
                      </div>

                      <pre className="max-h-52 overflow-auto whitespace-pre-wrap rounded-lg border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs text-zinc-800">
                        {result.summaryText}
                      </pre>

                      <div className="flex flex-wrap gap-3">
                        <a
                          href={result.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-lift inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
                        >
                          Send via WhatsApp
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={result.mailtoUrl}
                          className="btn-lift-outline inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950"
                        >
                          Open Email Draft
                          <Mail className="h-3.5 w-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="btn-lift-outline inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-medium text-zinc-700"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          Copy Text
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setResult(null);
                          setFormData({ name: "", email: "", subject: "", message: "" });
                        }}
                        className="text-xs font-semibold text-zinc-500 underline-offset-4 hover:text-zinc-950 hover:underline"
                      >
                        Compose another inquiry
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-600"
                          >
                            Full Name
                          </label>
                          <input
                            id="contact-name"
                            required
                            type="text"
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            placeholder="Jane Doe"
                            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 transition-colors placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-600"
                          >
                            Work Email
                          </label>
                          <input
                            id="contact-email"
                            required
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            placeholder="jane@company.com"
                            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 transition-colors placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-600"
                        >
                          Topic
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          value={formData.subject}
                          onChange={(e) =>
                            setFormData({ ...formData, subject: e.target.value })
                          }
                          placeholder="Architecture review, AI system, security audit..."
                          className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 transition-colors placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-600"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          placeholder="Share context on your system, constraints, or timeline..."
                          className="w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 transition-colors placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group btn-lift inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 py-3.5 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-50"
                      >
                        {isSubmitting ? "Sending..." : SITE_CONFIG.contactEndpoint ? "Send Message" : "Continue"}
                        <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Happens Next — Clear Response SLA */}
      <section className="section bg-zinc-50/40">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Response SLA</span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              What happens after you{" "}
              <span className="font-serif italic font-normal text-zinc-600">
                reach out.
              </span>
            </h2>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Engineering Review (Within 24h)",
                desc: "A senior technical lead reviews your brief directly—no generic sales scripts or account-manager handoffs.",
              },
              {
                step: "02",
                title: "30-Minute Architecture Call",
                desc: "We align on your system goals, constraints, security requirements, and target launch window under mutual NDA.",
              },
              {
                step: "03",
                title: "Written Scope & Fixed Timeline",
                desc: "Within 3–5 business days, you receive a concrete milestone plan, deliverable breakdown, and clear pricing.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-zinc-200 bg-white p-5"
              >
                <span className="font-serif italic text-3xl text-zinc-300">
                  {item.step}
                </span>
                <h3 className="mt-3 text-sm font-bold text-zinc-950 sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
