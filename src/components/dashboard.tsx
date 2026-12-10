"use client";

import {
  Activity,
  BarChart3,
  Bell,
  Bot,
  BookOpen,
  Check,
  ChevronRight,
  LayoutGrid,
  Loader2,
  Plug,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Mark } from "./primitives";

const nav = [
  { icon: LayoutGrid, label: "Overview", active: true },
  { icon: Workflow, label: "Workflows" },
  { icon: Bot, label: "AI Agents" },
  { icon: Activity, label: "Runs" },
  { icon: BookOpen, label: "Knowledge" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Plug, label: "Integrations" },
  { icon: ShieldCheck, label: "Guardrails" },
  { icon: Settings, label: "Settings" },
];

const projects = [
  { name: "revenue-ops", color: "bg-sage", live: true },
  { name: "support-desk", color: "bg-[#c9b77a]" },
  { name: "finance-close", color: "bg-[#8aa0b8]" },
  { name: "people-ops", color: "bg-[#c7a3a3]" },
  { name: "growth", color: "bg-ink" },
];

const kpis = [
  { label: "Tasks today", value: "1,284", delta: "+18%", up: true },
  { label: "Hours saved", value: "312h", delta: "+42h", up: true },
  { label: "Success rate", value: "99.4%", delta: "+0.6%", up: true },
  { label: "Avg. run time", value: "1.8s", delta: "−0.4s", up: false },
];

type Status = "done" | "running" | "review" | "failed";
const runs: { title: string; meta: string; status: Status; tag: string; time: string }[] = [
  { title: "Agent · qualified 42 inbound leads and synced to CRM", meta: "HubSpot → Slack · 42 records · 0 errors", status: "done", tag: "agent/sales", time: "just now" },
  { title: "Reconcile November invoices against Stripe payouts", meta: "Step 3/5 · matching 1,204 rows · 98% matched", status: "running", tag: "finance", time: "0:14" },
  { title: "Draft replies for 18 priority support tickets", meta: "Awaiting approval · confidence 96%", status: "review", tag: "support", time: "2m" },
  { title: "Weekly pipeline report sent to #leadership", meta: "Notion doc + 4 charts · delivered", status: "done", tag: "reports", time: "11m" },
  { title: "Onboard 6 new hires across Google, Slack, Linear", meta: "Accounts created · welcome packs sent", status: "done", tag: "people", time: "24m" },
  { title: "Agent · enriched 310 accounts with firmographics", meta: "Coverage 71% → 94% · 2 edge cases flagged", status: "done", tag: "agent/data", time: "38m" },
  { title: "Sync refunds from Shopify to ledger", meta: "Auth token expired · retry scheduled", status: "failed", tag: "finance", time: "41m" },
];

const log = [
  { c: "cmd", t: '$ mavri run "close out November books"' },
  { c: "dim", t: "◆ Reading 3 sources: Stripe, QuickBooks, Gmail" },
  { c: "dim", t: "◆ Found 1,204 transactions · 12 unmatched" },
  { c: "ok", t: "✓ Matched 1,192 automatically" },
  { c: "dim", t: "◆ Drafting notes for 12 exceptions…" },
  { c: "ok", t: "✓ 9 resolved from invoice emails" },
  { c: "warn", t: "! 3 need approval → @maya" },
  { c: "ok", t: "✓ Ledger updated · report in #finance" },
  { c: "cmd", t: "$ mavri status --all" },
  { c: "ok", t: "● revenue-ops   healthy  · 312 runs" },
  { c: "ok", t: "● support-desk  healthy  · 188 runs" },
  { c: "warn", t: "● finance-close 1 retry  · 74 runs" },
  { c: "ok", t: "● people-ops    healthy  · 41 runs" },
  { c: "dim", t: "All agents online · 0 incidents (30d)" },
];

const tone: Record<string, string> = { cmd: "text-ink", dim: "text-muted", ok: "text-sage-deep", warn: "text-[#a8803a]" };

function StatusIcon({ s }: { s: Status }) {
  if (s === "done") return <span className="flex size-6 items-center justify-center rounded-full bg-sage-soft text-sage-deep"><Check className="size-3.5" /></span>;
  if (s === "running") return <span className="flex size-6 items-center justify-center rounded-full bg-paper text-ink"><Loader2 className="size-3.5 animate-spin" /></span>;
  if (s === "review") return <span className="flex size-6 items-center justify-center rounded-full bg-[#f3ecd9] text-[#a8803a]"><Sparkles className="size-3.5" /></span>;
  return <span className="flex size-6 items-center justify-center rounded-full bg-[#f6e2e0] text-[#b4534a]"><X className="size-3.5" /></span>;
}

const pill: Record<Status, string> = {
  done: "bg-sage-soft text-sage-deep",
  running: "bg-paper text-ink",
  review: "bg-[#f3ecd9] text-[#8a6a2c]",
  failed: "bg-[#f6e2e0] text-[#b4534a]",
};
const pillText: Record<Status, string> = { done: "completed", running: "running", review: "review", failed: "failed" };

export function Dashboard() {
  const [lines, setLines] = useState(4);
  const [tab, setTab] = useState("Terminal");
  useEffect(() => {
    const id = setInterval(() => setLines((n) => (n >= log.length ? 3 : n + 1)), 1100);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="overflow-hidden rounded-t-xl border border-b-0 border-black/10 bg-[#fbfbf9] shadow-[0_40px_80px_-30px_rgba(40,52,34,0.45)]">
      <div className="grid text-[12px] md:grid-cols-[190px_1fr] xl:grid-cols-[190px_1fr_300px]">
        {/* Sidebar */}
        <aside className="hidden border-r border-line bg-white p-3 md:block">
          <div className="flex items-center gap-2 rounded-md border border-line p-2">
            <span className="flex size-7 items-center justify-center rounded-full bg-ink"><Mark className="size-3" color="#fff" /></span>
            <div className="leading-tight">
              <p className="font-medium">Mavri AI</p>
              <p className="text-[10px] text-muted">acme-workspace</p>
            </div>
          </div>
          <p className="mt-5 px-2 text-[10px] uppercase tracking-wider text-muted">Workspace</p>
          <ul className="mt-2 space-y-0.5">
            {nav.map(({ icon: Icon, label, active }) => (
              <li key={label} className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${active ? "border border-line bg-paper font-medium" : "text-muted"}`}>
                <Icon className="size-3.5" /> {label}
              </li>
            ))}
          </ul>
          <p className="mt-5 px-2 text-[10px] uppercase tracking-wider text-muted">Projects</p>
          <ul className="mt-2 space-y-0.5">
            {projects.map((p) => (
              <li key={p.name} className="flex items-center gap-2 px-2 py-1.5 text-muted">
                <span className={`size-2.5 rounded-sm ${p.color}`} /> {p.name}
                {p.live && <span className="ml-auto rounded bg-sage-soft px-1.5 text-[9px] text-sage-deep">Live</span>}
              </li>
            ))}
          </ul>
        </aside>

        {/* Main */}
        <div className="min-w-0 bg-[#fbfbf9]">
          <div className="flex items-center justify-between border-b border-line bg-white px-4 py-2.5">
            <p className="flex items-center gap-1 text-muted">
              Dashboard <ChevronRight className="size-3" /> <span className="font-medium text-ink">Overview</span>
            </p>
            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-1.5 rounded-md border border-line px-2 py-1 text-muted sm:flex">
                <Search className="size-3" /> Search <kbd className="ml-6 font-mono text-[10px]">⌘K</kbd>
              </span>
              <Bell className="size-3.5 text-muted" />
              <span className="size-6 rounded-full bg-[linear-gradient(135deg,#a5b59a,#5f6f55)]" />
            </div>
          </div>
          <div className="p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-[15px] font-medium">Recent activity</p>
                <p className="text-[11px] text-muted">1,284 tasks today · 6 agents working · 3 awaiting approval · 99.4% success</p>
              </div>
              <span className="flex items-center gap-1.5 rounded-md border border-line bg-white px-2 py-1 text-[11px]">
                <span className="size-1.5 animate-pulse rounded-full bg-sage" /> AI active · 6 agents
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
              {kpis.map((k) => (
                <div key={k.label} className="rounded-md border border-line bg-white p-2.5">
                  <span className={`whitespace-nowrap rounded px-1.5 py-0.5 text-[9.5px] ${k.up ? "bg-sage-soft text-sage-deep" : "bg-[#f6e2e0] text-[#b4534a]"}`}>{k.up ? "↑" : "↓"} {k.delta}</span>
                  <p className="mt-2.5 text-[10.5px] text-muted">{k.label}</p>
                  <p className="text-[17px] font-medium tracking-tight">{k.value}</p>
                </div>
              ))}
            </div>
            <ul className="mt-3 space-y-1.5">
              {runs.map((r, i) => (
                <li
                  key={r.title}
                  className={`flex items-center gap-3 rounded-md border px-3 py-2 ${r.status === "running" ? "border-sage/60 bg-sage-soft/50" : "border-line bg-white"} ${i > 4 ? "hidden sm:flex" : ""}`}
                >
                  <StatusIcon s={r.status} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{r.title}</p>
                    <p className="truncate text-[10.5px] text-muted">{r.meta}</p>
                  </div>
                  <span className={`hidden rounded px-1.5 py-0.5 text-[10px] sm:inline ${pill[r.status]}`}>{pillText[r.status]}</span>
                  <span className="hidden rounded border border-line px-1.5 py-0.5 text-[10px] text-muted lg:inline">{r.tag}</span>
                  <span className="w-12 text-right text-[10.5px] text-muted">{r.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Live panel */}
        <div className="hidden border-l border-line bg-white xl:block">
          <div className="flex border-b border-line">
            {["Terminal", "Metrics", "Alerts"].map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`flex flex-1 items-center justify-center gap-1.5 py-2.5 text-[11px] ${tab === t ? "border-b-2 border-ink font-medium" : "text-muted"}`}>
                {t === "Terminal" && <Terminal className="size-3" />}
                {t === "Metrics" && <BarChart3 className="size-3" />}
                {t === "Alerts" && <Bell className="size-3" />}
                {t}
              </button>
            ))}
          </div>
          {tab === "Terminal" && (
            <div className="h-[430px] space-y-1 overflow-hidden p-3 font-mono text-[10.5px] leading-relaxed">
              {log.slice(0, lines).map((l, i) => (
                <p key={i} className={tone[l.c]}>{l.t}</p>
              ))}
              <span className="inline-block h-3 w-1.5 bg-ink [animation:blink_1s_steps(1)_infinite]" />
            </div>
          )}
          {tab === "Metrics" && (
            <div className="space-y-3 p-4">
              {[["Revenue ops", 92], ["Support desk", 78], ["Finance close", 64], ["People ops", 48], ["Growth", 35]].map(([n, v]) => (
                <div key={n as string}>
                  <div className="flex justify-between text-[11px]"><span>{n}</span><span className="text-muted">{v}%</span></div>
                  <div className="mt-1 h-1.5 rounded-full bg-paper"><div className="h-full rounded-full bg-sage" style={{ width: `${v}%` }} /></div>
                </div>
              ))}
            </div>
          )}
          {tab === "Alerts" && (
            <ul className="space-y-2 p-3 text-[11px]">
              <li className="rounded-md border border-line p-2.5"><p className="font-medium">3 actions awaiting approval</p><p className="text-muted">finance-close · 2m ago</p></li>
              <li className="rounded-md border border-line p-2.5"><p className="font-medium">Shopify token expired</p><p className="text-muted">Auto-retry in 5 min</p></li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
