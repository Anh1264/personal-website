import Link from "next/link";

/** Site header: wordmark + editorial nav. Sharp, hairline-ruled, no pills. */
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-paper/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-sm font-bold uppercase tracking-[0.2em] text-ink"
        >
          Anh
        </Link>
        <nav className="flex items-center gap-7 text-sm">
          <Link href="/gallery" className="text-ink-soft transition-colors hover:text-ink">
            Gallery
          </Link>
          <Link href="/projects" className="text-ink-soft transition-colors hover:text-ink">
            Projects
          </Link>
          <Link href="/about" className="text-ink-soft transition-colors hover:text-ink">
            About
          </Link>
          <a
            href="mailto:vuquocanh12052007@gmail.com"
            className="group inline-flex items-center gap-1 font-medium text-accent-strong"
          >
            Get in touch
            <span className="transition-transform group-hover:translate-x-0.5">
              &rarr;
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
