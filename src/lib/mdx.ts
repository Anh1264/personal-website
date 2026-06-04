import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Low-level MDX file access for the content/ directories.
 *
 * Knows nothing about specific frontmatter shapes — section-specific modules
 * (e.g. work.ts) layer validation on top. Blog support is intentionally wired
 * here already so phase 2 only needs a content module, not new plumbing.
 */

export type ContentType = "projects" | "blog";

const CONTENT_ROOT = path.join(process.cwd(), "content");

function sectionDir(type: ContentType): string {
  return path.join(CONTENT_ROOT, type);
}

/** All slugs (filenames without .mdx) in a content section. */
export function getMdxSlugs(type: ContentType): string[] {
  const dir = sectionDir(type);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export interface RawMdx {
  slug: string;
  data: Record<string, unknown>;
  content: string;
}

/** Read + parse a single MDX file's frontmatter and body. Throws if it doesn't exist. */
export function readMdx(type: ContentType, slug: string): RawMdx {
  const file = path.join(sectionDir(type), `${slug}.mdx`);
  if (!fs.existsSync(file)) {
    throw new Error(`MDX not found: content/${type}/${slug}.mdx`);
  }
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { slug, data, content };
}

/**
 * Enforce required frontmatter fields. Missing fields are a blocker
 * (per .claude/rules/content-rules.md), so this throws a clear error.
 */
export function assertRequiredFields(
  type: ContentType,
  slug: string,
  data: Record<string, unknown>,
  required: readonly string[],
): void {
  const missing = required.filter((key) => {
    const value = data[key];
    if (value === undefined || value === null || value === "") return true;
    if (Array.isArray(value) && value.length === 0) return true;
    return false;
  });
  if (missing.length > 0) {
    throw new Error(
      `content/${type}/${slug}.mdx is missing required frontmatter: ${missing.join(", ")}`,
    );
  }
}
