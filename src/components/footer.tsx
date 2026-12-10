"use client";

import { Mail, MapPin } from "lucide-react";
import { footer, site } from "@/lib/site";
import { Button, HangingTag, HatchBand, innerDark, Logo, Rails, Reveal, SectionHeading } from "./primitives";

const socials = [
  { label: "LinkedIn", d: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z" },
  { label: "X", d: "M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L1.8 3h6.4l4.4 5.9L17.7 3Zm-1.1 16.2h1.7L7.5 4.7H5.7l10.9 14.5Z" },
  { label: "GitHub", d: "M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" },
  { label: "YouTube", d: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l5.8 3-5.8 3Z" },
];

/* The footer uses the same parts as the sections above it (striped side rails,
   a bordered content column, serif heading, square buttons, hatched divider),
   in the dark version of the palette. */
export function Footer() {
  return (
    <footer id="cta" className="relative bg-ink text-white">
      <Rails dark rosettes={4} />
      <div className={innerDark}>
        {/* Closing call to action */}
        <HangingTag dark>Free for individuals · no credit card</HangingTag>
        <SectionHeading
          dark
          className="pt-16 sm:pt-20"
          title={
            <>
              Let The Busywork <span className="text-sage">Run Itself.</span>
            </>
          }
          lead="Start free in minutes. Teams from $24 per seat a month, with every integration included."
        />
        <Reveal delay={0.1} className="flex flex-wrap justify-center gap-3 px-5 pb-24 pt-9">
          <Button href="#pricing" variant="light">Start building free</Button>
          <Button href="#solutions" variant="ghostDark" arrow={false}>Book a demo</Button>
        </Reveal>

        <HatchBand dark />

        {/* Brand, contact and links: a bordered grid like the feature cards */}
        <div className="grid lg:grid-cols-[1.1fr_2fr]">
          <div className="border-b border-line-dark px-5 py-12 sm:px-8 lg:border-b-0 lg:border-r">
            <Logo dark />
            <p className="mt-5 max-w-[300px] text-[14px] leading-relaxed text-white/55">{site.description.split(". ")[0]}.</p>
            <ul className="mt-6 space-y-3 text-[13px] text-white/55">
              <li className="flex items-center gap-2.5"><MapPin className="size-3.5" /> Remote-first team, worldwide</li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 transition-colors hover:text-white"><Mail className="size-3.5" /> {site.email}</a>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {footer.map((col, i) => (
              <div
                key={col.title}
                className={`border-line-dark px-5 py-12 sm:px-8 ${i % 2 ? "" : "border-r"} ${i < 2 ? "border-b sm:border-b-0" : ""} sm:border-r sm:last:border-r-0`}
              >
                <p className="text-[14px] font-medium">{col.title}</p>
                <ul className="mt-5 space-y-3">
                  {col.links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="text-[13px] text-white/55 transition-colors hover:text-white">{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Socials, copyright, legal */}
        <div className="flex flex-col items-start justify-between gap-5 border-t border-line-dark px-5 py-6 sm:flex-row sm:items-center sm:px-8">
          <div className="flex gap-4">
            {socials.map((s) => (
              <a key={s.label} href="#top" aria-label={s.label} className="text-white/40 transition-colors hover:text-white">
                <svg viewBox="0 0 24 24" className="size-[17px]" fill="currentColor" aria-hidden><path d={s.d} /></svg>
              </a>
            ))}
          </div>
          <p className="text-[13px] text-white/40">© 2026 {site.name}. All rights reserved.</p>
          <div className="flex gap-5 text-[13px] text-white/40">
            <a href="#top" className="transition-colors hover:text-white">Terms of Service</a>
            <a href="#top" className="transition-colors hover:text-white">Privacy Policy</a>
          </div>
        </div>

        {/* Oversized serif wordmark */}
        <div className="overflow-hidden border-t border-line-dark">
          <p className="serif -mb-[0.2em] select-none text-center text-[23vw] leading-none text-white/[0.06] lg:text-[290px]" aria-hidden>
            Mavri AI
          </p>
        </div>
      </div>
    </footer>
  );
}
