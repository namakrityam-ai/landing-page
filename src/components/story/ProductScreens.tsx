import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CircleDashed, Lock, ShieldAlert } from "lucide-react";
import type { ScreenKey } from "@/data/offer";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- Shared bits ---------- */

const Pill = ({ tone, children }: { tone: "ok" | "warn" | "bad" | "info"; children: React.ReactNode }) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold",
      tone === "ok" && "bg-turq-soft text-[#1d6f6b]",
      tone === "warn" && "bg-[#FFF3DC] text-[#8a5a00]",
      tone === "bad" && "bg-[#FDE7E7] text-[#a32020]",
      tone === "info" && "bg-cobalt-soft text-cobalt",
    )}
  >
    {children}
  </span>
);

/* ---------- 1. AI agent awaiting approval ---------- */

const AGENT_STEPS = [
  { text: "Read the ticket and order history", meta: "0.8s" },
  { text: "Recognised a refund request", meta: "94% sure" },
  { text: "Checked policy: bought 12 days ago, eligible", meta: "0.3s" },
  { text: "Drafted a reply and a $49.00 refund", meta: "1.1s" },
];

const TICKETS = [
  { from: "Maya Chen", subject: "Refund for order #4821", tag: "Billing", active: true },
  { from: "Arjun Mehta", subject: "Can't log in on mobile", tag: "Account" },
  { from: "Lena Vogel", subject: "Invoice in EUR?", tag: "Billing" },
  { from: "Tom Reyes", subject: "Cancel my plan", tag: "Retention" },
];

export const AgentScreen = ({ animate = true }: { animate?: boolean }) => (
  <div className="grid h-full grid-cols-1 sm:grid-cols-[38%_1fr]">
    <aside className="hidden border-r border-line bg-glaze/60 sm:block">
      <p className="px-4 pb-2 pt-4 text-xs font-semibold text-mute">Support inbox</p>
      <ul>
        {TICKETS.map((t) => (
          <li
            key={t.subject}
            className={cn(
              "border-l-2 px-4 py-2.5",
              t.active ? "border-cobalt bg-white" : "border-transparent",
            )}
          >
            <p className="text-[13px] font-semibold text-ink">{t.from}</p>
            <p className="truncate text-xs text-mute">{t.subject}</p>
          </li>
        ))}
      </ul>
    </aside>

    <div className="flex flex-col gap-3 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-ink">Support agent working on #4821</p>
        <span className="text-[11px] text-mute">Run cost $0.004</span>
      </div>

      <ol className="space-y-2">
        {AGENT_STEPS.map((s, i) => (
          <motion.li
            key={s.text}
            initial={animate ? { opacity: 0, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: animate ? 0.35 + i * 0.45 : 0, duration: 0.35, ease: EASE }}
            className="flex items-center gap-2.5 text-[13px] text-ink"
          >
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-turq text-white">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            <span className="flex-1">{s.text}</span>
            <span className="text-[11px] text-mute">{s.meta}</span>
          </motion.li>
        ))}
      </ol>

      <motion.div
        initial={animate ? { opacity: 0, y: 10 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: animate ? 0.35 + AGENT_STEPS.length * 0.45 : 0, duration: 0.4, ease: EASE }}
        className="mt-auto rounded-xl border border-cobalt/25 bg-cobalt-soft/60 p-3.5"
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-cobalt">
          <Lock className="h-3.5 w-3.5" />
          Waiting for your approval
        </div>
        <p className="mt-1.5 text-[13px] leading-snug text-ink">
          Refund <strong>$49.00</strong> to Maya Chen and send the drafted reply?
        </p>
        <div className="mt-3 flex gap-2">
          <span className="rounded-full bg-cobalt px-3.5 py-1.5 text-xs font-semibold text-white">Approve</span>
          <span className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-ink">
            Edit reply
          </span>
        </div>
      </motion.div>
    </div>
  </div>
);

/* ---------- 2. SaaS product dashboard ---------- */

const REVENUE = [18, 21, 20, 24, 27, 26, 30, 33, 35, 38, 43, 48];

export const SaasScreen = () => {
  const max = Math.max(...REVENUE);
  const pts = REVENUE.map((v, i) => `${(i / (REVENUE.length - 1)) * 100},${40 - (v / max) * 34}`).join(" ");
  return (
    <div className="grid h-full grid-cols-1 sm:grid-cols-[150px_1fr]">
      <aside className="hidden border-r border-line bg-glaze/60 p-4 sm:block">
        <p className="font-display text-base font-semibold text-ink">Fieldnote</p>
        <ul className="mt-4 space-y-1 text-[13px]">
          {["Overview", "Customers", "Billing", "Team", "Settings"].map((n, i) => (
            <li
              key={n}
              className={cn("rounded-md px-2 py-1.5", i === 0 ? "bg-white font-semibold text-ink" : "text-mute")}
            >
              {n}
            </li>
          ))}
        </ul>
      </aside>
      <div className="flex flex-col gap-4 p-4 sm:p-5">
        <div className="grid grid-cols-3 gap-3">
          {[
            ["Monthly revenue", "$48.2k", "+12%"],
            ["Active teams", "1,284", "+86"],
            ["Churn", "1.9%", "−0.4%"],
          ].map(([label, value, delta]) => (
            <div key={label}>
              <p className="text-[11px] text-mute">{label}</p>
              <p className="font-display text-lg font-semibold text-ink sm:text-xl">{value}</p>
              <p className="text-[11px] font-semibold text-turq">{delta}</p>
            </div>
          ))}
        </div>
        <div>
          <p className="mb-1 text-[11px] text-mute">Revenue, last 12 months</p>
          <svg viewBox="0 0 100 42" preserveAspectRatio="none" className="h-24 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="rev" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#1E3FAE" stopOpacity="0.22" />
                <stop offset="1" stopColor="#1E3FAE" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points={`0,42 ${pts} 100,42`} fill="url(#rev)" />
            <polyline points={pts} fill="none" stroke="#1E3FAE" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <table className="w-full text-left text-[12px]">
          <thead className="text-mute">
            <tr>
              <th className="pb-1.5 font-medium">New customer</th>
              <th className="pb-1.5 font-medium">Plan</th>
              <th className="pb-1.5 text-right font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="text-ink">
            {[
              ["Northwind Labs", "Team", "Paid"],
              ["Kite & Co", "Starter", "Trial"],
              ["Orbit Health", "Business", "Paid"],
            ].map(([n, p, s]) => (
              <tr key={n} className="border-t border-line">
                <td className="py-1.5 font-medium">{n}</td>
                <td className="py-1.5 text-mute">{p}</td>
                <td className="py-1.5 text-right">
                  <Pill tone={s === "Paid" ? "ok" : "info"}>{s}</Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ---------- 3. Security audit report ---------- */

const FINDINGS = [
  { title: "Admin endpoint skips the role check", sev: "Critical", status: "Fixed in PR #142" },
  { title: "Password reset links never expire", sev: "High", status: "Fixed in PR #145" },
  { title: "Storage bucket lists files publicly", sev: "High", status: "Fixed in PR #147" },
  { title: "No rate limit on the login form", sev: "Medium", status: "In progress" },
];

export const AuditScreen = () => (
  <div className="flex h-full flex-col gap-4 p-4 sm:p-5">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="text-[11px] text-mute">Security review for Acme API</p>
        <p className="font-display text-lg font-semibold text-ink sm:text-xl">16 issues found, 13 fixed</p>
      </div>
      <div className="flex gap-1.5">
        <Pill tone="bad">2 critical</Pill>
        <Pill tone="warn">5 high</Pill>
        <Pill tone="info">9 medium</Pill>
      </div>
    </div>
    <div className="h-2 w-full overflow-hidden rounded-full bg-glaze">
      <div className="h-full w-[81%] rounded-full bg-turq" />
    </div>
    <ul className="divide-y divide-line">
      {FINDINGS.map((f) => (
        <li key={f.title} className="flex items-center gap-3 py-2.5">
          <ShieldAlert
            className={cn(
              "h-4 w-4 shrink-0",
              f.sev === "Critical" ? "text-[#c62828]" : f.sev === "High" ? "text-[#b7791f]" : "text-cobalt",
            )}
          />
          <span className="flex-1 text-[13px] text-ink">{f.title}</span>
          {f.status === "In progress" ? (
            <span className="inline-flex items-center gap-1 text-[11px] text-mute">
              <CircleDashed className="h-3 w-3" /> In progress
            </span>
          ) : (
            <span className="hidden text-[11px] font-semibold text-[#1d6f6b] sm:inline">{f.status}</span>
          )}
        </li>
      ))}
    </ul>
  </div>
);

/* ---------- 4. Cloud deploy pipeline ---------- */

const SERVICES = [
  { name: "api", p95: "118 ms", up: "99.99%" },
  { name: "web", p95: "64 ms", up: "100%" },
  { name: "worker", p95: "—", up: "99.98%" },
  { name: "postgres", p95: "4 ms", up: "100%" },
];

export const CloudScreen = () => (
  <div className="flex h-full flex-col gap-4 p-4 sm:p-5">
    <div>
      <p className="text-[11px] text-mute">Production deploy, Tuesday 14:02</p>
      <p className="font-display text-lg font-semibold text-ink sm:text-xl">Live in 2m 34s, zero downtime</p>
    </div>
    <ol className="grid grid-cols-3 gap-2">
      {[
        ["Build", "48s"],
        ["214 tests", "1m 12s"],
        ["Deploy", "34s"],
      ].map(([step, time]) => (
        <li key={step} className="rounded-lg border border-line bg-glaze/60 px-3 py-2">
          <span className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
            <Check className="h-3.5 w-3.5 text-turq" strokeWidth={3} />
            {step}
          </span>
          <span className="text-[11px] text-mute">{time}</span>
        </li>
      ))}
    </ol>
    <table className="w-full text-left text-[12px]">
      <thead className="text-mute">
        <tr>
          <th className="pb-1.5 font-medium">Service</th>
          <th className="pb-1.5 font-medium">Response time</th>
          <th className="pb-1.5 text-right font-medium">Uptime, 30 days</th>
        </tr>
      </thead>
      <tbody className="text-ink">
        {SERVICES.map((s) => (
          <tr key={s.name} className="border-t border-line">
            <td className="py-1.5">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-turq" />
              {s.name}
            </td>
            <td className="py-1.5 text-mute">{s.p95}</td>
            <td className="py-1.5 text-right font-medium">{s.up}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* ---------- Window frame with tabs ---------- */

const SCREENS: { key: ScreenKey; label: string; url: string }[] = [
  { key: "agent", label: "AI agent", url: "ops.yourcompany.com/agents" },
  { key: "saas", label: "SaaS product", url: "app.fieldnote.io/overview" },
  { key: "audit", label: "Security audit", url: "docs.yourcompany.com/security-review" },
  { key: "cloud", label: "Cloud", url: "deploy.yourcompany.com/production" },
];

export const ScreenBody = ({ screen, animate }: { screen: ScreenKey; animate?: boolean }) => {
  if (screen === "agent") return <AgentScreen animate={animate} />;
  if (screen === "saas") return <SaasScreen />;
  if (screen === "audit") return <AuditScreen />;
  return <CloudScreen />;
};

export const BrowserFrame = ({
  url,
  children,
  className,
}: {
  url: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      "overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_80px_-40px_rgba(15,23,51,0.35)]",
      className,
    )}
  >
    <div className="flex items-center gap-3 border-b border-line bg-glaze px-4 py-2.5">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
      </span>
      <span className="truncate rounded-md bg-white px-3 py-1 text-[11px] text-mute">{url}</span>
    </div>
    {children}
  </div>
);

export const ProductShowcase = ({ initial = "agent" }: { initial?: ScreenKey }) => {
  const [active, setActive] = useState<ScreenKey>(initial);
  const [touched, setTouched] = useState(false);
  const current = SCREENS.find((s) => s.key === active) ?? SCREENS[0];

  return (
    <figure>
      <div role="tablist" aria-label="Examples of what we deliver" className="scrollbar-hide -mx-1 mb-4 flex gap-1 overflow-x-auto px-1">
        {SCREENS.map((s) => (
          <button
            key={s.key}
            type="button"
            role="tab"
            aria-selected={s.key === active}
            onClick={() => {
              setActive(s.key);
              setTouched(true);
            }}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold transition-colors",
              s.key === active ? "bg-ink text-white" : "text-mute hover:bg-glaze hover:text-ink",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
      <BrowserFrame url={current.url}>
        <div className="relative h-[400px] sm:h-[380px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              role="tabpanel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0"
            >
              <ScreenBody screen={active} animate={!touched || active === "agent"} />
            </motion.div>
          </AnimatePresence>
        </div>
      </BrowserFrame>
      <figcaption className="mt-3 text-[13px] text-mute">
        Examples of the kind of software we hand over. Names and numbers are illustrative.
      </figcaption>
    </figure>
  );
};
