"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { PaintingArtwork } from "@/components/sections/painting-artwork";
import { Reveal, SplitText } from "@/components/ui/reveal";
import { FrameTag, LiveDot, TiltFrame } from "@/components/ui/tilt-frame";
import type { Painting } from "@/data/content";
import { useMediaQuery } from "@/lib/hooks";
import { Lightbox } from "./lightbox";

type GalleryPainting = Painting & { imageAvailable: boolean };

const statuses = ["All", "Available", "Private collection", "On loan", "Studio archive"] as const;
type StatusFilter = (typeof statuses)[number];

function PaintingCard({
  painting,
  index,
  onOpen,
}: {
  painting: GalleryPainting;
  index: number;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      data-cursor="Enlarge"
      className="group block w-fit shrink-0 snap-center text-left"
      aria-label={`Open ${painting.title}, ${painting.year}`}
    >
      <TiltFrame
        max={3}
        topLeft={<FrameTag>{painting.catalog}</FrameTag>}
        bottomRight={<FrameTag>{String(index + 1).padStart(2, "0")}</FrameTag>}
      >
        <div className="h-[min(46vh,500px)] max-w-[82vw] bg-ink-900 p-3 md:p-4" style={{ aspectRatio: painting.ratio }}>
          <PaintingArtwork painting={painting} className="h-full w-full" />
        </div>
      </TiltFrame>
      <div className="mt-5 flex max-w-[82vw] items-start justify-between gap-5">
        <div>
          <p className="eyebrow text-[9px] text-ash-500">{painting.year} · {painting.medium}</p>
          <p className="mt-2 font-serif text-xl text-bone-100 transition-colors group-hover:text-bone-50">{painting.title}</p>
        </div>
        <p className="eyebrow flex shrink-0 items-center gap-2 pt-0.5 text-[9px] text-ash-400">
          {painting.status === "Available" && <LiveDot />}
          {painting.status}
        </p>
      </div>
    </button>
  );
}

/**
 * Desktop pins the gallery while vertical scroll carries the works sideways.
 * On touch screens the same track remains natively swipeable.
 */
export function PaintingsGallery({ paintings }: { paintings: GalleryPainting[] }) {
  const desktop = useMediaQuery("(min-width: 768px)");
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [filter, setFilter] = useState<StatusFilter>("All");
  const visiblePaintings = paintings.filter((painting) => filter === "All" || painting.status === filter);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !desktop) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [desktop, filter]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const ghostX = useTransform(scrollYProgress, [0, 1], ["5%", "-35%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setCurrent(Math.min(visiblePaintings.length - 1, Math.round(latest * (visiblePaintings.length - 1))));
  });

  const close = useCallback(() => setOpen(null), []);
  const selectFilter = (nextFilter: StatusFilter) => {
    setFilter(nextFilter);
    setCurrent(0);
    setOpen(null);
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-ink-900"
      style={desktop && distance ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className="relative overflow-hidden md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:pb-12 md:pt-10">
        <motion.p
          aria-hidden
          className="pointer-events-none absolute bottom-[6%] left-0 hidden select-none whitespace-nowrap font-display text-[22vw] font-light italic leading-none text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.05)] md:block"
          style={{ x: ghostX }}
        >
          Repertory · Pigment · Weather
        </motion.p>

        <div className="relative gutter flex flex-col gap-8 pt-28 md:flex-row md:items-end md:justify-between md:pt-0">
          <div>
            <Reveal>
              <p className="eyebrow mb-5 text-ash-400">(01) — Work</p>
            </Reveal>
            <SplitText
              as="h2"
              text="Selected Works (2019—2026)"
              className="font-serif text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1.02] tracking-[-0.02em] text-bone-50"
            />
          </div>
          <Reveal delay={0.15}>
            <p className="eyebrow flex items-center gap-2 text-[9px] text-signal md:whitespace-nowrap">
              <LiveDot /> {visiblePaintings.length} works · {desktop ? "scroll to travel · click to enlarge" : "swipe · tap to enlarge"}
            </p>
          </Reveal>
        </div>

        <div className="gutter relative mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter works by availability">
          {statuses.map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={filter === status}
              onClick={() => selectFilter(status)}
              className={`rounded-full border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors sm:px-4 sm:text-[10px] ${
                filter === status
                  ? "border-bone-100 bg-bone-100 text-ink-950"
                  : "border-line-strong text-ash-300 hover:text-bone-50"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <motion.div
          ref={trackRef}
          className="relative mt-10 flex snap-x snap-mandatory gap-8 overflow-x-auto gutter pb-6 [scrollbar-width:none] md:mt-10 md:w-max md:snap-none md:gap-14 md:overflow-visible md:pb-0"
          style={desktop ? { x } : undefined}
          data-lenis-prevent-horizontal
        >
          {visiblePaintings.map((painting, i) => (
            <PaintingCard key={painting.id} painting={painting} index={i} onOpen={() => setOpen(i)} />
          ))}
          <div aria-hidden className="hidden w-[10vw] shrink-0 md:block" />
        </motion.div>

        <div className="gutter mt-8 hidden items-center gap-6 md:flex">
          <span className="eyebrow tabular-nums text-[10px] text-bone-100">{String(current + 1).padStart(2, "0")}</span>
          <div className="h-px flex-1 bg-line-strong">
            <motion.div className="h-px origin-left bg-bone-100" style={{ scaleX: scrollYProgress }} />
          </div>
          <span className="eyebrow tabular-nums text-[10px] text-ash-500">{String(visiblePaintings.length).padStart(2, "0")}</span>
        </div>
        <div className="h-20 md:hidden" />
      </div>

      <Lightbox
        paintings={visiblePaintings}
        index={open}
        onClose={close}
        onIndexChange={setOpen}
      />
    </section>
  );
}
