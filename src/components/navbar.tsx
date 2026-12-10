"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Button, Logo } from "./primitives";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      // The section whose top most recently passed under the navbar wins,
      // whatever order the links are listed in.
      let cur = "";
      let best = -Infinity;
      for (const n of site.nav) {
        const el = document.querySelector(n.href);
        const top = el?.getBoundingClientRect().top ?? Infinity;
        if (top < 160 && top > best) {
          best = top;
          cur = n.href;
        }
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className={`frame border-b transition-shadow duration-300 ${scrolled ? "border-line shadow-[0_8px_30px_-18px_rgba(17,17,17,0.25)]" : "border-line"}`}>
        <div className="flex h-[72px] items-center justify-between px-5 sm:px-8 lg:px-[88px]">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {site.nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`relative px-4 py-1.5 text-[13px] transition-colors duration-200 ${active === n.href ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            <Button href="#pricing" size="sm">Start building free</Button>
          </div>
          <button
            className="flex size-10 items-center justify-center border border-line md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              className="overflow-hidden border-t border-line md:hidden"
              aria-label="Mobile"
            >
              <div className="flex flex-col px-5 pb-6">
                {site.nav.map((n) => (
                  <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="serif border-b border-line py-4 text-3xl">
                    {n.label}
                  </a>
                ))}
                <div className="pt-6">
                  <Button href="#pricing">Start building free</Button>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
