import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Anh",
  description: "AI visual work for fashion and streetwear brands.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <h1 className="text-[clamp(2.25rem,6vw,4rem)] font-semibold tracking-[-0.02em]">
        About
      </h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <div className="space-y-6 text-[clamp(1.25rem,2.4vw,1.65rem)] font-medium leading-[1.35] tracking-[-0.01em] text-ink">
          <p>
            I make AI visuals for fashion and streetwear brands: campaign
            imagery, concept boards, and look development.
          </p>
          <p className="text-ink-faint">
            Close enough to the culture to get the references, fast enough to
            turn a mood into a shootable set of frames in days. The work is the
            pitch, so most of this site is the work.
          </p>
        </div>
        <dl className="space-y-6 border-t border-hairline pt-6 text-sm lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-ink-faint">
              What I make
            </dt>
            <dd className="mt-2 text-ink-soft">
              Campaign imagery, lookbooks, concept frames, look development.
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-ink-faint">
              Works with
            </dt>
            <dd className="mt-2 text-ink-soft">
              Fashion and streetwear brands, founder-led.
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-ink-faint">
              Get in touch
            </dt>
            <dd className="mt-2">
              <a
                href="mailto:vuquocanh12052007@gmail.com"
                className="text-accent-strong underline underline-offset-4"
              >
                vuquocanh12052007@gmail.com
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
