"use client";

import { motion, useReducedMotion } from "motion/react";
import { site } from "@/lib/site";
import { Backdrop, Button, Rails, Reveal } from "./primitives";
import { Dashboard } from "./dashboard";

const line1 = ["Automate", "The", "Work"];
const line2 = ["That", "Slows", "You", "Down."];

function Word({ w, i }: { w: string; i: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      <motion.span
        className="inline-block"
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
      >
        {w}&nbsp;
      </motion.span>
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative">
      <div className="relative">
        <Rails rosettes={6} />
        <div className="relative mx-auto max-w-[900px] border-x border-line lg:mx-[200px] lg:max-w-none">
          {/* dot field behind the headline, fading out at the edges */}
          <div className="dots pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,transparent_35%,black_80%)]" aria-hidden />
          <Reveal y={0} className="relative flex justify-center">
            <a href="#features" className="group border-x border-b border-line bg-white px-5 py-3 text-[13px] text-muted transition-colors hover:text-ink sm:px-10">
              <span className="mr-2 inline-block size-1.5 rounded-full bg-sage align-middle" />
              {site.announcement}
              <span className="ml-1.5 inline-block transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </Reveal>
          <div className="relative px-5 pb-20 pt-16 text-center sm:pt-20">
            <h1 className="serif mx-auto text-[44px] sm:text-6xl lg:text-[76px]">
              <span className="block">{line1.map((w, i) => <Word key={w} w={w} i={i} />)}</span>
              <span className="block">{line2.map((w, i) => <Word key={w} w={w} i={i + line1.length} />)}</span>
            </h1>
            <Reveal delay={0.5}>
              <p className="mx-auto mt-7 max-w-[560px] text-[15px] leading-relaxed text-muted">
                The AI-native automation platform for teams who ship. Autonomous agents, a visual workflow builder, and a workspace that thinks alongside you, so your people spend time on work that matters.
              </p>
            </Reveal>
            <Reveal delay={0.6} className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href="#pricing">Start building free</Button>
              <Button href="#solutions" variant="ghost" arrow={false}>
                <span className="font-mono text-[13px] text-muted">▶</span> Watch 2-min demo
              </Button>
            </Reveal>
          </div>
        </div>
      </div>

      {/* 03 — Dashboard preview over the botanical illustration */}
      <div className="relative border-t border-line">
        <Rails />
        <div className="relative mx-auto overflow-hidden lg:mx-14">
          <div className="relative px-3 pt-10 sm:px-10 sm:pt-14 lg:px-24">
            <Backdrop kind="hills" />
            <Reveal delay={0.2} y={40} className="relative">
              <Dashboard />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
