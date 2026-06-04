import type { Metadata } from "next";
import ProjectRow from "@/components/ProjectRow";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects — Anh",
  description: "AI-visual campaigns and concept work, with the thinking behind each.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <header className="max-w-2xl">
        <h1 className="text-[clamp(2.25rem,6vw,4rem)] font-semibold tracking-[-0.02em]">
          Projects
        </h1>
        <p className="mt-5 text-lg text-ink-soft">
          Fuller pieces of work: a campaign or concept, the visuals, and the
          thinking behind them.
        </p>
      </header>
      <div className="mt-12">
        {projects.length === 0 ? (
          <p className="border-t border-hairline py-10 text-ink-faint">
            No projects yet.
          </p>
        ) : (
          projects.map((p) => (
            <ProjectRow key={p.slug} slug={p.slug} meta={p.meta} />
          ))
        )}
      </div>
    </div>
  );
}
