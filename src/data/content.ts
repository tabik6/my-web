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

export const site = {
  name: "Rodlyta Ittabi' Ulya",
  firstName: "Rodlyta",
  lastName: "Ittabi' Ulya",
  description: "Paintings that move between the seen and the imagined, between form and atmosphere.",
  url: "https://my-web-livid-iota.vercel.app",
  heroTitle: ["Landscape", "as", "a", "Space", "of", "Possibility"],
  heroImage: "/hero/hero1.jpg",
} as const;

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Selected Works" },
] as const;
