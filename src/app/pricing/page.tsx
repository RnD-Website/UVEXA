import { Faq } from "@/components/home";
import { PlanComparison, PlanIncludes, PricingPlans } from "@/components/pricing";
import { CallToAction, Reveal } from "@/components/ui";

export const metadata = { title: "Pricing" };

export default function Pricing() {
  return (
    <>
      <PricingPlans />
      <PlanComparison />
      <PlanIncludes />
      <section className="shell mt-28 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <p className="label">Questions</p>
          <h2 className="display mt-5 text-4xl sm:text-5xl">Before you choose a plan.</h2>
        </Reveal>
        <Faq />
      </section>
      <CallToAction />
    </>
  );
}
