import Image from "next/image";
import type { Painting } from "@/data/content";

const blurDataUrl =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 10'%3E%3Crect width='8' height='10' fill='%2313151a'/%3E%3C/svg%3E";

export function PaintingArtwork({
  painting,
  className,
}: {
  painting: Painting & { imageAvailable: boolean };
  className?: string;
}) {
  if (!painting.imageAvailable) {
    return (
      <div
        aria-hidden
        className={`relative flex items-center justify-center overflow-hidden border border-line bg-[radial-gradient(ellipse_at_50%_42%,rgb(255_255_255/0.06),transparent_68%)] ${className ?? ""}`}
      >
        <span className="absolute inset-[8%] border border-white/[0.035]" />
        <span className="absolute left-1/2 top-0 h-full w-px bg-white/[0.025]" />
        <span className="absolute left-0 top-1/2 h-px w-full bg-white/[0.025]" />
        <span className="eyebrow relative px-4 text-center text-[8px] text-ash-500">Artwork image to be added</span>
      </div>
    );
  }

  return (
    <Image
      src={painting.image}
      alt={`${painting.title}, ${painting.year} — ${painting.medium}`}
      width={painting.width}
      height={painting.height}
      sizes="(min-width: 768px) 40vw, 80vw"
      placeholder="blur"
      blurDataURL={blurDataUrl}
      className={`h-full w-full object-contain grayscale contrast-[1.04] ${className ?? ""}`}
    />
  );
}
