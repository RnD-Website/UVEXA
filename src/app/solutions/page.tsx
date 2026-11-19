import { ArrowRight, CircleDollarSign, MapPinned, PackageSearch, ReceiptText, Truck, UserCog, X, Check } from "lucide-react";
import { CenterIntro, SectionHead, SolutionTabs } from "@/components/pages";
import { Button, CallToAction, Reveal } from "@/components/ui";

export const metadata = { title: "Solutions" };

const requestTypes = [
  { icon: CircleDollarSign, title: "Refunds", body: "Finds the charge, checks it against your refund rule and returns the money." },
  { icon: Truck, title: "Delivery changes", body: "Rebooks the courier and tells the customer the new day." },
  { icon: ReceiptText, title: "Invoice questions", body: "Matches the payment to the invoice and sends the receipt." },
  { icon: MapPinned, title: "Address changes", body: "Updates the order and the account, then confirms both." },
  { icon: PackageSearch, title: "Order status", body: "Reads the latest tracking scan and answers in plain words." },
  { icon: UserCog, title: "Credits and exceptions", body: "Writes up the case and sends it to the person who can approve it." },
];

const before = ["Someone reads the whole thread", "They open three tools to find the order", "They check the policy document", "They make the change by hand", "They write the reply and log the ticket"];
const after = ["The agent reads the thread and names the request", "It finds the order, charge and delivery itself", "It applies your policy and quotes the rule", "It makes the change, inside your limits", "It replies and keeps a record of every step"];

export default function Solutions() {
  return (
    <>
      <CenterIntro
        label="Solutions"
        title="Built for the teams / that *run* the inbox."
        lede="Different teams, the same pattern: a request arrives, the answer is already known, and the work is in doing it."
      >
        <Button href="/contact">Request demo</Button>
      </CenterIntro>

      <section className="shell mt-16">
        <SectionHead label="By team" title="Pick the inbox that looks like yours." />
        <Reveal delay={0.1} className="mt-12">
          <SolutionTabs />
        </Reveal>
      </section>

      <section className="shell mt-28">
        <SectionHead label="By request" title="The six requests behind most of the queue." />
        <div className="mt-12 grid border-l border-t border-dashed border-line sm:grid-cols-2 lg:grid-cols-3">
          {requestTypes.map((r, i) => (
            <Reveal key={r.title} delay={0.05 * i}>
              <div className="group h-full border-b border-r border-dashed border-line p-7 transition-colors duration-300 hover:bg-white sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center bg-white text-ink transition-colors duration-300 group-hover:bg-[#ff4d00] group-hover:text-white">
                    <r.icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="label">0{i + 1}</span>
                </div>
                <h3 className="display mt-8 text-2xl">{r.title}</h3>
                <p className="mt-2.5 leading-relaxed text-ink-soft">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-28">
        <SectionHead label="Before and after" title="The same request, two ways." />
        <Reveal delay={0.1} className="mt-12 grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <div className="border border-dashed border-line p-8 sm:p-10">
            <p className="label">By hand</p>
            <ol className="mt-6">
              {before.map((b, i) => (
                <li key={b} className="flex items-center gap-4 border-b border-dashed border-line py-4 text-ink-soft last:border-b-0">
                  <span className="font-mono text-xs text-ink-soft/60">0{i + 1}</span>
                  <span className="flex-1">{b}</span>
                  <X className="size-4 shrink-0 text-ink-soft/40" />
                </li>
              ))}
            </ol>
          </div>
          <div className="hidden items-center lg:flex" aria-hidden>
            <span className="flex size-12 items-center justify-center bg-[#ff4d00] text-white">
              <ArrowRight className="size-5" strokeWidth={2.5} />
            </span>
          </div>
          <div className="bg-white p-8 sm:p-10">
            <p className="label !text-accent">With an agent</p>
            <ol className="mt-6">
              {after.map((a, i) => (
                <li key={a} className="flex items-center gap-4 border-b border-dashed border-line py-4 last:border-b-0">
                  <span className="font-mono text-xs text-[#ff4d00]">0{i + 1}</span>
                  <span className="flex-1">{a}</span>
                  <Check className="size-4 shrink-0 text-[#ff4d00]" strokeWidth={3} />
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      <CallToAction />
    </>
  );
}
