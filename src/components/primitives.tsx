"use client";

import { ArrowRight } from "lucide-react";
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

export function Button({
  href = "#pricing",
  children,
  variant = "primary",
  size = "md",
  arrow = true,
}: {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light";
  size?: "sm" | "md";
  arrow?: boolean;
}) {
  const base =
    "group relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap font-medium transition-colors duration-300";
  const sizes = size === "sm" ? "h-9 px-3.5 text-[13px]" : "h-11 px-5 text-sm";
  const variants = {
    primary: "bg-ink text-white hover:bg-[#2a2a28]",
    ghost: "border border-line bg-white text-ink hover:border-ink",
    light: "bg-white text-ink hover:bg-sage-soft",
  };
  return (
    <a href={href} className={`${base} ${sizes} ${variants[variant]}`}>
      <span className="relative">{children}</span>
      {arrow && <ArrowRight className="relative size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />}
    </a>
  );
}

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
        <span key={i} className={`${dark ? "bg-ink text-line-dark" : "bg-white text-[#d9d9d2]"}`}>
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

/* ---------- Backdrops: one distinct drawn background per spot ---------- */

const r1 = (n: number) => Math.round(n * 10) / 10;

/* Layered sage hills under a soft sun: calm, wide landscape for the dashboard. */
function Hills() {
  const W = 1200;
  const H = 700;
  const layers = [
    { y: 300, a: 40, f: 0.004, p: 0.3, c: "#e3e9dc" },
    { y: 380, a: 46, f: 0.0055, p: 1.7, c: "#cdd8c4" },
    { y: 450, a: 38, f: 0.0048, p: 3.1, c: "#b4c3a9" },
    { y: 520, a: 34, f: 0.006, p: 4.4, c: "#94a787" },
    { y: 600, a: 26, f: 0.0052, p: 5.6, c: "#6f8263" },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id="hills-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f8f4" />
          <stop offset="1" stopColor="#e9eee4" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#hills-sky)" />
      <circle cx="930" cy="230" r="120" fill="#ffffff" opacity="0.8" />
      <circle cx="930" cy="230" r="170" fill="none" stroke="#dfe6d8" strokeDasharray="2 6" />
      {layers.map((l, i) => {
        let d = `M0 ${H} L0 ${l.y}`;
        for (let x = 0; x <= W; x += 20) d += ` L${x} ${r1(l.y + Math.sin(x * l.f + l.p) * l.a + Math.sin(x * l.f * 2.3 + l.p) * l.a * 0.35)}`;
        d += ` L${W} ${H}Z`;
        return <path key={i} d={d} fill={l.c} />;
      })}
    </svg>
  );
}

/* Flowing parallel lines, like wind over a field: soft motion behind the prompt card. */
function Waves() {
  const W = 1000;
  const H = 700;
  const lines = Array.from({ length: 34 }, (_, i) => {
    const base = 40 + i * 19;
    let d = `M0 ${base}`;
    for (let x = 0; x <= W; x += 25) d += ` L${x} ${r1(base + Math.sin(x * 0.006 + i * 0.22) * 38 + Math.sin(x * 0.015 + i * 0.5) * 9)}`;
    return d;
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full bg-[#f3f5f0]">
      <g style={{ animation: "drift-x 18s ease-in-out infinite alternate" }}>
        {lines.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={i % 6 === 0 ? "#6f8263" : "#a5b59a"} strokeWidth={i % 6 === 0 ? 1.4 : 0.9} opacity={0.35 + (i % 5) * 0.12} />
        ))}
      </g>
    </svg>
  );
}

/* Topographic contour rings. */
function Contour() {
  const W = 900;
  const H = 700;
  const peaks = [
    { x: 220, y: 520, n: 11, seed: 1 },
    { x: 740, y: 170, n: 9, seed: 4 },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full bg-[#f4f6f1]">
      {peaks.flatMap((p) =>
        Array.from({ length: p.n }, (_, k) => {
          const r = 30 + k * 34;
          let d = "";
          for (let t = 0; t <= 64; t++) {
            const a = (t / 64) * Math.PI * 2;
            const rr = r + Math.sin(a * 3 + p.seed + k * 0.3) * (6 + k * 2.2) + Math.sin(a * 5 + p.seed * 2) * (3 + k);
            d += `${t ? "L" : "M"}${r1(p.x + Math.cos(a) * rr)} ${r1(p.y + Math.sin(a) * rr * 0.82)}`;
          }
          return <path key={`${p.seed}-${k}`} d={d + "Z"} fill={k === 0 ? "#dfe6d8" : "none"} stroke={k % 4 === 0 ? "#6f8263" : "#a5b59a"} strokeWidth={k % 4 === 0 ? 1.2 : 0.8} opacity="0.7" />;
        }),
      )}
    </svg>
  );
}

/* A constellation of connected nodes. */
function Network() {
  const rand = rng(9);
  const pts = Array.from({ length: 34 }, () => ({ x: r1(rand() * 900), y: r1(rand() * 700) }));
  const links: [number, number][] = [];
  pts.forEach((a, i) =>
    pts.forEach((b, j) => {
      if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < 170) links.push([i, j]);
    }),
  );
  return (
    <svg viewBox="0 0 900 700" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full bg-[#f5f5f2]">
      {links.map(([i, j]) => (
        <line key={`${i}-${j}`} x1={pts[i].x} y1={pts[i].y} x2={pts[j].x} y2={pts[j].y} stroke="#a5b59a" strokeWidth="0.8" opacity="0.6" />
      ))}
      {pts.map((p, i) => (
        <g key={i}>
          {i % 7 === 0 && <circle cx={p.x} cy={p.y} r="14" fill="#a5b59a" opacity="0.25" style={{ animation: `pulse-soft 3s ease-in-out ${-i * 0.4}s infinite`, transformBox: "fill-box", transformOrigin: "center" }} />}
          <circle cx={p.x} cy={p.y} r={i % 7 === 0 ? 4.5 : 2.5} fill={i % 7 === 0 ? "#5f6f55" : "#a5b59a"} />
        </g>
      ))}
    </svg>
  );
}

/* Rising columns on a fine grid, like a quiet bar-chart skyline. */
function Skyline() {
  const rand = rng(17);
  const cols = Array.from({ length: 24 }, (_, i) => ({ x: i * 38 + 6, h: r1(80 + rand() * 260 + i * 6) }));
  return (
    <svg viewBox="0 0 912 700" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full bg-[#f4f6f1]">
      <defs>
        <pattern id="sky-grid" width="38" height="38" patternUnits="userSpaceOnUse">
          <path d="M38 0H0V38" fill="none" stroke="#dfe6d8" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="912" height="700" fill="url(#sky-grid)" />
      {cols.map((c, i) => (
        <g key={i}>
          <rect x={c.x} y={700 - c.h} width="26" height={c.h} fill={i % 5 === 3 ? "#94a787" : "#cdd8c4"} />
          <rect x={c.x} y={700 - c.h} width="26" height="3" fill="#6f8263" />
        </g>
      ))}
    </svg>
  );
}

/* Concentric orbits with slowly circling dots. */
function Orbit() {
  const rings = [90, 160, 230, 300, 370];
  return (
    <svg viewBox="0 0 900 700" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <defs>
        <radialGradient id="orbit-bg" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0" stopColor="#e3e9dc" />
          <stop offset="1" stopColor="#f5f5f2" />
        </radialGradient>
      </defs>
      <rect width="900" height="700" fill="url(#orbit-bg)" />
      {rings.map((r, i) => (
        <g key={r} style={{ animation: `spin-slow ${40 + i * 18}s linear infinite ${i % 2 ? "reverse" : ""}`, transformOrigin: "450px 350px" }}>
          <circle cx="450" cy="350" r={r} fill="none" stroke="#a5b59a" strokeWidth="0.9" strokeDasharray={i % 2 ? "2 6" : undefined} opacity="0.8" />
          <circle cx={450 + r} cy="350" r={i % 2 ? 4 : 6} fill={i % 2 ? "#a5b59a" : "#5f6f55"} />
          <circle cx={450 - r * 0.6} cy={350 - r * 0.8} r="3" fill="#94a787" />
        </g>
      ))}
    </svg>
  );
}

const backdrops = { hills: Hills, waves: Waves, contour: Contour, network: Network, skyline: Skyline, orbit: Orbit };
export type BackdropKind = keyof typeof backdrops;

export function Backdrop({ kind, className = "" }: { kind: BackdropKind; className?: string }) {
  const Art = backdrops[kind];
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <Art />
    </div>
  );
}

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
