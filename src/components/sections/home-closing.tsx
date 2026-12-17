import { Reveal } from "@/components/ui/reveal";

export function HomeClosing() {
  return (
    <section className="bg-ink-950 px-6 py-24 md:px-12 md:py-32">
      <Reveal className="mx-auto max-w-4xl text-center">
        <p className="font-serif text-[clamp(1.7rem,3.8vw,3rem)] leading-[1.25] tracking-[-0.02em] text-bone-50">
          An ongoing exploration of landscape and visual possibility.
        </p>
      </Reveal>
    </section>
  );
}
