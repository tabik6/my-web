import { extname, join } from "node:path";
import { existsSync, readdirSync } from "node:fs";
import type { Artwork } from "@/data/content";

const artworkDirectory = join(process.cwd(), "public", "hero", "Paintings");
const homeHighlightsDirectory = join(process.cwd(), "public", "home-highlights");
const supportedExtensions = new Set([".avif", ".jpg", ".jpeg", ".png", ".webp"]);
const homeHighlightsLimit = 3;

function titleFromFilename(filename: string) {
  const name = filename.slice(0, -extname(filename).length);
  const match = /(?:^|[-_])((?:19|20)\d{2})[-_](.+)$/i.exec(name);

  if (!match) {
    throw new Error(`Artwork filename must include a year followed by a title: ${filename}`);
  }

  const title = match[2]
    .replace(/[_-]+/g, " ")
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());

  return { year: match[1], title };
}

function detailsFromHighlightFilename(filename: string) {
  const name = filename.slice(0, -extname(filename).length);
  const match = /^((?:19|20)\d{2})[-_ ]+(.+)$/i.exec(name);
  const title = (match?.[2] ?? name)
    .replace(/[_-]+/g, " ")
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());

  return { year: match?.[1] ?? "", title };
}

export function getArtworks(): Artwork[] {
  return readdirSync(artworkDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && supportedExtensions.has(extname(entry.name).toLowerCase()))
    .map(({ name }) => {
      const { year, title } = titleFromFilename(name);

      return {
        id: name,
        year,
        title,
        image: `/hero/Paintings/${encodeURIComponent(name)}`,
      };
    })
    .sort((a, b) => Number(b.year) - Number(a.year) || a.title.localeCompare(b.title, "id", { numeric: true }));
}

export function getHomeHighlights(): Artwork[] {
  const filenames = existsSync(homeHighlightsDirectory)
    ? readdirSync(homeHighlightsDirectory, { withFileTypes: true })
        .filter((entry) => entry.isFile() && supportedExtensions.has(extname(entry.name).toLowerCase()))
        .map((entry) => entry.name)
        .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
        .slice(0, homeHighlightsLimit)
    : [];

  if (filenames.length === 0) {
    return getArtworks().slice(0, homeHighlightsLimit);
  }

  return filenames.map((filename) => ({
    id: `home-${filename}`,
    ...detailsFromHighlightFilename(filename),
    image: `/home-highlights/${encodeURIComponent(filename)}`,
  }));
}
