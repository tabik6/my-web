import type { Metadata } from "next";
import { PaintingsGallery } from "@/components/sections/paintings-gallery";
import { getArtworks } from "@/data/artworks";

export const metadata: Metadata = {
  title: "Selected Works",
  description: "Explorations of landscape, from the recognisable to the abstract.",
};

export default function WorksPage() {
  return <PaintingsGallery artworks={getArtworks()} />;
}
