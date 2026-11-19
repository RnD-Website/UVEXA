"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, CreditCard, FileText, Inbox, LifeBuoy, Mail, MessageSquare, Package, ReceiptText, ShieldCheck, Truck } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { customers, faqs } from "@/lib/site";

const queue = [
  { icon: ReceiptText, from: "Dana, Harbor & Pine", text: "Charged twice for order 4471", action: "Refunded $48.00 and replied" },
  { icon: Truck, from: "Ilya, Mossbank", text: "Please move my delivery to Friday", action: "Rebooked the courier for Friday" },
  { icon: Mail, from: "Accounts, Quillstack", text: "Invoice 2093 is 14 days overdue", action: "Matched the payment, sent a receipt" },
  { icon: ShieldCheck, from: "Noor, Tern Labs", text: "Need a credit of $900 for the outage", action: "Sent to a manager for approval" },
];

/* Hero panel: requests arrive one at a time and the agent resolves each. */
export function AgentPanel() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setStep((s) => s + 1), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  const active = step % queue.length;

  return (
    <div className="relative bg-white">
      <div className="flex items-center justify-between border-b border-dashed border-line px-5 py-3">
        <span className="label flex items-center gap-2">
          <Inbox className="size-4" /> ops@ inbox
        </span>
        <span className="label flex items-center gap-2">
          <span className="size-2 rounded-full bg-accent [animation:blink_1.4s_infinite]" /> agent live
        </span>
      </div>
      <ul>
        {queue.map((q, i) => {
          const done = reduce || i < active;
          const now = !reduce && i === active;
          return (
            <li key={q.from} className="relative border-b border-dashed border-line px-5 py-4 last:border-b-0">
              {now && (
                <motion.span
                  layoutId="cursor"
                  className="absolute inset-y-0 left-0 w-1 bg-accent"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <div className="flex items-start gap-4">
                <span
                  className={`flex size-10 shrink-0 items-center justify-center transition-colors duration-500 ${
                    done ? "bg-pop" : now ? "bg-accent text-accent-ink" : "bg-paper"
                  }`}
                >
                  {done ? <Check className="size-5" /> : <q.icon className="size-5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">{q.from}</p>
                  <p className="mt-1 truncate">{q.text}</p>
                  <AnimatePresence initial={false}>
                    {(done || now) && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45 }}
                        className="overflow-hidden text-sm text-ink-soft"
                      >
                        <span className="mt-1.5 block">
                          {now ? "Working: " : "Done: "}
                          {q.action}
                        </span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* Hero background: slow-turning orbit rings with travelling orange dots. */
export function HeroBackdrop() {
  const cx = 960;
  const cy = 330;
  const origin = { transformOrigin: `${cx}px ${cy}px` };
  const rings = [
    { r: 300, dash: "", spin: 0, dot: 46 },
    { r: 430, dash: "2 10", spin: 90, dot: 0 },
    { r: 560, dash: "", spin: 0, dot: 64 },
    { r: 700, dash: "14 12", spin: -140, dot: 0 },
    { r: 840, dash: "", spin: 0, dot: 88 },
    { r: 990, dash: "2 12", spin: 200, dot: 0 },
  ];
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[672px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_50%,transparent)]"
      aria-hidden
    >
      <svg
        width="1920"
        height="672"
        viewBox="0 0 1920 672"
        className="absolute left-1/2 top-0 max-w-none -translate-x-1/2 [mask-image:radial-gradient(ellipse_40%_48%_at_50%_52%,rgba(0,0,0,0.25)_55%,black)]"
      >
        {rings.map((ring, i) => (
          <g key={ring.r}>
            <circle
              cx={cx}
              cy={cy}
              r={ring.r}
              fill="none"
              stroke={ring.dash ? "#ff8a3d" : "var(--line)"}
              strokeOpacity={ring.dash ? 0.55 : 0.8}
              strokeWidth={ring.dash ? 1.5 : 1}
              strokeDasharray={ring.dash || undefined}
              strokeLinecap="round"
              style={ring.spin ? { ...origin, animation: `spin ${Math.abs(ring.spin)}s linear infinite ${ring.spin < 0 ? "reverse" : ""}` } : undefined}
            />
            {ring.dot > 0 && (
              <g style={{ ...origin, animation: `spin ${ring.dot}s linear infinite ${i % 4 === 0 ? "" : "reverse"}` }}>
                {[20, 200].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const x = cx + ring.r * Math.cos(rad);
                  const y = cy + ring.r * Math.sin(rad);
                  return (
                    <g key={deg}>
                      <circle cx={x} cy={y} r="14" fill="#ff4d00" fillOpacity="0.14" />
                      <circle cx={x} cy={y} r="4.5" fill="#ff4d00" />
                    </g>
                  );
                })}
              </g>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

/* Wide hero backdrop: a floor grid receding to a vanishing point, request cards on it, and live links between them. */
const cards = [
  { x: 150, y: 372, s: 1.15 },
  { x: 60, y: 250, s: 0.72 },
  { x: 330, y: 276, s: 0.8 },
  { x: 250, y: 190, s: 0.52 },
  { x: 455, y: 205, s: 0.56 },
  { x: 1290, y: 372, s: 1.15 },
  { x: 1380, y: 250, s: 0.72 },
  { x: 1110, y: 276, s: 0.8 },
  { x: 1190, y: 190, s: 0.52 },
  { x: 985, y: 205, s: 0.56 },
];
const links = [
  [1, 3],
  [3, 4],
  [0, 2],
  [2, 9],
  [4, 8],
  [9, 7],
  [7, 5],
  [8, 6],
];

export function HeroScene({ children }: { children: React.ReactNode }) {
  const vx = 720;
  const vy = 60;
  const rows = [0.08, 0.16, 0.26, 0.38, 0.52, 0.68, 0.86, 1.06];
  return (
    <div className="relative mt-14 overflow-hidden">
      <svg
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,black_38%,black_82%,transparent)]"
        aria-hidden
      >
        <defs>
          <radialGradient id="glow">
            <stop offset="0" stopColor="#ff4d00" stopOpacity="0.9" />
            <stop offset="0.35" stopColor="#ff8a3d" stopOpacity="0.45" />
            <stop offset="1" stopColor="#ff8a3d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g stroke="var(--line)" strokeWidth="1" fill="none">
          {Array.from({ length: 25 }, (_, i) => (
            <line key={i} x1={vx} y1={vy} x2={-1200 + i * 220} y2={560} />
          ))}
          {rows.map((t) => (
            <line key={t} x1={0} x2={1440} y1={vy + 500 * t} y2={vy + 500 * t} />
          ))}
        </g>
        {links.map(([a, b], i) => {
          const p = cards[a];
          const q = cards[b];
          const lift = 70 + Math.abs(q.x - p.x) * 0.18;
          return (
            <path
              key={i}
              d={`M${p.x} ${p.y - 30 * p.s} Q ${(p.x + q.x) / 2} ${Math.min(p.y, q.y) - lift}, ${q.x} ${q.y - 30 * q.s}`}
              fill="none"
              stroke="#ff8a3d"
              strokeWidth="1.5"
              strokeDasharray="5 7"
              style={{ animation: `dash ${1.4 + (i % 3) * 0.5}s linear infinite` }}
            />
          );
        })}
        {cards.map((c, i) => {
          const w = 132 * c.s;
          const h = 84 * c.s;
          const x = c.x - w / 2;
          const y = c.y - h;
          return (
            <g key={i}>
              <line x1={c.x} y1={c.y} x2={c.x} y2={c.y + 26 * c.s} stroke="var(--ink)" strokeOpacity="0.35" />
              <line x1={c.x - 22 * c.s} y1={c.y + 26 * c.s} x2={c.x + 22 * c.s} y2={c.y + 26 * c.s} stroke="var(--ink)" strokeOpacity="0.35" />
              <rect x={x} y={y} width={w} height={h} fill="var(--paper)" stroke="var(--ink)" strokeOpacity="0.45" />
              <rect x={x + 12 * c.s} y={y + 14 * c.s} width={18 * c.s} height={18 * c.s} fill={i % 3 === 0 ? "#ff4d00" : "var(--paper-2)"} stroke="var(--ink)" strokeOpacity="0.3" />
              <line x1={x + 40 * c.s} y1={y + 19 * c.s} x2={x + w - 14 * c.s} y2={y + 19 * c.s} stroke="var(--ink)" strokeOpacity="0.4" strokeWidth={2 * c.s} />
              <line x1={x + 40 * c.s} y1={y + 30 * c.s} x2={x + w - 40 * c.s} y2={y + 30 * c.s} stroke="var(--ink)" strokeOpacity="0.2" strokeWidth={2 * c.s} />
              <line x1={x + 12 * c.s} y1={y + 52 * c.s} x2={x + w - 14 * c.s} y2={y + 52 * c.s} stroke="var(--ink)" strokeOpacity="0.15" strokeWidth={2 * c.s} />
              <line x1={x + 12 * c.s} y1={y + 64 * c.s} x2={x + w - 50 * c.s} y2={y + 64 * c.s} stroke="var(--ink)" strokeOpacity="0.15" strokeWidth={2 * c.s} />
              <circle
                cx={c.x}
                cy={y}
                r={26 * c.s}
                fill="url(#glow)"
                style={{ animation: `blink ${2.2 + (i % 4) * 0.6}s ease-in-out ${i * 0.3}s infinite` }}
              />
            </g>
          );
        })}
      </svg>
      <div className="shell relative flex justify-center pb-24 pt-6">
        <div className="w-full max-w-xl">{children}</div>
      </div>
    </div>
  );
}

/* "Trusted by" names in a strip that scrolls on its own. Hover to pause. */
export function LogoGrid() {
  return (
    <section>
      <div className="flex items-center gap-5 px-5 py-6">
        <span className="h-px flex-1 bg-accent/50" />
        <p className="text-center text-sm text-ink-soft sm:text-base">
          Trusted by <span className="text-ink">operations teams</span> at
        </p>
        <span className="h-px flex-1 bg-accent/50" />
      </div>
      <div className="overflow-hidden border-y border-dashed border-line bg-paper-2/60 py-8 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max [animation:marquee_32s_linear_infinite] hover:[animation-play-state:paused]">
          {[...customers, ...customers, ...customers, ...customers].map((c, i) => (
            <span key={i} aria-hidden={i >= customers.length} className="display pr-20 text-2xl text-ink/55 transition-colors duration-300 hover:text-ink">
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Diagram: requests arrive from three channels, pass through the agent, and land as finished actions in four tools. */
const sources = [
  { icon: Mail, channel: "Email", text: "Charged twice, order 4471" },
  { icon: MessageSquare, channel: "Chat", text: "Move my delivery to Friday" },
  { icon: FileText, channel: "Web form", text: "Invoice 2093 is overdue" },
];
const tools = [
  { icon: Package, name: "Orders", status: "Order 4471 updated" },
  { icon: CreditCard, name: "Billing", status: "Refund of $48.00 issued" },
  { icon: Truck, name: "Courier", status: "Delivery moved to Friday" },
  { icon: LifeBuoy, name: "Helpdesk", status: "Reply sent to customer" },
];

export function FlowDiagram() {
  const reduce = useReducedMotion();
  /* Right side opens one tool at a time: steps 0-3 send a dot to each tool, then the full set holds before the loop restarts. */
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setStep((v) => (v + 1) % 7), 1300);
    return () => clearInterval(t);
  }, [reduce]);
  const ax = 560;
  const ay = 220;
  const origin = { transformOrigin: `${ax}px ${ay}px` };
  const inPaths = sources.map((_, i) => {
    const y = 100 + i * 120;
    return `M290 ${y} C 390 ${y}, 380 ${ay}, 466 ${ay}`;
  });
  const outPaths = tools.map((_, i) => {
    const y = 84 + i * 96;
    return `M654 ${ay} C 750 ${ay}, 745 ${y}, 840 ${y}`;
  });
  const link = (d: string, i: number, delay: number) => (
    <g key={d}>
      <path d={d} fill="none" stroke="var(--line)" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.45" />
      <path
        d={d}
        fill="none"
        stroke="#ff4d00"
        strokeWidth="1.5"
        strokeDasharray="5 7"
        strokeLinecap="round"
        style={{ animation: `dash 1.2s linear infinite`, animationDelay: `${i * 0.2}s` }}
      />
      {!reduce && (
        <g>
          <circle r="9" fill="#ff4d00" fillOpacity="0.18" />
          <circle r="4" fill="#ff4d00" />
          <animateMotion dur="2.6s" begin={`${delay}s`} repeatCount="indefinite" path={d} />
        </g>
      )}
    </g>
  );
  const outLink = (d: string, i: number) => {
    const open = reduce || step > i;
    const shown = reduce || step >= i;
    return (
      <g key={d}>
        <path
          d={d}
          fill="none"
          stroke="var(--line)"
          strokeWidth="6"
          strokeLinecap="round"
          style={{ opacity: shown ? 0.45 : 0, transition: "opacity 0.4s" }}
        />
        <path
          d={d}
          fill="none"
          stroke="#ff4d00"
          strokeWidth="1.5"
          strokeDasharray="5 7"
          strokeLinecap="round"
          style={{ animation: `dash 1.2s linear infinite`, opacity: open ? 1 : 0, transition: "opacity 0.5s" }}
        />
        {!reduce && step === i && (
          <motion.g
            key={`dot-${i}`}
            style={{ offsetPath: `path("${d}")`, offsetRotate: "0deg" }}
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{ duration: 1.25, ease: "easeInOut" }}
          >
            <circle r="9" fill="#ff4d00" fillOpacity="0.18" />
            <circle r="4" fill="#ff4d00" />
          </motion.g>
        )}
      </g>
    );
  };
  return (
    <svg
      viewBox="0 0 1120 440"
      className="w-full"
      role="img"
      aria-label="Requests from email, chat and web forms flow through the agent, which finishes the work in orders, billing, courier and helpdesk tools"
    >
      <defs>
        <pattern id="flow-dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="1.2" fill="var(--line)" />
        </pattern>
        <radialGradient id="flow-halo">
          <stop offset="0" stopColor="#ff4d00" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ff4d00" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1120" height="440" fill="url(#flow-dots)" />

      <text x="20" y="22" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="2.4" fill="var(--ink-soft)">
        01 / REQUESTS ARRIVE
      </text>
      <text x={ax} y="22" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="2.4" fill="var(--ink-soft)">
        02 / AGENT DECIDES
      </text>
      <text x="1100" y="22" textAnchor="end" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="2.4" fill="var(--ink-soft)">
        03 / WORK IS DONE
      </text>

      {inPaths.map((d, i) => link(d, i, i * 0.85))}
      {outPaths.map((d, i) => outLink(d, i))}

      {sources.map((src, i) => {
        const y = 100 + i * 120;
        return (
          <g key={src.channel}>
            <rect x="20" y={y - 40} width="270" height="80" fill="#fff" />
            <rect x="34" y={y - 24} width="48" height="48" fill="var(--pop)" />
            <src.icon x={46} y={y - 12} width={24} height={24} color="var(--ink)" strokeWidth={1.75} />
            <text x="96" y={y - 7} fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="2" fill="var(--ink-soft)">
              {src.channel.toUpperCase()}
            </text>
            <text x="96" y={y + 15} fontFamily="var(--font-sans)" fontSize="14.5" fill="var(--ink)">
              {src.text}
            </text>
            <circle cx="290" cy={y} r="5" fill="var(--paper)" stroke="#ff4d00" strokeWidth="1.5" />
          </g>
        );
      })}

      <circle cx={ax} cy={ay} r="150" fill="url(#flow-halo)" />
      {[0, 1.3].map((d) => (
        <circle
          key={d}
          cx={ax}
          cy={ay}
          r="92"
          fill="none"
          stroke="#ff4d00"
          strokeWidth="1.5"
          style={{ ...origin, animation: `pulse-ring 2.6s ease-out ${d}s infinite` }}
        />
      ))}
      <circle
        cx={ax}
        cy={ay}
        r="94"
        fill="none"
        stroke="var(--ink)"
        strokeOpacity="0.35"
        strokeDasharray="3 9"
        strokeLinecap="round"
        style={{ ...origin, animation: "spin 40s linear infinite" }}
      />
      <g>
        <rect x={ax - 62} y={ay - 62} width="124" height="124" fill="#ff4d00" />
      </g>
      <g transform={`translate(${ax - 35} ${ay - 36.5}) scale(2.5)`} fill="#fff">
        <path d="M11.6259 23.6907C11.8675 24.8086 12.8564 25.6067 14 25.6067C15.1437 25.6067 16.1326 24.8086 16.3741 23.6907L16.5247 22.9933H23.9295C21.533 25.7925 17.9738 27.5667 14 27.5667C10.0262 27.5667 6.46703 25.7925 4.0705 22.9933H11.4753L11.6259 23.6907Z" />
        <path d="M10.6281 19.0733H17.3719L18.0776 15.8067H27.0016C26.8396 17.4381 26.3775 18.9811 25.6713 20.38H2.32869C1.62252 18.9811 1.1604 17.4381 0.998413 15.8067H9.92242L10.6281 19.0733Z" />
        <path d="M9.07509 11.8867H18.9249L19.6305 8.62H27.0667V13.1933H0.933319V8.62H8.36943L9.07509 11.8867Z" />
        <path d="M1.41566 1.43333C3.74025 1.57256 5.80649 2.81819 7.03407 4.7H20.9959C22.2479 2.81633 24.3326 1.57242 26.6743 1.43333H27.0667V6.00667H0.933319V1.43333H1.41566Z" />
      </g>
      {["Read", "Decide", "Act"].map((step, i) => (
        <g key={step}>
          <rect x={ax - 113 + i * 77} y={ay + 118} width="72" height="28" fill="#fff" />
          <circle cx={ax - 99 + i * 77} cy={ay + 132} r="3.5" fill="#ff4d00" style={{ animation: `blink 1.8s ease-in-out ${i * 0.6}s infinite` }} />
          <text x={ax - 72 + i * 77} y={ay + 136.5} textAnchor="middle" fontFamily="var(--font-sans)" fontSize="12.5" fill="var(--ink)">
            {step}
          </text>
        </g>
      ))}

      {tools.map((tool, i) => {
        const y = 84 + i * 96;
        const open = reduce || step > i;
        return (
          <g key={tool.name}>
            <g
             
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateX(-22px) scale(0.94)",
                transformBox: "fill-box",
                transformOrigin: "left center",
                transition: "opacity 0.5s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <rect x="840" y={y - 36} width="260" height="72" fill="#fff" />
              <rect x="854" y={y - 22} width="44" height="44" fill="var(--paper-2)" />
              <tool.icon x={865} y={y - 11} width={22} height={22} color="var(--ink)" strokeWidth={1.75} />
              <text x="912" y={y - 4} fontFamily="var(--font-sans)" fontSize="15" fontWeight="500" fill="var(--ink)">
                {tool.name}
              </text>
              <text x="912" y={y + 15} fontFamily="var(--font-sans)" fontSize="12.5" fill="var(--ink-soft)">
                {tool.status}
              </text>
              <circle cx="1074" cy={y} r="11" fill="var(--pop)" />
              <Check x={1067} y={y - 7} width={14} height={14} color="var(--ink)" strokeWidth={2.5} />
            </g>
            <circle
              cx="840"
              cy={y}
              r="5"
              fill="var(--paper)"
              stroke="#ff4d00"
              strokeWidth="1.5"
              style={{ opacity: open ? 1 : 0, transition: "opacity 0.4s" }}
            />
          </g>
        );
      })}
    </svg>
  );
}

/* Line drawings for the four feature columns: 0 read, 1 decide, 2 act, 3 show. */
export function FeatureArt({ index }: { index: number }) {
  const line = { fill: "none", stroke: "var(--ink)", strokeOpacity: 0.55, strokeWidth: 1 } as const;
  const faint = { fill: "none", stroke: "var(--ink)", strokeOpacity: 0.4, strokeWidth: 1, strokeDasharray: "1.5 4" } as const;
  const center = { transformOrigin: "100px 100px" };
  const node = (x: number, y: number, i: number) => (
    <rect
      key={`${x}-${y}`}
      x={x - 3.5}
      y={y - 3.5}
      width="7"
      height="7"
      fill="#ff4d00"
      transform={`rotate(45 ${x} ${y})`}
      style={{ animation: `blink 2.6s ease-in-out ${i * 0.35}s infinite` }}
    />
  );
  const ring = [0, 60, 120, 180, 240, 300].map((deg) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return [100 + 78 * Math.cos(rad), 100 + 78 * Math.sin(rad)];
  });
  const plate = (y: number) => `M100 ${y - 34} L168 ${y} L100 ${y + 34} L32 ${y} Z`;
  const stairs = [
    [28, 156],
    [64, 156],
    [64, 124],
    [100, 124],
    [100, 92],
    [136, 92],
    [136, 60],
    [172, 60],
  ];

  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      {index === 0 && (
        <>
          <circle cx="100" cy="100" r="78" {...line} />
          <g style={{ ...center, animation: "spin 60s linear infinite" }}>
            {ring.map(([x, y]) => (
              <line key={`${x}-${y}`} x1="100" y1="100" x2={x} y2={y} {...faint} />
            ))}
            {ring.map(([x, y], i) => node(x, y, i))}
          </g>
          <rect x="72" y="66" width="56" height="68" {...faint} fill="var(--art-bg, var(--paper))" style={{ transition: "fill 0.3s" }} />
          {[80, 92, 104, 116].map((y, i) => (
            <line key={y} x1="82" y1={y} x2={i === 3 ? 104 : 118} y2={y} {...line} />
          ))}
        </>
      )}
      {index === 1 && (
        <>
          <circle cx="92" cy="100" r="46" {...faint} style={{ transformOrigin: "92px 100px", animation: "spin 50s linear infinite" }} />
          <line x1="22" y1="100" x2="62" y2="100" {...line} />
          <path d="M92 70 L122 100 L92 130 L62 100 Z" fill="var(--art-bg, var(--paper))" style={{ transition: "fill 0.3s" }} stroke="var(--ink)" strokeOpacity="0.55" />
          <path d="M92 86 L106 100 L92 114 L78 100 Z" {...faint} />
          <path d="M122 100 C 150 100, 146 40, 178 40" {...line} />
          <path d="M122 100 H 178" {...line} />
          <path d="M122 100 C 150 100, 146 160, 178 160" {...faint} />
          {node(22, 100, 0)}
          {node(178, 40, 1)}
          {node(178, 100, 2)}
          <circle cx="178" cy="160" r="3.5" {...line} />
        </>
      )}
      {index === 2 && (
        <>
          <path d={plate(142)} {...faint} />
          <path d="M32 112 V142 M168 112 V142 M100 146 V176" {...faint} />
          <path d={plate(112)} {...line} />
          <path d="M32 112 V124 L100 158 L168 124 V112 M100 146 V158" {...line} />
          <g style={{ animation: "float 6s ease-in-out infinite" }}>
            <path d={plate(70)} fill="var(--art-bg, var(--paper))" style={{ transition: "fill 0.3s" }} stroke="var(--ink)" strokeOpacity="0.55" />
            <path d="M32 70 V82 L100 116 L168 82 V70 M100 104 V116" {...line} />
            {node(100, 36, 0)}
            {node(168, 70, 1)}
            {node(100, 104, 2)}
            {node(32, 70, 3)}
          </g>
        </>
      )}
      {index === 3 && (
        <>
          <line x1="20" y1="172" x2="180" y2="172" {...line} />
          {stairs
            .filter((_, i) => i % 2 === 1)
            .map(([x, y]) => (
              <line key={`${x}-${y}`} x1={x} y1={y} x2={x} y2="172" {...faint} />
            ))}
          <path d={`M${stairs.map((p) => p.join(" ")).join(" L")}`} {...line} />
          {[64, 100, 136, 172].map((x) => (
            <line key={x} x1={x} y1="168" x2={x} y2="176" {...line} />
          ))}
          <circle cx="172" cy="60" r="16" {...faint} style={{ transformOrigin: "172px 60px", animation: "spin 30s linear infinite" }} />
          {stairs.filter((_, i) => i % 2 === 1).map(([x, y], i) => node(x, y, i))}
        </>
      )}
    </svg>
  );
}

/* Stats band: a light card with the figures on the left, each counting up when scrolled into view, and a rising curve that draws itself behind them. */
function CountUp({ value }: { value: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1400);
      setN(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, target]);
  return (
    <span ref={ref} className="tabular-nums">
      {reduce ? target : n}
      {suffix}
    </span>
  );
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  const reduce = useReducedMotion();
  const curve = "M0 470 C 420 466, 760 330, 1000 6";
  return (
    <div className="relative isolate overflow-hidden bg-[#fdfaf5]">
      <svg
        viewBox="0 0 1000 500"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full md:block"
        aria-hidden
      >
        <defs>
          <pattern id="stats-hatch" width="9" height="500" patternUnits="userSpaceOnUse">
            <line x1="0.5" y1="0" x2="0.5" y2="500" stroke="#ff4d00" strokeOpacity="0.35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </pattern>
          <linearGradient id="stats-fade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0.25" stopColor="#fff" stopOpacity="0.05" />
            <stop offset="1" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <mask id="stats-mask">
            <rect width="1000" height="500" fill="url(#stats-fade)" />
          </mask>
          <linearGradient id="stats-glow" x1="0" x2="1" y1="1" y2="0">
            <stop offset="0.3" stopColor="#ff4d00" stopOpacity="0" />
            <stop offset="1" stopColor="#ff4d00" stopOpacity="0.16" />
          </linearGradient>
        </defs>
        <motion.g
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1.2, delay: 0.9 }}
        >
          <path d={`${curve} L1000 500 L0 500 Z`} fill="url(#stats-glow)" />
          <path d={`${curve} L1000 500 L0 500 Z`} fill="url(#stats-hatch)" mask="url(#stats-mask)" />
        </motion.g>
        <motion.path
          d={curve}
          fill="none"
          stroke="#ff4d00"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      <div className="max-w-xl px-6 pb-28 pt-14 sm:px-12 sm:pt-16 md:pb-36">
        <p className="label">By the numbers</p>
        <h2 className="display mt-5 text-3xl sm:text-5xl">
          What changes. <span className="text-ink-soft">Once agents run your operations inbox.</span>
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-x-10 gap-y-8">
          {items.map((s) => (
            <div key={s.label} className="border-l border-[#ff4d00]/35 pl-4">
              <p className="display text-4xl sm:text-5xl">
                <CountUp value={s.value} />
              </p>
              <p className="mt-1.5 text-ink-soft">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Large statement that pins to the screen while the reader scrolls. Letters darken one by one, and the page only moves on once the whole line is lit. */
export function ScrollStatement({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const words = text.split(" ");
  const total = text.replaceAll(" ", "").length;

  if (reduce) return <p className="shell display py-28 text-4xl sm:text-6xl">{text}</p>;

  let seen = 0;
  return (
    <div ref={ref} className="h-[240vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <StatementBackdrop />
        <p className="shell display relative flex flex-wrap text-4xl sm:text-6xl">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.25em] inline-block whitespace-nowrap">
              {w.split("").map((ch, j) => {
                const at = seen++ / total;
                return (
                  <Letter key={j} progress={scrollYProgress} range={[0.05 + at * 0.8, 0.05 + at * 0.8 + 0.04]}>
                    {ch}
                  </Letter>
                );
              })}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

/* Background for the pinned statement: a plain dot field, lighter behind the text and faded at the top and bottom. */
function StatementBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]"
      aria-hidden
    >
      <defs>
        <pattern id="statement-dots" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="14" cy="14" r="1.3" fill="var(--line)" />
        </pattern>
        <radialGradient id="statement-fade" cx="0.3" cy="0.5" r="0.75">
          <stop offset="0.35" stopColor="#555" />
          <stop offset="1" stopColor="#fff" />
        </radialGradient>
        <mask id="statement-mask">
          <rect width="1440" height="900" fill="url(#statement-fade)" />
        </mask>
      </defs>
      <rect width="1440" height="900" fill="url(#statement-dots)" mask="url(#statement-mask)" />
    </svg>
  );
}

function Letter({
  children,
  progress,
  range,
}: {
  children: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="rule">
      {faqs.map((f, i) => (
        <div key={f.q} className="border-b border-dashed border-line">
          <button
            className="flex w-full items-center justify-between gap-6 py-6 text-left"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span className="display text-2xl sm:text-3xl">{f.q}</span>
            <ChevronDown className={`size-6 shrink-0 transition-transform duration-300 ${open === i ? "rotate-180 text-accent" : ""}`} />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="overflow-hidden"
              >
                <p className="max-w-2xl pb-7 text-lg leading-relaxed text-ink-soft">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
