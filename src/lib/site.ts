/* All brand copy lives here. Change the name and text in one place. */

export const site = {
  name: "Uvexa",
  tagline: "AI agents for your operations inbox",
  description:
    "Uvexa reads every request that lands in your operations inbox, works out what it needs, and finishes the job in the tools you already use.",
  announcement: "New: approval flows for agents that touch billing",
  email: "hello@example.com",
  nav: [
    { href: "/product", label: "Product" },
    { href: "/solutions", label: "Solutions" },
    { href: "/integrations", label: "Integrations" },
    { href: "/pricing", label: "Pricing" },
  ],
};

export const customers = ["Harbor & Pine", "Quillstack", "Mossbank", "Tern Labs", "Oddfield", "Cairnway"];

export const stats = [
  { value: "71%", label: "of requests closed without a person" },
  { value: "4 min", label: "median time to resolution" },
  { value: "38", label: "tools connected out of the box" },
];

export const features = [
  {
    kicker: "01 / Read",
    title: "It understands the request, not the keyword",
    body: "Refund, address change, a vendor chasing an invoice. Uvexa reads the whole thread and its attachments, then names what is being asked.",
  },
  {
    kicker: "02 / Decide",
    title: "Your rules, written in plain language",
    body: "Describe a policy the way you would brief a new hire. Agents follow it and cite the rule they used on every action.",
  },
  {
    kicker: "03 / Act",
    title: "The work happens in your own tools",
    body: "Agents update the order, issue the credit and reply to the customer. Anything above your limit waits for a person to approve.",
  },
  {
    kicker: "04 / Show",
    title: "A full record of every step",
    body: "Each request keeps a timeline of what the agent read, decided and changed, so audits take minutes.",
  },
];

export const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "for 14 days",
    blurb: "Try Uvexa on one inbox.",
    cta: "Start free",
    featured: false,
    points: ["1 inbox", "500 requests", "5 connected tools", "Email support"],
  },
  {
    name: "Team",
    price: "$490",
    period: "per month",
    blurb: "For an operations team running daily volume.",
    cta: "Request demo",
    featured: true,
    points: ["5 inboxes", "10,000 requests", "All connected tools", "Approval flows", "Audit timeline"],
  },
  {
    name: "Scale",
    price: "Custom",
    period: "annual",
    blurb: "For several teams and stricter controls.",
    cta: "Talk to us",
    featured: false,
    points: ["Unlimited inboxes", "Volume pricing", "Single sign-on", "Private deployment", "Named engineer"],
  },
];

export const faqs = [
  {
    q: "What counts as a request?",
    a: "One thread that an agent picks up, however many messages it contains. Threads the agent only labels are not counted.",
  },
  {
    q: "Can an agent act without approval?",
    a: "Only inside the limits you set. You choose which actions run on their own and which wait for a person.",
  },
  {
    q: "How long does setup take?",
    a: "Most teams connect an inbox and two tools in an afternoon, then spend a week watching agents in draft mode before turning actions on.",
  },
  {
    q: "Where is our data kept?",
    a: "In the region you choose at signup. Scale plans can run inside your own cloud account.",
  },
];

export const posts = [
  {
    slug: "draft-mode-first",
    title: "Why every agent should start in draft mode",
    date: "2026-10-28",
    tag: "Practice",
    excerpt: "A week of watching an agent propose actions teaches you more than a month of prompt tuning.",
    body: [
      "The fastest way to lose a team's trust in automation is to let it act on day one. The second fastest is to never let it act at all.",
      "Draft mode sits between the two. The agent reads each request and writes down what it would do, and a person either accepts the draft or corrects it. Every correction becomes a rule.",
      "After a week you have two things: a list of rules written from real cases, and a number for how often the agent was right. Turn actions on for the request types where that number is high, and keep the rest in draft.",
    ],
  },
  {
    slug: "policies-in-plain-language",
    title: "Write policies the way you brief a new hire",
    date: "2026-10-09",
    tag: "Product",
    excerpt: "Decision trees break on the second exception. Sentences cope with it.",
    body: [
      "Operations policies usually live in a document that people read once. The moment they are turned into a flowchart, the exceptions fall off the edge.",
      "Uvexa keeps the policy as text. You write that refunds under fifty dollars go through unless the customer has had three this quarter, and the agent applies that sentence and quotes it in the record.",
      "When the policy changes, you edit the sentence. Nothing has to be rebuilt.",
    ],
  },
  {
    slug: "measuring-resolution",
    title: "Resolution rate is the only number that matters",
    date: "2026-09-17",
    tag: "Metrics",
    excerpt: "Deflection counts conversations that ended. Resolution counts problems that went away.",
    body: [
      "A request is resolved when the thing the person asked for has happened and they did not write back about it within a week.",
      "That is a harder number to move than deflection, and it is the one your customers feel. We report it per request type so you can see where agents help and where they do not yet.",
      "If a tool cannot show you this number, ask what it is counting instead.",
    ],
  },
];
