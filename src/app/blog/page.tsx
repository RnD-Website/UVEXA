import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FeatureArt } from "@/components/home";
import { CenterIntro } from "@/components/pages";
import { CallToAction, Reveal } from "@/components/ui";
import { coverIndex, formatDate, readTime } from "@/lib/blog";
import { posts } from "@/lib/site";

export const metadata = { title: "Blog" };

function Cover({ slug, className = "" }: { slug: string; className?: string }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-paper-2/50 [--art-bg:#f1ece2] ${className}`}>
      <div
        className="absolute inset-0 bg-[radial-gradient(circle,var(--line)_1.3px,transparent_1.5px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black)]"
        aria-hidden
      />
      <div className="relative aspect-square h-[72%] transition-transform duration-700 group-hover:scale-110">
        <FeatureArt index={coverIndex(slug)} />
      </div>
    </div>
  );
}

export default function Blog() {
  const [lead, ...rest] = posts;
  return (
    <>
      <CenterIntro label="Blog" title="Notes on running / *operations* with agents." lede="Sample articles to show the layout. Replace them with your own writing." />

      <section className="shell mt-14">
        <Reveal>
          <Link href={`/blog/${lead.slug}`} className="group grid bg-white lg:grid-cols-[1.1fr_1fr]">
            <Cover slug={lead.slug} className="min-h-72 lg:min-h-[28rem]" />
            <div className="flex flex-col justify-between gap-12 p-8 sm:p-12">
              <div className="flex items-center justify-between gap-4">
                <span className="bg-[#ff4d00] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white">Latest</span>
                <span className="label">
                  {lead.tag} · {formatDate(lead.date)}
                </span>
              </div>
              <div>
                <h2 className="display text-4xl transition-colors duration-300 group-hover:text-accent sm:text-5xl">{lead.title}</h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">{lead.excerpt}</p>
              </div>
              <div className="flex items-center justify-between border-t border-dashed border-line pt-6">
                <span className="label">{readTime(lead)}</span>
                <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em]">
                  Read article
                  <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ff4d00]" />
                </span>
              </div>
            </div>
          </Link>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={0.08 * i}>
              <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col bg-white">
                <Cover slug={p.slug} className="h-64" />
                <div className="flex flex-1 flex-col p-8 sm:p-10">
                  <span className="label">
                    {p.tag} · {formatDate(p.date)}
                  </span>
                  <h2 className="display mt-5 text-3xl transition-colors duration-300 group-hover:text-accent">{p.title}</h2>
                  <p className="mt-4 flex-1 leading-relaxed text-ink-soft">{p.excerpt}</p>
                  <div className="mt-8 flex items-center justify-between border-t border-dashed border-line pt-6">
                    <span className="label">{readTime(p)}</span>
                    <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ff4d00]" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CallToAction />
    </>
  );
}
