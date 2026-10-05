import { existsSync } from "node:fs";
import { join } from "node:path";
import { Chronology } from "@/components/sections/chronology";
import { Contact } from "@/components/sections/contact";
import { DisciplinesBand } from "@/components/sections/disciplines-band";
import { Hero } from "@/components/sections/hero";
import { PaintingsGallery } from "@/components/sections/paintings-gallery";
import { Practice } from "@/components/sections/practice";
import { paintings, site } from "@/data/content";

export default function Home() {
  const works = paintings.map((painting) => ({
    ...painting,
    imageAvailable: existsSync(join(process.cwd(), "public", ...painting.image.slice(1).split("/"))),
  }));
  const catalogueAvailable = existsSync(join(process.cwd(), "public", ...site.catalogue.href.slice(1).split("/")));

  return (
    <>
      <Hero />
      <DisciplinesBand />
      <PaintingsGallery paintings={works} />
      <Practice />
      <Chronology />
      <Contact catalogueAvailable={catalogueAvailable} />
    </>
  );
}
