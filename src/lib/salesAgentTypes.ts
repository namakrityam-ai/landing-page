export type SalesStage = "hook" | "discovery" | "tour" | "capture" | "closed";

export type LeadScore = "hot" | "warm" | "exploratory";

export interface LeadProfile {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  serviceInterest?: string;
  budget?: string;
  timeline?: string;
  notes?: string;
  leadScore?: LeadScore;
}

export interface PageContext {
  pathname: string;
  activeSection: string;
  scrollDepth: number;
  timeOnPageSec: number;
  viewedSections: string[];
}

export type AgentUiAction =
  | {
      type: "scroll_and_highlight";
      sectionId: string;
      caption: string;
      route?: string;
    }
  | {
      type: "select_showcase";
      showcase: "capabilities" | "lab";
      slug: string;
      caption: string;
    }
  | {
      type: "navigate";
      route: string;
      caption: string;
    }
  | {
      type: "prefill_onboarding";
      data: Partial<LeadProfile>;
      caption: string;
    }
  | {
      type: "prompt_capture";
      field: "name" | "email" | "phone" | "company";
      label: string;
      placeholder: string;
    };

export interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  timestamp: string;
  stage?: SalesStage;
  uiActions?: AgentUiAction[];
  quickReplies?: string[];
  mode?: "live_llm" | "guided_fallback";
  provider?: string;
}

export interface AgentTurnRequest {
  sessionId: string;
  messages: Array<{ role: "assistant" | "user"; content: string }>;
  pageContext: PageContext;
  lead: LeadProfile;
}

export interface AgentTurnResponse {
  ok: boolean;
  mode: "live_llm" | "guided_fallback";
  provider: string;
  model: string;
  reply: string;
  stage: SalesStage;
  quickReplies: string[];
  uiActions: AgentUiAction[];
  leadUpdates: Partial<LeadProfile>;
  leadSaved: boolean;
  finalizeLead: boolean;
  setupHint?: string;
  error?: string;
}

export interface AgentHealthResponse {
  ok: boolean;
  configured: boolean;
  provider: string;
  model: string;
  supportedFreeProviders: string[];
}
