import { Reveal } from "@/components/ui/reveal";

export function HomeIntroduction() {
  return (
    <section className="bg-ink-950 px-6 py-24 md:px-12 md:py-32">
      <Reveal className="mx-auto max-w-4xl text-center">
        <p className="font-serif text-[clamp(1.7rem,4vw,3.2rem)] leading-[1.25] tracking-[-0.02em] text-bone-50">
          Here,{" "}
          <span className="inline-block text-ash-300 transition-[color,transform] duration-300 hover:-translate-y-1 hover:text-bone-50">
            landscape
          </span>{" "}
          is not a view to be copied. It is a place where{" "}
          <span className="inline-block text-ash-300 transition-[color,transform] duration-300 hover:-translate-y-1 hover:text-bone-50">
            sight
          </span>
          ,{" "}
          <span className="inline-block text-ash-300 transition-[color,transform] duration-300 hover:-translate-y-1 hover:text-bone-50">
            feeling
          </span>{" "}
          and{" "}
          <span className="inline-block text-ash-300 transition-[color,transform] duration-300 hover:-translate-y-1 hover:text-bone-50">
            imagination
          </span>{" "}
          meet.
        </p>
      </Reveal>
    </section>
  );
}
