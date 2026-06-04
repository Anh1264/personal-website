import Link from "next/link";
import EmailCapture from "./EmailCapture";

/** Site footer: contact-led, with a secondary newsletter and an oversized wordmark sign-off. */
export default function Footer() {
  return (
    <footer className="mt-8 border-t border-hairline">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2">
          <div className="max-w-md">
            <p className="text-[clamp(1.5rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-ink">
              Got a brief? Let&apos;s talk.
            </p>
            <a
              href="mailto:vuquocanh12052007@gmail.com"
              className="mt-4 inline-block text-lg text-accent-strong underline underline-offset-4"
            >
              vuquocanh12052007@gmail.com
            </a>
            <div className="mt-8 max-w-sm">
              <p className="text-sm text-ink-soft">
                Or get the occasional email on new work.
              </p>
              <div className="mt-3">
                <EmailCapture />
              </div>
            </div>
          </div>
          <nav className="grid grid-cols-2 gap-8 text-sm sm:justify-items-end">
            <div className="flex flex-col gap-2.5">
              <span className="text-xs uppercase tracking-[0.14em] text-ink-faint">
                Site
              </span>
              <Link href="/gallery" className="text-ink-soft hover:text-ink">
                Gallery
              </Link>
              <Link href="/projects" className="text-ink-soft hover:text-ink">
                Projects
              </Link>
              <Link href="/about" className="text-ink-soft hover:text-ink">
                About
              </Link>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="text-xs uppercase tracking-[0.14em] text-ink-faint">
                Elsewhere
              </span>
              <a href="https://instagram.com" className="text-ink-soft hover:text-ink">
                Instagram
              </a>
              <a href="https://reddit.com" className="text-ink-soft hover:text-ink">
                Reddit
              </a>
            </div>
          </nav>
        </div>
        <div className="mt-16 flex items-end justify-between border-t border-hairline pt-8">
          <span className="text-[clamp(2rem,8vw,5rem)] font-bold uppercase leading-none tracking-[-0.03em] text-ink">
            Anh
          </span>
          <span className="text-xs text-ink-faint">
            &copy; {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </footer>
  );
}
