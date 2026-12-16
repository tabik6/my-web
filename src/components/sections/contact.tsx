"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { Reveal, EASE_OUT_EXPO } from "@/components/ui/reveal";
import { LiveDot } from "@/components/ui/tilt-frame";
import { site } from "@/data/content";
import { useClock } from "@/lib/hooks";

const year = new Date().getFullYear();

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(site.email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${site.email}`;
        }
      }}
      className="group flex items-center gap-3 text-left"
    >
      <span className="text-[15px] text-bone-100 underline decoration-line-strong underline-offset-[6px] transition-colors group-hover:decoration-bone-100">
        {site.email}
      </span>
      <span className="eyebrow text-[9px] text-ash-500 transition-colors group-hover:text-signal" aria-live="polite">
        {copied ? "Copied ✓" : "Copy"}
      </span>
    </button>
  );
}

export function Contact() {
  const lenis = useLenis();
  const time = useClock(site.location.timeZone);

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-950 pt-28 md:pt-40">
      <div className="gutter">
        <Reveal>
          <p className="eyebrow text-ash-400">(02) — Contact</p>
        </Reveal>

        <div className="mt-12 grid gap-10 border-y border-line py-10 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow mb-4 text-[9px] text-ash-500">Direct channel</p>
            <CopyEmail />
            {site.availability.open && (
              <p className="eyebrow mt-4 flex items-center gap-2 text-[9px] text-signal">
                <LiveDot /> {site.availability.label}
              </p>
            )}
          </Reveal>
          {site.socials.some((social) => social.href) && (
            <Reveal delay={0.08}>
              <p className="eyebrow mb-4 text-[9px] text-ash-500">Instagram</p>
              <ul className="space-y-2">
                {site.socials.filter((social) => social.href).map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${social.label} ${social.handle} (opens in a new tab)`}
                      className="group inline-flex items-center gap-3 text-sm text-ash-400 transition-colors hover:text-bone-50"
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                      </svg>
                      <span>{social.handle}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        <div className="flex flex-col gap-4 py-8 pb-32 md:flex-row md:items-center md:justify-between md:pb-28">
          <p className="eyebrow text-[9px] text-ash-500" suppressHydrationWarning>
            © {year} {site.name} · Painting
          </p>
          <p className="eyebrow text-[9px] text-ash-500">
            Local time · <span className="tabular-nums text-ash-300">{time}</span> {site.location.tzLabel} · {site.location.region}, {site.location.country}
          </p>
          <button
            type="button"
            onClick={() => (lenis ? lenis.scrollTo(0, { duration: 2.2 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
            className="eyebrow text-left text-[9px] text-ash-300 transition-colors hover:text-bone-50"
          >
            Back to top ↑
          </button>
        </div>
      </div>

      {/* Oversized signature */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <motion.p
          className="-mb-[0.18em] whitespace-nowrap text-center font-display text-[16.5vw] font-light leading-none tracking-[-0.02em] text-bone-50/[0.06]"
          initial={{ y: "40%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE_OUT_EXPO }}
        >
          {site.name}
        </motion.p>
      </div>
    </section>
  );
}
