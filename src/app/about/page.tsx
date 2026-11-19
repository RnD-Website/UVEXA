import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Timeline } from "@/components/about";
import { FeatureArt, ScrollStatement } from "@/components/home";
import { CallToAction, Headline, Reveal } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata = { title: "About" };

const story = [
  `${site.name} started with a simple observation: operations teams spend most of the day on requests they already know how to solve. A refund. A delivery moved to Friday. An invoice that was paid twice. The answer is rarely in doubt. The work is in doing it, in three different tools, forty times a day.`,
  "Most automation asks those teams to turn what they know into a flowchart. The flowchart works until the second exception, and then somebody is back in the inbox doing it by hand.",
  "We took a different route. You describe a policy the way you would brief a new hire, and an agent reads each request, applies that policy and finishes the job in the tools you already use. When the policy changes, you edit a sentence.",
  "This page uses placeholder text. Replace it with your own story.",
];

const values = [
  { n: "01", t: "Show the work", b: "Every action an agent takes is recorded with the rule it followed. If we cannot explain a step, we do not ship it." },
  { n: "02", t: "People set the limits", b: "Automation runs inside boundaries a person wrote. Raising a limit is always a human decision." },
  { n: "03", t: "Measure what customers feel", b: "We report problems resolved, not conversations closed." },
];

const team = [
  { name: "Team member", role: "Chief executive" },
  { name: "Team member", role: "Engineering" },
  { name: "Team member", role: "Product design" },
  { name: "Team member", role: "Customer operations" },
];

const next = [
  { href: "/contact", label: "Talk to us", title: "See it on your own inbox", body: "A 30-minute call where an agent works through real requests from your queue." },
  { href: "/blog", label: "Read", title: "How we think about this", body: "Notes on draft mode, plain-language policies and measuring resolution." },
  { href: "/pricing", label: "Pricing", title: "Pay for requests handled", body: "Every plan includes the full agent. You choose inboxes and volume." },
];

export default function About() {
  return (
    <>
      <section className="relative isolate pb-10 pt-20 sm:pt-28">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(circle,var(--line)_1.3px,transparent_1.5px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,black,transparent_75%)]"
          aria-hidden
        />
        <div className="shell flex flex-col items-center text-center">
          <Reveal>
            <p className="label">About</p>
          </Reveal>
          <Headline text="We build software / that *finishes* the job." className="mt-6 text-5xl sm:text-7xl" />
          <Reveal delay={0.3}>
            <p className="mt-7 max-w-2xl text-balance text-lg leading-relaxed text-ink-soft sm:text-xl">
              Operations teams already know how to solve most of what lands in their inbox. We build the agent that does it for them, and shows its work.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.4} className="shell mt-16">
          <div className="grid bg-white sm:grid-cols-4">
            {["Read", "Decide", "Act", "Show"].map((step, i) => (
              <div key={step} className={`border-dashed border-line p-6 ${i > 0 ? "border-t sm:border-l sm:border-t-0" : ""} [--art-bg:#fff]`}>
                <p className="label">
                  0{i + 1} / {step}
                </p>
                <div className="mx-auto mt-4 aspect-square w-full max-w-[170px]">
                  <FeatureArt index={i} />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="shell mt-24 grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:h-fit">
          <p className="label">Our story</p>
          <h2 className="display mt-5 text-4xl sm:text-5xl">Forty problems, solved the same way every day.</h2>
        </Reveal>
        <div className="space-y-7">
          {story.map((p, i) => (
            <Reveal key={i} delay={0.05 * i}>
              <p className={i === 0 ? "display text-2xl leading-snug sm:text-3xl" : i === story.length - 1 ? "label" : "text-lg leading-relaxed text-ink-soft"}>{p}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <ScrollStatement text="The best operations software is the kind you stop noticing. A request arrives, the right thing happens, and the record is there when you need it." />
      </section>

      <section className="shell">
        <Reveal>
          <p className="label">What we believe</p>
          <h2 className="display mt-5 max-w-3xl text-4xl sm:text-6xl">Three rules we do not bend.</h2>
        </Reveal>
        <div className="mt-12 grid border-l border-dashed border-line md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.n} delay={0.08 * i}>
              <article className="group h-full border-r border-dashed border-line p-7 transition-colors duration-300 hover:bg-white">
                <p className="label transition-colors duration-300 group-hover:text-accent">{v.n}</p>
                <p className="display mt-14 text-7xl text-ink/10 transition-colors duration-500 group-hover:text-[#ff4d00]" aria-hidden>
                  {v.n}
                </p>
                <h3 className="display mt-8 text-3xl">{v.t}</h3>
                <p className="mt-4 leading-relaxed text-ink-soft">{v.b}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-28 grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:h-fit">
          <p className="label">How we work with you</p>
          <h2 className="display mt-5 text-4xl sm:text-5xl">Trust is earned one request type at a time.</h2>
          <p className="mt-6 max-w-sm leading-relaxed text-ink-soft">We never ask a team to switch everything on at once. This is the path most of them take.</p>
        </Reveal>
        <Timeline />
      </section>

      <section className="shell mt-28">
        <Reveal>
          <p className="label">Team</p>
          <h2 className="display mt-5 text-4xl sm:text-6xl">The people behind it.</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={i} delay={0.06 * i}>
              <div className="group">
                <div className="relative flex aspect-[4/5] items-end overflow-hidden bg-white p-4">
                  <div
                    className="absolute inset-0 bg-[radial-gradient(circle,var(--line)_1.3px,transparent_1.5px)] opacity-70 transition-opacity duration-500 [background-size:22px_22px] group-hover:opacity-100"
                    aria-hidden
                  />
                  <span className="absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-paper transition-colors duration-500 group-hover:bg-[#ff4d00]" aria-hidden />
                  <span className="label relative">Photo</span>
                </div>
                <p className="display mt-4 text-2xl">{m.name}</p>
                <p className="label mt-1">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-28">
        <Reveal>
          <p className="label">Where to next</p>
          <h2 className="display mt-5 text-4xl sm:text-6xl">Keep going.</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {next.map((n, i) => (
            <Reveal key={n.href} delay={0.06 * i}>
              <Link href={n.href} className="group flex h-full flex-col bg-white p-8 transition-colors duration-300 hover:bg-ink hover:text-paper">
                <span className="flex items-center justify-between">
                  <span className="label transition-colors duration-300 group-hover:text-paper/60">{n.label}</span>
                  <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ff4d00]" />
                </span>
                <span className="display mt-14 text-3xl">{n.title}</span>
                <span className="mt-3 leading-relaxed text-ink-soft transition-colors duration-300 group-hover:text-paper/70">{n.body}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CallToAction />
    </>
  );
}
