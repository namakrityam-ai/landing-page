import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  extractContactSignals,
  getAgentHealth,
  handleSalesAgentTurn,
  resolveProviderConfig,
} from "../../api/_lib/salesAgentEngine";

afterEach(() => {
  vi.unstubAllGlobals();
  const leadsFile = path.resolve(process.cwd(), ".data", "leads.json");
  if (fs.existsSync(leadsFile)) {
    try {
      const items = JSON.parse(fs.readFileSync(leadsFile, "utf-8"));
      if (Array.isArray(items)) {
        const cleaned = items.filter((item) => !String(item.sessionId || "").startsWith("test_sess_"));
        fs.writeFileSync(leadsFile, JSON.stringify(cleaned, null, 2), "utf-8");
      }
    } catch {
      // ignore cleanup error
    }
  }
});

describe("Sales Agent free-tier LLM provider resolution", () => {
  it("supports Gemini, Groq, and OpenRouter free API keys", () => {
    expect(resolveProviderConfig({ GEMINI_API_KEY: "g-key" })).toMatchObject({
      provider: "gemini",
      model: "gemini-2.5-flash",
    });

    expect(resolveProviderConfig({ GROQ_API_KEY: "q-key" })).toMatchObject({
      provider: "groq",
      model: "llama-3.3-70b-versatile",
    });

    expect(resolveProviderConfig({ OPENROUTER_API_KEY: "or-key" })).toMatchObject({
      provider: "openrouter",
      model: "meta-llama/llama-3.3-70b-instruct:free",
    });

    expect(
      resolveProviderConfig({
        GEMINI_API_KEY: "g-key",
        GROQ_API_KEY: "q-key",
        SALES_AGENT_PROVIDER: "groq",
      }).provider,
    ).toBe("groq");

    expect(getAgentHealth({}).configured).toBe(false);
  });
});

describe("Deterministic contact signal extraction", () => {
  it("extracts email, phone, name, and company reliably", () => {
    const res = extractContactSignals(
      "My name is Rohan Sharma from Apex Labs, reach me at rohan@apexlabs.io or +91 98765 43210",
    );
    expect(res.name).toBe("Rohan Sharma");
    expect(res.email).toBe("rohan@apexlabs.io");
    expect(res.phone).toContain("98765 43210");
    expect(res.company).toContain("Apex Labs");
  });
});

describe("Showroom Sales Agent turn execution", () => {
  it("runs real co-browsing actions and lead capture in honest guided mode when no key is set", async () => {
    const res = await handleSalesAgentTurn(
      {
        sessionId: "test_sess_guided_1",
        messages: [{ role: "user", content: "Tell me about AgencyOS for automating our workflows" }],
        pageContext: {
          pathname: "/",
          activeSection: "hero",
          scrollDepth: 10,
          timeOnPageSec: 12,
          viewedSections: ["hero"],
        },
        lead: {},
      },
      "test-ip-guided",
      {},
    );

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.mode).toBe("guided_fallback");
    expect(res.body.uiActions.some((a) => a.type === "scroll_and_highlight")).toBe(true);
    expect(res.body.uiActions.some((a) => a.type === "select_showcase")).toBe(true);
    expect(res.body.uiActions.some((a) => a.type === "prompt_capture")).toBe(true);
  });

  it("calls Gemini Free Tier API, validates structured JSON actions, and persists captured lead", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        candidates: [
          {
            content: {
              parts: [
                {
                  text: JSON.stringify({
                    reply: "I've focused Sentinel Scope Guard on screen and saved your email.",
                    stage: "capture",
                    quickReplies: ["Share phone for walkthrough", "View Onboarding"],
                    uiActions: [
                      {
                        type: "select_showcase",
                        showcase: "lab",
                        slug: "sentinel-scope-guard",
                        caption: "Focusing Sentinel Scope Guard",
                      },
                      {
                        type: "prompt_capture",
                        field: "phone",
                        label: "WhatsApp / Phone:",
                        placeholder: "+91 98765 43210",
                      },
                    ],
                    leadUpdates: {
                      serviceInterest: "Cybersecurity Audit",
                    },
                    finalizeLead: false,
                  }),
                },
              ],
            },
          },
        ],
      }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const res = await handleSalesAgentTurn(
      {
        sessionId: "test_sess_live_gemini",
        messages: [
          {
            role: "user",
            content: "We need a security audit, email me at cto@acme.dev",
          },
        ],
        pageContext: {
          pathname: "/",
          activeSection: "capabilities",
          scrollDepth: 40,
          timeOnPageSec: 25,
          viewedSections: ["hero", "capabilities"],
        },
        lead: {},
      },
      "test-ip-gemini",
      { GEMINI_API_KEY: "test-free-key", GEMINI_MODEL: "gemini-2.5-flash" },
    );

    expect(res.status).toBe(200);
    expect(res.body.mode).toBe("live_llm");
    expect(res.body.provider).toBe("gemini");
    expect(res.body.leadUpdates.email).toBe("cto@acme.dev");
    expect(res.body.leadUpdates.serviceInterest).toBe("Cybersecurity Audit");
    expect(res.body.leadSaved).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
