// Shared domain types for the AI-visuals portfolio content layer.

/** A project: a named brief with a set of visuals and a short write-up. */
export interface ProjectMeta {
  title: string;
  brand: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  excerpt: string;
  images: string[]; // the visual set, paths under public/projects/{slug}/
  cover?: string; // hero image; defaults to images[0]
  featured: boolean; // optional in frontmatter; defaults to false
}

/** A project with its slug, validated frontmatter, and raw MDX body. */
export interface Project {
  slug: string;
  meta: ProjectMeta;
  body: string;
}

/** A standalone gallery piece: a single visual with light metadata. */
export interface GalleryItem {
  id: string;
  src: string; // path under public/gallery/
  type: "image" | "video";
  title: string;
  caption?: string;
  tags: string[];
  aspect: string; // e.g. "4/5", "1/1", "16/9" — drives grid rhythm
  date: string; // YYYY-MM-DD
  project?: string; // optional linked project slug
}
