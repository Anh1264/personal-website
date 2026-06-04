import Link from "next/link";
import type { Project } from "@/lib/types";
import ProjectRow from "./ProjectRow";

/** Homepage section: featured projects as an editorial index. */
export default function FeaturedProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <div className="flex items-end justify-between">
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-semibold tracking-[-0.02em]">
          Projects
        </h2>
        <Link
          href="/projects"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink"
        >
          All projects
          <span className="text-accent transition-transform group-hover:translate-x-1">
            &rarr;
          </span>
        </Link>
      </div>
      <div className="mt-12">
        {projects.map((p) => (
          <ProjectRow key={p.slug} slug={p.slug} meta={p.meta} />
        ))}
      </div>
    </section>
  );
}
