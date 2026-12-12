import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Loader2,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useAgentConcierge } from "@/context/AgentConciergeContext";
import { EASE_OUT } from "@/hooks/useScrollAnimation";
import { buildWhatsAppUrl } from "@/lib/submissions";
import { cn } from "@/lib/utils";

export const SalesConcierge = () => {
  const {
    isOpen,
    setIsOpen,
    messages,
    isSending,
    lead,
    leadSaved,
    leadFinalized,
    agentHealth,
    agentStatus,
    setupHint,
    activeCapturePrompt,
    proactiveGreeting,
    dismissProactive,
    sendMessage,
    submitQuickCapture,
    openWithPrompt,
    resetSession,
  } = useAgentConcierge();

  const [input, setInput] = useState("");
  const [captureInput, setCaptureInput] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isSending, activeCapturePrompt, isOpen]);

  useEffect(() => {
    setCaptureInput("");
  }, [activeCapturePrompt?.field]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isSending) return;
    const text = input;
    setInput("");
    await sendMessage(text);
  };

  const handleCaptureSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCapturePrompt || !captureInput.trim() || isSending) return;
    const val = captureInput;
    setCaptureInput("");
    await submitQuickCapture(activeCapturePrompt.field, val);
  };

  const whatsappSummary = [
    "NAMA Krityam — Showroom Advisor Brief",
    lead.name ? `Name: ${lead.name}` : null,
    lead.company ? `Company: ${lead.company}` : null,
    lead.email ? `Email: ${lead.email}` : null,
    lead.phone ? `Phone: ${lead.phone}` : null,
    lead.serviceInterest ? `Interest: ${lead.serviceInterest}` : null,
    lead.budget ? `Budget: ${lead.budget}` : null,
    lead.timeline ? `Timeline: ${lead.timeline}` : null,
    lead.notes ? `Notes: ${lead.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = buildWhatsAppUrl(
    whatsappSummary ||
      "Hello NAMA Krityam team — I would like to discuss an engineering or AI project.",
  );

  const lastMessage = messages[messages.length - 1];
  const providerLabel = agentHealth?.configured
    ? `Live · ${agentHealth.provider}`
    : "Guided Mode";

  // No live advisor backend (static hosting): never show a chat that can only fail.
  // Offer the channel that always works instead.
  if (agentStatus === "checking") return null;
  if (agentStatus === "offline") {
    return (
      <motion.a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message NAMA Krityam on WhatsApp"
        initial={{ opacity: 0, y: 12, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: EASE_OUT, delay: 0.6 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="fixed bottom-4 right-4 z-50 inline-flex h-11 items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-4 text-xs font-semibold text-white shadow-[0_18px_40px_-12px_rgba(10,10,10,0.45)] transition-colors hover:bg-zinc-800 md:bottom-7 md:right-7 md:h-12 md:px-5"
      >
        <MessageSquare className="h-4 w-4" />
        <span className="sm:hidden">WhatsApp</span>
        <span className="hidden sm:inline">Chat with an engineer</span>
      </motion.a>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3 md:bottom-7 md:right-7">
      {/* Proactive Context-Aware Showroom Greeting */}
      <AnimatePresence>
        {proactiveGreeting && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="w-[min(320px,calc(100vw-2rem))] sm:w-[340px] rounded-lg border border-zinc-200 bg-white/95 p-4 text-left shadow-[0_24px_60px_-20px_rgba(10,10,10,0.22)] backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="animate-pulse-beam h-2 w-2 rounded-full bg-zinc-950" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  {proactiveGreeting.eyebrow}
                </span>
              </div>
              <button
                type="button"
                onClick={dismissProactive}
                aria-label="Dismiss showroom greeting"
                className="rounded-md p-1 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-zinc-700">
              {proactiveGreeting.message}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {proactiveGreeting.quickReplies.map((qr) => (
                <button
                  key={qr}
                  type="button"
                  onClick={() => openWithPrompt(qr)}
                  className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-[11px] font-semibold text-zinc-900 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                >
                  {qr}
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expandable Advisor Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            aria-label="NAMA Krityam Technical Showroom Advisor"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="flex h-[560px] max-h-[82vh] w-[calc(100vw-2rem)] sm:w-[410px] flex-col overflow-hidden rounded-lg border border-zinc-950/15 bg-white text-zinc-950 shadow-[0_32px_90px_-24px_rgba(10,10,10,0.32)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-950 px-4 py-3.5 text-white">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 font-serif text-sm italic">
                  NK
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate text-xs font-bold tracking-tight">
                      NAMA Krityam Project Advisor
                    </h2>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
                    <span className="animate-pulse-beam h-1.5 w-1.5 rounded-full bg-white" />
                    <span className="truncate">{providerLabel}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetSession}
                  title="Start fresh session"
                  aria-label="Start fresh session"
                  className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Minimize advisor"
                  className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Live Captured Brief Progress Bar */}
            <div className="flex items-center justify-between gap-2 border-b border-zinc-100 bg-zinc-50 px-4 py-2 font-mono text-[10px]">
              <div className="flex items-center gap-2 overflow-x-auto">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5",
                    lead.serviceInterest
                      ? "bg-zinc-950 text-white"
                      : "border border-zinc-200 bg-white text-zinc-400",
                  )}
                >
                  Scope {lead.serviceInterest ? "✓" : "·"}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5",
                    lead.email
                      ? "bg-zinc-950 text-white"
                      : "border border-zinc-200 bg-white text-zinc-400",
                  )}
                >
                  Email {lead.email ? "✓" : "·"}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5",
                    lead.phone
                      ? "bg-zinc-950 text-white"
                      : "border border-zinc-200 bg-white text-zinc-400",
                  )}
                >
                  Phone {lead.phone ? "✓" : "·"}
                </span>
              </div>

              {leadSaved && (
                <span className="inline-flex shrink-0 items-center gap-1 text-zinc-700">
                  <CheckCircle2 className="h-3 w-3 text-zinc-950" />
                  Saved
                </span>
              )}
            </div>

            {/* Conversation Stream */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3.5 overflow-y-auto bg-white px-4 py-4"
            >
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                const visibleActions = (msg.uiActions || []).filter(
                  (a) => a.type !== "prompt_capture",
                );

                return (
                  <div
                    key={msg.id}
                    className={cn("flex flex-col gap-1.5", isUser ? "items-end" : "items-start")}
                  >
                    <div
                      className={cn(
                        "max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed",
                        isUser
                          ? "bg-zinc-950 text-white"
                          : "border border-zinc-200 bg-zinc-50 text-zinc-800",
                      )}
                    >
                      {msg.content}
                    </div>

                    {/* Live UI Co-Browsing Trace Chips */}
                    {!isUser && visibleActions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {visibleActions.map((act, idx) => (
                          <span
                            key={`${msg.id}-act-${idx}`}
                            className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-[10px] text-zinc-600"
                          >
                            <Compass className="h-2.5 w-2.5 text-zinc-950" />
                            {"caption" in act ? act.caption : act.type}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {isSending && (
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-zinc-950" />
                  <span className="font-mono text-[11px]">Guiding & preparing response…</span>
                </div>
              )}

              {/* Inline 1-Field Progressive Capture Card */}
              {activeCapturePrompt && !isSending && (
                <form
                  onSubmit={handleCaptureSubmit}
                  className="rounded-xl border border-zinc-950/20 bg-zinc-50 p-3 space-y-2"
                >
                  <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-700">
                    {activeCapturePrompt.label}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type={
                        activeCapturePrompt.field === "email"
                          ? "email"
                          : activeCapturePrompt.field === "phone"
                            ? "tel"
                            : "text"
                      }
                      value={captureInput}
                      onChange={(e) => setCaptureInput(e.target.value)}
                      placeholder={activeCapturePrompt.placeholder}
                      required
                      className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-950 outline-none focus:border-zinc-950"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 rounded-lg bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
                    >
                      Save
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </form>
              )}

              {/* Quick Reply Chips from Latest Assistant Turn */}
              {!isSending &&
                lastMessage?.role === "assistant" &&
                lastMessage.quickReplies &&
                lastMessage.quickReplies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {lastMessage.quickReplies.map((qr) => (
                      <button
                        key={qr}
                        type="button"
                        onClick={() => void sendMessage(qr)}
                        className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-800 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                      >
                        {qr}
                      </button>
                    ))}
                  </div>
                )}

              {/* Finalized Lead Summary & Direct WhatsApp Deal Close */}
              {leadFinalized && (lead.email || lead.phone) && (
                <div className="rounded-xl border border-zinc-950 bg-zinc-950 p-3.5 text-white space-y-2.5">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-300">
                    <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                    Discovery Brief Logged
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-300">
                    Our engineering team has your details
                    {lead.email ? ` (${lead.email})` : ""}
                    {lead.phone ? ` · ${lead.phone}` : ""}. Want an instant response right now?
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                  >
                    Continue Directly on WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Honest Setup Hint if Running Without API Key */}
            {setupHint && (
              <div className="border-t border-zinc-100 bg-zinc-50 px-3.5 py-1.5 font-mono text-[10px] leading-snug text-zinc-500">
                {setupHint}
              </div>
            )}

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-zinc-200 bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about AI agents, security, pricing, or timelines…"
                className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-950 outline-none transition-colors focus:border-zinc-950 focus:bg-white"
              />
              <button
                type="submit"
                disabled={!input.trim() || isSending}
                aria-label="Send message"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white transition-colors hover:bg-zinc-800 disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>

            {/* Footer WhatsApp Escape Hatch */}
            <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50 px-3.5 py-2 text-[10px] text-zinc-500">
              <span className="font-mono">NAMA Krityam · Live Co-Browsing</span>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-zinc-900 hover:underline"
              >
                <MessageSquare className="h-3 w-3" />
                WhatsApp
              </a>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Unified Floating Showroom Dock Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close Technical Advisor" : "Open Technical Advisor"}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-4 text-xs md:h-12 md:gap-2.5 md:px-5 font-semibold text-white shadow-[0_18px_40px_-12px_rgba(10,10,10,0.45)] transition-colors hover:bg-zinc-800"
      >
        {isOpen ? (
          <>
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Close Advisor</span>
            <span className="sm:hidden">Close</span>
          </>
        ) : (
          <>
            <span className="animate-pulse-beam h-2 w-2 rounded-full bg-white" />
            <Sparkles className="h-3.5 w-3.5" />
            <span className="sm:hidden">Ask us</span>
            <span className="hidden sm:inline">Talk to Advisor</span>
          </>
        )}
      </motion.button>
    </div>
  );
};
