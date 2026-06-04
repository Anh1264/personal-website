import {
  assertRequiredFields,
  getMdxSlugs,
  readMdx,
  type RawMdx,
} from "./mdx";
import type { Project, ProjectMeta } from "./types";

/**
 * Project data access. Reads content/projects/*.mdx at build time, validates
 * the frontmatter contract, and exposes typed queries for the pages.
 */

const REQUIRED_PROJECT_FIELDS = [
  "title",
  "brand",
  "date",
  "tags",
  "excerpt",
  "images",
] as const;

function toProject({ slug, data, content }: RawMdx): Project {
  assertRequiredFields("projects", slug, data, REQUIRED_PROJECT_FIELDS);

  const images = data.images as string[];
  const meta: ProjectMeta = {
    title: String(data.title),
    brand: String(data.brand),
    date: String(data.date),
    tags: data.tags as string[],
    excerpt: String(data.excerpt),
    images,
    cover: data.cover ? String(data.cover) : images[0],
    featured: data.featured === true,
  };

  return { slug, meta, body: content };
}

/** All projects, newest first. */
export function getAllProjects(): Project[] {
  return getMdxSlugs("projects")
    .map((slug) => toProject(readMdx("projects", slug)))
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date));
}

/** A single project by slug, or null if it doesn't exist. */
export function getProjectBySlug(slug: string): Project | null {
  if (!getMdxSlugs("projects").includes(slug)) return null;
  return toProject(readMdx("projects", slug));
}

/** Projects flagged `featured: true`, for the homepage. */
export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.meta.featured);
}
