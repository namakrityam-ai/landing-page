import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import { usePageAwareness } from "@/hooks/usePageAwareness";
import type {
  AgentHealthResponse,
  AgentTurnResponse,
  AgentUiAction,
  ChatMessage,
  LeadProfile,
  PageContext,
  SalesStage,
} from "@/lib/salesAgentTypes";

const STORAGE_KEY = "nk_showroom_concierge_v1";
const PROACTIVE_DISMISSED_KEY = "nk_showroom_proactive_dismissed";

// Pages where a visitor is already converting: never interrupt them with a popup.
const NO_PROACTIVE_ROUTES = ["/contact", "/onboarding", "/privacy", "/terms", "/refund", "/legal"];
const PROACTIVE_MIN_SECONDS = 20;
const PROACTIVE_MIN_SCROLL = 45;

export type AgentStatus = "checking" | "online" | "offline";

interface SpotlightState {
  caption: string;
  sectionId?: string;
}

interface ShowcaseSelection {
  capabilities?: string;
  lab?: string;
  nonce: number;
}

interface ActiveCapturePrompt {
  field: "name" | "email" | "phone" | "company";
  label: string;
  placeholder: string;
}

interface ProactiveGreeting {
  eyebrow: string;
  message: string;
  quickReplies: string[];
}

interface AgentConciergeContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  messages: ChatMessage[];
  isSending: boolean;
  lead: LeadProfile;
  stage: SalesStage;
  leadSaved: boolean;
  leadFinalized: boolean;
  agentHealth: AgentHealthResponse | null;
  agentStatus: AgentStatus;
  setupHint: string | null;
  pageContext: PageContext;
  spotlight: SpotlightState | null;
  showcaseSelection: ShowcaseSelection;
  onboardingPrefill: Partial<LeadProfile> | null;
  activeCapturePrompt: ActiveCapturePrompt | null;
  proactiveGreeting: ProactiveGreeting | null;
  dismissProactive: () => void;
  sendMessage: (text: string) => Promise<void>;
  submitQuickCapture: (field: ActiveCapturePrompt["field"], value: string) => Promise<void>;
  openWithPrompt: (prompt: string) => void;
  resetSession: () => void;
}

const AgentConciergeContext = createContext<AgentConciergeContextValue | null>(null);

function createSessionId(): string {
  return `nk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function buildInitialGreeting(ctx: PageContext): ChatMessage {
  return {
    id: "welcome-msg",
    role: "assistant",
    timestamp: new Date().toISOString(),
    stage: "hook",
    content:
      ctx.pathname === "/products"
        ? "Welcome to the NAMA Krityam lab showcase. Tell me what system you're evaluating — I can guide you live through AgencyOS, Sentinel, or Aegis and scope a tailored build."
        : "Welcome to NAMA Krityam. I'm your interactive Technical Advisor — tell me what you're looking to build and I can walk you through our capabilities live on screen and draft a custom scope.",
    quickReplies: [
      "Build an AI Agent System",
      "Explore AgencyOS live",
      "Book a Security Audit",
    ],
  };
}

function buildProactiveGreeting(ctx: PageContext): ProactiveGreeting {
  if (ctx.activeSection === "lab-systems" || ctx.pathname === "/products") {
    return {
      eyebrow: "LIVE SHOWROOM ADVISOR",
      message:
        "Exploring AgencyOS or Sentinel? Ask me how they fit your stack — I can guide you through live and draft a scope.",
      quickReplies: ["Walk me through AgencyOS", "Scope a Security Audit"],
    };
  }
  if (ctx.activeSection === "capabilities" || ctx.pathname === "/services") {
    return {
      eyebrow: "TECHNICAL ADVISOR ASSIGNED",
      message:
        "Looking at our engineering disciplines? Tell me what you're shipping and I'll point you to the exact architecture.",
      quickReplies: ["Build an AI Agent System", "Custom Web Platform"],
    };
  }
  return {
    eyebrow: "NAMA KRITYAM SHOWROOM",
    message:
      "Need a live walkthrough of our AI agents, security frameworks, or timelines? I can guide the page for you.",
    quickReplies: ["Show me AgencyOS", "Get a project estimate"],
  };
}

export const AgentConciergeProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const pageContext = usePageAwareness();

  const [sessionId, setSessionId] = useState<string>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.sessionId) return parsed.sessionId;
      }
    } catch {
      // ignore storage errors
    }
    return createSessionId();
  });

  const [isOpen, setIsOpen] = useState(false);
  const [proactiveDismissed, setProactiveDismissedState] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(PROACTIVE_DISMISSED_KEY) === "1";
    } catch {
      return false;
    }
  });
  const setProactiveDismissed = useCallback((value: boolean) => {
    setProactiveDismissedState(value);
    try {
      if (value) sessionStorage.setItem(PROACTIVE_DISMISSED_KEY, "1");
    } catch {
      // ignore storage errors
    }
  }, []);
  const [proactiveReady, setProactiveReady] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
          return parsed.messages;
        }
      }
    } catch {
      // ignore
    }
    return [buildInitialGreeting(pageContext)];
  });

  const [lead, setLead] = useState<LeadProfile>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.lead && typeof parsed.lead === "object") return parsed.lead;
      }
    } catch {
      // ignore
    }
    return {};
  });

  const [stage, setStage] = useState<SalesStage>("hook");
  const [isSending, setIsSending] = useState(false);
  const [leadSaved, setLeadSaved] = useState(false);
  const [leadFinalized, setLeadFinalized] = useState(false);
  const [agentHealth, setAgentHealth] = useState<AgentHealthResponse | null>(null);
  const [agentStatus, setAgentStatus] = useState<AgentStatus>("checking");
  const [setupHint, setSetupHint] = useState<string | null>(null);
  const [spotlight, setSpotlight] = useState<SpotlightState | null>(null);
  const [showcaseSelection, setShowcaseSelection] = useState<ShowcaseSelection>({ nonce: 0 });
  const [onboardingPrefill, setOnboardingPrefill] = useState<Partial<LeadProfile> | null>(null);
  const [activeCapturePrompt, setActiveCapturePrompt] = useState<ActiveCapturePrompt | null>(null);

  const spotlightTimerRef = useRef<number | null>(null);

  // Persist session state across route transitions & reloads within tab
  useEffect(() => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ sessionId, messages: messages.slice(-24), lead }),
      );
    } catch {
      // ignore storage quota errors
    }
  }, [sessionId, messages, lead]);

  // Check server-side free LLM provider availability once on mount
  useEffect(() => {
    let active = true;
    fetch("/api/sales-agent", { method: "GET", cache: "no-store" })
      .then((res) => {
        // Static hosts (e.g. Firebase SPA rewrites) answer with index.html, not JSON.
        const type = res.headers.get("content-type") || "";
        return res.ok && type.includes("application/json") ? res.json() : null;
      })
      .then((data: AgentHealthResponse | null) => {
        if (!active) return;
        if (data?.ok) {
          setAgentHealth(data);
          setAgentStatus("online");
        } else {
          setAgentStatus("offline");
        }
      })
      .catch(() => {
        // Offline or static-only deployment without /api/sales-agent
        if (active) setAgentStatus("offline");
      });
    return () => {
      active = false;
    };
  }, []);

  // Non-intrusive showroom greeting: only when the advisor is actually live, never on
  // conversion/legal pages, never on small screens (it would cover the content), and
  // only after real engagement (20s dwell or ~half the page scrolled).
  useEffect(() => {
    if (isOpen || proactiveDismissed || proactiveReady) return;
    if (agentStatus !== "online") return;
    if (NO_PROACTIVE_ROUTES.includes(pageContext.pathname)) return;
    if (typeof window !== "undefined" && window.innerWidth < 768) return;
    if (pageContext.timeOnPageSec >= PROACTIVE_MIN_SECONDS || pageContext.scrollDepth >= PROACTIVE_MIN_SCROLL) {
      setProactiveReady(true);
    }
  }, [
    agentStatus,
    isOpen,
    proactiveDismissed,
    proactiveReady,
    pageContext.pathname,
    pageContext.timeOnPageSec,
    pageContext.scrollDepth,
  ]);

  const triggerSpotlight = useCallback((caption: string, sectionId?: string) => {
    if (spotlightTimerRef.current) {
      window.clearTimeout(spotlightTimerRef.current);
    }
    setSpotlight({ caption, sectionId });

    if (sectionId) {
      const targetEl = document.getElementById(sectionId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        targetEl.classList.add("nk-agent-spotlight");
        window.setTimeout(() => {
          targetEl.classList.remove("nk-agent-spotlight");
        }, 3800);
      }
    }

    spotlightTimerRef.current = window.setTimeout(() => {
      setSpotlight(null);
    }, 4200);
  }, []);

  const executeUiActions = useCallback(
    (actions: AgentUiAction[]) => {
      let nextCapture: ActiveCapturePrompt | null = null;

      for (const action of actions) {
        if (action.type === "scroll_and_highlight") {
          const targetRoute = action.route || "/";
          if (pageContext.pathname !== targetRoute) {
            navigate(targetRoute);
            window.setTimeout(() => triggerSpotlight(action.caption, action.sectionId), 360);
          } else {
            triggerSpotlight(action.caption, action.sectionId);
          }
        } else if (action.type === "select_showcase") {
          const sectionId = action.showcase === "capabilities" ? "capabilities" : "lab-systems";
          const applySelection = () => {
            setShowcaseSelection((prev) => ({
              ...prev,
              [action.showcase]: action.slug,
              nonce: prev.nonce + 1,
            }));
            triggerSpotlight(action.caption, sectionId);
          };

          if (pageContext.pathname !== "/") {
            navigate("/");
            window.setTimeout(applySelection, 380);
          } else {
            applySelection();
          }
        } else if (action.type === "navigate") {
          navigate(action.route);
          triggerSpotlight(action.caption);
        } else if (action.type === "prefill_onboarding") {
          setOnboardingPrefill((prev) => ({ ...prev, ...action.data }));
          triggerSpotlight(action.caption);
        } else if (action.type === "prompt_capture") {
          nextCapture = {
            field: action.field,
            label: action.label,
            placeholder: action.placeholder,
          };
        }
      }

      setActiveCapturePrompt(nextCapture);
    },
    [navigate, pageContext.pathname, triggerSpotlight],
  );

  const sendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || isSending) return;

      // Shortcut: if user clicks "Open Pre-filled Onboarding" quick reply
      if (text.toLowerCase().includes("open pre-filled onboarding") || text.toLowerCase() === "open onboarding") {
        setOnboardingPrefill(lead);
        navigate("/onboarding");
        triggerSpotlight("Opened Onboarding with your captured details");
        return;
      }

      const userMsg: ChatMessage = {
        id: `u_${Date.now().toString(36)}`,
        role: "user",
        content: text,
        timestamp: new Date().toISOString(),
      };

      const nextHistory = [...messages, userMsg];
      setMessages(nextHistory);
      setIsSending(true);
      setActiveCapturePrompt(null);

      try {
        const res = await fetch("/api/sales-agent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId,
            messages: nextHistory.slice(-16).map((m) => ({ role: m.role, content: m.content })),
            pageContext,
            lead,
          }),
        });

        const data = (await res.json()) as AgentTurnResponse;

        if (data.leadUpdates && Object.keys(data.leadUpdates).length > 0) {
          setLead((prev) => ({ ...prev, ...data.leadUpdates }));
        }
        if (data.leadSaved) setLeadSaved(true);
        if (data.finalizeLead) setLeadFinalized(true);
        if (data.stage) setStage(data.stage);
        setSetupHint(data.setupHint || null);

        const assistantMsg: ChatMessage = {
          id: `a_${Date.now().toString(36)}`,
          role: "assistant",
          content:
            data.reply ||
            "I'm here to help scope your project — let me know what you're building or share your email/WhatsApp.",
          timestamp: new Date().toISOString(),
          stage: data.stage,
          uiActions: data.uiActions,
          quickReplies: data.quickReplies,
          mode: data.mode,
          provider: data.provider,
        };

        setMessages((prev) => [...prev, assistantMsg]);

        if (Array.isArray(data.uiActions) && data.uiActions.length > 0) {
          executeUiActions(data.uiActions);
        }
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `err_${Date.now().toString(36)}`,
            role: "assistant",
            content:
              "The advisor endpoint isn't reachable in this static preview. You can still message our engineering leads directly on WhatsApp or complete the Onboarding brief.",
            timestamp: new Date().toISOString(),
            quickReplies: ["Open Onboarding"],
          },
        ]);
      } finally {
        setIsSending(false);
      }
    },
    [executeUiActions, isSending, lead, messages, navigate, pageContext, sessionId, triggerSpotlight],
  );

  const submitQuickCapture = useCallback(
    async (field: ActiveCapturePrompt["field"], rawValue: string) => {
      const value = rawValue.trim();
      if (!value) return;
      setLead((prev) => ({ ...prev, [field]: value }));
      const labelMap: Record<ActiveCapturePrompt["field"], string> = {
        name: `My name is ${value}`,
        email: `My email is ${value}`,
        phone: `My phone/WhatsApp is ${value}`,
        company: `My company is ${value}`,
      };
      await sendMessage(labelMap[field]);
    },
    [sendMessage],
  );

  const openWithPrompt = useCallback(
    (prompt: string) => {
      setIsOpen(true);
      setProactiveDismissed(true);
      void sendMessage(prompt);
    },
    [sendMessage, setProactiveDismissed],
  );

  const resetSession = useCallback(() => {
    const freshId = createSessionId();
    setSessionId(freshId);
    setMessages([buildInitialGreeting(pageContext)]);
    setLead({});
    setStage("hook");
    setLeadSaved(false);
    setLeadFinalized(false);
    setActiveCapturePrompt(null);
    setSetupHint(null);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, [pageContext]);

  const proactiveGreeting = useMemo(() => {
    if (!proactiveReady || proactiveDismissed || isOpen) return null;
    if (NO_PROACTIVE_ROUTES.includes(pageContext.pathname)) return null;
    return buildProactiveGreeting(pageContext);
  }, [isOpen, pageContext, proactiveDismissed, proactiveReady]);

  const value = useMemo<AgentConciergeContextValue>(
    () => ({
      isOpen,
      setIsOpen: (open: boolean) => {
        setIsOpen(open);
        if (open) setProactiveDismissed(true);
      },
      messages,
      isSending,
      lead,
      stage,
      leadSaved,
      leadFinalized,
      agentHealth,
      agentStatus,
      setupHint,
      pageContext,
      spotlight,
      showcaseSelection,
      onboardingPrefill,
      activeCapturePrompt,
      proactiveGreeting,
      dismissProactive: () => setProactiveDismissed(true),
      sendMessage,
      submitQuickCapture,
      openWithPrompt,
      resetSession,
    }),
    [
      activeCapturePrompt,
      agentHealth,
      agentStatus,
      isOpen,
      isSending,
      lead,
      leadFinalized,
      leadSaved,
      messages,
      onboardingPrefill,
      openWithPrompt,
      pageContext,
      proactiveGreeting,
      resetSession,
      sendMessage,
      showcaseSelection,
      spotlight,
      stage,
      setupHint,
      submitQuickCapture,
      setProactiveDismissed,
    ],
  );

  return (
    <AgentConciergeContext.Provider value={value}>{children}</AgentConciergeContext.Provider>
  );
};

export function useAgentConcierge(): AgentConciergeContextValue {
  const ctx = useContext(AgentConciergeContext);
  if (!ctx) {
    throw new Error("useAgentConcierge must be used inside AgentConciergeProvider.");
  }
  return ctx;
}
