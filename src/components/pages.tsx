"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  BadgeDollarSign,
  Check,
  ClipboardList,
  Copy,
  CreditCard,
  FileSpreadsheet,
  FileText,
  Headset,
  Inbox,
  LifeBuoy,
  MapPin,
  MessageSquare,
  Package,
  ReceiptText,
  ShoppingBag,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "motion/react";
import { Headline, Reveal } from "./ui";

/* Centered page intro over the dot field. Used by Product, Solutions, Integrations and Developers. */
export function CenterIntro({ label, title, lede, children }: { label: string; title: string; lede: string; children?: ReactNode }) {
  return (
    <section className="relative isolate pb-4 pt-20 sm:pt-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(circle,var(--line)_1.3px,transparent_1.5px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,black,transparent_75%)]"
        aria-hidden
      />
      <div className="shell flex flex-col items-center text-center">
        <Reveal>
          <p className="label">{label}</p>
        </Reveal>
        <Headline text={title} className="mt-6 text-5xl sm:text-7xl" />
        <Reveal delay={0.3}>
          <p className="mt-7 max-w-2xl text-balance text-lg leading-relaxed text-ink-soft sm:text-xl">{lede}</p>
        </Reveal>
        {children && (
          <Reveal delay={0.4} className="mt-9 flex flex-wrap justify-center gap-4">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function SectionHead({ label, title, lede }: { label: string; title: string; lede?: string }) {
  return (
    <Reveal>
      <p className="label">{label}</p>
      <h2 className="display mt-5 max-w-3xl text-4xl sm:text-6xl">{title}</h2>
      {lede && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{lede}</p>}
    </Reveal>
  );
}

/* ---------------------------------------------------------------- Solutions */

const teams = [
  {
    id: "support",
    icon: Headset,
    name: "Customer support",
    line: "Refunds, order questions and account changes, closed without a queue.",
    requests: ["Charged twice for an order", "Where is my order?", "Change the address on my account"],
    sample: { from: "Dana, Harbor & Pine", text: "Charged twice for order 4471", action: "Refunded $48.00 and replied", rule: "Refunds under $50 go through unless the customer has had three this quarter." },
  },
  {
    id: "finance",
    icon: BadgeDollarSign,
    name: "Finance operations",
    line: "Invoices chased, payments matched and receipts sent the same day.",
    requests: ["An invoice is overdue", "A vendor asks if they were paid", "A customer needs a receipt"],
    sample: { from: "Accounts, Quillstack", text: "Invoice 2093 is 14 days overdue", action: "Matched the payment, sent a receipt", rule: "If a payment matches an open invoice, close it and send the receipt." },
  },
  {
    id: "logistics",
    icon: Truck,
    name: "Logistics",
    line: "Delivery changes booked with the courier before the customer asks twice.",
    requests: ["Move my delivery to another day", "The parcel arrived damaged", "Deliver to a different address"],
    sample: { from: "Ilya, Mossbank", text: "Please move my delivery to Friday", action: "Rebooked the courier for Friday", rule: "Deliveries can move once, up to five days, at no charge." },
  },
  {
    id: "success",
    icon: Users,
    name: "Account management",
    line: "Credits and exceptions prepared for a manager, with the case already written up.",
    requests: ["A credit after an outage", "A discount outside the price list", "An early contract change"],
    sample: { from: "Noor, Tern Labs", text: "Need a credit of $900 for the outage", action: "Sent to a manager for approval", rule: "Credits above $500 wait for a manager." },
  },
];

/* Team picker: choose a team on the left, see its requests and a worked example on the right. */
export function SolutionTabs() {
  const [active, setActive] = useState(teams[0].id);
  const team = teams.find((t) => t.id === active) ?? teams[0];
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
      <div className="flex flex-col" role="tablist" aria-label="Teams">
        {teams.map((t) => {
          const on = t.id === active;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(t.id)}
              className={`group relative flex items-start gap-4 border-b border-dashed border-line px-5 py-6 text-left transition-colors duration-300 first:border-t ${on ? "bg-white" : "hover:bg-white/60"}`}
            >
              {on && <motion.span layoutId="team-bar" className="absolute inset-y-0 left-0 w-1 bg-[#ff4d00]" />}
              <span className={`flex size-11 shrink-0 items-center justify-center transition-colors duration-300 ${on ? "bg-[#ff4d00] text-white" : "bg-white text-ink"}`}>
                <t.icon className="size-5" strokeWidth={1.75} />
              </span>
              <span>
                <span className="display block text-2xl">{t.name}</span>
                <span className="mt-1.5 block text-ink-soft">{t.line}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="bg-white p-7 sm:p-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={team.id} role="tabpanel" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.25 }}>
            <p className="label">Requests it handles</p>
            <ul className="mt-5 border-t border-dashed border-line">
              {team.requests.map((r) => (
                <li key={r} className="flex items-center justify-between gap-4 border-b border-dashed border-line py-4 text-lg">
                  {r}
                  <Check className="size-4 shrink-0 text-[#ff4d00]" strokeWidth={3} />
                </li>
              ))}
            </ul>
            <p className="label mt-10">A worked example</p>
            <div className="mt-5 bg-paper p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">{team.sample.from}</p>
              <p className="display mt-2 text-2xl">{team.sample.text}</p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="label">What the agent did</p>
                  <p className="mt-2">{team.sample.action}</p>
                </div>
                <div>
                  <p className="label">The rule it cited</p>
                  <p className="mt-2 text-ink-soft">{team.sample.rule}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- Integrations */

const categories = ["All", "Channels", "Orders", "Billing", "Couriers", "Helpdesk"] as const;
type Category = (typeof categories)[number];

const tools: { icon: typeof Inbox; name: string; category: Exclude<Category, "All">; does: string; write: boolean }[] = [
  { icon: Inbox, name: "Shared inbox", category: "Channels", does: "Reads every thread and its attachments, and replies from your address.", write: true },
  { icon: MessageSquare, name: "Live chat", category: "Channels", does: "Picks up chat requests and answers in the same conversation.", write: true },
  { icon: FileText, name: "Web forms", category: "Channels", does: "Turns each form submission into a request.", write: false },
  { icon: Package, name: "Order management", category: "Orders", does: "Looks up an order and updates its status, items or address.", write: true },
  { icon: ShoppingBag, name: "Storefront", category: "Orders", does: "Reads customer and order history for context.", write: false },
  { icon: ClipboardList, name: "Inventory", category: "Orders", does: "Checks stock before promising a replacement.", write: false },
  { icon: CreditCard, name: "Payments", category: "Billing", does: "Finds the charge and issues refunds inside your limit.", write: true },
  { icon: ReceiptText, name: "Invoicing", category: "Billing", does: "Matches payments to invoices and sends receipts.", write: true },
  { icon: Wallet, name: "Accounting", category: "Billing", does: "Reads ledger entries to confirm what was paid.", write: false },
  { icon: Truck, name: "Courier booking", category: "Couriers", does: "Rebooks, redirects or cancels a delivery.", write: true },
  { icon: MapPin, name: "Parcel tracking", category: "Couriers", does: "Reads the latest scan to answer where an order is.", write: false },
  { icon: LifeBuoy, name: "Helpdesk", category: "Helpdesk", does: "Updates the ticket, adds notes and closes it when the job is done.", write: true },
  { icon: Users, name: "Customer records", category: "Helpdesk", does: "Reads account details and updates contact information.", write: true },
  { icon: FileSpreadsheet, name: "Spreadsheets", category: "Helpdesk", does: "Reads the sheet your team already keeps policies or lists in.", write: false },
];

const hubIn = [
  { label: "Shared inbox", icon: Inbox, chip: "Refund", x: 280, y: 100 },
  { label: "Live chat", icon: MessageSquare, chip: "Delivery change", x: 110, y: 225 },
  { label: "Web forms", icon: FileText, chip: "Invoice question", x: 110, y: 365 },
  { label: "Customer records", icon: Users, chip: "Credit request", x: 280, y: 490 },
];
const hubOut = [
  { label: "Payments", icon: CreditCard, chip: "Refunded $48", color: "#ff4d00", x: 920, y: 100 },
  { label: "Courier booking", icon: Truck, chip: "Moved to Friday", color: "#f59e0b", x: 1090, y: 225 },
  { label: "Invoicing", icon: ReceiptText, chip: "Receipt sent", color: "#1f9d6b", x: 1090, y: 365 },
  { label: "Helpdesk", icon: LifeBuoy, chip: "Sent for approval", color: "#15181b", x: 920, y: 490 },
];
const HUB = { x: 600, y: 295, half: 76, tile: 44 };

type Pt = [number, number];
const curve = (p: [Pt, Pt, Pt, Pt]) => `M${p[0][0]} ${p[0][1]} C ${p[1][0]} ${p[1][1]}, ${p[2][0]} ${p[2][1]}, ${p[3][0]} ${p[3][1]}`;
const pointAt = (p: [Pt, Pt, Pt, Pt], t: number): Pt => {
  const u = 1 - t;
  const f = (i: 0 | 1) => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i];
  return [Math.round(f(0)), Math.round(f(1))];
};

/* Hero visual: requests flow in from four sources along dotted lines, pass through the agent, and leave as finished actions on coloured lines. */
export function IntegrationHub() {
  const reduce = useReducedMotion();
  const inbound = hubIn.map((n) => {
    const from: Pt = [n.x + HUB.tile, n.y];
    const to: Pt = [HUB.x - HUB.half - 8, HUB.y];
    return [from, [from[0] + 110, n.y], [to[0] - 120, HUB.y], to] as [Pt, Pt, Pt, Pt];
  });
  const outbound = hubOut.map((n) => {
    const from: Pt = [HUB.x + HUB.half + 8, HUB.y];
    const to: Pt = [n.x - HUB.tile, n.y];
    return [from, [from[0] + 120, HUB.y], [to[0] - 110, n.y], to] as [Pt, Pt, Pt, Pt];
  });
  const chip = (text: string, at: Pt, fill: string, color: string, delay: number) => {
    const w = text.length * 7.4 + 24;
    return (
      <motion.g
        initial={reduce ? false : { opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, delay }}
        style={{ transformOrigin: `${at[0]}px ${at[1]}px` }}
      >
        <rect x={at[0] - w / 2} y={at[1] - 14} width={w} height="28" fill={fill} />
        <text x={at[0]} y={at[1] + 4.5} textAnchor="middle" fontFamily="var(--font-sans)" fontSize="13" fontWeight="500" fill={color}>
          {text}
        </text>
      </motion.g>
    );
  };

  return (
    <div className="overflow-x-auto bg-[#fbf8f2]">
      <svg
        viewBox="0 0 1200 590"
        className="w-full min-w-[900px]"
        role="img"
        aria-label="Requests arrive from the shared inbox, live chat, web forms and customer records, pass through the agent, and finish in payments, courier booking, invoicing and helpdesk tools"
      >
        <defs>
          <pattern id="hub-dots" width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="13" cy="13" r="1.2" fill="var(--line)" />
          </pattern>
          <radialGradient id="hub-fade">
            <stop offset="0.35" stopColor="#000" />
            <stop offset="1" stopColor="#fff" />
          </radialGradient>
          <mask id="hub-mask">
            <rect width="1200" height="590" fill="url(#hub-fade)" />
          </mask>
        </defs>
        <rect width="1200" height="590" fill="url(#hub-dots)" mask="url(#hub-mask)" />

        {inbound.map((p, i) => (
          <g key={`in-${i}`}>
            <path
              d={curve(p)}
              fill="none"
              stroke="var(--ink)"
              strokeOpacity="0.38"
              strokeWidth="2"
              strokeDasharray="1 8"
              strokeLinecap="round"
              style={{ animation: "dash 1.6s linear infinite", animationDelay: `${i * 0.25}s` }}
            />
            {!reduce && (
              <circle r="4" fill="#ff4d00">
                <animateMotion dur="3s" begin={`${i * 0.7}s`} repeatCount="indefinite" path={curve(p)} />
              </circle>
            )}
          </g>
        ))}
        {outbound.map((p, i) => (
          <g key={`out-${i}`}>
            <motion.path
              d={curve(p)}
              fill="none"
              stroke={hubOut[i].color}
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, delay: 0.5 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
            />
            {!reduce && (
              <circle r="4.5" fill={hubOut[i].color} stroke="#fff" strokeWidth="1.5">
                <animateMotion dur="2.8s" begin={`${1.8 + i * 0.6}s`} repeatCount="indefinite" path={curve(p)} />
              </circle>
            )}
          </g>
        ))}

        {hubIn.map((n, i) => (
          <g key={n.label}>
            <text x={n.x} y={n.y - HUB.tile - 14} textAnchor="middle" fontFamily="var(--font-sans)" fontSize="14" fill="var(--ink-soft)">
              {n.label}
            </text>
            <rect x={n.x - HUB.tile} y={n.y - HUB.tile} width={HUB.tile * 2} height={HUB.tile * 2} fill="#fff" />
            <n.icon x={n.x - 15} y={n.y - 15} width={30} height={30} color="var(--ink)" strokeWidth={1.5} />
            {chip(n.chip, pointAt(inbound[i], 0.42), "#fff", "var(--ink)", 0.2 + i * 0.12)}
          </g>
        ))}
        {hubOut.map((n, i) => (
          <g key={n.label}>
            <text x={n.x} y={n.y - HUB.tile - 14} textAnchor="middle" fontFamily="var(--font-sans)" fontSize="14" fill="var(--ink-soft)">
              {n.label}
            </text>
            <rect x={n.x - HUB.tile} y={n.y - HUB.tile} width={HUB.tile * 2} height={HUB.tile * 2} fill={n.color} />
            <n.icon x={n.x - 16} y={n.y - 16} width={32} height={32} color="#fff" strokeWidth={1.5} />
            {chip(n.chip, pointAt(outbound[i], 0.58), n.color, "#fff", 1.2 + i * 0.18)}
          </g>
        ))}

        {[0, 1.3].map((d) => (
          <rect
            key={d}
            x={HUB.x - HUB.half}
            y={HUB.y - HUB.half}
            width={HUB.half * 2}
            height={HUB.half * 2}
            fill="none"
            stroke="#ff4d00"
            strokeWidth="1.5"
            style={{ transformOrigin: `${HUB.x}px ${HUB.y}px`, animation: `pulse-ring 2.6s ease-out ${d}s infinite` }}
          />
        ))}
        <rect x={HUB.x - HUB.half} y={HUB.y - HUB.half} width={HUB.half * 2} height={HUB.half * 2} fill="#ff4d00" />
        <g transform={`translate(${HUB.x - 42} ${HUB.y - 43.5}) scale(3)`} fill="#fff">
          <path d="M11.6259 23.6907C11.8675 24.8086 12.8564 25.6067 14 25.6067C15.1437 25.6067 16.1326 24.8086 16.3741 23.6907L16.5247 22.9933H23.9295C21.533 25.7925 17.9738 27.5667 14 27.5667C10.0262 27.5667 6.46703 25.7925 4.0705 22.9933H11.4753L11.6259 23.6907Z" />
          <path d="M10.6281 19.0733H17.3719L18.0776 15.8067H27.0016C26.8396 17.4381 26.3775 18.9811 25.6713 20.38H2.32869C1.62252 18.9811 1.1604 17.4381 0.998413 15.8067H9.92242L10.6281 19.0733Z" />
          <path d="M9.07509 11.8867H18.9249L19.6305 8.62H27.0667V13.1933H0.933319V8.62H8.36943L9.07509 11.8867Z" />
          <path d="M1.41566 1.43333C3.74025 1.57256 5.80649 2.81819 7.03407 4.7H20.9959C22.2479 2.81633 24.3326 1.57242 26.6743 1.43333H27.0667V6.00667H0.933319V1.43333H1.41566Z" />
        </g>
      </svg>
    </div>
  );
}

const permissions = [
  { tool: "Payments", action: "Issue a refund", limit: "Up to $50", on: true },
  { tool: "Courier booking", action: "Move a delivery", limit: "Once per order", on: true },
  { tool: "Order management", action: "Cancel an order", limit: "Any value", on: false },
  { tool: "Helpdesk", action: "Close the ticket", limit: "When the job is done", on: true },
  { tool: "Payments", action: "Issue a credit", limit: "Above $500", on: false },
];

/* A working sample of the permissions screen: switch any action between running on its own and waiting for a person. */
export function PermissionCard() {
  const [state, setState] = useState(permissions.map((p) => p.on));
  const auto = state.filter(Boolean).length;
  return (
    <div className="bg-white">
      <div className="flex items-center justify-between border-b border-dashed border-line px-6 py-5 sm:px-8">
        <p className="label">What the agent may do</p>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
          <span className="text-[#ff4d00]">{auto}</span> on their own · {state.length - auto} wait
        </p>
      </div>
      {permissions.map((p, i) => (
        <div key={p.action} className="flex items-center gap-5 border-b border-dashed border-line px-6 py-5 last:border-b-0 sm:px-8">
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">{p.tool}</p>
            <p className="display mt-1 text-xl sm:text-2xl">{p.action}</p>
            <p className="mt-1 text-sm text-ink-soft">
              {p.limit} · <span className={state[i] ? "text-[#d63f00]" : ""}>{state[i] ? "Runs on its own" : "Waits for a person"}</span>
            </p>
          </div>
          <button
            role="switch"
            aria-checked={state[i]}
            aria-label={`${p.action}: run on its own`}
            onClick={() => setState((prev) => prev.map((v, j) => (j === i ? !v : v)))}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 ${state[i] ? "bg-[#ff4d00]" : "bg-ink/15"}`}
          >
            <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 32 }} className={`absolute top-1 size-5 rounded-full bg-white ${state[i] ? "right-1" : "left-1"}`} />
          </button>
        </div>
      ))}
    </div>
  );
}

/* Filterable grid of the kinds of tools the agent connects to. */
export function IntegrationGrid() {
  const [filter, setFilter] = useState<Category>("All");
  const shown = tools.filter((t) => filter === "All" || t.category === filter);
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] transition-colors duration-300 ${
              filter === c ? "bg-ink text-paper" : "bg-white text-ink-soft hover:text-ink"
            }`}
          >
            {c}
            <span className={`ml-2 ${filter === c ? "text-paper/50" : "text-ink-soft/50"}`}>{c === "All" ? tools.length : tools.filter((t) => t.category === c).length}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((t) => (
            <motion.div
              key={t.name}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="group relative flex flex-col bg-white p-7"
            >
              <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#ff4d00] transition-transform duration-500 group-hover:scale-x-100" />
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center bg-paper text-ink transition-colors duration-300 group-hover:bg-[#ff4d00] group-hover:text-white">
                  <t.icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">{t.write ? "Reads and acts" : "Reads"}</span>
              </div>
              <h3 className="display mt-6 text-2xl">{t.name}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-ink-soft">{t.does}</p>
              <p className="label mt-6">{t.category}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* --------------------------------------------------------------- Developers */

const snippets = [
  {
    id: "curl",
    label: "cURL",
    code: `curl https://api.example.com/v1/requests \\
  -H "Authorization: Bearer $API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "inbox": "ops",
    "from": "dana@harborpine.example",
    "subject": "Charged twice for order 4471",
    "mode": "draft"
  }'`,
  },
  {
    id: "node",
    label: "Node",
    code: `const res = await fetch("https://api.example.com/v1/requests", {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${process.env.API_KEY}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    inbox: "ops",
    from: "dana@harborpine.example",
    subject: "Charged twice for order 4471",
    mode: "draft",
  }),
});

const request = await res.json();
console.log(request.status); // "drafted"`,
  },
  {
    id: "python",
    label: "Python",
    code: `import os, requests

res = requests.post(
    "https://api.example.com/v1/requests",
    headers={"Authorization": f"Bearer {os.environ['API_KEY']}"},
    json={
        "inbox": "ops",
        "from": "dana@harborpine.example",
        "subject": "Charged twice for order 4471",
        "mode": "draft",
    },
)

print(res.json()["status"])  # "drafted"`,
  },
];

const response = `{
  "id": "req_4471",
  "type": "refund",
  "status": "drafted",
  "proposed_action": {
    "tool": "billing",
    "action": "refund",
    "amount": 48.00
  },
  "rule": "Refunds under $50 go through unless
           the customer has had three this quarter."
}`;

/* Request and response code windows with a language switch and a copy button. */
export function CodeTabs() {
  const [active, setActive] = useState(snippets[0].id);
  const [copied, setCopied] = useState(false);
  const snippet = snippets.find((s) => s.id === active) ?? snippets[0];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* Clipboard is unavailable; nothing to do. */
    }
  };
  return (
    <div className="grid gap-px bg-paper/15 lg:grid-cols-[1.35fr_1fr]">
      <div className="bg-ink text-paper">
        <div className="flex items-center justify-between border-b border-dashed border-paper/20 px-5">
          <div className="flex" role="tablist" aria-label="Language">
            {snippets.map((s) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={s.id === active}
                onClick={() => setActive(s.id)}
                className={`relative px-4 py-4 font-mono text-xs uppercase tracking-[0.16em] transition-colors duration-300 ${
                  s.id === active ? "text-paper" : "text-paper/45 hover:text-paper/80"
                }`}
              >
                {s.label}
                {s.id === active && <motion.span layoutId="code-tab" className="absolute inset-x-4 bottom-0 h-0.5 bg-[#ff4d00]" />}
              </button>
            ))}
          </div>
          <button onClick={copy} className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/55 transition-colors hover:text-paper">
            {copied ? <Check className="size-3.5 text-[#ff4d00]" /> : <Copy className="size-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-relaxed text-paper/85 sm:p-8">
          <code>{snippet.code}</code>
        </pre>
      </div>
      <div className="bg-ink text-paper">
        <div className="flex items-center justify-between border-b border-dashed border-paper/20 px-5 py-4">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-paper/45">Response</span>
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/70">
            <span className="size-1.5 rounded-full bg-[#ff4d00] [animation:blink_1.6s_infinite]" /> 201 Created
          </span>
        </div>
        <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-relaxed text-paper/85 sm:p-8">
          <code>{response}</code>
        </pre>
      </div>
    </div>
  );
}

const hooks = [
  {
    name: "request.received",
    when: "A new thread lands in a connected inbox.",
    data: `"request": "req_4471",
    "inbox": "ops",
    "subject": "Charged twice for order 4471"`,
  },
  {
    name: "request.drafted",
    when: "The agent has proposed an action and is waiting for a person.",
    data: `"request": "req_4471",
    "type": "refund",
    "proposed_action": {
      "tool": "billing",
      "action": "refund",
      "amount": 48.00
    }`,
  },
  {
    name: "approval.requested",
    when: "An action is above a limit and needs someone to approve it.",
    data: `"request": "req_4502",
    "action": "credit",
    "amount": 900.00,
    "limit": 500.00,
    "approver": "manager"`,
  },
  {
    name: "request.resolved",
    when: "The work is done and the reply has been sent.",
    data: `"request": "req_4471",
    "status": "resolved",
    "actions_taken": 2,
    "reply_sent": true`,
  },
];

const HOOK_SECONDS = 5;

/* Webhook explorer: the four events play in order like a live stream. Pick one to hold on it and read its payload. */
export function WebhookExplorer() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => setActive((v) => (v + 1) % hooks.length), HOOK_SECONDS * 1000);
    return () => clearTimeout(t);
  }, [active, paused, reduce]);
  const hook = hooks[active];

  return (
    <div className="grid lg:grid-cols-[1fr_1.1fr]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <ol className="bg-white" role="tablist" aria-label="Webhook events">
        {hooks.map((h, i) => {
          const on = i === active;
          return (
            <li key={h.name} className="border-b border-dashed border-line last:border-b-0">
              <button
                role="tab"
                aria-selected={on}
                onClick={() => setActive(i)}
                className={`group relative flex w-full items-start gap-5 px-6 py-7 text-left transition-colors duration-300 sm:px-8 ${on ? "" : "hover:bg-paper/60"}`}
              >
                <span className="relative flex flex-col items-center self-stretch">
                  <span
                    className={`flex size-9 shrink-0 items-center justify-center font-mono text-xs transition-colors duration-300 ${
                      on ? "bg-[#ff4d00] text-white" : i < active ? "bg-ink text-paper" : "bg-paper text-ink-soft"
                    }`}
                  >
                    {i < active ? <Check className="size-4" strokeWidth={3} /> : `0${i + 1}`}
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <code className={`font-mono text-base transition-colors duration-300 sm:text-lg ${on ? "text-ink" : "text-ink-soft"}`}>{h.name}</code>
                  <span className={`mt-2 block leading-relaxed transition-colors duration-300 ${on ? "text-ink-soft" : "text-ink-soft/70"}`}>{h.when}</span>
                </span>
                {on && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#ff4d00]/15">
                    <span
                      key={`${active}-${paused}`}
                      className="block h-full origin-left bg-[#ff4d00]"
                      style={reduce || paused ? undefined : { animation: `grow-x ${HOOK_SECONDS}s linear forwards` }}
                    />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative isolate flex flex-col overflow-hidden bg-ink text-paper">
        <div className="pointer-events-none absolute -bottom-32 -right-24 -z-10 size-80 rounded-full bg-[#ff4d00]/30 blur-3xl" aria-hidden />
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-paper/20 px-6 py-4 sm:px-8">
          <span className="flex items-center gap-3 font-mono text-xs">
            <span className="bg-[#ff4d00] px-2 py-1 text-white">POST</span>
            <span className="text-paper/70">your-app.example/webhooks</span>
          </span>
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/60">
            <span className="size-1.5 rounded-full bg-[#ff4d00] [animation:blink_1.6s_infinite]" />
            {paused ? "Paused" : "Live"}
          </span>
        </div>
        <div className="border-b border-dashed border-paper/20 px-6 py-3 font-mono text-[12px] text-paper/45 sm:px-8">
          Signature: <span className="text-paper/70">t=1795000000, v1=5f2c…a91e</span>
        </div>
        <div className="min-h-[19rem] flex-1 p-6 sm:p-8" role="tabpanel">
          <AnimatePresence mode="wait" initial={false}>
            <motion.pre
              key={hook.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="overflow-x-auto font-mono text-[13px] leading-relaxed text-paper/85"
            >
              <code>
                {"{\n"}
                {'  "event": '}
                <span className="text-[#ff8a3d]">{`"${hook.name}"`}</span>
                {`,\n  "id": "evt_0${active + 1}",\n  "data": {\n    ${hook.data}\n  }\n}`}
              </code>
            </motion.pre>
          </AnimatePresence>
        </div>
        <div className="flex gap-1.5 px-6 pb-6 sm:px-8" aria-hidden>
          {hooks.map((h, i) => (
            <span key={h.name} className={`h-1 flex-1 transition-colors duration-300 ${i === active ? "bg-[#ff4d00]" : i < active ? "bg-paper/50" : "bg-paper/15"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* Thin orange bar under the header that fills as the article is read. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-[#ff4d00]" style={{ scaleX: scrollYProgress }} aria-hidden />;
}
