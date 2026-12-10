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

/* Line-art rosette, the circular ornament that sits on the side rails. */
export function Rosette({ className = "size-14", spin = false }: { className?: string; spin?: boolean }) {
  const spokes = Array.from({ length: 16 }, (_, i) => (i * 360) / 16);
  return (
    <svg viewBox="0 0 100 100" className={`${className} ${spin ? "[animation:spin-slow_60s_linear_infinite]" : ""}`} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      <circle cx="50" cy="50" r="48" />
      <circle cx="50" cy="50" r="34" strokeDasharray="2 3" />
      <circle cx="50" cy="50" r="14" />
      {spokes.map((a) => (
        <line key={a} x1="50" y1="36" x2="50" y2="4" transform={`rotate(${a} 50 50)`} />
      ))}
      {spokes.filter((_, i) => i % 2 === 0).map((a) => (
        <circle key={`d${a}`} cx="50" cy="20" r="3" transform={`rotate(${a} 50 50)`} />
      ))}
    </svg>
  );
}

/* Hatched columns down both sides of a section, with rosettes stacked on them. */
export function Rails({ dark = false, rosettes = 0 }: { dark?: boolean; rosettes?: number }) {
  const col = (side: "left-0" | "right-0") => (
    <div className={`pointer-events-none absolute inset-y-0 ${side} hidden w-14 flex-col items-center justify-around border-line lg:flex ${dark ? "hatch-dark" : "hatch"}`} aria-hidden>
      {Array.from({ length: rosettes }, (_, i) => (
        <span key={i} className={`rounded-full ${dark ? "bg-ink text-line-dark" : "bg-white text-[#d9d9d2]"}`}>
          <Rosette className="size-11" />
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

/* ---------- Botanical illustration ---------- */

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r2 = (n: number) => Math.round(n * 10) / 10;

function Daisy({ x, y, s, petals = 12 }: { x: number; y: number; s: number; petals?: number }) {
  return (
    <g transform={`translate(${r2(x)} ${r2(y)})`}>
      {Array.from({ length: petals }, (_, i) => (
        <ellipse key={i} cx="0" cy={r2(-s * 0.55)} rx={r2(s * 0.16)} ry={r2(s * 0.5)} fill="#ffffff" stroke="#c9d1c1" strokeWidth="0.6" transform={`rotate(${(i * 360) / petals})`} />
      ))}
      <circle r={r2(s * 0.22)} fill="#c9b77a" />
      <circle r={r2(s * 0.12)} fill="#a8945a" />
    </g>
  );
}

function Butterfly({ x, y, s, delay }: { x: number; y: number; s: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g style={{ animation: `flutter ${6 + delay}s ease-in-out ${-delay}s infinite`, transformBox: "fill-box", transformOrigin: "center" }}>
        <path d="M0 0 C-14 -18 -26 -10 -20 2 C-26 12 -12 18 0 4Z" fill="#8fa082" opacity="0.9" />
        <path d="M0 0 C14 -18 26 -10 20 2 C26 12 12 18 0 4Z" fill="#a5b59a" opacity="0.95" />
        <path d="M-15 -6 C-10 -8 -6 -4 -4 0" stroke="#5f6f55" strokeWidth="0.8" fill="none" />
        <path d="M15 -6 C10 -8 6 -4 4 0" stroke="#5f6f55" strokeWidth="0.8" fill="none" />
        <rect x="-1" y="-6" width="2" height="12" rx="1" fill="#2f362a" />
      </g>
    </g>
  );
}

export function Botanical({ seed = 3, className = "", butterflies = true, flowers = 7 }: { seed?: number; className?: string; butterflies?: boolean; flowers?: number }) {
  const W = 1200;
  const H = 700;
  const rand = rng(seed);
  const stems: ReactNode[] = [];
  const blooms: ReactNode[] = [];

  // Grass and leafy stems, denser at the two sides like the reference
  for (let i = 0; i < 46; i++) {
    const side = rand() < 0.5 ? rand() * 0.32 : 0.68 + rand() * 0.32;
    const x0 = side * W;
    const h = 180 + rand() * 420;
    const lean = (rand() - 0.5) * 160;
    const cx = x0 + lean * 0.3;
    const x1 = x0 + lean;
    const y1 = H - h;
    const tone = ["#7f9172", "#94a587", "#a5b59a", "#6f8263", "#b8c4ae"][Math.floor(rand() * 5)];
    stems.push(<path key={`s${i}`} d={`M${r2(x0)} ${H} Q${r2(cx)} ${r2(H - h * 0.5)} ${r2(x1)} ${r2(y1)}`} stroke={tone} strokeWidth={r2(1 + rand() * 1.5)} fill="none" />);
    const leaves = 3 + Math.floor(rand() * 6);
    for (let j = 1; j <= leaves; j++) {
      const t = j / (leaves + 1);
      const px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
      const py = (1 - t) * (1 - t) * H + 2 * (1 - t) * t * (H - h * 0.5) + t * t * y1;
      const s = 14 + rand() * 22 * (1 - t * 0.5);
      const ang = (j % 2 ? -1 : 1) * (35 + rand() * 30) + lean * 0.08;
      stems.push(
        <path
          key={`l${i}-${j}`}
          d={`M0 0 C${r2(s * 0.45)} ${r2(-s * 0.3)} ${r2(s * 0.45)} ${r2(-s * 0.9)} 0 ${r2(-s * 1.3)} C${r2(-s * 0.45)} ${r2(-s * 0.9)} ${r2(-s * 0.45)} ${r2(-s * 0.3)} 0 0Z`}
          fill={tone}
          opacity={r2(0.55 + rand() * 0.4)}
          transform={`translate(${r2(px)} ${r2(py)}) rotate(${r2(ang)})`}
        />,
      );
    }
    if (blooms.length < flowers && rand() < 0.35) blooms.push(<Daisy key={`f${i}`} x={x1} y={y1} s={16 + rand() * 14} />);
  }

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {/* watercolour wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_8%_70%,#cfdac6_0%,transparent_70%),radial-gradient(ellipse_40%_55%_at_92%_40%,#d8e1d0_0%,transparent_70%),radial-gradient(ellipse_60%_45%_at_50%_105%,#e3e9dc_0%,transparent_70%)]" />
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
        <g style={{ animation: "sway 9s ease-in-out infinite", transformOrigin: "50% 100%" }}>{stems}</g>
        {blooms}
        {butterflies && (
          <>
            <Butterfly x={170} y={150} s={1.2} delay={0} />
            <Butterfly x={1040} y={210} s={1} delay={2} />
            <Butterfly x={930} y={520} s={1.4} delay={1} />
            <Butterfly x={260} y={560} s={0.9} delay={3} />
          </>
        )}
      </svg>
      <div className="scanlines absolute inset-0 opacity-60" />
    </div>
  );
}
