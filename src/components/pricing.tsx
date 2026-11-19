"use client";

import { useState } from "react";
import { Check, FileClock, Globe, Minus, PencilLine, ScrollText, ShieldCheck, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { plans } from "@/lib/site";
import { Button, Headline, Reveal } from "./ui";

/* Yearly billing is shown as two months free: ten monthly payments spread over twelve months. Placeholder rule, like the prices. */
const yearlyPrice = (price: string) => {
  const n = Number(price.replace(/[^0-9]/g, ""));
  return price.startsWith("$") && n > 0 ? `$${Math.round((n * 10) / 12)}` : price;
};

/* Centered intro, billing switch and the three plan cards. */
export function PricingPlans() {
  const [yearly, setYearly] = useState(false);
  return (
    <section className="relative isolate pb-6 pt-20 sm:pt-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(circle,var(--line)_1.3px,transparent_1.5px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,black,transparent_75%)]"
        aria-hidden
      />
      <div className="shell flex flex-col items-center text-center">
        <Reveal>
          <p className="label">Pricing</p>
        </Reveal>
        <Headline text="Pay for requests *handled,* / not seats." className="mt-6 text-5xl sm:text-7xl" />
        <Reveal delay={0.25}>
          <p className="mt-7 max-w-2xl text-balance text-lg leading-relaxed text-ink-soft sm:text-xl">
            Every plan includes the full agent. You choose how many inboxes and how much volume. Prices shown are placeholders.
          </p>
        </Reveal>
        <Reveal delay={0.35} className="mt-10">
          <div className="inline-flex bg-white p-1.5" role="group" aria-label="Billing period">
            {[
              { id: false, label: "Monthly" },
              { id: true, label: "Yearly" },
            ].map((opt) => (
              <button
                key={opt.label}
                onClick={() => setYearly(opt.id)}
                aria-pressed={yearly === opt.id}
                className={`relative flex items-center gap-2 px-5 py-2.5 text-sm transition-colors duration-300 ${
                  yearly === opt.id ? "text-paper" : "text-ink-soft hover:text-ink"
                }`}
              >
                {yearly === opt.id && (
                  <motion.span layoutId="billing-pill" className="absolute inset-0 bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{opt.label}</span>
                {opt.id && (
                  <span className={`relative px-2 py-0.5 text-xs ${yearly ? "bg-[#ff4d00] text-white" : "bg-[#ff4d00]/12 text-[#d63f00]"}`}>
                    2 months free
                  </span>
                )}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.4} className="shell mt-14">
        <div className="grid overflow-hidden bg-white lg:grid-cols-3">
          {plans.map((p, i) => {
            const price = yearly ? yearlyPrice(p.price) : p.price;
            const discounted = yearly && price !== p.price;
            const period = discounted ? "per month, billed yearly" : p.period;
            return (
              <article
                key={p.name}
                className={`group relative isolate flex flex-col border-dashed border-line p-8 sm:p-10 ${i > 0 ? "border-t lg:border-l lg:border-t-0" : ""}`}
              >
                {p.featured && (
                  <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
                    <div className="absolute inset-x-0 top-0 h-1 bg-[#ff4d00]" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,77,0,0.11),rgba(255,138,61,0.04)_45%,transparent_75%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,77,0,0.22)_1.2px,transparent_1.4px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_38%)]" />
                  </div>
                )}

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 items-end gap-1 bg-paper px-2.5 py-2" aria-hidden>
                      {[0, 1, 2].map((bar) => (
                        <span
                          key={bar}
                          className={`w-1.5 transition-colors duration-300 ${bar <= i ? "bg-[#ff4d00]" : "bg-ink/15"}`}
                          style={{ height: `${40 + bar * 30}%` }}
                        />
                      ))}
                    </span>
                    <h3 className="display text-2xl">{p.name}</h3>
                  </div>
                  {p.featured && <span className=" bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-paper">Most popular</span>}
                </div>
                <p className="mt-4 min-h-12 text-ink-soft">{p.blurb}</p>

                <div className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.p
                      key={price}
                      initial={{ y: 16, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -16, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="display text-6xl"
                    >
                      {price}
                    </motion.p>
                  </AnimatePresence>
                  {discounted && <span className="text-lg text-ink-soft/60 line-through">{p.price}</span>}
                </div>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-ink-soft">{period}</p>

                <ul className="mt-9 flex-1 border-t border-dashed border-line">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center justify-between gap-4 border-b border-dashed border-line py-3.5">
                      {pt}
                      <Check className="size-4 shrink-0 text-[#ff4d00]" strokeWidth={3} />
                    </li>
                  ))}
                </ul>

                <div
                  className={`mt-9 [&_a>span:first-child]:flex-1 [&_a>span:first-child]:justify-center [&_a]:w-full ${
                    p.featured ? "" : "[&_a>span:first-child]:bg-ink [&_a:hover>span:first-child]:bg-accent"
                  }`}
                >
                  <Button href="/contact">{p.cta}</Button>
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

const included = [
  { icon: Sparkles, title: "The full agent", body: "Reading, deciding and acting are in every plan. Nothing is held back for a higher tier." },
  { icon: PencilLine, title: "Rules in plain language", body: "Write a policy the way you would brief a new hire and the agent follows it." },
  { icon: FileClock, title: "Draft mode", body: "Watch the agent propose actions before you let it take any." },
  { icon: ShieldCheck, title: "Your limits", body: "You choose which actions run on their own and which wait for a person." },
  { icon: ScrollText, title: "A record of each request", body: "See what the agent read, decided and changed on every thread." },
  { icon: Globe, title: "Your data region", body: "Data is kept in the region you choose at signup." },
];

/* Six things that come with every plan. */
export function PlanIncludes() {
  return (
    <section className="shell mt-28">
      <Reveal>
        <p className="label">In every plan</p>
        <h2 className="display mt-5 max-w-3xl text-4xl sm:text-6xl">The same agent, whatever you pay.</h2>
      </Reveal>
      <div className="mt-12 grid border-l border-t border-dashed border-line sm:grid-cols-2 lg:grid-cols-3">
        {included.map((item, i) => (
          <Reveal key={item.title} delay={0.05 * i}>
            <div className="group h-full border-b border-r border-dashed border-line p-7 transition-colors duration-300 hover:bg-white sm:p-8">
              <span className="flex size-11 items-center justify-center bg-[#ff4d00]/10 text-[#d63f00] transition-colors duration-300 group-hover:bg-[#ff4d00] group-hover:text-white">
                <item.icon className="size-5" strokeWidth={1.75} />
              </span>
              <h3 className="display mt-6 text-2xl">{item.title}</h3>
              <p className="mt-2.5 leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

type Cell = string | boolean;
const comparison: { group: string; rows: { label: string; values: [Cell, Cell, Cell] }[] }[] = [
  {
    group: "Volume",
    rows: [
      { label: "Inboxes", values: ["1", "5", "Unlimited"] },
      { label: "Requests", values: ["500", "10,000", "Volume pricing"] },
      { label: "Connected tools", values: ["5", "All", "All"] },
    ],
  },
  {
    group: "Agent",
    rows: [
      { label: "Read, decide and act", values: [true, true, true] },
      { label: "Rules in plain language", values: [true, true, true] },
      { label: "Draft mode", values: [true, true, true] },
      { label: "Approval flows", values: [false, true, true] },
      { label: "Audit timeline", values: [false, true, true] },
    ],
  },
  {
    group: "Security and support",
    rows: [
      { label: "Choice of data region", values: [true, true, true] },
      { label: "Single sign-on", values: [false, false, true] },
      { label: "Private deployment", values: [false, false, true] },
      { label: "Support", values: ["Email", "Email", "Named engineer"] },
    ],
  },
];

/* Side-by-side feature table for the three plans. */
export function PlanComparison() {
  return (
    <section className="shell mt-28">
      <Reveal>
        <p className="label">Compare plans</p>
        <h2 className="display mt-5 max-w-3xl text-4xl sm:text-6xl">Every detail, side by side.</h2>
      </Reveal>
      <Reveal delay={0.1} className="mt-12 overflow-x-auto bg-white p-3 sm:p-6">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr>
              <th className="w-[34%] p-4" />
              {plans.map((p) => (
                <th key={p.name} className={`p-4 align-bottom font-normal ${p.featured ? "bg-[#ff4d00]/8" : ""}`}>
                  <span className="display block text-2xl">{p.name}</span>
                  <span className="mt-1 block text-sm text-ink-soft">
                    {p.price} {p.period}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.map((g) => (
              <FragmentRows key={g.group} group={g} />
            ))}
          </tbody>
        </table>
      </Reveal>
    </section>
  );
}

function FragmentRows({ group }: { group: (typeof comparison)[number] }) {
  return (
    <>
      <tr>
        <td className="px-4 pb-3 pt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">{group.group}</td>
        {plans.map((p) => (
          <td key={p.name} className={p.featured ? "bg-[#ff4d00]/8" : ""} />
        ))}
      </tr>
      {group.rows.map((row) => (
        <tr key={row.label} className="group/row">
          <td className="border-t border-dashed border-line p-4 transition-colors duration-200 group-hover/row:text-accent">{row.label}</td>
          {row.values.map((v, i) => (
            <td key={i} className={`border-t border-dashed border-line p-4 ${plans[i]?.featured ? "bg-[#ff4d00]/8" : ""}`}>
              {v === true ? (
                <span className="flex size-6 items-center justify-center rounded-full bg-[#ff4d00] text-white">
                  <Check className="size-3.5" strokeWidth={3.5} />
                  <span className="sr-only">Included</span>
                </span>
              ) : v === false ? (
                <>
                  <Minus className="size-5 text-ink-soft/40" />
                  <span className="sr-only">Not included</span>
                </>
              ) : (
                v
              )}
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
