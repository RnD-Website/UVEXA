"use client";

import { ArrowRight, Mail, MapPin, Zap } from "lucide-react";
import { footer, site } from "@/lib/site";
import { Logo, Reveal } from "./primitives";

const socials = [
  { label: "LinkedIn", d: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z" },
  { label: "X", d: "M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L1.8 3h6.4l4.4 5.9L17.7 3Zm-1.1 16.2h1.7L7.5 4.7H5.7l10.9 14.5Z" },
  { label: "GitHub", d: "M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" },
  { label: "YouTube", d: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l5.8 3-5.8 3Z" },
];

/* Small square where two guide lines cross. */
function Node({ className }: { className: string }) {
  return <span className={`absolute size-[7px] border border-white/15 bg-[#151514] ${className}`} aria-hidden />;
}

export function Footer() {
  return (
    <footer id="cta" className="relative overflow-hidden bg-[#151514] text-white">
      {/* vertical guide lines */}
      <div className="pointer-events-none absolute inset-y-0 left-6 w-px bg-white/[0.07] sm:left-14 lg:left-24" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-6 w-px bg-white/[0.07] sm:right-14 lg:right-24" aria-hidden />

      {/* Closing call to action */}
      <div className="relative pt-24">
        <div className="relative flex items-center justify-center">
          <span className="absolute inset-x-0 top-1/2 h-px bg-white/[0.07]" aria-hidden />
          <Node className="left-[21px] top-1/2 -translate-y-1/2 sm:left-[53px] lg:left-[93px]" />
          <Node className="right-[21px] top-1/2 -translate-y-1/2 sm:right-[53px] lg:right-[93px]" />
          <span className="relative flex items-center gap-1.5 rounded-md border border-white/10 bg-[#222220] px-3 py-1.5 text-[13px] text-white/85">
            <Zap className="size-3.5 text-sage" /> Get started
          </span>
        </div>
        <Reveal className="px-6 pt-10 text-center">
          <h2 className="mx-auto max-w-[640px] text-balance text-[40px] font-medium leading-[1.08] tracking-[-0.035em] sm:text-[54px]">
            Ready to let the busywork{" "}
            <span className="bg-[linear-gradient(90deg,#a5b59a_0%,#dfe6d8_55%,#ffffff_100%)] bg-clip-text text-transparent">run itself?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[14px] text-white/50">Free forever for individuals. Teams from $24/seat/month. No credit card needed.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#pricing" className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-white px-6 text-[14px] font-medium text-ink shadow-[0_6px_20px_-6px_rgba(255,255,255,0.45)] transition-colors hover:bg-sage-soft">
              Start building free <ArrowRight className="size-3.5" />
            </a>
            <a href="#solutions" className="inline-flex h-11 items-center rounded-lg border border-white/80 px-6 text-[14px] font-medium transition-colors hover:bg-white hover:text-ink">
              Book a demo
            </a>
          </div>
        </Reveal>
      </div>

      {/* Brand, contact and links */}
      <div className="relative mx-6 mt-24 grid gap-12 px-5 sm:mx-14 sm:px-10 lg:mx-24 lg:grid-cols-[1fr_1.6fr] lg:px-16">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-[300px] text-[14px] leading-relaxed text-white/50">{site.description.split(". ")[0]}.</p>
          <ul className="mt-6 space-y-3 text-[13px] text-white/60">
            <li className="flex items-center gap-2.5"><MapPin className="size-3.5" /> Remote-first team, worldwide</li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 transition-colors hover:text-white"><Mail className="size-3.5" /> {site.email}</a>
            </li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {footer.map((col) => (
            <div key={col.title}>
              <p className="text-[15px] font-medium">{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-[13.5px] text-white/50 transition-colors hover:text-white">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-6 mt-16 flex flex-wrap items-center justify-between gap-4 px-5 pb-12 sm:mx-14 sm:px-10 lg:mx-24 lg:px-16">
        <div className="flex gap-4">
          {socials.map((s) => (
            <a key={s.label} href="#top" aria-label={s.label} className="text-white/40 transition-colors hover:text-white">
              <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden><path d={s.d} /></svg>
            </a>
          ))}
        </div>
        <div className="flex gap-5 text-[13px] text-white/40">
          <a href="#top" className="transition-colors hover:text-white">Terms of Service</a>
          <a href="#top" className="transition-colors hover:text-white">Privacy Policy</a>
        </div>
      </div>

      {/* Copyright and oversized wordmark */}
      <div className="relative border-t border-white/[0.07]">
        <Node className="left-[21px] top-0 -translate-y-1/2 sm:left-[53px] lg:left-[93px]" />
        <Node className="right-[21px] top-0 -translate-y-1/2 sm:right-[53px] lg:right-[93px]" />
        <p className="pt-10 text-center text-[13px] text-white/30">© 2026 {site.name}. All rights reserved.</p>
        <p
          className="-mb-[0.22em] select-none text-center text-[25vw] font-bold leading-[0.95] tracking-[-0.05em] text-transparent lg:text-[300px] bg-[linear-gradient(180deg,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.02)_75%)] bg-clip-text"
          aria-hidden
        >
          MAVRI
        </p>
      </div>
    </footer>
  );
}
