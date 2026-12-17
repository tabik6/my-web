"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useAtmosphere } from "@/components/providers/atmosphere";
import { EASE_OUT_EXPO } from "@/components/ui/reveal";
import { ViewWorksLink } from "@/components/ui/view-works-link";
import { site } from "@/data/content";
import { useFinePointer } from "@/lib/hooks";

// Character offset of each title word, so the letters stagger as one line.
const wordStarts = site.heroTitle.map((_, i) =>
  site.heroTitle.slice(0, i).reduce((sum, word) => sum + word.length, 0),
);

function TitleWord({ word, start, play }: { word: string; start: number; play: boolean }) {
  const isAmpersand = word === "&";
  return (
    <span
      aria-hidden
      className={
        isAmpersand
          ? "mx-[0.12em] inline-block font-serif text-[0.62em] font-normal italic text-ash-300"
          : "inline-block"
      }
    >
      {word.split("").map((char, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "105%", opacity: 0, filter: "blur(14px)" }}
            animate={play ? { y: "0%", opacity: 1, filter: "blur(0px)" } : undefined}
            transition={{ duration: 1.6, ease: EASE_OUT_EXPO, delay: 0.35 + (start + i) * 0.055 }}
          >
            {char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const { introDone, light } = useAtmosphere();
  const fine = useFinePointer();
  const ref = useRef<HTMLElement>(null);

  // Scroll: the text lifts away.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  // Pointer: the light follows the cursor across the painting.
  const px = useMotionValue(50);
  const py = useMotionValue(42);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });
  const beam = useMotionTemplate`radial-gradient(34% 46% at ${sx}% ${sy}%, rgb(255 255 255 / 0.5), rgb(255 255 255 / 0.08) 45%, transparent 75%)`;

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Introduction"
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink-950"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        px.set(((event.clientX - rect.left) / rect.width) * 100);
        py.set(((event.clientY - rect.top) / rect.height) * 100);
      }}
    >
      <div className="absolute inset-0">
        <div className="hero-background-drift absolute -inset-[4%]">
          <Image
            src={site.heroImage}
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover opacity-55 brightness-75 contrast-125 grayscale"
          />
        </div>

        <motion.div
          aria-hidden
          className="absolute inset-0 mix-blend-overlay"
          style={{ background: beam }}
          animate={{ opacity: light && fine ? 1 : 0.35 }}
          transition={{ duration: 0.8 }}
        />
      </div>

      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_40%,transparent_30%,rgb(6_7_9/0.85)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ink-950/90 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent" />

      <motion.div
        className="relative z-10 flex h-full flex-col gutter pt-24 pb-10"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <h1
            aria-label={site.heroTitle.join(" ")}
            className="max-w-[13ch] font-display text-[clamp(3rem,9.5vw,8.5rem)] font-light leading-[0.96] tracking-[0.01em] text-bone-50"
          >
            {site.heroTitle.map((word, w) => (
              <span key={w}>
                <TitleWord word={word} start={wordStarts[w]} play={introDone} />
                {w < site.heroTitle.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-[34rem] text-sm leading-relaxed text-ash-300 md:text-[15px]"
            initial={{ opacity: 0, y: 20 }}
            animate={introDone ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.2, ease: EASE_OUT_EXPO, delay: 1.05 }}
          >
            {site.description}
          </motion.p>

          <motion.div
            className="mt-9"
            initial={{ opacity: 0, y: 16 }}
            animate={introDone ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.2, ease: EASE_OUT_EXPO, delay: 1.25 }}
          >
            <ViewWorksLink />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
