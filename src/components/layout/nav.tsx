"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import {
  useAtmosphere,
  useScrollLock,
} from "@/components/providers/atmosphere";
import { navLinks, site } from "@/data/content";
import { cn } from "@/lib/cn";

export function Nav() {
  const { introDone } = useAtmosphere();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useScrollLock(open);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > previous && latest > 240);
    setScrolled(latest > 40);
  });

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[75]"
        initial={{ y: -100 }}
        animate={{ y: !introDone || (hidden && !open) ? -100 : 0 }}
        transition={{
          duration: 0.7,
          ease: [0.16, 1, 0.3, 1],
          delay: introDone && !scrolled ? 0.6 : 0,
        }}
      >
        <div
          className={cn(
            "gutter flex h-[72px] items-center justify-between gap-6 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
            scrolled && !open
              ? "border-line bg-ink-950/70 backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label={`${[site.firstName, site.lastName].filter(Boolean).join(" ")} — home`}
            onClick={() => setOpen(false)}
          >
            <span className="eyebrow text-[10px] font-medium leading-[1.25] tracking-[0.28em] text-bone-50">
              {site.firstName}
              {site.lastName && (
                <>
                  <br />
                  {site.lastName}
                </>
              )}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group eyebrow flex items-start gap-1.5 text-[10px] text-ash-300 transition-colors hover:text-bone-50"
                  >
                    <span className="relative overflow-hidden">
                      <span className="block transition-transform duration-500 ease-out group-hover:-translate-y-full">
                        {link.label}
                      </span>
                      <span
                        aria-hidden
                        className="absolute inset-0 translate-y-full text-bone-50 transition-transform duration-500 ease-out group-hover:translate-y-0"
                      >
                        {link.label}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-ink-900/60 backdrop-blur lg:hidden"
            >
              <span className="sr-only">
                {open ? "Close menu" : "Open menu"}
              </span>
              <span
                aria-hidden
                className={cn(
                  "absolute h-px w-4 bg-bone-100 transition-transform duration-500",
                  open ? "rotate-45" : "-translate-y-[3px]",
                )}
              />
              <span
                aria-hidden
                className={cn(
                  "absolute h-px w-4 bg-bone-100 transition-transform duration-500",
                  open ? "-rotate-45" : "translate-y-[3px]",
                )}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className="fixed inset-0 z-[74] flex flex-col justify-between bg-ink-950 gutter pb-28 pt-28 lg:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile">
              <ul className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <li
                    key={link.href}
                    className="overflow-hidden border-b border-line"
                  >
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "100%" }}
                      transition={{
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                        delay: 0.15 + i * 0.06,
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline gap-4 py-3"
                      >
                        <span className="font-serif text-5xl text-bone-50">
                          {link.label}
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
