import Link from "next/link";

/** Compact, visual-led hero. Kept short — the gallery below carries the page. */
export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 pb-10 sm:pt-24 sm:pb-14">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-ink-faint">
        AI visuals for fashion
      </p>
      <h1 className="mt-5 max-w-4xl text-[clamp(2.25rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-ink">
        Campaign imagery and concept work for brands that want to{" "}
        <span className="text-accent-strong">move</span>.
      </h1>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Link
          href="/gallery"
          className="bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
        >
          View the gallery
        </Link>
        <a
          href="mailto:vuquocanh12052007@gmail.com"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink"
        >
          Get in touch
          <span className="text-accent transition-transform group-hover:translate-x-1">
            &rarr;
          </span>
        </a>
      </div>
    </section>
  );
}
