import { Check, FileClock, Globe, ShieldCheck, UserCheck } from "lucide-react";
import { FeatureArt, FlowDiagram, Stats } from "@/components/home";
import { CenterIntro, SectionHead } from "@/components/pages";
import { Button, CallToAction, Reveal } from "@/components/ui";
import { features, stats } from "@/lib/site";

export const metadata = { title: "Product" };

const details = [
  ["Reads the whole thread and every attachment", "Names what is being asked, in your terms", "Works across email, chat and web forms"],
  ["Policies stay as sentences, not flowcharts", "Quotes the rule it used on every action", "Change the policy by editing the sentence"],
  ["Updates the order, issues the credit, sends the reply", "Runs inside the tools you already use", "Anything above your limit waits for a person"],
  ["One timeline per request", "Shows what was read, decided and changed", "Audits take minutes, not days"],
];

const controls = [
  { icon: FileClock, title: "Draft mode", body: "The agent proposes each action and a person accepts or corrects it. Every correction becomes a rule." },
  { icon: ShieldCheck, title: "Limits you set", body: "Choose which actions run on their own and where the ceiling sits, per request type." },
  { icon: UserCheck, title: "Approval flows", body: "Requests above a limit go to the right person with the case already written up." },
  { icon: Globe, title: "Your data region", body: "Data is kept in the region you choose at signup. Scale plans can run in your own cloud account." },
];

export default function Product() {
  return (
    <>
      <CenterIntro
        label="Product"
        title="One agent for / the *whole* request."
        lede="It reads what came in, decides what your policy says, does the work in your tools and keeps a record of every step."
      >
        <Button href="/contact">Request demo</Button>
        <Button href="/pricing" variant="ghost">
          See pricing
        </Button>
      </CenterIntro>

      <section className="shell mt-14">
        <Reveal className="overflow-x-auto border border-dashed border-line bg-paper-2/40 p-4 sm:p-6">
          <div className="min-w-[860px]">
            <FlowDiagram />
          </div>
        </Reveal>
      </section>

      <section className="shell mt-28">
        <SectionHead label="What it does" title="Four steps, each one built to be checked." />
        <div className="mt-14 space-y-6">
          {features.map((f, i) => (
            <Reveal key={f.title}>
              <article className="grid items-stretch bg-white lg:grid-cols-2">
                <div className={`flex flex-col justify-center p-8 sm:p-12 ${i % 2 ? "lg:order-2" : ""}`}>
                  <p className="label">{f.kicker}</p>
                  <h3 className="display mt-5 text-3xl sm:text-4xl">{f.title}</h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">{f.body}</p>
                  <ul className="mt-8 border-t border-dashed border-line">
                    {details[i].map((d) => (
                      <li key={d} className="flex items-center gap-3 border-b border-dashed border-line py-3.5">
                        <Check className="size-4 shrink-0 text-[#ff4d00]" strokeWidth={3} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className={`relative flex items-center justify-center border-dashed border-line p-10 [--art-bg:#fff] ${
                    i % 2 ? "border-b lg:border-b-0 lg:border-r" : "border-t lg:border-l lg:border-t-0"
                  }`}
                >
                  <div
                    className="absolute inset-0 bg-[radial-gradient(circle,var(--line)_1.3px,transparent_1.5px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,transparent_35%,black)]"
                    aria-hidden
                  />
                  <div className="relative aspect-square w-full max-w-[300px]">
                    <FeatureArt index={i} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-28">
        <SectionHead label="Controls" title="You decide how far it goes." lede="Nothing runs on its own until you say so, and every limit is yours to move." />
        <div className="mt-12 grid border-l border-dashed border-line sm:grid-cols-2 lg:grid-cols-4">
          {controls.map((c, i) => (
            <Reveal key={c.title} delay={0.06 * i}>
              <div className="group h-full border-r border-dashed border-line p-6 transition-colors duration-300 hover:bg-white">
                <span className="flex size-11 items-center justify-center bg-white text-ink transition-colors duration-300 group-hover:bg-[#ff4d00] group-hover:text-white">
                  <c.icon className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="display mt-8 text-2xl">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-28">
        <Reveal>
          <Stats items={stats} />
        </Reveal>
      </section>

      <CallToAction />
    </>
  );
}
