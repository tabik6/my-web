import { site } from "@/data/content";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink-950 px-6 py-6 md:px-12">
      <p className="eyebrow text-center text-[10px] tracking-[0.18em] text-ash-400">
        © {year} {site.name}
      </p>
    </footer>
  );
}
