import { footer, site } from "@/lib/site";
import { Logo, Rails, Rosette, SectionTag } from "./primitives";

function Social({ label, d }: { label: string; d: string }) {
  return (
    <a href="#top" aria-label={label} className="flex size-8 items-center justify-center border border-line-dark text-white/55 transition-colors hover:border-white hover:text-white">
      <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden><path d={d} /></svg>
    </a>
  );
}

const socials = [
  { label: "X", d: "M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L1.8 3h6.4l4.4 5.9L17.7 3Zm-1.1 16.2h1.7L7.5 4.7H5.7l10.9 14.5Z" },
  { label: "LinkedIn", d: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z" },
  { label: "GitHub", d: "M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" },
  { label: "YouTube", d: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l5.8 3-5.8 3Z" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <Rails dark />
      <div className="relative border-line-dark lg:mx-14 lg:border-x">
        <SectionTag dark>11 / Footer</SectionTag>
        <div className="pointer-events-none absolute left-8 top-20 hidden text-line-dark lg:block" aria-hidden>
          <Rosette className="size-36" />
        </div>
        <div className="relative grid gap-12 px-6 pb-14 pt-16 sm:px-12 md:grid-cols-[1.3fr_1fr_1fr_1fr] lg:pl-56">
          <div>
            <Logo dark />
            <p className="mt-6 max-w-[240px] text-[13px] leading-relaxed text-white/50">The AI-native automation platform for teams that ship more than they meet.</p>
            <div className="mt-6 flex gap-2">
              {socials.map((s) => <Social key={s.label} {...s} />)}
            </div>
          </div>
          {footer.map((col) => (
            <div key={col.title} className="border-line-dark md:border-l md:pl-6">
              <p className="text-[13px] text-white">{col.title}</p>
              <ul className="mt-5 space-y-3.5">
                {col.links.map((l) => (
                  <li key={l}><a href="#top" className="text-[13px] text-white/45 transition-colors hover:text-white">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-line-dark px-6 py-6 text-[12px] text-white/40 sm:px-12">
          <span>© 2026 {site.name}. All rights reserved.</span>
          <span className="flex gap-5"><a href="#top" className="hover:text-white">Privacy</a><a href="#top" className="hover:text-white">Terms</a><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></span>
        </div>
        <p className="select-none whitespace-nowrap px-4 pb-6 text-center text-[13vw] font-light leading-none tracking-[0.35em] text-white/[0.07] [text-indent:0.35em] lg:text-[150px]" aria-hidden>
          MAVRI&nbsp;AI
        </p>
      </div>
    </footer>
  );
}
