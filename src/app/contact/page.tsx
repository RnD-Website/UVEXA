import { ArrowUpRight, Mail } from "lucide-react";
import { ContactWizard } from "@/components/contact-form";
import { Faq } from "@/components/home";
import { CenterIntro, SectionHead } from "@/components/pages";
import { Reveal } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata = { title: "Contact" };

const steps = [
  { title: "We reply within one working day", body: "A person reads your note and writes back with a time." },
  { title: "You share a handful of typical requests", body: "Five or six real threads from your inbox are enough." },
  { title: "We show an agent handling them, live", body: "A 30-minute call, using your examples and your rules." },
];

export default function Contact() {
  return (
    <>
      <CenterIntro label="Contact" title="Tell us about / your *inbox.*" lede="Send a few details and we will set up a 30-minute demo using examples from your own requests." />

      <section className="shell mt-14">
        <Reveal>
          <ContactWizard />
        </Reveal>
      </section>

      <section className="shell mt-28">
        <SectionHead label="What happens next" title="From this form to a live demo." />
        <div className="mt-12 grid border-l border-dashed border-line md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={0.08 * i}>
              <div className="group h-full border-r border-dashed border-line p-7 transition-colors duration-300 hover:bg-white">
                <p className="display text-6xl text-ink/10 transition-colors duration-500 group-hover:text-[#ff4d00]" aria-hidden>
                  0{i + 1}
                </p>
                <h3 className="display mt-8 text-2xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <a href={`mailto:${site.email}`} className="group mt-6 flex flex-wrap items-center justify-between gap-4 bg-white p-7 transition-colors duration-300 hover:bg-ink hover:text-paper sm:p-8">
            <span className="flex items-center gap-5">
              <span className="flex size-12 shrink-0 items-center justify-center bg-paper text-ink">
                <Mail className="size-5" strokeWidth={1.75} />
              </span>
              <span>
                <span className="label block transition-colors duration-300 group-hover:text-paper/60">Prefer email?</span>
                <span className="display mt-1 block text-2xl">{site.email}</span>
              </span>
            </span>
            <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ff4d00]" />
          </a>
        </Reveal>
      </section>

      <section className="shell mt-28 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <SectionHead label="Questions" title="Asked before every demo." />
        <Reveal delay={0.1}>
          <Faq />
        </Reveal>
      </section>
    </>
  );
}
