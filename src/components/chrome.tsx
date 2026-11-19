"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/lib/site";
import { Button } from "./ui";

export function Logo() {
  return (
    <Link href="/" className="flex items-center" aria-label={`${site.name} home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt={site.name} width={106} height={29} className="h-8 w-auto" />
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <div className="bg-pop px-5 py-2.5 text-center text-sm text-ink">
        <Link href="/blog" className="underline-offset-4 hover:underline">
          {site.announcement} →
        </Link>
      </div>
      <header
        className={`sticky top-0 z-40 border-b border-dashed transition-colors duration-300 ${
          scrolled ? "border-line bg-paper/90 backdrop-blur" : "border-transparent bg-paper"
        }`}
      >
        <div className="shell flex h-18 items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Main">
            {site.nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`group relative font-mono text-xs uppercase tracking-[0.18em] ${
                  pathname.startsWith(n.href) ? "text-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                {n.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-300 ${
                    pathname.startsWith(n.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Button href="/contact">Request demo</Button>
          </div>
          <button
            className="flex size-11 items-center justify-center border border-ink/25 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-dashed border-line lg:hidden"
              aria-label="Mobile"
            >
              <div className="shell flex flex-col py-4">
                {site.nav.map((n) => (
                  <Link key={n.href} href={n.href} className="display border-b border-dashed border-line py-4 text-3xl">
                    {n.label}
                  </Link>
                ))}
                <div className="pt-6">
                  <Button href="/contact">Request demo</Button>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

const footerColumns = [
  {
    title: "Product",
    links: [
      { href: "/product", label: "Product" },
      { href: "/solutions", label: "Solutions" },
      { href: "/integrations", label: "Integrations" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/developers", label: "Developers" },
      { href: "/blog", label: "Blog" },
      { href: "/blog/draft-mode-first", label: "Draft mode first" },
      { href: "/blog/policies-in-plain-language", label: "Plain-language policies" },
      { href: "/blog/measuring-resolution", label: "Measuring resolution" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Get in touch",
    links: [{ href: `mailto:${site.email}`, label: site.email }],
  },
];

export function Footer() {
  return (
    <footer className="mt-10">
      <div className="shell grid gap-12 pb-24 pt-16 lg:grid-cols-[1fr_3fr]">
        <Link href="/" aria-label={`${site.name} home`} className="h-fit w-fit">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt={site.name} width={106} height={29} className="h-8 w-auto" />
        </Link>
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="text-ink">{col.title}</p>
              <ul className="mt-6 space-y-4">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="whitespace-nowrap text-ink-soft transition-colors duration-200 hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/70 py-8 text-sm text-ink-soft">
          <span>{site.tagline}</span>
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
