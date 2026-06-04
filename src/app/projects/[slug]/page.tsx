import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import ProjectLayout from "@/components/ProjectLayout";
import { getMdxSlugs } from "@/lib/mdx";
import { getProjectBySlug } from "@/lib/projects";

export function generateStaticParams() {
  return getMdxSlugs("projects").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Not found" };
  return { title: `${project.meta.title} — Anh`, description: project.meta.excerpt };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <ProjectLayout meta={project.meta}>
      <MDXRemote source={project.body} />
    </ProjectLayout>
  );
}
