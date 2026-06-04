import Link from "next/link";

/** Short homepage about statement that links through to the full /about page. */
export default function AboutSnippet() {
  return (
    <section className="border-t border-hairline">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="max-w-4xl">
          <p className="text-[clamp(1.5rem,3.4vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.01em] text-ink">
            I make AI visuals for fashion and streetwear brands.{" "}
            <span className="text-ink-faint">
              Campaign imagery, concept boards, and look development, fast and
              on-brief, without losing the craft.
            </span>
          </p>
          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent-strong"
          >
            More about me
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
