import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { TiltFrame } from "@/components/ui/tilt-frame";
import { ViewWorksLink } from "@/components/ui/view-works-link";
import type { Artwork } from "@/data/content";

function HighlightCard({ artwork }: { artwork: Artwork }) {
  const caption = artwork.year ? `${artwork.title}, ${artwork.year}` : artwork.title;

  return (
    <Reveal>
      <Link
        href="/work"
        aria-label={`View ${caption} in Selected Works`}
        className="group block"
      >
        <TiltFrame max={2}>
          <div className="relative aspect-[4/3] overflow-hidden bg-ink-950">
            <Image
              src={artwork.image}
              alt={artwork.year ? `${artwork.title}, ${artwork.year}` : artwork.title}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
              className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <span
              aria-hidden
              className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-line bg-ink-950/80 text-bone-100 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
            >
              ↗
            </span>
          </div>
        </TiltFrame>
        <p className="mt-4 font-serif text-xl text-bone-100 transition-colors group-hover:text-bone-50">
          {caption}
        </p>
      </Link>
    </Reveal>
  );
}

export function HomeHighlights({ artworks }: { artworks: Artwork[] }) {
  return (
    <section
      aria-labelledby="home-highlights-heading"
      className="bg-ink-900 py-24 md:py-32"
    >
      <div className="gutter">
        <div className="mb-10 flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between md:mb-12">
          <Reveal>
            <h2
              id="home-highlights-heading"
              className="font-serif text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1.02] tracking-[-0.02em] text-bone-50"
            >
              Selected Works
            </h2>
          </Reveal>
          <ViewWorksLink />
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:gap-10">
          {artworks.map((artwork) => (
            <HighlightCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      </div>
    </section>
  );
}
