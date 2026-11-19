import Link from "next/link";
import { ArrowUpRight, Check, FileClock, KeyRound, SlidersHorizontal } from "lucide-react";
import { CenterIntro, IntegrationGrid, IntegrationHub, PermissionCard, SectionHead } from "@/components/pages";
import { Button, CallToAction, Reveal } from "@/components/ui";

export const metadata = { title: "Integrations" };

const steps = [
  { icon: KeyRound, title: "Connect", body: "Sign in to the tool and approve access. Most teams connect an inbox and two tools in an afternoon." },
  { icon: SlidersHorizontal, title: "Choose what it can touch", body: "Pick the actions the agent may take in each tool, and the limit for each one." },
  { icon: FileClock, title: "Start in draft mode", body: "Watch the agent propose changes before it is allowed to make any." },
];

export default function Integrations() {
  return (
    <>
      <CenterIntro
        label="Integrations"
        title="It works in the tools / you *already* use."
        lede="The agent reads from your inbox and acts in your own systems. Nothing new for your team to log in to."
      >
        <Button href="/contact">Request demo</Button>
        <Button href="/developers" variant="ghost">
          Build your own
        </Button>
      </CenterIntro>

      <section className="shell mt-14">
        <Reveal delay={0.2}>
          <IntegrationHub />
        </Reveal>
      </section>

      <section className="shell mt-28">
        <div className="grid border-l border-dashed border-line sm:grid-cols-3">
          {[
            { value: "14", label: "kinds of tool covered" },
            { value: "5", label: "categories, from inbox to helpdesk" },
            { value: "0", label: "new logins for your team" },
          ].map((f, i) => (
            <Reveal key={f.label} delay={0.06 * i}>
              <div className="h-full border-r border-dashed border-line p-7">
                <p className="display text-6xl sm:text-7xl">{f.value}</p>
                <p className="mt-3 text-ink-soft">{f.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-28">
        <SectionHead label="What it connects to" title="Every kind of tool a request passes through." lede="Tool types shown here are placeholders. Replace them with the systems you support." />
        <Reveal delay={0.1} className="mt-12">
          <IntegrationGrid />
        </Reveal>
      </section>

      <section className="shell mt-28 grid items-center gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <Reveal>
          <p className="label">Permissions</p>
          <h2 className="display mt-5 text-4xl sm:text-5xl">Connected does not mean in control.</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            For every tool you choose which actions the agent takes on its own, where the limit sits, and which ones wait for a person. Try the switches.
          </p>
          <ul className="mt-8 max-w-md border-t border-dashed border-line">
            {["Set a limit per action, not per tool", "Change it at any time", "Every action is recorded with the rule it used"].map((pt) => (
              <li key={pt} className="flex items-center gap-3 border-b border-dashed border-line py-3.5">
                <Check className="size-4 shrink-0 text-[#ff4d00]" strokeWidth={3} />
                {pt}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <PermissionCard />
        </Reveal>
      </section>

      <section className="shell mt-28">
        <SectionHead label="Connecting a tool" title="Three steps, no project plan." />
        <div className="mt-12 grid border-l border-dashed border-line md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={0.08 * i}>
              <div className="group h-full border-r border-dashed border-line p-7 transition-colors duration-300 hover:bg-white">
                <p className="label transition-colors duration-300 group-hover:text-accent">Step 0{i + 1}</p>
                <span className="mt-10 flex size-14 items-center justify-center bg-white text-ink transition-colors duration-300 group-hover:bg-[#ff4d00] group-hover:text-white">
                  <s.icon className="size-6" strokeWidth={1.5} />
                </span>
                <h3 className="display mt-8 text-3xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-28">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { href: "/contact", label: "Missing a tool?", title: "Tell us what you use", body: "Send us the system and the requests that pass through it." },
              { href: "/developers", label: "For developers", title: "Connect it yourself", body: "Give the agent a new tool with the API and webhooks." },
            ].map((c) => (
              <Link key={c.href} href={c.href} className="group flex flex-col bg-white p-8 transition-colors duration-300 hover:bg-ink hover:text-paper sm:p-10">
                <span className="flex items-center justify-between">
                  <span className="label transition-colors duration-300 group-hover:text-paper/60">{c.label}</span>
                  <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ff4d00]" />
                </span>
                <span className="display mt-14 text-3xl sm:text-4xl">{c.title}</span>
                <span className="mt-3 leading-relaxed text-ink-soft transition-colors duration-300 group-hover:text-paper/70">{c.body}</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <CallToAction />
    </>
  );
}
