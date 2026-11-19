import { AgentPanel, Faq, FeatureArt, FlowDiagram, HeroBackdrop, HeroScene, LogoGrid, ScrollStatement, Stats } from "@/components/home";
import { Button, CallToAction, Headline, Reveal } from "@/components/ui";
import { features, site, stats } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="relative isolate pt-16 sm:pt-24">
        <HeroBackdrop />
        <div className="shell flex flex-col items-center text-center">
          <Headline text="Operations work, *finished* / before you open it." className="text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem]" />
          <Reveal delay={0.35}>
            <p className="mt-7 max-w-3xl text-balance text-lg leading-relaxed text-ink-soft sm:text-xl">{site.description}</p>
          </Reveal>
          <Reveal delay={0.45} className="mt-9">
            <Button href="/contact">Request demo</Button>
          </Reveal>
        </div>
        <Reveal delay={0.3}>
          <HeroScene>
            <AgentPanel />
          </HeroScene>
        </Reveal>
      </section>

      <LogoGrid />

      <section>
        <ScrollStatement text="Most operations requests are the same forty problems. Uvexa learns your forty and handles them the way your best person would." />
      </section>

      <section className="shell">
        <Reveal>
          <p className="label">How it works</p>
          <h2 className="display mt-5 max-w-3xl text-4xl sm:text-6xl">From an unread message to a finished job.</h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-12 overflow-x-auto border border-dashed border-line bg-paper-2/40 p-4 sm:p-6">
          <div className="min-w-[860px]">
            <FlowDiagram />
          </div>
        </Reveal>
        <Reveal className="mt-28">
          <p className="label">What the agent does</p>
          <h2 className="display mt-5 max-w-3xl text-4xl sm:text-6xl">Four steps, handled from start to finish.</h2>
        </Reveal>
        <div className="mt-12 grid border-l border-dashed border-line sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={0.08 * i}>
              <article className="group flex h-full flex-col border-r border-dashed border-line p-6 transition-colors duration-300 hover:bg-white hover:[--art-bg:#fff]">
                <p className="label transition-colors duration-300 group-hover:text-accent">{f.kicker}</p>
                <div className="mx-auto my-10 aspect-square w-full max-w-[220px] transition-transform duration-500 group-hover:scale-105">
                  <FeatureArt index={i} />
                </div>
                <h3 className="display text-2xl leading-[1.1]">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-28">
        <Reveal>
          <Stats items={stats} />
        </Reveal>
      </section>

      <section className="shell mt-28 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <p className="label">Questions</p>
          <h2 className="display mt-5 text-4xl sm:text-5xl">Asked before every demo.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Faq />
        </Reveal>
      </section>

      <CallToAction />
    </>
  );
}
