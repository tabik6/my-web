export type Metric = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

export type Artwork = {
  id: string;
  title: string;
  year: string;
  image: string;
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
  description: `Rodlyta Ittabi' Ulya — Painter based in ${location.region}, ${location.country}.`,
  url: "https://my-web-livid-iota.vercel.app",
  heroTitle: ["Weather,", "Held"],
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
  email: "roditaittabi@gmail.com",
  socials: [
    { label: "Instagram", handle: "@tabix_x", href: "https://www.instagram.com/tabix_x/" },
  ],
} as const;

export const navLinks = [
  { id: "work", label: "Work", index: "01" },
  { id: "contact", label: "Contact", index: "02" },
] as const;

export const philosophy = {
  eyebrow: "The philosophy of layers",
  quote:
    "Each layer holds the trace of what came before. I scrape, soften and begin again until the surface keeps only what it needs.",
};
