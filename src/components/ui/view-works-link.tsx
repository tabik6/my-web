import Link from "next/link";

export function ViewWorksLink() {
  return (
    <Link
      href="/work"
      className="inline-flex items-center gap-3 rounded-full border border-line-strong px-6 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-bone-100 transition-colors hover:border-bone-100 hover:bg-bone-100 hover:text-ink-950"
    >
      View Works <span aria-hidden>↗</span>
    </Link>
  );
}
