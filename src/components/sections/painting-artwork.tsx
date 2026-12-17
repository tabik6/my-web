import Image from "next/image";
import type { Artwork } from "@/data/content";

export function PaintingArtwork({
  artwork,
  className,
  color = false,
  onDimensions,
}: {
  artwork: Artwork;
  className?: string;
  color?: boolean;
  onDimensions?: (width: number, height: number) => void;
}) {
  return (
    <div className={`relative h-full w-full ${className ?? ""}`}>
      <Image
        src={artwork.image}
        alt={artwork.year ? `${artwork.title}, ${artwork.year}` : artwork.title}
        fill
        sizes="(min-width: 768px) 30vw, 80vw"
        onLoad={(event) => {
          onDimensions?.(event.currentTarget.naturalWidth, event.currentTarget.naturalHeight);
        }}
        className={`object-contain transition-[filter] duration-700 ease-out ${
          color
            ? "grayscale-0 contrast-100"
            : "grayscale contrast-[1.04] group-hover:grayscale-0 group-hover:contrast-100"
        }`}
      />
    </div>
  );
}
