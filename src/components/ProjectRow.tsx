import Image from "next/image";
import Link from "next/link";
import { blurProps } from "@/lib/blur";
import type { ProjectMeta } from "@/lib/types";

/** One row in the projects index: cover thumbnail + title + brand + excerpt. */
export default function ProjectRow({
  slug,
  meta,
}: {
  slug: string;
  meta: ProjectMeta;
}) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="group grid grid-cols-1 gap-4 border-t border-hairline py-7 sm:grid-cols-[12rem_1fr] sm:gap-8"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper-2">
        {meta.cover && (
          <Image
            src={meta.cover}
            alt={`${meta.brand} — ${meta.title}`}
            fill
            sizes="(max-width: 640px) 100vw, 12rem"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            {...blurProps(meta.cover)}
          />
        )}
      </div>
      <div className="min-w-0">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[clamp(1.4rem,3vw,2rem)] font-semibold leading-tight tracking-[-0.01em] text-ink transition-colors group-hover:text-accent-strong">
            {meta.title}
          </h3>
          <span className="shrink-0 text-sm text-ink-faint">{meta.brand}</span>
        </div>
        <p className="mt-2 max-w-xl text-ink-soft">{meta.excerpt}</p>
        <p className="mt-3 text-xs uppercase tracking-[0.12em] text-ink-faint">
          {meta.tags.join(" · ")}
        </p>
      </div>
    </Link>
  );
}
