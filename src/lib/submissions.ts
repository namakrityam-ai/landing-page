import { SITE_CONFIG } from "@/utils/constants";

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ProposalPayload {
  service: string;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  company: string;
  details: string;
}

export interface SubmissionResult {
  mode: "endpoint" | "handoff";
  summaryText: string;
  mailtoUrl: string;
  whatsappUrl: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function formatContactSummary(payload: ContactPayload): string {
  return [
    `NAMA Krityam — Inquiry`,
    `Name: ${payload.name.trim()}`,
    `Email: ${payload.email.trim()}`,
    `Subject: ${payload.subject.trim() || "General Inquiry"}`,
    ``,
    payload.message.trim(),
  ].join("\n");
}

export function formatProposalSummary(payload: ProposalPayload): string {
  return [
    `NAMA Krityam — Project Discovery Brief`,
    `Name: ${payload.name.trim()}`,
    `Email: ${payload.email.trim()}`,
    `Company: ${payload.company.trim() || "Not specified"}`,
    `Focus Area: ${payload.service || "Not specified"}`,
    `Estimated Budget: ${payload.budget || "Not specified"}`,
    `Target Timeline: ${payload.timeline || "Not specified"}`,
    ``,
    `Technical Brief:`,
    payload.details.trim() || "No additional notes provided.",
  ].join("\n");
}

async function postJson(endpoint: string, body: unknown): Promise<void> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`Submission endpoint returned status ${response.status}`);
  }
}

export async function submitContact(
  payload: ContactPayload,
  endpointOverride?: string,
): Promise<SubmissionResult> {
  const summaryText = formatContactSummary(payload);
  const subject = `[NAMA Krityam] ${payload.subject.trim() || "Studio Inquiry"} — ${payload.name.trim()}`;
  const mailtoUrl = buildMailtoUrl(subject, summaryText);
  const whatsappUrl = buildWhatsAppUrl(summaryText);

  const endpoint = (endpointOverride ?? SITE_CONFIG.contactEndpoint).trim();
  if (endpoint) {
    await postJson(endpoint, payload);
    return { mode: "endpoint", summaryText, mailtoUrl, whatsappUrl };
  }

  return { mode: "handoff", summaryText, mailtoUrl, whatsappUrl };
}

export async function submitProposal(
  payload: ProposalPayload,
  endpointOverride?: string,
): Promise<SubmissionResult> {
  const summaryText = formatProposalSummary(payload);
  const subject = `[NAMA Krityam Proposal] ${payload.service || "Engineering"} — ${payload.company.trim() || payload.name.trim()}`;
  const mailtoUrl = buildMailtoUrl(subject, summaryText);
  const whatsappUrl = buildWhatsAppUrl(summaryText);

  const endpoint = (endpointOverride ?? SITE_CONFIG.onboardingEndpoint).trim();
  if (endpoint) {
    await postJson(endpoint, payload);
    return { mode: "endpoint", summaryText, mailtoUrl, whatsappUrl };
  }

  return { mode: "handoff", summaryText, mailtoUrl, whatsappUrl };
}
