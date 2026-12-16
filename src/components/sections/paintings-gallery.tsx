"use client";

import { useRef, useState } from "react";
import { Reveal, SplitText } from "@/components/ui/reveal";
import { FrameTag, TiltFrame } from "@/components/ui/tilt-frame";
import type { Artwork } from "@/data/content";
import { PaintingArtwork } from "./painting-artwork";
import { Lightbox } from "./lightbox";

function ArtworkCard({
  artwork,
  index,
  onOpen,
}: {
  artwork: Artwork;
  index: number;
  onOpen: () => void;
}) {
  const [imageAspectRatio, setImageAspectRatio] = useState(4 / 3);

  return (
    <button
      type="button"
      onClick={onOpen}
      data-cursor="Enlarge"
      className="group block w-fit shrink-0 snap-start text-left"
      aria-label={`Open ${artwork.title}, ${artwork.year}`}
    >
      <TiltFrame max={3} topLeft={<FrameTag>{artwork.year}</FrameTag>} bottomRight={<FrameTag>{String(index + 1).padStart(2, "0")}</FrameTag>}>
        <div
          className="h-[min(38vh,420px)] bg-ink-900"
          style={{ width: `calc(min(38vh, 420px) * ${imageAspectRatio})` }}
        >
          <PaintingArtwork
            artwork={artwork}
            onDimensions={(width, height) => {
              if (width > 0 && height > 0) setImageAspectRatio(width / height);
            }}
          />
        </div>
      </TiltFrame>
      <div className="mt-4">
        <p className="font-serif text-xl text-bone-100 transition-colors group-hover:text-bone-50">{artwork.title}</p>
      </div>
    </button>
  );
}

function ArtworkYear({
  year,
  artworks,
  allArtworks,
  onOpen,
}: {
  year: string;
  artworks: Artwork[];
  allArtworks: Artwork[];
  onOpen: (index: number) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: -1 | 1) => {
    const container = scrollRef.current;
    if (!container) return;
    container.scrollBy({
      left: direction * Math.max(container.clientWidth * 0.8, 280),
      behavior: "smooth",
    });
  };

  return (
    <section aria-labelledby={`artwork-year-${year}`}>
      <Reveal className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
        <h3 id={`artwork-year-${year}`} className="eyebrow text-sm text-bone-100">
          {year}
        </h3>
        <div className="flex items-center gap-4">
          <p className="eyebrow hidden text-[9px] text-ash-500 sm:block">Browse artworks</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label={`Show previous artworks from ${year}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-bone-100 transition-colors hover:bg-bone-100 hover:text-ink-950"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                <path d="M19 12H5m0 0 7 7m-7-7 7-7" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label={`Show next artworks from ${year}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-bone-100 transition-colors hover:bg-bone-100 hover:text-ink-950"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                <path d="M5 12h14m0 0-7-7m7 7-7 7" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        </div>
      </Reveal>
      <div
        ref={scrollRef}
        className="gutter mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 [scrollbar-width:thin] md:gap-8"
        aria-label={`Artwork from ${year}`}
      >
        {artworks.map((artwork) => {
          const index = allArtworks.indexOf(artwork);

          return (
            <Reveal key={artwork.id} className="w-fit shrink-0 snap-start">
              <ArtworkCard artwork={artwork} index={index} onOpen={() => onOpen(index)} />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function PaintingsGallery({ artworks }: { artworks: Artwork[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const groupedArtworks = artworks.reduce<Record<string, Artwork[]>>((groups, artwork) => {
    (groups[artwork.year] ??= []).push(artwork);
    return groups;
  }, {});
  const years = Object.keys(groupedArtworks).sort((a, b) => Number(b) - Number(a));

  return (
    <section id="work" className="relative bg-ink-900 py-28 md:py-40">
      <header className="gutter">
        <Reveal>
          <p className="eyebrow mb-5 text-ash-400">(01) — Work</p>
        </Reveal>
        <SplitText
          as="h2"
          text="Artwork"
          className="font-serif text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1.02] tracking-[-0.02em] text-bone-50"
        />
        <p className="eyebrow mt-5 text-[9px] text-ash-400">{artworks.length} works</p>
      </header>

      <div className="gutter mt-16 space-y-20 md:mt-24 md:space-y-28">
        {years.map((year) => (
          <ArtworkYear
            key={year}
            year={year}
            artworks={groupedArtworks[year]}
            allArtworks={artworks}
            onOpen={setOpen}
          />
        ))}
      </div>

      <Lightbox artworks={artworks} index={open} onClose={() => setOpen(null)} onIndexChange={setOpen} />
    </section>
  );
}
