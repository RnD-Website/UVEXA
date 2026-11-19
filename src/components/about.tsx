"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const steps = [
  {
    when: "Day one",
    title: "Connect an inbox and two tools",
    body: "Most teams are connected in an afternoon. Nothing is changed in your tools yet. The agent only reads.",
  },
  {
    when: "Week one",
    title: "Watch it work in draft mode",
    body: "The agent writes down what it would do for each request. Your team accepts the draft or corrects it, and every correction becomes a rule.",
  },
  {
    when: "Week two",
    title: "Turn actions on where it is right",
    body: "You now have a number for how often the agent was right on each kind of request. Switch actions on for the ones where that number is high.",
  },
  {
    when: "After that",
    title: "Raise the limits when you are ready",
    body: "Anything above your limit still waits for a person. Raising a limit is always your decision, never ours.",
  },
];

/* Vertical timeline whose orange line fills as the reader scrolls down it. */
export function Timeline() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <ol ref={ref} className="relative">
      <span className="absolute bottom-0 left-[7px] top-2 w-px bg-line" aria-hidden />
      <motion.span
        className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-[#ff4d00]"
        style={{ scaleY: reduce ? 1 : scaleY }}
        aria-hidden
      />
      {steps.map((s, i) => (
        <motion.li
          key={s.title}
          className="relative grid gap-3 pb-14 pl-12 last:pb-0 md:grid-cols-[10rem_1fr] md:gap-10"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.05 * i }}
        >
          <span className="absolute left-0 top-1.5 flex size-[15px] items-center justify-center bg-paper" aria-hidden>
            <span className="size-[9px] rotate-45 bg-[#ff4d00]" />
          </span>
          <p className="label pt-1">{s.when}</p>
          <div>
            <h3 className="display text-2xl sm:text-3xl">{s.title}</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-ink-soft">{s.body}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
