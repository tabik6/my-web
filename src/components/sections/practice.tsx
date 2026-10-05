import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Philosophy } from "@/components/sections/philosophy";
import { practice, stats } from "@/data/content";
import { cn } from "@/lib/cn";

export function Practice() {
  return (
    <section id="practice" className="relative gutter py-28 md:py-40">
      <SectionHeading
        index="02"
        eyebrow="Practice"
        title={practice.title}
        aside={
          <p className="max-w-xs text-sm leading-relaxed text-ash-400 md:text-right">
            {practice.designNote}
          </p>
        }
      />

      <div className="mt-14 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <Reveal>
          <p className="max-w-xl text-base leading-relaxed text-ash-300 md:text-lg">{practice.intro}</p>
          <p className="eyebrow mt-12 border-t border-line pt-5 text-[9px] text-ash-500">Materials &amp; gestures</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {practice.materials.map((material) => (
              <li key={material} className="border border-line-strong px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ash-300">
                {material}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.12}>
          <ul className="border-t border-line">
            {practice.offerings.map((offering, i) => (
              <li key={offering.name} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-5 sm:grid-cols-[3rem_1fr_auto] sm:items-baseline sm:gap-5">
                <span className="font-mono text-[10px] text-ash-500">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-2xl text-bone-100 sm:text-3xl">{offering.name}</span>
                <span className="col-start-2 text-xs text-ash-400 sm:col-start-3 sm:text-right">{offering.detail}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <dl className="mt-20 grid grid-cols-2 gap-y-12 border-t border-line pt-12 md:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className={cn("md:px-6", i > 0 && "md:border-l md:border-line")}>
            <dt className="eyebrow text-[9px] text-ash-500">{stat.label}</dt>
            <dd>
              <CountUp metric={stat} className="mt-3 block font-display text-[clamp(3.5rem,7vw,6rem)] font-light leading-none text-bone-50" />
            </dd>
          </Reveal>
        ))}
      </dl>

      <Philosophy />
    </section>
  );
}
