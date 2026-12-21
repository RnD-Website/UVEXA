"use client";

import {
  ArrowRight,
  BarChart3,
  Bot,
  Brain,
  Check,
  CircleCheck,
  Feather,
  Hexagon,
  Layers,
  Leaf,
  Mail,
  MessageSquare,
  PenTool,
  Plug,
  Shield,
  Sparkles,
  Sun,
  UserCheck,
  Workflow,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { faqs, features, logos, plans, stats, steps } from "@/lib/site";
import { Backdrop, Button, CountUp, HatchBand, inner, MarkEmblem, Rails, Reveal, SectionHeading, Segmented } from "./primitives";

/* ---------------- 04 Trust ---------------- */

const logoIcons = [Feather, Hexagon, Sun, PenTool, Layers, Leaf];

export function Trust() {
  return (
    <section id="about" className="relative border-t border-line">
      <HatchBand />
      <div className="flex justify-center border-b border-line">
        <p className="border-x border-line bg-white px-6 py-4 text-center text-[15px] text-muted sm:px-14">
          Trusted by <span className="text-ink">4,200+ teams</span> automating at scale
        </p>
      </div>
      <HatchBand />
      <div className="relative overflow-hidden border-b border-line py-9 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max [animation:marquee_32s_linear_infinite] hover:[animation-play-state:paused]">
          {[...logos, ...logos].map((name, i) => {
            const Icon = logoIcons[i % logoIcons.length];
            return (
              <span key={i} className="mx-10 flex items-center gap-2.5 text-[22px] font-semibold tracking-tight text-faint transition-colors duration-300 hover:text-ink">
                <Icon className="size-6" strokeWidth={1.8} /> {name}
              </span>
            );
          })}
        </div>
      </div>
      <div className="relative">
        <Rails />
        <div className={inner}>
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className={`border-line px-6 py-10 text-center ${i % 2 ? "" : "border-r"} ${i < 2 ? "border-b lg:border-b-0" : ""} lg:border-r lg:last:border-r-0`}>
                <p className="serif text-5xl sm:text-6xl">
                  <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-[13px] text-muted">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 05 Features ---------------- */

function ScrollWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const color = useTransform(progress, range, ["#bdbdb6", "#111111"]);
  return <motion.span style={{ color }}>{word} </motion.span>;
}

function ScrollStatement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const lead = "Meet your operations co-pilot. Mavri AI lives inside your tools, docs, and inbox.";
  const rest = "It learns your processes, your data, your edge cases and finishes the work that fits.".split(" ");
  return (
    <p ref={ref} className="mx-auto max-w-[760px] text-balance text-center text-[26px] leading-[1.35] tracking-[-0.02em] sm:text-[34px]">
      <span>{lead} </span>
      {rest.map((w, i) => (
        <ScrollWord key={i} word={w} progress={scrollYProgress} range={[i / rest.length, (i + 1) / rest.length]} />
      ))}
    </p>
  );
}

const promptSteps = [
  { k: "trigger", t: "HubSpot · deal stage → Closed won" },
  { k: "step", t: "Create workspace in Notion from template" },
  { k: "step", t: "Open shared Slack channel #cust-{company}" },
  { k: "step", t: "Generate invoice in Stripe · net 30" },
  { k: "approve", t: "Ask @account-lead before sending kickoff email" },
  { k: "done", t: "Log every step to the deal timeline" },
];

function PromptCard() {
  const [shown, setShown] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setStarted(true), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!started || shown >= promptSteps.length) return;
    const id = setTimeout(() => setShown((n) => n + 1), 450);
    return () => clearTimeout(id);
  }, [started, shown]);

  const color: Record<string, string> = { trigger: "text-[#a8803a]", step: "text-ink", approve: "text-sage-deep", done: "text-muted" };
  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[520px] rounded-lg border border-black/10 bg-white p-4 shadow-[0_30px_60px_-25px_rgba(40,52,34,0.5)] sm:p-5">
      <div className="flex items-center gap-2 text-[13px] font-medium">
        <Sparkles className="size-4 text-sage-deep" /> When a deal closes, set the customer up everywhere
      </div>
      <div className="mt-4 rounded-md border border-line bg-[#fbfbf9] p-3 font-mono text-[11.5px] leading-[1.9] sm:text-[12px]">
        <p className="text-muted">{"// workflows/new-customer.flow · generated in 2.1s"}</p>
        {promptSteps.slice(0, shown).map((s, i) => (
          <motion.p key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className={color[s.k]}>
            <span className="text-[#b5b5ae]">{String(i + 1).padStart(2, "0")} </span>
            {s.k === "trigger" ? "on " : s.k === "approve" ? "await " : s.k === "done" ? "then " : "do "}
            {s.t}
          </motion.p>
        ))}
        {shown < promptSteps.length && <span className="inline-block h-3.5 w-1.5 translate-y-0.5 bg-ink [animation:blink_1s_steps(1)_infinite]" />}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px]">
        <button className="rounded-md bg-ink px-3.5 py-2 text-white transition-colors hover:bg-ink-soft">Apply workflow</button>
        <button className="rounded-md border border-line px-3.5 py-2 transition-colors hover:border-ink">Refine</button>
        <button className="px-2 py-2 text-muted transition-colors hover:text-ink">Open in builder</button>
      </div>
    </div>
  );
}

const featureIcons = { bot: Bot, workflow: Workflow, brain: Brain, plug: Plug, shield: Shield, chart: BarChart3 };

export function Features() {
  return (
    <section id="features" className="relative border-t border-line">
      <Rails />
      <div className={inner}>
        <div className="px-5 pb-16 pt-20 sm:px-12 sm:pt-24">
          <ScrollStatement />
          <Reveal className="relative mx-auto mt-14 max-w-[620px] overflow-hidden px-4 py-14 sm:px-10 sm:py-20" y={40}>
            <Backdrop kind="sepia" />
            <PromptCard />
          </Reveal>
        </div>
        <div className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = featureIcons[f.icon as keyof typeof featureIcons];
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.08} className="group relative border-b border-line p-8 sm:[&:nth-child(odd)]:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(n+4)]:border-b-0">
                <span className="flex size-10 items-center justify-center border border-line transition-colors duration-300 group-hover:border-sage group-hover:bg-sage-soft">
                  <Icon className="size-4.5" strokeWidth={1.6} />
                </span>
                <h3 className="mt-6 text-[18px] font-medium tracking-tight">{f.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{f.body}</p>
                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-sage transition-transform duration-500 group-hover:scale-x-100" />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 06 How it works ---------------- */

/* Each step card plays a short loop while it is on screen. */
function useLoop<E extends HTMLElement = HTMLDivElement>(steps: number, ms: number) {
  const ref = useRef<E>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setN((x) => x + 1), ms);
    return () => clearInterval(id);
  }, [inView, reduce, ms]);
  // With reduced motion, show the finished state instead of looping.
  if (reduce) return { ref, t: steps - 1, cycle: 0 };
  return { ref, t: n % steps, cycle: Math.floor(n / steps) };
}

const tools = [Mail, MessageSquare, Layers, Zap, Hexagon, Feather, Sun, Leaf];
const connectOrder = [1, 4, 6, 0, 3, 7, 2, 5];

/* 01 · Connect: tools link up one by one, then the set resets. */
function ConnectArt() {
  const { ref, t } = useLoop(connectOrder.length + 3, 650);
  const linked = new Set(connectOrder.slice(0, Math.min(t, connectOrder.length)));
  const latest = t > 0 && t <= connectOrder.length ? connectOrder[t - 1] : -1;
  return (
    <div ref={ref}>
      <div className="grid grid-cols-4 gap-2">
        {tools.map((I, i) => {
          const on = linked.has(i);
          return (
            <motion.span
              key={i}
              animate={{ scale: latest === i ? [1, 1.12, 1] : 1 }}
              transition={{ duration: 0.45 }}
              className={`relative flex aspect-square items-center justify-center rounded-md border transition-colors duration-500 ${on ? "border-sage bg-sage-soft" : "border-line bg-white"}`}
            >
              <I className={`size-4 transition-colors duration-500 ${on ? "text-sage-deep" : "text-ink/40"}`} strokeWidth={1.6} />
              {on && <span className="absolute right-1 top-1 size-1.5 rounded-full bg-sage" />}
            </motion.span>
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-between font-mono text-[10.5px] text-muted">
        <span>{linked.size === tools.length ? "All tools connected" : "Connecting…"}</span>
        <span className="tabular-nums">{linked.size}/{tools.length}</span>
      </div>
    </div>
  );
}

/* 02 · Describe: the brief types itself, then Mavri drafts the steps. */
const brief = "Every Monday, summarize churn risk from support tickets and post it to #cs-leads.";
function DescribeArt() {
  // 55ms ticks: type 3 chars per tick, then one drafted step every 8 ticks, then hold ~2s.
  const chars = brief.length;
  const typeTicks = Math.ceil(chars / 3);
  const { ref, t } = useLoop(typeTicks + 6 + 4 * 8 + 36, 55);
  const typed = Math.min(chars, t * 3);
  const done = typed >= chars;
  const drafted = Math.max(0, Math.min(4, Math.floor((t - typeTicks - 6) / 8) + 1));
  return (
    <div ref={ref} className="rounded-md border border-line bg-white p-3 text-[12px]">
      <p className="text-muted">Describe the outcome</p>
      <p className="mt-2 min-h-[58px] leading-relaxed">
        “{brief.slice(0, typed)}
        {done ? "”" : <span className="ml-px inline-block h-3 w-[5px] translate-y-0.5 bg-ink [animation:blink_1s_steps(1)_infinite]" />}
      </p>
      <div className="mt-3 flex items-center justify-between">
        <span className={`rounded px-1.5 py-0.5 text-[10px] transition-colors duration-300 ${drafted ? "bg-sage-soft text-sage-deep" : "bg-paper text-muted"}`}>
          {drafted ? `${drafted} step${drafted > 1 ? "s" : ""} drafted` : done ? "Drafting…" : "Typing…"}
        </span>
        <motion.span
          animate={{ scale: drafted === 4 ? [1, 1.15, 1] : 1 }}
          transition={{ duration: 0.5 }}
          className={`flex size-6 items-center justify-center rounded text-white transition-colors duration-300 ${done ? "bg-ink" : "bg-ink/30"}`}
        >
          <ArrowRight className="size-3" />
        </motion.span>
      </div>
    </div>
  );
}

/* 03 · Run: each task spins, then checks off with its timing. */
const runSteps = ["Pulled 214 tickets", "Scored churn risk", "Approved by @lena", "Posted to #cs-leads"];
function RunArt() {
  const { ref, t } = useLoop<HTMLUListElement>(runSteps.length * 2 + 4, 450);
  return (
    <ul ref={ref} className="space-y-1.5 text-[12px]">
      {runSteps.map((label, i) => {
        const state = t >= i * 2 + 2 ? "done" : t >= i * 2 + 1 ? "run" : "wait";
        return (
          <li
            key={label}
            className={`flex items-center gap-2 rounded-md border px-2.5 py-2 transition-colors duration-300 ${state === "run" ? "border-sage bg-sage-soft/50" : "border-line bg-white"} ${state === "wait" ? "text-muted" : ""}`}
          >
            {state === "done" ? (
              <motion.span initial={{ scale: 0.5 }} animate={{ scale: 1 }}><CircleCheck className="size-3.5 text-sage-deep" /></motion.span>
            ) : state === "run" ? (
              <span className="size-3.5 animate-spin rounded-full border-[1.5px] border-sage border-t-transparent" />
            ) : (
              <span className="size-3.5 rounded-full border-[1.5px] border-line" />
            )}
            {label}
            <span className="ml-auto font-mono text-[10px] text-muted">{state === "done" ? `${((i + 1) * 0.4).toFixed(1)}s` : state === "run" ? "running" : "queued"}</span>
          </li>
        );
      })}
    </ul>
  );
}

const stepArt = [ConnectArt, DescribeArt, RunArt];

export function HowItWorks() {
  return (
    <section id="how" className="relative border-t border-line">
      <Rails rosettes={3} />
      <div className={inner}>
        <SectionHeading title="From Idea To Autopilot." lead="Three steps. No scripts, no brittle triggers, no week-long setup." />
        <div className="relative mt-14 grid border-t border-line md:grid-cols-3">
          {/* animated connector line */}
          <svg className="pointer-events-none absolute left-0 top-[52px] hidden h-2 w-full md:block" preserveAspectRatio="none" viewBox="0 0 100 2" aria-hidden>
            <line x1="16" y1="1" x2="84" y2="1" stroke="#a5b59a" strokeWidth="0.3" strokeDasharray="1 1" style={{ animation: "dash 2s linear infinite" }} vectorEffect="non-scaling-stroke" />
          </svg>
          {steps.map((s, i) => {
            const Art = stepArt[i];
            return (
              <Reveal key={s.n} delay={i * 0.12} className="relative border-b border-line p-8 md:border-b-0 md:border-r md:last:border-r-0">
                <span className="relative z-10 flex size-11 items-center justify-center rounded-full border border-line bg-white font-mono text-[12px]">{s.n}</span>
                <h3 className="mt-6 text-[18px] font-medium tracking-tight">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{s.body}</p>
                <div className="dots mt-8 rounded-lg border border-line p-4">
                  <Art />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 07 Product showcase (Solutions) ---------------- */

const solutions = [
  {
    team: "Revenue",
    ask: ["Also enrich with Clearbit before scoring", "Skip leads under 10 seats"],
    backdrop: "poppies" as const,
    title: "Pipeline that updates itself.",
    body: "Qualify leads, enrich accounts and nudge reps when deals stall.",
    points: ["Lead scoring with your ICP", "Auto CRM hygiene", "Deal-desk approvals"],
    flow: [
      { icon: Zap, label: "New form submission", sub: "Trigger · Webflow", kind: "trigger", out: "Acme Inc · 48 seats" },
      { icon: Brain, label: "Score against ICP", sub: "AI · 0.3s", kind: "ai", out: "Score 92 / 100" },
      { icon: UserCheck, label: "Route to account owner", sub: "HubSpot", kind: "step", out: "Assigned to Dana Lee" },
      { icon: MessageSquare, label: "Notify in #sales", sub: "Slack", kind: "step", out: "Posted · 2 reactions" },
    ],
    metric: ["Leads handled", "2,418", "+31%"],
  },
  {
    team: "Support",
    ask: ["Escalate anything mentioning refunds", "Reply in the customer’s language"],
    backdrop: "blossom" as const,
    title: "Tickets answered before they queue.",
    body: "Grounded replies from your help center, with tricky tickets escalated.",
    points: ["Grounded answers with sources", "Sentiment-based escalation", "Auto-tagging & routing"],
    flow: [
      { icon: Mail, label: "Ticket received", sub: "Trigger · Zendesk", kind: "trigger", out: "#48213 · billing" },
      { icon: Brain, label: "Draft reply from KB", sub: "AI · 1.1s", kind: "ai", out: "Draft · 3 sources" },
      { icon: Shield, label: "Confidence ≥ 92%?", sub: "Guardrail", kind: "approve", out: "96% · passed" },
      { icon: Check, label: "Send & close", sub: "Zendesk", kind: "step", out: "Closed in 48s" },
    ],
    metric: ["First reply time", "48s", "−86%"],
  },
  {
    team: "Finance",
    ask: ["Flag payouts over $10k for review", "Email the report to the CFO"],
    backdrop: "bouquet" as const,
    title: "Close the books in hours, not weeks.",
    body: "Reconcile payouts and chase invoices, with an audit trail on every step.",
    points: ["Bank & ledger reconciliation", "Invoice chasing", "Approval limits per amount"],
    flow: [
      { icon: Zap, label: "Month end", sub: "Trigger · Schedule", kind: "trigger", out: "Oct 31 · 23:59" },
      { icon: Layers, label: "Match Stripe → ledger", sub: "AI · 1,204 rows", kind: "ai", out: "1,204 / 1,204 matched" },
      { icon: UserCheck, label: "Approve exceptions", sub: "Human · @maya", kind: "approve", out: "3 approved by Maya" },
      { icon: BarChart3, label: "Publish close report", sub: "Notion", kind: "step", out: "Report published" },
    ],
    metric: ["Close time", "6h", "−4 days"],
  },
  {
    team: "People",
    ask: ["Add a 30-day check-in with their manager", "Order a laptop from IT"],
    backdrop: "bluewing" as const,
    title: "Onboarding that never forgets a step.",
    body: "Accounts, welcome packs and check-ins for every new hire, automatically.",
    points: ["One-click provisioning", "Personalized welcome flows", "Offboarding checklists"],
    flow: [
      { icon: UserCheck, label: "Offer signed", sub: "Trigger · Ashby", kind: "trigger", out: "Jordan Kim · Design" },
      { icon: Plug, label: "Create accounts", sub: "Google · Slack · Linear", kind: "step", out: "4 accounts ready" },
      { icon: Brain, label: "Write welcome plan", sub: "AI · personalized", kind: "ai", out: "30-60-90 plan drafted" },
      { icon: Mail, label: "Send day-one email", sub: "Gmail", kind: "step", out: "Sent · 9:00 am" },
    ],
    metric: ["Setup time per hire", "4 min", "−3h"],
  },
];

const kindTone: Record<string, string> = {
  trigger: "bg-[#faf6ea] text-[#8a6a2c]",
  ai: "bg-sage-soft text-sage-deep",
  approve: "bg-[#faf6ea] text-[#8a6a2c]",
  step: "bg-paper text-muted",
};

type Solution = (typeof solutions)[number];

/* A live run of the team's workflow: each node spins, checks off and shows its
   output, the rail fills as the run moves down, then the next run starts. */
function FlowCard({ s }: { s: Solution }) {
  const n = s.flow.length;
  const { ref, t, cycle } = useLoop(n * 2 + 7, 650);
  const state = (i: number) => (t >= i * 2 + 2 ? "done" : t === i * 2 + 1 ? "run" : "wait");
  const done = s.flow.filter((_, i) => state(i) === "done").length;
  const ask = s.ask[cycle % s.ask.length];
  const typed = ask.slice(0, Math.max(0, (t - n * 2) * 9));

  return (
    <div ref={ref} className="relative w-full rounded-xl border border-black/10 bg-white p-4">
      {/* header: file, run number, live status, progress */}
      <div className="flex items-center justify-between text-[12px]">
        <span className="flex items-center gap-2 font-medium">
          <Workflow className="size-3.5" /> {s.team.toLowerCase()}-autopilot.flow
        </span>
        <span className="flex items-center gap-3">
          <span className="font-mono text-[10.5px] tabular-nums text-muted">run #{(1284 + cycle).toLocaleString("en-US")}</span>
          <span className="flex items-center gap-1.5 text-sage-deep">
            <span className="size-1.5 animate-pulse rounded-full bg-sage" /> Live
          </span>
        </span>
      </div>
      <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-paper">
        <motion.div className="h-full rounded-full bg-sage" animate={{ width: `${(done / n) * 100}%` }} transition={{ duration: 0.5, ease: "easeOut" }} />
      </div>

      {/* nodes on a rail, over the dot pattern */}
      <ol className="dots mt-3 rounded-md px-3 py-4">
        {s.flow.map((node, i) => {
          const st = state(i);
          return (
            <li key={node.label} className="relative flex gap-3 pb-3 last:pb-0">
              {/* rail segment to the next node, filling sage once this node is done */}
              {i < n - 1 && (
                <span className="absolute bottom-0 left-[11px] top-9 w-px bg-line" aria-hidden>
                  <motion.span
                    className="absolute inset-x-0 top-0 block bg-sage"
                    animate={{ height: st === "done" ? "100%" : "0%" }}
                    transition={{ duration: 0.45 }}
                  />
                </span>
              )}
              {/* status bubble */}
              <span
                className={`relative z-10 mt-3 flex size-[23px] shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                  st === "done" ? "border-sage bg-sage text-white" : st === "run" ? "border-sage bg-white" : "border-line bg-white"
                }`}
              >
                {st === "done" ? (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <Check className="size-3" strokeWidth={2.5} />
                  </motion.span>
                ) : st === "run" ? (
                  <span className="size-3 animate-spin rounded-full border-[1.5px] border-sage border-t-transparent" />
                ) : (
                  <span className="font-mono text-[9px] text-muted">{i + 1}</span>
                )}
              </span>
              {/* node card */}
              <motion.div
                animate={{ scale: st === "run" ? 1.02 : 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className={`flex min-w-0 flex-1 items-center gap-3 rounded-lg border bg-white px-3 py-2.5 transition-[border-color,box-shadow] duration-300 ${
                  st === "run" ? "border-sage shadow-[0_8px_24px_-12px_rgba(95,111,85,0.55)]" : "border-line"
                }`}
              >
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-md transition-colors duration-300 ${
                    st === "wait" ? "bg-paper text-muted" : "bg-ink text-white"
                  }`}
                >
                  <node.icon className="size-3.5" strokeWidth={1.7} />
                </span>
                <div className="min-w-0 flex-1 text-[12px] leading-tight">
                  <p className={`truncate font-medium transition-colors ${st === "wait" ? "text-muted" : ""}`}>{node.label}</p>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={st}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className={`mt-0.5 truncate text-[10.5px] ${st === "done" ? "text-sage-deep" : "text-muted"}`}
                    >
                      {st === "done" ? node.out : st === "run" ? "Running…" : node.sub}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <span className={`hidden shrink-0 rounded px-1.5 py-0.5 font-mono text-[9.5px] min-[420px]:inline ${kindTone[node.kind]}`}>{node.kind}</span>
              </motion.div>
            </li>
          );
        })}
      </ol>

      {/* prompt bar types a follow-up request after each run */}
      <div className="mt-3 flex items-center gap-2 rounded-md border border-line bg-paper px-3 py-2 text-[11.5px]">
        <Sparkles className="size-3.5 shrink-0 text-sage-deep" />
        <span className={`truncate ${typed ? "text-ink" : "text-muted"}`}>
          {typed || "Ask Mavri to change this workflow…"}
          {typed && typed.length < ask.length && (
            <span className="ml-px inline-block h-3 w-[5px] translate-y-0.5 bg-ink [animation:blink_1s_steps(1)_infinite]" />
          )}
        </span>
        <span
          className={`ml-auto flex size-5 shrink-0 items-center justify-center rounded transition-colors ${
            typed.length === ask.length ? "bg-ink text-white" : "bg-white text-muted"
          }`}
        >
          <ArrowRight className="size-3" />
        </span>
      </div>
    </div>
  );
}

export function Showcase() {
  const [i, setI] = useState(0);
  const s = solutions[i];
  return (
    <section id="solutions" className="relative border-t border-line">
      <Rails />
      <div className={inner}>
        <SectionHeading title="One Platform. Every Team." lead="Pick a team to see the kind of workflow Mavri runs for them on day one." />
        <div className="mt-10 flex justify-center px-5">
          <Segmented id="solutions" label="Choose a team" value={s.team} onChange={(t) => setI(solutions.findIndex((x) => x.team === t))} options={solutions.map((x) => ({ value: x.team, label: x.team }))} />
        </div>
        <div className="mt-12 grid border-t border-line lg:grid-cols-2 xl:grid-cols-[0.8fr_1.2fr]">
          {/* Left: compact copy, vertically centred against the card */}
          <div className="flex flex-col justify-center border-b border-line p-8 sm:p-10 lg:border-b-0 lg:border-r">
            <AnimatePresence mode="wait">
              <motion.div key={s.team} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sage-deep">For {s.team} teams</p>
                <h3 className="serif mt-3 text-[32px] sm:text-[36px]">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.body}</p>
                <ul className="mt-5 space-y-2.5 text-[14px]">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5"><CircleCheck className="size-4 text-sage-deep" strokeWidth={1.6} />{p}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-6">
                  <div>
                    <p className="text-[12px] text-muted">{s.metric[0]}</p>
                    <p className="mt-1 flex items-center gap-2.5">
                      <span className="serif text-[40px] leading-none">{s.metric[1]}</span>
                      <span className="rounded bg-sage-soft px-2 py-0.5 text-[12px] text-sage-deep">{s.metric[2]}</span>
                    </p>
                  </div>
                  <Button href="#pricing">Automate {s.team.toLowerCase()}</Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          {/* Right: the card fills the painting with the same gap on every side */}
          <div className="relative flex items-center overflow-hidden p-6 sm:p-10">
            <Backdrop kind={s.backdrop} />
            <FlowCard key={s.team} s={s} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 08 Pricing ---------------- */

export function Pricing() {
  const [annual, setAnnual] = useState(true);
  const t = plans.teams;
  return (
    <section id="pricing" className="relative border-t border-line">
      <Rails />
      <div className={inner}>
        <SectionHeading title="Simple, Honest Pricing." lead="Start free. Upgrade when your team does." />
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 px-5">
          <Segmented
            id="billing"
            label="Billing period"
            value={annual ? "annual" : "monthly"}
            onChange={(v) => setAnnual(v === "annual")}
            options={[
              { value: "annual", label: "Annual" },
              { value: "monthly", label: "Monthly" },
            ]}
          />
          <span className="rounded bg-sage-soft px-2 py-1 text-[12px] text-sage-deep">Save 17% annually</span>
        </div>

        <div className="mx-auto mt-10 grid max-w-[860px] gap-4 px-5 pb-24 md:grid-cols-2">
          {/* Personal */}
          <Reveal className="border border-line p-2">
            <div className="bg-paper p-6">
              <p className="text-[12px] text-muted">{plans.personal.tag}</p>
              <p className="serif mt-5 text-[40px] leading-none">{plans.personal.title}</p>
              <p className="mt-2 text-[13px] text-muted">{plans.personal.blurb}</p>
              <Button href="#cta" variant="ghost" className="mt-6 w-full">{plans.personal.cta}</Button>
            </div>
            <ul>
              {plans.personal.points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 border-b border-line px-4 py-3.5 text-[13px] last:border-b-0">
                  <CircleCheck className="size-3.5 text-sage-deep" strokeWidth={1.6} /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
          {/* Teams */}
          <Reveal delay={0.1} className="border border-line p-2">
            <div className="bg-paper p-6">
              <div className="flex items-center justify-between">
                <p className="text-[12px] text-muted">{t.tag}</p>
                <span className="bg-ink px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-white">Most popular</span>
              </div>
              <p className="mt-5 flex items-baseline">
                <span className="serif text-[40px] leading-none">$</span>
                <AnimatePresence mode="popLayout">
                  <motion.span key={annual ? "a" : "m"} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} className="serif text-[40px] leading-none">
                    {annual ? t.annual : t.monthly}
                  </motion.span>
                </AnimatePresence>
                <span className="ml-1.5 text-[12px] text-muted">/seat/month</span>
              </p>
              <p className="mt-2 text-[13px] text-muted">{t.blurb}</p>
              <Button href="#cta" className="mt-6 w-full">{t.cta}</Button>
            </div>
            <ul>
              {t.points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 border-b border-line px-4 py-3.5 text-[13px] last:border-b-0">
                  <CircleCheck className="size-3.5 text-sage-deep" strokeWidth={1.6} /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
          {/* Enterprise */}
          <Reveal delay={0.15} className="border border-line p-2 md:col-span-2">
            <div className="flex flex-col justify-between gap-6 bg-paper p-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[12px] text-muted">{plans.enterprise.tag}</p>
                <p className="serif mt-5 text-[40px] leading-none">{plans.enterprise.title}</p>
                <p className="mt-2 text-[13px] text-muted">{plans.enterprise.blurb}</p>
              </div>
              <div className="sm:text-right">
                <Button href="#cta" variant="ghost">{plans.enterprise.cta}</Button>
                <p className="mt-2 text-[11px] text-muted">{plans.enterprise.note}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      <HatchBand />
    </section>
  );
}

/* ---------------- 09 FAQ ---------------- */

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="relative border-t border-line bg-white">
      <Rails />
      <div className="relative border-line lg:mx-14 lg:border-x">
        <div className="pointer-events-none absolute bottom-16 left-10 hidden text-line lg:block" aria-hidden>
          <MarkEmblem className="size-44" />
        </div>
        <div className="dots pointer-events-none absolute right-10 top-24 hidden size-40 rounded-full lg:block [mask-image:radial-gradient(circle,black_40%,transparent_70%)]" aria-hidden />
        <SectionHeading title="Frequently Asked." lead="Everything teams ask before they hand Mavri their first workflow." />
        <div className="relative mx-auto mt-12 max-w-[720px] px-5 pb-24">
          <div className="border border-line bg-white p-2">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className={`border-b border-line last:border-b-0 ${isOpen ? "bg-paper" : ""}`}>
                  <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 px-4 py-4 text-left">
                    <span className={`serif text-[18px] transition-colors sm:text-[19px] ${isOpen ? "text-ink" : "text-muted hover:text-ink"}`}>{f.q}</span>
                    <span className={`flex size-5 shrink-0 items-center justify-center border text-[12px] transition-colors ${isOpen ? "border-ink bg-ink text-white" : "border-line text-muted"}`}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                        <p className="max-w-[580px] px-4 pb-5 text-[14px] leading-relaxed text-muted">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <HatchBand />
    </section>
  );
}
