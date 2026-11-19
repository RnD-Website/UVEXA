"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const field =
  "mt-2.5 w-full border-b-2 border-transparent bg-paper px-4 py-3.5 font-sans text-lg normal-case tracking-normal text-ink outline-none transition-colors duration-300 placeholder:text-ink-soft/50 focus:border-[#ff4d00] focus:bg-paper-2/60";

const topics = ["A demo", "Pricing", "API access", "Something else"];
const volumes = ["Under 500", "500 to 10,000", "Over 10,000", "Not sure"];
const stages = ["About you", "Your inbox", "Review"];

function Chips({ legend, name, options, value, onChange }: { legend: string; name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="label">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className={`cursor-pointer px-4 py-2.5 transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#ff4d00] ${
              value === o ? "bg-ink text-paper" : "bg-paper text-ink-soft hover:text-ink"
            }`}
          >
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Next({ children }: { children: string }) {
  return (
    <button type="submit" className="group inline-flex h-13 items-stretch font-mono text-sm uppercase tracking-[0.14em]">
      <span className="flex items-center bg-accent px-7 text-accent-ink transition-colors duration-300 group-hover:bg-ink">{children}</span>
      <span className="flex w-13 items-center justify-center border-l border-white/15 bg-ink text-paper transition-colors duration-300 group-hover:bg-accent">
        <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.5} />
      </span>
    </button>
  );
}

/* Contact form as three short steps in one centered card: about you, your inbox, then a review before sending. */
export function ContactWizard() {
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState(topics[0]);
  const [volume, setVolume] = useState(volumes[3]);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const go = (n: number) => (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setStep(n);
  };
  const back = (n: number) => (
    <button type="button" onClick={() => setStep(n)} className="label flex items-center gap-2 transition-colors duration-300 hover:text-accent">
      <ArrowLeft className="size-3.5" /> Back
    </button>
  );
  const review = [
    { k: "Asking about", v: topic, to: 0 },
    { k: "Name", v: form.name, to: 0 },
    { k: "Work email", v: form.email, to: 0 },
    { k: "Company", v: form.company || "Not given", to: 0 },
    { k: "Requests per month", v: volume, to: 1 },
    { k: "What lands in your inbox", v: form.message, to: 1 },
  ];

  return (
    <div className="relative isolate mx-auto max-w-3xl">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[120%] w-[150%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse,rgba(255,77,0,0.13),transparent_62%)]" aria-hidden />
      <div className="bg-white">
        <ol className="grid grid-cols-3 border-b border-dashed border-line" aria-label="Progress">
          {stages.map((s, i) => {
            const done = sent || i < step;
            const on = !sent && i === step;
            return (
              <li key={s} className={`relative flex items-center gap-3 px-5 py-5 sm:px-8 ${i > 0 ? "border-l border-dashed border-line" : ""}`} aria-current={on ? "step" : undefined}>
                <span
                  className={`flex size-8 shrink-0 items-center justify-center font-mono text-xs transition-colors duration-500 ${
                    done ? "bg-ink text-paper" : on ? "bg-[#ff4d00] text-white" : "bg-paper text-ink-soft"
                  }`}
                >
                  {done ? <Check className="size-4" strokeWidth={3} /> : `0${i + 1}`}
                </span>
                <span className={`hidden font-mono text-xs uppercase tracking-[0.16em] transition-colors duration-500 sm:block ${on || done ? "text-ink" : "text-ink-soft"}`}>{s}</span>
                <span className={`absolute inset-x-0 bottom-[-1px] h-0.5 origin-left bg-[#ff4d00] transition-transform duration-500 ${done || on ? "scale-x-100" : "scale-x-0"}`} />
              </li>
            );
          })}
        </ol>

        <div className="p-8 sm:p-12">
          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <motion.div key="sent" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex min-h-[22rem] flex-col items-center justify-center text-center" role="status">
                <span className="flex size-14 items-center justify-center bg-[#ff4d00] text-white">
                  <Check className="size-7" strokeWidth={2.5} />
                </span>
                <p className="display mt-8 text-4xl sm:text-5xl">Thanks. Your details are noted.</p>
                <p className="mt-4 max-w-md text-lg text-ink-soft">This demo form does not send anything yet. Connect it to your email or CRM before launch.</p>
                <button
                  onClick={() => {
                    setSent(false);
                    setStep(0);
                  }}
                  className="label mt-10 underline-offset-4 hover:text-accent hover:underline"
                >
                  Start again
                </button>
              </motion.div>
            ) : step === 0 ? (
              <motion.form key="s0" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }} onSubmit={go(1)} className="grid gap-8 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <p className="label">Step 1 of 3</p>
                  <h2 className="display mt-4 text-3xl sm:text-4xl">First, who are we talking to?</h2>
                </div>
                <div className="sm:col-span-2">
                  <Chips legend="What do you need?" name="topic" options={topics} value={topic} onChange={setTopic} />
                </div>
                <label className="label">
                  Name
                  <input required name="name" autoComplete="name" value={form.name} onChange={set("name")} className={field} placeholder="Your name" />
                </label>
                <label className="label">
                  Work email
                  <input required type="email" name="email" autoComplete="email" value={form.email} onChange={set("email")} className={field} placeholder="you@company.com" />
                </label>
                <label className="label sm:col-span-2">
                  Company
                  <input name="company" autoComplete="organization" value={form.company} onChange={set("company")} className={field} placeholder="Company name" />
                </label>
                <div className="flex justify-end sm:col-span-2">
                  <Next>Continue</Next>
                </div>
              </motion.form>
            ) : step === 1 ? (
              <motion.form key="s1" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }} onSubmit={go(2)} className="grid gap-8">
                <div>
                  <p className="label">Step 2 of 3</p>
                  <h2 className="display mt-4 text-3xl sm:text-4xl">Now, tell us about your inbox.</h2>
                </div>
                <Chips legend="Requests per month" name="volume" options={volumes} value={volume} onChange={setVolume} />
                <label className="label">
                  What lands in your inbox?
                  <textarea required name="message" rows={5} value={form.message} onChange={set("message")} className={`${field} resize-none`} placeholder="Refunds, delivery changes, invoices..." />
                </label>
                <div className="flex items-center justify-between">
                  {back(0)}
                  <Next>Review</Next>
                </div>
              </motion.form>
            ) : (
              <motion.form
                key="s2"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="grid gap-8"
              >
                <div>
                  <p className="label">Step 3 of 3</p>
                  <h2 className="display mt-4 text-3xl sm:text-4xl">Does this look right?</h2>
                </div>
                <dl className="border-t border-dashed border-line">
                  {review.map((r) => (
                    <div key={r.k} className="grid gap-1 border-b border-dashed border-line py-4 sm:grid-cols-[12rem_1fr_auto] sm:items-baseline sm:gap-6">
                      <dt className="label">{r.k}</dt>
                      <dd className="whitespace-pre-line break-words text-lg">{r.v}</dd>
                      <button type="button" onClick={() => setStep(r.to)} className="w-fit font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft underline-offset-4 hover:text-accent hover:underline">
                        Edit
                      </button>
                    </div>
                  ))}
                </dl>
                <div className="flex items-center justify-between">
                  {back(1)}
                  <Next>Send request</Next>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
