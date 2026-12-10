"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ---------- Brand ---------- */

export function Mark({ className = "size-6", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 632 691" className={className} fill={color} aria-hidden>
      <path d="M0 0L278 218V508L315 539L353 508V218L632 0V686H516V235L468 274V561L315 691L164 561V274L116 235V686H0Z" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="Mavri AI home">
      <Mark className="size-5" />
      <span className="text-[19px] font-medium tracking-[-0.02em]">
        Mavri <span className={dark ? "text-sage" : "text-sage-deep"}>AI</span>
      </span>
    </a>
  );
}

/* Outline version of the M, used as a large decorative emblem on dark sections. */
export function MarkEmblem({ className = "size-40" }: { className?: string }) {
  const d = "M0 0L278 218V508L315 539L353 508V218L632 0V686H516V235L468 274V561L315 691L164 561V274L116 235V686H0Z";
  return (
    <svg viewBox="-80 -80 792 851" className={className} fill="none" stroke="currentColor" aria-hidden>
      <path d={d} strokeWidth="1.5" vectorEffect="non-scaling-stroke" transform="translate(316 345) scale(1.18) translate(-316 -345)" strokeDasharray="3 5" />
      <path d={d} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <path d={d} strokeWidth="1" vectorEffect="non-scaling-stroke" transform="translate(316 345) scale(0.72) translate(-316 -345)" opacity="0.6" />
    </svg>
  );
}

/* ---------- Buttons ---------- */

/* The one button used across the site. Square corners, two heights.
   primary: ink on light sections · ghost: outlined, light sections
   light: white on dark sections · ghostDark: outlined, dark sections */
export function Button({
  href = "#pricing",
  children,
  variant = "primary",
  size = "md",
  arrow = true,
  className = "",
}: {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light" | "ghostDark";
  size?: "sm" | "md";
  arrow?: boolean;
  className?: string;
}) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap font-medium transition-colors duration-300";
  const sizes = size === "sm" ? "h-9 px-3.5 text-[13px]" : "h-11 px-5 text-sm";
  const variants = {
    primary: "bg-ink text-white hover:bg-ink-soft",
    ghost: "border border-line bg-white text-ink hover:border-ink",
    light: "bg-white text-ink hover:bg-sage-soft",
    ghostDark: "border border-line-dark text-white hover:border-white/60",
  };
  return (
    <a href={href} className={`${base} ${sizes} ${variants[variant]} ${className}`}>
      <span className="relative inline-flex items-center gap-2">{children}</span>
      {arrow && <ArrowRight className="relative size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />}
    </a>
  );
}

/* Pill switcher with a sliding ink thumb: the Solutions tabs and the billing toggle. */
export function Segmented<T extends string>({
  id,
  options,
  value,
  onChange,
  label,
}: {
  id: string;
  options: { value: T; label: ReactNode }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div className="flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full bg-paper p-1.5" role="tablist" aria-label={label}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            role="tab"
            aria-selected={on}
            onClick={() => onChange(o.value)}
            className={`relative rounded-full px-4 py-2 text-[13.5px] transition-colors duration-300 sm:px-5 ${on ? "text-white" : "text-muted hover:text-ink"}`}
          >
            {on && <motion.span layoutId={`${id}-thumb`} className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Section heading ---------- */

/* Centered serif title + lead, with the same top spacing in every section. */
export function SectionHeading({
  title,
  lead,
  dark = false,
  className = "",
}: {
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={`px-5 pt-20 text-center sm:pt-24 ${className}`}>
      <h2 className="serif text-balance text-[40px] sm:text-[56px]">{title}</h2>
      {lead && <p className={`mx-auto mt-4 max-w-lg text-[15px] leading-relaxed ${dark ? "text-white/55" : "text-muted"}`}>{lead}</p>}
    </Reveal>
  );
}

/* Small boxed label hanging from a section's top border (hero announcement, footer). */
export function HangingTag({ children, href, dark = false }: { children: ReactNode; href?: string; dark?: boolean }) {
  const cls = `group border-x border-b px-5 py-3 text-[13px] transition-colors sm:px-10 ${
    dark ? "border-line-dark bg-ink text-white/60 hover:text-white" : "border-line bg-white text-muted hover:text-ink"
  }`;
  const body = (
    <>
      <span className="mr-2 inline-block size-1.5 rounded-full bg-sage align-middle" />
      {children}
      {href && <span className="ml-1.5 inline-block transition-transform group-hover:translate-x-0.5">→</span>}
    </>
  );
  return (
    <div className="relative flex justify-center">
      {href ? <a href={href} className={cls}>{body}</a> : <p className={cls}>{body}</p>}
    </div>
  );
}

/* Content column between the side rails: every section's inner box. */
export const inner = "relative border-line lg:mx-14 lg:border-x";
export const innerDark = "relative border-line-dark lg:mx-14 lg:border-x";

/* ---------- Motion ---------- */

export function Reveal({ children, delay = 0, className, y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: setN });
    return () => c.stop();
  }, [inView, value]);
  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/* ---------- Frame ornaments ---------- */

/* Hatched columns down both sides of a section, with rosettes stacked on them. */
export function Rails({ dark = false, rosettes = 0 }: { dark?: boolean; rosettes?: number }) {
  const col = (side: "left-0" | "right-0") => (
    <div className={`pointer-events-none absolute inset-y-0 ${side} hidden w-14 flex-col items-center justify-around border-line lg:flex ${dark ? "hatch-dark" : "hatch"}`} aria-hidden>
      {Array.from({ length: rosettes }, (_, i) => (
        <span key={i} className={`${dark ? "bg-ink text-line-dark" : "bg-white text-line"}`}>
          <MarkEmblem className="size-11" />
        </span>
      ))}
    </div>
  );
  return (
    <>
      {col("left-0")}
      {col("right-0")}
    </>
  );
}

/* A strip of vertical hatching used as a horizontal divider between sections. */
export function HatchBand({ dark = false }: { dark?: boolean }) {
  return <div className={`h-6 border-y ${dark ? "hatch-dark border-line-dark" : "hatch border-line"}`} aria-hidden />;
}

/* ---------- Backdrops: one watercolour painting per spot ---------- */

const backdrops = {
  peony: { src: "/art/peony-bluewing.webp", pos: "50% 40%" },
  sepia: { src: "/art/sepia-butterfly.webp", pos: "50% 50%" },
  poppies: { src: "/art/meadow-poppies.webp", pos: "50% 45%" },
  blossom: { src: "/art/blossom-monarch.webp", pos: "50% 30%" },
  bouquet: { src: "/art/wildflower-bouquet.webp", pos: "50% 45%" },
  bluewing: { src: "/art/bluewing-detail.webp", pos: "50% 45%" },
} as const;

export type BackdropKind = keyof typeof backdrops;

export function Backdrop({ kind, className = "" }: { kind: BackdropKind; className?: string }) {
  const art = backdrops[kind];
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <Image
        src={art.src}
        alt=""
        fill
        sizes="(max-width: 1024px) 100vw, 1100px"
        className="object-cover"
        style={{ objectPosition: art.pos }}
      />
    </div>
  );
}
