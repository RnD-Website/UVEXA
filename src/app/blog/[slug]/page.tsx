import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FeatureArt } from "@/components/home";
import { ReadingProgress } from "@/components/pages";
import { CallToAction, Headline, Reveal } from "@/components/ui";
import { coverIndex, formatDate, readTime } from "@/lib/blog";
import { posts, site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return { title: post?.title, description: post?.excerpt };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const others = posts.filter((p) => p.slug !== post.slug);
  const [first, ...restBody] = post.body;
  const meta = [
    { k: "Published", v: formatDate(post.date) },
    { k: "Topic", v: post.tag },
    { k: "Length", v: readTime(post) },
    { k: "Written by", v: `${site.name} team` },
  ];

  return (
    <>
      <ReadingProgress />
      <article>
        <header className="relative isolate pt-16 sm:pt-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(circle,var(--line)_1.3px,transparent_1.5px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,black,transparent_75%)]"
            aria-hidden
          />
          <div className="shell flex flex-col items-center text-center">
            <Link href="/blog" className="label flex items-center gap-2 bg-white px-4 py-2.5 transition-colors duration-300 hover:text-accent">
              <ArrowLeft className="size-3.5" /> All posts
            </Link>
            <p className="label mt-10">
              {post.tag} · {formatDate(post.date)} · {readTime(post)}
            </p>
            <Headline text={post.title} className="mt-6 max-w-4xl text-5xl sm:text-6xl lg:text-7xl" />
            <Reveal delay={0.3}>
              <p className="mt-7 max-w-2xl text-balance text-xl leading-relaxed text-ink-soft sm:text-2xl">{post.excerpt}</p>
            </Reveal>
          </div>
          <Reveal delay={0.4} className="shell mt-14">
            <div className="relative flex h-72 items-center justify-center overflow-hidden bg-white [--art-bg:#fff] sm:h-96">
              <div
                className="absolute inset-0 bg-[radial-gradient(circle,var(--line)_1.3px,transparent_1.5px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,transparent_25%,black)]"
                aria-hidden
              />
              <div className="absolute left-1/2 top-1/2 size-80 -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(255,77,0,0.14),transparent_65%)]" aria-hidden />
              <div className="relative aspect-square h-[78%]">
                <FeatureArt index={coverIndex(post.slug)} />
              </div>
            </div>
          </Reveal>
        </header>

        <div className="shell mt-16 grid gap-12 lg:grid-cols-[14rem_minmax(0,42rem)] lg:justify-center lg:gap-20">
          <aside className="lg:sticky lg:top-32 lg:h-fit">
            <dl className="grid grid-cols-2 gap-x-6 border-t border-dashed border-line lg:grid-cols-1">
              {meta.map((m) => (
                <div key={m.k} className="border-b border-dashed border-line py-4">
                  <dt className="label">{m.k}</dt>
                  <dd className="mt-1.5">{m.v}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div>
            <Reveal>
              <p className="display text-2xl leading-snug sm:text-3xl">{first}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <blockquote className="my-12 border-l-2 border-[#ff4d00] bg-white p-7 sm:p-9">
                <p className="display text-2xl leading-snug sm:text-3xl">{post.excerpt}</p>
                <footer className="label mt-5">The short version</footer>
              </blockquote>
            </Reveal>
            <div className="space-y-7 text-lg leading-[1.8] text-ink/85 sm:text-xl sm:leading-[1.8]">
              {restBody.map((para, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p>{para}</p>
                </Reveal>
              ))}
            </div>
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-line pt-7">
              <Link href="/blog" className="label flex items-center gap-2 transition-colors duration-300 hover:text-accent">
                <ArrowLeft className="size-3.5" /> All posts
              </Link>
              <span className="label">Sample article</span>
            </div>
          </div>
        </div>
      </article>

      <section className="shell mt-28">
        <Reveal>
          <p className="label">Keep reading</p>
          <h2 className="display mt-5 text-4xl sm:text-5xl">More from the blog.</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {others.map((p, i) => (
            <Reveal key={p.slug} delay={0.08 * i}>
              <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col bg-white p-8 transition-colors duration-300 hover:bg-ink hover:text-paper sm:p-10">
                <span className="flex items-center justify-between">
                  <span className="label transition-colors duration-300 group-hover:text-paper/60">
                    {p.tag} · {readTime(p)}
                  </span>
                  <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ff4d00]" />
                </span>
                <span className="display mt-12 text-3xl">{p.title}</span>
                <span className="mt-3 leading-relaxed text-ink-soft transition-colors duration-300 group-hover:text-paper/70">{p.excerpt}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CallToAction />
    </>
  );
}
