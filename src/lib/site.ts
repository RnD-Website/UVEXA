/* All Mavri AI copy lives here. Edit text in one place. */

export const site = {
  name: "Mavri AI",
  tagline: "The AI workspace that runs your busywork",
  description:
    "Mavri AI is the automation layer for modern teams. Agents that read your tools, follow your playbooks, and finish the repetitive work so your people can focus on the work that matters.",
  announcement: "Mavri AI 2.0 — agents that finish tasks while you sleep",
  email: "hello@mavri.ai",
  nav: [
    { href: "#features", label: "Features" },
    { href: "#solutions", label: "Solutions" },
    { href: "#pricing", label: "Pricing" },
    { href: "#about", label: "About" },
  ],
};

export const logos = ["Fieldnote", "Arcwell", "Lumora", "Quillon", "Stackhaus", "Verdant"];

export const stats = [
  { value: 4200, suffix: "+", label: "Teams automating daily" },
  { value: 18, suffix: "M", label: "Tasks completed by agents" },
  { value: 99.4, suffix: "%", label: "Run success rate", decimals: 1 },
  { value: 320, suffix: "+", label: "Native integrations" },
];

export const features = [
  { icon: "bot", title: "Autonomous agents", body: "Agents that pick up a task, gather context across your tools, and see it through to done." },
  { icon: "workflow", title: "Visual workflow builder", body: "Describe a process in plain words. Mavri drafts the workflow, you tweak it on a canvas." },
  { icon: "brain", title: "Company knowledge", body: "Grounded in your docs, tickets and data, so every answer and action fits how you work." },
  { icon: "plug", title: "320+ integrations", body: "Slack, Notion, HubSpot, Linear, Gmail, Postgres and more, connected in two clicks." },
  { icon: "shield", title: "Guardrails & approvals", body: "Set limits per action. Anything sensitive waits for a human before it runs." },
  { icon: "chart", title: "Live analytics", body: "See hours saved, run health and cost per workflow, updated in real time." },
];

export const steps = [
  { n: "01", title: "Connect your stack", body: "Link the tools your team already uses. Mavri indexes context securely and never trains on your data." },
  { n: "02", title: "Describe the outcome", body: "Write what you want done like you would brief a teammate. Mavri turns it into a reviewable workflow." },
  { n: "03", title: "Let agents run", body: "Agents execute around the clock, escalate edge cases, and report every step back to you." },
];

export const plans = {
  personal: {
    tag: "Personal",
    title: "Free forever.",
    blurb: "For individuals automating their own work",
    cta: "Start building free",
    points: ["Visual workflow builder", "100 agent runs per day", "10 integrations", "Community support", "7-day run history"],
  },
  teams: {
    tag: "Teams",
    monthly: 29,
    annual: 24,
    blurb: "For 2–50 people moving fast together",
    cta: "Start 14-day trial",
    points: ["Everything in Personal, no limits", "Unlimited agent runs", "All 320+ integrations", "Shared knowledge base", "Approvals & audit log"],
  },
  enterprise: {
    tag: "Enterprise",
    title: "Custom",
    blurb: "For 50+ people with security & compliance needs",
    cta: "Talk to sales",
    note: "Avg. response time: 2 business hours",
  },
};

export const faqs = [
  {
    q: "How is Mavri AI different from other automation tools?",
    a: "Classic automation tools follow fixed if-this-then-that rules. Mavri agents understand the task, pull context from your tools, handle exceptions and ask for approval when needed, so you automate whole processes rather than single triggers.",
  },
  { q: "Do you train on my data?", a: "No. Your data is only used to run your workflows. It is encrypted in transit and at rest, and never used to train any model." },
  { q: "Can I migrate my existing workflows?", a: "Yes. Import from popular automation tools in one click, or paste a description and Mavri rebuilds the workflow for you." },
  { q: "Which tools and models are supported?", a: "Over 320 native integrations plus any REST API or webhook. You can choose the underlying model per workflow, or let Mavri pick." },
  { q: "Is there a human-in-the-loop mode?", a: "Every action can require approval. Start in draft mode, review what agents propose, then let trusted workflows run on their own." },
  { q: "Can I self-host?", a: "Enterprise plans can run Mavri inside your own cloud account with single sign-on, data residency and a dedicated engineer." },
];

export const footer = [
  { title: "Product", links: [["Pricing", "#pricing"], ["FAQ", "#faq"], ["Use cases", "#solutions"]] },
  { title: "Resources", links: [["Docs", "#top"], ["Templates", "#top"], ["Support", "#top"]] },
  { title: "Features", links: [["AI agents", "#features"], ["Workflow builder", "#features"], ["Knowledge base", "#features"], ["Integrations", "#features"], ["Guardrails", "#features"]] },
  { title: "Company", links: [["About", "#about"], ["Blog", "#top"], ["Careers", "#top"]] },
];
