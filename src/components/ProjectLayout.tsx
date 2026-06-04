import Image from "next/image";
import Link from "next/link";
import { blurProps } from "@/lib/blur";
import type { ProjectMeta } from "@/lib/types";

/** Article shell for /projects/[slug]: editorial header, cover banner, write-up, visual set. */
export default function ProjectLayout({
  meta,
  children,
}: {
  meta: ProjectMeta;
  children: React.ReactNode;
}) {
  const cover = meta.cover ?? meta.images[0];
  const set = meta.images.filter((src) => src !== cover);

  return (
    <article className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
      <Link
        href="/projects"
        className="group inline-flex items-center gap-1.5 text-sm text-ink-faint hover:text-ink"
      >
        <span className="transition-transform group-hover:-translate-x-1">&larr;</span>
        All projects
      </Link>

      <header className="mt-8">
        <p className="text-xs uppercase tracking-[0.16em] text-accent-strong">
          {meta.brand}
        </p>
        <h1 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-ink">
          {meta.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
          {meta.excerpt}
        </p>
        <p className="mt-4 text-xs uppercase tracking-[0.12em] text-ink-faint">
          {meta.tags.join(" · ")}
        </p>
      </header>

      {cover && (
        <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden bg-paper-2">
          <Image
            src={cover}
            alt={`${meta.brand} — ${meta.title}`}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            {...blurProps(cover)}
          />
        </div>
      )}

      {children && <div className="case-body mt-12">{children}</div>}

      {set.length > 0 && (
        <div className="mt-12 space-y-6">
          {set.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element -- artwork shown at its true aspect; dimensions unknown at build
            <img
              key={src}
              src={src}
              alt={`${meta.title} — visual`}
              loading="lazy"
              className="h-auto w-full bg-paper-2"
            />
          ))}
        </div>
      )}
    </article>
  );
}
