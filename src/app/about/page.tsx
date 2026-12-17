import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: `About the Practice — ${site.name}`,
};

export default function AboutPage() {
  return (
    <article className="bg-ink-950 px-6 pb-28 pt-36 md:px-12 md:pb-40 md:pt-48">
      <header className="mx-auto max-w-5xl">
        <Reveal>
          <h1 className="font-serif text-[clamp(2.8rem,7vw,6rem)] leading-[1.02] tracking-[-0.03em] text-bone-50">
            About the Practice
          </h1>
        </Reveal>
        <div className="mt-16 grid gap-8 border-t border-line pt-10 text-base leading-relaxed text-ash-300 md:mt-20 md:grid-cols-2 md:gap-12 md:text-lg">
          <Reveal>
            <p>
              Sky, horizon, distance and depth offer a point of departure. From
              there, forms may remain recognisable, turn dramatic, or dissolve
              until only atmosphere is left.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              Representation and abstraction are neither opposing camps nor a
              straight path from one to the other. Both remain open choices,
              guided by what each work needs. Reality is a spark, not a
              boundary.
            </p>
          </Reveal>
        </div>
      </header>

      <div className="mx-auto mt-28 max-w-5xl space-y-24 md:mt-40 md:space-y-32">
        <section className="grid gap-8 border-t border-line pt-10 md:grid-cols-[1fr_2fr] md:gap-12">
          <Reveal>
            <h2 className="font-serif text-3xl text-bone-50 md:text-4xl">Process</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-3xl text-base leading-relaxed text-ash-300 md:text-lg">
              The process is intuitive and non-linear. It may begin with
              something seen, a certain mood, or simply strokes and blocks of
              colour with no image in mind. Direction may change, and the
              unexpected can become a discovery. Forms are added, reduced and
              reworked until stroke, colour and space feel unified.
            </p>
          </Reveal>
        </section>

        <section className="grid gap-8 border-t border-line pt-10 md:grid-cols-[1fr_2fr] md:gap-12">
          <Reveal>
            <h2 className="font-serif text-3xl text-bone-50 md:text-4xl">
              Gesture and Movement
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-3xl text-base leading-relaxed text-ash-300 md:text-lg">
              Each stroke builds the landscape while carrying a movement of its
              own. Some movements flow and play freely; others pursue precision,
              a stroke intended to land exactly where it belongs. They may be
              slow or swift, calm or turbulent. Yet energy is not the only way
              in. Visual beauty alone is reason enough to begin painting.
            </p>
          </Reveal>
        </section>
      </div>

      <Reveal className="mx-auto mt-28 max-w-5xl border-t border-line pt-10 md:mt-40">
        <p className="max-w-4xl font-serif text-[clamp(1.6rem,3.5vw,2.7rem)] leading-[1.3] text-bone-50">
          There is no single style to repeat. Continuity lies in ways of seeing
          and choosing, and in asking how far a landscape can be transformed.
          Landscape is the current focus, not a permanent fence.
        </p>
      </Reveal>
    </article>
  );
}
