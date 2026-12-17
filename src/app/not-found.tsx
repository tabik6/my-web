import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center gutter text-center">
      <h1 className="font-display text-[clamp(5rem,20vw,16rem)] font-light leading-none text-bone-50">404</h1>
      <Link
        href="/work"
        className="mt-10 rounded-full border border-line-strong px-6 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-bone-100 transition-colors hover:border-bone-100 hover:bg-bone-100 hover:text-ink-950"
      >
        View Works
      </Link>
    </section>
  );
}
