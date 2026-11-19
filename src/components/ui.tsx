"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/* Primary button: a label block and an arrow block that swap colours on hover. */
export function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
}) {
  if (variant === "ghost") {
    return (
      <Link
        href={href}
        className="inline-flex h-13 items-center border border-ink/25 bg-transparent px-7 font-mono text-sm uppercase tracking-[0.14em] transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
      >
        {children}
      </Link>
    );
  }
  return (
    <Link href={href} className="group inline-flex h-13 items-stretch font-mono text-sm uppercase tracking-[0.14em]">
      <span className="flex items-center bg-accent px-7 text-accent-ink transition-colors duration-300 group-hover:bg-ink">
        {children}
      </span>
      <span className="flex w-13 items-center justify-center overflow-hidden border-l border-white/15 bg-ink text-paper transition-colors duration-300 group-hover:bg-accent">
        <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.5} />
      </span>
    </Link>
  );
}

/* Fade and rise into view once, when scrolled to. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* Headline that reveals one word at a time. Wrap a word in *asterisks* to accent it; a lone "/" forces a line break on large screens. */
export function Headline({ text, className = "" }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <h1 className={`display ${className}`}>
      {words.map((w, i) => {
        if (w === "/") return <br key={i} className="hidden lg:block" />;
        const accent = w.startsWith("*");
        const clean = w.replaceAll("*", "");
        return (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className={`inline-block ${accent ? "text-accent" : ""}`}
              initial={reduce ? false : { y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
            >
              {clean}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        );
      })}
    </h1>
  );
}

export function PageIntro({ label, title, lede }: { label: string; title: string; lede: string }) {
  return (
    <section className="shell pb-16 pt-20 sm:pt-28">
      <Reveal>
        <p className="label">{label}</p>
      </Reveal>
      <Headline text={title} className="mt-6 max-w-4xl text-5xl sm:text-7xl" />
      <Reveal delay={0.25}>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">{lede}</p>
      </Reveal>
    </section>
  );
}

/* Closing call to action: a rounded card with a soft orange glow rising from the bottom, drifting colour blobs and a dot field. */
export function CallToAction() {
  return (
    <section className="shell mt-28">
      <Reveal>
        <div className="relative isolate overflow-hidden bg-[#fdfaf5] px-6 py-20 text-center sm:px-14">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_95%_at_50%_125%,#ff4d00_0%,#ff8a3d_28%,#ffc9a3_52%,transparent_74%)]" />
            <div className="absolute -left-24 top-[-30%] h-[80%] w-[38%] rounded-full bg-[#ffb98a]/60 blur-3xl [animation:drift_14s_ease-in-out_infinite]" />
            <div className="absolute -right-20 bottom-[-20%] h-[75%] w-[34%] rounded-full bg-[#ffd9a8]/70 blur-3xl [animation:drift_18s_ease-in-out_-6s_infinite_reverse]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.75)_1.6px,transparent_1.8px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_70%_75%_at_50%_110%,black_30%,transparent_75%)]" />
          </div>
          <p className="label text-ink/70">Next step</p>
          <h2 className="display mx-auto mt-5 max-w-3xl text-balance text-4xl sm:text-6xl">
            Watch an agent clear <span className="text-accent">your</span> inbox.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-lg text-ink-soft">See it handle real requests from your own queue in a 30 minute demo.</p>
          <div className="mt-9 flex justify-center [&_a>span:first-child]:bg-ink">
            <Button href="/contact">Request demo</Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

