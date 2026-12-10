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
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { faqs, features, logos, plans, stats, steps } from "@/lib/site";
import { Botanical, Button, CountUp, HatchBand, Rails, Reveal, Rosette, SectionTag } from "./primitives";

const inner = "relative lg:mx-14 lg:border-x border-line";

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
              <span key={i} className="mx-10 flex items-center gap-2.5 text-[22px] font-semibold tracking-tight text-[#9a9a94] transition-colors duration-300 hover:text-ink">
                <Icon className="size-6" strokeWidth={1.8} /> {name}
              </span>
            );
          })}
        </div>
      </div>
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
        <button className="rounded-md bg-ink px-3.5 py-2 text-white transition-colors hover:bg-[#2a2a28]">Apply workflow</button>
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
        <SectionTag>05 / Features</SectionTag>
        <div className="px-5 pb-16 pt-16 sm:px-12 sm:pt-20">
          <ScrollStatement />
          <Reveal className="relative mx-auto mt-14 max-w-[620px] overflow-hidden px-4 py-14 sm:px-10 sm:py-20" y={40}>
            <Botanical seed={21} flowers={9} />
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
                <h3 className="mt-6 text-[17px] font-medium tracking-tight">{f.title}</h3>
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

const stepArt = [
  // connect: tool grid
  () => (
    <div className="grid grid-cols-4 gap-2">
      {[Mail, MessageSquare, Layers, Zap, Hexagon, Feather, Sun, Leaf].map((I, i) => (
        <motion.span key={i} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.06 }} className={`flex aspect-square items-center justify-center rounded-md border ${i === 1 || i === 4 ? "border-sage bg-sage-soft" : "border-line bg-white"}`}>
          <I className="size-4 text-ink/70" strokeWidth={1.6} />
        </motion.span>
      ))}
    </div>
  ),
  // describe: prompt
  () => (
    <div className="rounded-md border border-line bg-white p-3 text-[12px]">
      <p className="text-muted">Describe the outcome</p>
      <p className="mt-2 leading-relaxed">“Every Monday, summarize churn risk from support tickets and post it to #cs-leads.”</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="rounded bg-sage-soft px-1.5 py-0.5 text-[10px] text-sage-deep">4 steps drafted</span>
        <span className="flex size-6 items-center justify-center rounded bg-ink text-white"><ArrowRight className="size-3" /></span>
      </div>
    </div>
  ),
  // automate: run list
  () => (
    <ul className="space-y-1.5 text-[12px]">
      {["Pulled 214 tickets", "Scored churn risk", "Approved by @lena", "Posted to #cs-leads"].map((t, i) => (
        <motion.li key={t} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.12 }} className="flex items-center gap-2 rounded-md border border-line bg-white px-2.5 py-2">
          <CircleCheck className="size-3.5 text-sage-deep" /> {t}
          <span className="ml-auto font-mono text-[10px] text-muted">{((i + 1) * 0.4).toFixed(1)}s</span>
        </motion.li>
      ))}
    </ul>
  ),
];

export function HowItWorks() {
  return (
    <section id="how" className="relative border-t border-line">
      <Rails rosettes={3} />
      <div className={inner}>
        <SectionTag>06 / How it works</SectionTag>
        <Reveal className="px-5 pt-16 text-center sm:pt-20">
          <h2 className="serif text-[40px] sm:text-[56px]">From Idea To Autopilot.</h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] text-muted">Three steps. No scripts, no brittle triggers, no week-long setup.</p>
        </Reveal>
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
                <h3 className="mt-6 text-[19px] font-medium tracking-tight">{s.title}</h3>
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
    title: "Pipeline that updates itself.",
    body: "Agents qualify inbound leads, enrich accounts, log calls and nudge reps when deals stall.",
    points: ["Lead scoring with your ICP", "Auto CRM hygiene", "Deal-desk approvals"],
    flow: [
      { icon: Zap, label: "New form submission", sub: "Trigger · Webflow", kind: "trigger" },
      { icon: Brain, label: "Score against ICP", sub: "AI · 0.3s", kind: "ai" },
      { icon: UserCheck, label: "Route to account owner", sub: "HubSpot", kind: "step" },
      { icon: MessageSquare, label: "Notify in #sales", sub: "Slack", kind: "step" },
    ],
    metric: ["Leads handled", "2,418", "+31%"],
  },
  {
    team: "Support",
    title: "Tickets answered before they queue.",
    body: "Mavri drafts grounded replies from your help center and past tickets, then escalates the tricky ones.",
    points: ["Grounded answers with sources", "Sentiment-based escalation", "Auto-tagging & routing"],
    flow: [
      { icon: Mail, label: "Ticket received", sub: "Trigger · Zendesk", kind: "trigger" },
      { icon: Brain, label: "Draft reply from KB", sub: "AI · 1.1s", kind: "ai" },
      { icon: Shield, label: "Confidence ≥ 92%?", sub: "Guardrail", kind: "approve" },
      { icon: Check, label: "Send & close", sub: "Zendesk", kind: "step" },
    ],
    metric: ["First reply time", "48s", "−86%"],
  },
  {
    team: "Finance",
    title: "Close the books in hours, not weeks.",
    body: "Reconcile payouts, chase invoices and prepare reports with a full audit trail on every action.",
    points: ["Bank & ledger reconciliation", "Invoice chasing", "Approval limits per amount"],
    flow: [
      { icon: Zap, label: "Month end", sub: "Trigger · Schedule", kind: "trigger" },
      { icon: Layers, label: "Match Stripe → ledger", sub: "AI · 1,204 rows", kind: "ai" },
      { icon: UserCheck, label: "Approve exceptions", sub: "Human · @maya", kind: "approve" },
      { icon: BarChart3, label: "Publish close report", sub: "Notion", kind: "step" },
    ],
    metric: ["Close time", "6h", "−4 days"],
  },
  {
    team: "People",
    title: "Onboarding that never forgets a step.",
    body: "Provision accounts, send welcome packs and schedule check-ins for every new hire automatically.",
    points: ["One-click provisioning", "Personalized welcome flows", "Offboarding checklists"],
    flow: [
      { icon: UserCheck, label: "Offer signed", sub: "Trigger · Ashby", kind: "trigger" },
      { icon: Plug, label: "Create accounts", sub: "Google · Slack · Linear", kind: "step" },
      { icon: Brain, label: "Write welcome plan", sub: "AI · personalized", kind: "ai" },
      { icon: Mail, label: "Send day-one email", sub: "Gmail", kind: "step" },
    ],
    metric: ["Setup time per hire", "4 min", "−3h"],
  },
];

const nodeTone: Record<string, string> = {
  trigger: "border-[#e2d6b4] bg-[#faf6ea]",
  ai: "border-sage bg-sage-soft",
  approve: "border-[#e2d6b4] bg-white",
  step: "border-line bg-white",
};

export function Showcase() {
  const [i, setI] = useState(0);
  const s = solutions[i];
  return (
    <section id="solutions" className="relative border-t border-line">
      <Rails />
      <div className={inner}>
        <SectionTag>07 / Solutions</SectionTag>
        <Reveal className="px-5 pt-16 text-center sm:pt-20">
          <h2 className="serif text-[40px] sm:text-[56px]">One Platform. Every Team.</h2>
          <p className="mx-auto mt-4 max-w-lg text-[15px] text-muted">Pick a team to see the kind of workflow Mavri runs for them on day one.</p>
        </Reveal>
        <div className="mt-10 flex justify-center px-5">
          <div className="flex border border-line bg-paper/60 p-1" role="tablist">
            {solutions.map((x, j) => (
              <button key={x.team} role="tab" aria-selected={i === j} onClick={() => setI(j)} className={`relative px-3 py-1.5 text-[13px] sm:px-5 ${i === j ? "text-ink" : "text-muted hover:text-ink"}`}>
                {i === j && <motion.span layoutId="sol-pill" className="absolute inset-0 border border-line bg-white" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="relative">{x.team}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="mt-12 grid border-t border-line lg:grid-cols-[0.8fr_1.2fr]">
          <div className="border-b border-line p-8 sm:p-12 lg:border-b-0 lg:border-r">
            <AnimatePresence mode="wait">
              <motion.div key={s.team} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sage-deep">For {s.team} teams</p>
                <h3 className="serif mt-4 text-[34px] sm:text-[40px]">{s.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{s.body}</p>
                <ul className="mt-6 space-y-3 text-[14px]">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5"><CircleCheck className="size-4 text-sage-deep" strokeWidth={1.6} />{p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex items-end gap-3 border-t border-line pt-6">
                  <div>
                    <p className="text-[12px] text-muted">{s.metric[0]}</p>
                    <p className="serif text-[44px] leading-none">{s.metric[1]}</p>
                  </div>
                  <span className="mb-1 rounded bg-sage-soft px-2 py-0.5 text-[12px] text-sage-deep">{s.metric[2]}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="relative min-h-[460px] overflow-hidden p-6 sm:p-12">
            <Botanical seed={40 + i} butterflies={i % 2 === 0} />
            <div className="relative mx-auto max-w-[420px] rounded-xl border border-black/10 bg-white/95 p-4 shadow-[0_30px_60px_-25px_rgba(40,52,34,0.5)] backdrop-blur">
              <div className="flex items-center justify-between border-b border-line pb-3 text-[12px]">
                <span className="flex items-center gap-2 font-medium"><Workflow className="size-3.5" /> {s.team.toLowerCase()}-autopilot.flow</span>
                <span className="flex items-center gap-1.5 text-sage-deep"><span className="size-1.5 animate-pulse rounded-full bg-sage" /> Live</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.ol key={s.team} className="dots mt-3 rounded-md p-3" initial="h" animate="v" exit="h" variants={{ v: { transition: { staggerChildren: 0.1 } } }}>
                  {s.flow.map((n, j) => (
                    <motion.li key={n.label} variants={{ h: { opacity: 0, y: 10 }, v: { opacity: 1, y: 0 } }}>
                      <div className={`flex items-center gap-3 rounded-md border px-3 py-2.5 ${nodeTone[n.kind]}`}>
                        <span className="flex size-7 items-center justify-center rounded border border-black/5 bg-white"><n.icon className="size-3.5" strokeWidth={1.7} /></span>
                        <div className="text-[12px] leading-tight">
                          <p className="font-medium">{n.label}</p>
                          <p className="text-[10.5px] text-muted">{n.sub}</p>
                        </div>
                        <span className="ml-auto font-mono text-[10px] text-muted">{n.kind}</span>
                      </div>
                      {j < s.flow.length - 1 && (
                        <svg className="mx-auto block h-6 w-2" viewBox="0 0 2 24" aria-hidden>
                          <line x1="1" y1="0" x2="1" y2="24" stroke="#a5b59a" strokeWidth="1.5" strokeDasharray="3 3" style={{ animation: "dash 1s linear infinite" }} />
                        </svg>
                      )}
                    </motion.li>
                  ))}
                </motion.ol>
              </AnimatePresence>
              <div className="mt-3 flex items-center gap-2 rounded-md border border-line bg-paper px-3 py-2 text-[11.5px] text-muted">
                <Sparkles className="size-3.5 text-sage-deep" /> Ask Mavri to change this workflow…
              </div>
            </div>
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
        <SectionTag>08 / Pricing</SectionTag>
        <Reveal className="px-5 pt-16 text-center sm:pt-20">
          <h2 className="serif text-[40px] sm:text-[56px]">Simple, Honest Pricing.</h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] text-muted">Start free. Upgrade when your team does.</p>
        </Reveal>
        <div className="mt-10 flex justify-center">
          <div className="flex items-center gap-3 border border-line px-4 py-2.5 text-[13px]">
            <button onClick={() => setAnnual(true)} className={annual ? "text-ink" : "text-muted"}>
              Annual · <span className="text-sage-deep">save 17%</span>
            </button>
            <button
              role="switch"
              aria-checked={!annual}
              aria-label="Toggle monthly billing"
              onClick={() => setAnnual((a) => !a)}
              className="relative h-5 w-9 rounded-sm bg-paper ring-1 ring-line"
            >
              <motion.span className="absolute top-0.5 size-4 rounded-[3px] bg-ink" animate={{ left: annual ? 2 : 18 }} transition={{ type: "spring", stiffness: 500, damping: 32 }} />
            </button>
            <button onClick={() => setAnnual(false)} className={!annual ? "text-ink" : "text-muted"}>Monthly</button>
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-[860px] gap-4 px-5 pb-4 md:grid-cols-2">
          {/* Personal */}
          <Reveal className="border border-line p-2">
            <div className="bg-paper p-6">
              <p className="text-[12px] text-muted">{plans.personal.tag}</p>
              <p className="mt-5 text-[30px] tracking-tight">{plans.personal.title}</p>
              <p className="mt-1 text-[13px] text-muted">{plans.personal.blurb}</p>
              <a href="#cta" className="mt-6 flex h-10 items-center justify-center gap-1.5 border border-line bg-white text-[13px] transition-colors hover:border-ink">
                {plans.personal.cta} <ArrowRight className="size-3.5" />
              </a>
            </div>
            <ul>
              {plans.personal.points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 border-b border-line px-4 py-3.5 text-[13px] text-muted last:border-b-0">
                  <CircleCheck className="size-3.5" strokeWidth={1.6} /> {p}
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
              <p className="mt-5 flex items-baseline gap-1.5">
                <span className="text-[30px] tracking-tight">$</span>
                <AnimatePresence mode="popLayout">
                  <motion.span key={annual ? "a" : "m"} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} className="-ml-1.5 text-[30px] tracking-tight">
                    {annual ? t.annual : t.monthly}
                  </motion.span>
                </AnimatePresence>
                <span className="text-[12px] text-muted">/seat/month</span>
              </p>
              <p className="mt-1 text-[13px] text-muted">{t.blurb}</p>
              <a href="#cta" className="mt-6 flex h-10 items-center justify-center gap-1.5 bg-ink text-[13px] text-white transition-colors hover:bg-[#2a2a28]">
                {t.cta} <ArrowRight className="size-3.5" />
              </a>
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
                <p className="text-[11px] uppercase tracking-wide text-muted">{plans.enterprise.tag}</p>
                <p className="mt-3 text-[30px] tracking-tight">{plans.enterprise.title}</p>
                <p className="mt-1 text-[13px] text-muted">{plans.enterprise.blurb}</p>
              </div>
              <div className="sm:text-right">
                <a href="#cta" className="inline-flex h-10 items-center gap-1.5 border border-line bg-white px-5 text-[13px] transition-colors hover:border-ink">
                  {plans.enterprise.cta} <ArrowRight className="size-3.5" />
                </a>
                <p className="mt-2 text-[11px] text-muted">{plans.enterprise.note}</p>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="h-16" />
      </div>
      <HatchBand />
    </section>
  );
}

/* ---------------- 09 FAQ ---------------- */

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="relative bg-ink text-white">
      <Rails dark />
      <div className="relative border-line-dark lg:mx-14 lg:border-x">
        <SectionTag dark>09 / Questions</SectionTag>
        <div className="pointer-events-none absolute bottom-16 left-10 hidden text-line-dark lg:block" aria-hidden>
          <Rosette className="size-44" spin />
        </div>
        <div className="dots-dark pointer-events-none absolute right-10 top-24 hidden size-40 rounded-full lg:block [mask-image:radial-gradient(circle,black_40%,transparent_70%)]" aria-hidden />
        <Reveal className="px-5 pt-16 text-center sm:pt-20">
          <h2 className="serif text-[40px] sm:text-[56px]">Frequently Asked.</h2>
        </Reveal>
        <div className="relative mx-auto mt-12 max-w-[720px] px-5 pb-24">
          <div className="border border-line-dark bg-[#161615] p-2">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className={`border-b border-line-dark last:border-b-0 ${isOpen ? "bg-[#1c1c1a]" : ""}`}>
                  <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 px-4 py-4 text-left">
                    <span className={`serif text-[18px] transition-colors sm:text-[19px] ${isOpen ? "text-white" : "text-white/55 hover:text-white/85"}`}>{f.q}</span>
                    <span className={`flex size-5 shrink-0 items-center justify-center border text-[12px] transition-colors ${isOpen ? "border-white bg-white text-ink" : "border-white/25 text-white/50"}`}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                        <p className="max-w-[580px] px-4 pb-5 text-[14px] leading-relaxed text-white/55">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <HatchBand dark />
    </section>
  );
}

/* ---------------- 10 CTA ---------------- */

export function Cta() {
  return (
    <section id="cta" className="relative">
      <HatchBand />
      <div className="relative">
        <Rails rosettes={4} />
        <div className={inner}>
          <SectionTag>10 / Get started</SectionTag>
          <div className="relative overflow-hidden px-5 pb-24 pt-20 text-center">
            <div className="dots pointer-events-none absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,transparent_30%,black_85%)]" aria-hidden />
            <Reveal className="relative">
              <h2 className="serif text-[44px] sm:text-[64px]">Let The Busywork Run Itself.</h2>
              <p className="mx-auto mt-5 max-w-lg text-[14px] text-muted">Free forever for individuals. Teams from $24/seat/month. No credit card, no time limit, no surprises.</p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Button href="#pricing">Start building free</Button>
                <Button href="#solutions" variant="ghost" arrow={false}>Book a demo</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
      <HatchBand />
    </section>
  );
}
