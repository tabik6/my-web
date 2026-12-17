import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/content";

export function HomeContact() {
  return (
    <section
      aria-labelledby="home-contact-heading"
      className="bg-ink-950 px-6 pb-16 md:px-12 md:pb-20"
    >
      <Reveal className="mx-auto max-w-4xl border-t border-line pt-10 text-center md:pt-12">
        <h2 id="home-contact-heading" className="eyebrow text-[10px] text-ash-500">
          Contact
        </h2>
        <a
          href={site.instagram.href}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm text-ash-300 transition-colors hover:text-bone-50"
        >
          Instagram <span>{site.instagram.handle}</span> <span aria-hidden>↗</span>
        </a>
      </Reveal>
    </section>
  );
}
