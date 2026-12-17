import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: `Get in Touch — ${site.name}`,
  description:
    "For enquiries about works, exhibitions or collaborations, please send a message. Questions and conversations about the paintings are also welcome.",
};

export default function ContactPage() {
  return (
    <article className="bg-ink-950 px-6 pb-24 pt-36 md:px-12 md:pb-32 md:pt-48">
      <header className="mx-auto max-w-5xl">
        <Reveal>
          <h1 className="font-serif text-[clamp(2.8rem,7vw,6rem)] leading-[1.02] tracking-[-0.03em] text-bone-50">
            Get in Touch
          </h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ash-300 md:text-lg">
            For enquiries about works, exhibitions or collaborations, please
            send a message. Questions and conversations about the paintings are
            also welcome.
          </p>
        </Reveal>
      </header>

      <div className="mx-auto mt-20 grid max-w-5xl gap-12 border-y border-line py-10 sm:grid-cols-2 md:mt-28">
        <Reveal>
          <p className="eyebrow mb-3 text-[10px] text-ash-500">Instagram</p>
          <a
            href={site.instagram.href}
            target="_blank"
            rel="noreferrer"
            className="font-serif text-2xl text-bone-100 transition-colors hover:text-bone-50"
          >
            {site.instagram.handle} <span aria-hidden>↗</span>
          </a>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="eyebrow mb-3 text-[10px] text-ash-500">Based in</p>
          <p className="font-serif text-2xl text-bone-100">Indonesia</p>
        </Reveal>
      </div>
    </article>
  );
}
