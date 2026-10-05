export type Metric = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

export type Painting = {
  id: string;
  catalog: string;
  title: string;
  year: string;
  medium: string;
  dimensions: string;
  status: "Available" | "Private collection" | "On loan" | "Studio archive";
  note: string;
  image: string;
  width: number;
  height: number;
  ratio: number;
};

export type ChronologyItem = {
  period: string;
  title: string;
  place: string;
  kind: "Exhibition" | "Residency" | "Award" | "Commission";
};

const location = {
  region: "Jawa Timur",
  country: "Indonesia",
  latitude: -7.5361,
  longitude: 112.2384,
  timeZone: "Asia/Jakarta",
} as const;

function formatCoordinate(value: number, positive: string, negative: string) {
  const hemisphere = value < 0 ? negative : positive;
  return `${Math.abs(value).toFixed(4)}° ${hemisphere}`;
}

export const site = {
  name: "Rodlyta Ittabi' Ulya",
  firstName: "Rodlyta",
  lastName: "Ittabi' Ulya",
  monogram: "RI",
  role: "Painter",
  tagline: "Thick, weathered monochrome paintings. Cold wax and titanium white dragged across raw linen.",
  description: `Rodlyta Ittabi' Ulya — Painter. Thick, weathered monochrome paintings in oil, cold wax and mineral matter, made in ${location.region}, ${location.country}.`,
  url: "https://my-web-livid-iota.vercel.app",
  heroTitle: ["Weather,", "Held"],
  heroIntro: "Oil, cold wax and raw linen. Surfaces built slowly, then weathered back.",
  heroImage: "/hero/hero1.jpg",
  location: {
    ...location,
    short: "JATIM",
    coords: `${formatCoordinate(location.latitude, "N", "S")} · ${formatCoordinate(location.longitude, "E", "W")}`,
    tzLabel: "WIB",
  },
  availability: {
    open: true,
    label: "Open for commissions — 2027",
  },
  email: "studio@rodlyta.com",
  catalogue: { label: "Catalogue & CV (PDF)", href: "/catalogue.pdf" },
  socials: [
    { label: "Instagram", handle: "@your-instagram", href: "" },
    { label: "LinkedIn", handle: "Add profile URL", href: "" },
  ],
} as const;

export const navLinks = [
  { id: "work", label: "Work", index: "01" },
  { id: "practice", label: "Practice", index: "02" },
  { id: "chronology", label: "Chronology", index: "03" },
  { id: "contact", label: "Contact", index: "04" },
] as const;

export const disciplines = [
  "Oil on Linen",
  "Cold Wax & Impasto",
  "Charcoal Studies",
  "Commissions",
  "Monochrome",
  "Raking Light",
];

export const paintings: Painting[] = [
  {
    id: "the-summit-in-white-lead",
    catalog: "AM-2025-01",
    title: "The Summit in White Lead",
    year: "2025",
    medium: "Oil, cold wax & pumice on linen",
    dimensions: "150 × 110 cm",
    status: "Available",
    note: "Titanium white dragged with a steel spatula at speed; the ridge was carved back with the edge of a palette knife.",
    image: "/paintings/the-summit-in-white-lead.jpg",
    width: 1200,
    height: 1500,
    ratio: 4 / 5,
  },
  {
    id: "frozen-mineral-tundra",
    catalog: "AM-2025-02",
    title: "Frozen Mineral Tundra",
    year: "2025",
    medium: "Cold wax & ground basalt on panel",
    dimensions: "180 × 120 cm",
    status: "Private collection",
    note: "Mixed with ground basalt and left to cure outdoors; the surface cracked overnight.",
    image: "/paintings/frozen-mineral-tundra.jpg",
    width: 1800,
    height: 1200,
    ratio: 3 / 2,
  },
  {
    id: "valley-of-shadows-and-basalt-gale",
    catalog: "AM-2024-07",
    title: "Valley of Shadows & Basalt Gale",
    year: "2024",
    medium: "Bitumen & titanium paste on linen",
    dimensions: "210 × 160 cm",
    status: "On loan",
    note: "Thrown, scraped and raked across drying bitumen with flexible trowels.",
    image: "/paintings/valley-of-shadows-and-basalt-gale.jpg",
    width: 1500,
    height: 1200,
    ratio: 5 / 4,
  },
  {
    id: "merapi-at-first-ash",
    catalog: "AM-2024-03",
    title: "Merapi at First Ash",
    year: "2024",
    medium: "Charcoal & oil on raw linen",
    dimensions: "120 × 150 cm",
    status: "Available",
    note: "Drawn on site at dawn; volcanic ash pressed into the wet ground layer.",
    image: "/paintings/merapi-at-first-ash.jpg",
    width: 1200,
    height: 1500,
    ratio: 4 / 5,
  },
  {
    id: "sediment-no-4",
    catalog: "AM-2023-11",
    title: "Sediment No. 4",
    year: "2023",
    medium: "Impasto, marble dust & cold wax",
    dimensions: "100 × 100 cm",
    status: "Studio archive",
    note: "Twelve layers, each sanded back before the next — a slow archaeology of grey.",
    image: "/paintings/sediment-no-4.jpg",
    width: 1400,
    height: 1400,
    ratio: 1,
  },
  {
    id: "fog-study",
    catalog: "AM-2023-06",
    title: "Fog Study",
    year: "2023",
    medium: "Oil & titanium white on linen",
    dimensions: "90 × 140 cm",
    status: "Private collection",
    note: "A grid dissolving into weather, worked back through several pale grounds.",
    image: "/paintings/fog-study.jpg",
    width: 1800,
    height: 1150,
    ratio: 14 / 9,
  },
  {
    id: "tidal-ledger",
    catalog: "AM-2022-02",
    title: "Tidal Ledger",
    year: "2022",
    medium: "Graphite, oil & sand on board",
    dimensions: "160 × 120 cm",
    status: "Available",
    note: "A record of one week of tides, logged as horizontal scrapes.",
    image: "/paintings/tidal-ledger.jpg",
    width: 1200,
    height: 1600,
    ratio: 3 / 4,
  },
];

export const practice = {
  title: "A surface, built and weathered",
  intro:
    "Oil and cold wax move across raw linen in dragged, scraped and raked layers. Titanium white meets pumice, basalt, bitumen and charcoal; impasto holds the marks of making.",
  materials: ["Cold wax", "Oil", "Titanium white", "Raw linen", "Pumice", "Basalt", "Bitumen", "Charcoal", "Impasto"],
  offerings: [
    { name: "Commissions", detail: "Private works, made in conversation" },
    { name: "Exhibitions", detail: "Solo and group presentations" },
    { name: "Site-specific pieces", detail: "Works shaped for a particular place" },
    { name: "Workshops", detail: "Cold wax, surface and process" },
  ],
  designNote: "Trained in interface design — it taught me restraint.",
} as const;

export const stats: Metric[] = [
  { label: "Paintings finished", value: 126 },
  { label: "Exhibitions", value: 9 },
  { label: "Years painting", value: 8 },
  { label: "Commissions", value: 18, suffix: "+" },
];

export const philosophy = {
  eyebrow: "The philosophy of layers",
  quote:
    "Each layer holds the trace of what came before. I scrape, soften and begin again until the surface keeps only what it needs.",
};

export const chronology: ChronologyItem[] = [
  { period: "2025", title: "“Sediment” — Solo exhibition", place: `${location.region} · ${location.country}`, kind: "Exhibition" },
  { period: "2024", title: "Private commission", place: `${location.region} · ${location.country}`, kind: "Commission" },
  { period: "2023", title: "“Monochrome Weather” — Group exhibition", place: `${location.region} · ${location.country}`, kind: "Exhibition" },
  { period: "2022", title: "Artist residency", place: `${location.region} · ${location.country}`, kind: "Residency" },
];
