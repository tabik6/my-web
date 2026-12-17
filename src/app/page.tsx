import { Hero } from "@/components/sections/hero";
import { HomeClosing } from "@/components/sections/home-closing";
import { HomeContact } from "@/components/sections/home-contact";
import { HomeHighlights } from "@/components/sections/home-highlights";
import { HomeIntroduction } from "@/components/sections/home-introduction";
import { getHomeHighlights } from "@/data/artworks";

export default function Home() {
  const highlights = getHomeHighlights();

  return (
    <>
      <Hero />
      <HomeIntroduction />
      <HomeHighlights artworks={highlights} />
      <HomeClosing />
      <HomeContact />
    </>
  );
}
