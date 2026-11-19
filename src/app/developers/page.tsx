import { Blocks, FileClock, KeyRound, ScrollText, Terminal, Webhook } from "lucide-react";
import { CenterIntro, CodeTabs, SectionHead, WebhookExplorer } from "@/components/pages";
import { Button, CallToAction, Reveal } from "@/components/ui";

export const metadata = { title: "Developers" };

const building = [
  { icon: Terminal, title: "Requests API", body: "Send a request from any system and read back what the agent decided." },
  { icon: Webhook, title: "Webhooks", body: "Get an event when a request is received, drafted, resolved or waiting for approval." },
  { icon: Blocks, title: "Custom tools", body: "Describe an action in your own system and the agent can take it, inside your limits." },
  { icon: FileClock, title: "Draft mode", body: "Every call can run in draft, so you can test against real requests without changing anything." },
  { icon: KeyRound, title: "Scoped keys", body: "Create a key per service and choose exactly which inboxes and actions it can reach." },
  { icon: ScrollText, title: "Timeline export", body: "Pull the full record of any request: what was read, decided and changed." },
];

export default function Developers() {
  return (
    <>
      <CenterIntro
        label="Developers"
        title="An API for every step / the agent *takes.*"
        lede="Send requests in, add your own tools and listen for what happens. The same agent your operations team uses, from code."
      >
        <Button href="/contact">Request API access</Button>
        <Button href="/integrations" variant="ghost">
          See integrations
        </Button>
      </CenterIntro>

      <section className="shell mt-16">
        <Reveal>
          <CodeTabs />
          <p className="label mt-4">Example request and response. Endpoint and fields are placeholders.</p>
        </Reveal>
      </section>

      <section className="shell mt-28">
        <SectionHead label="What you can build with" title="Six building blocks." />
        <div className="mt-12 grid border-l border-t border-dashed border-line sm:grid-cols-2 lg:grid-cols-3">
          {building.map((b, i) => (
            <Reveal key={b.title} delay={0.05 * i}>
              <div className="group h-full border-b border-r border-dashed border-line p-7 transition-colors duration-300 hover:bg-white sm:p-8">
                <span className="flex size-11 items-center justify-center bg-white text-ink transition-colors duration-300 group-hover:bg-[#ff4d00] group-hover:text-white">
                  <b.icon className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="display mt-8 text-2xl">{b.title}</h3>
                <p className="mt-2.5 leading-relaxed text-ink-soft">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-28">
        <SectionHead
          label="Webhooks"
          title="Know the moment something changes."
          lede="Subscribe to the events you care about and we send a signed payload to your endpoint. Pick an event to see what arrives."
        />
        <Reveal delay={0.1} className="mt-12">
          <WebhookExplorer />
        </Reveal>
        <p className="label mt-4">Event names and payload fields are placeholders.</p>
      </section>

      <CallToAction />
    </>
  );
}
