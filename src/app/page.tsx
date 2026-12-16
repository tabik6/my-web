import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { PaintingsGallery } from "@/components/sections/paintings-gallery";
import { getArtworks } from "@/data/artworks";

export default function Home() {
  const artworks = getArtworks();

  return (
    <>
      <Hero />
      <PaintingsGallery artworks={artworks} />
      <Contact />
    </>
  );
}
