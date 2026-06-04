import fs from "node:fs";
import path from "node:path";
import type { GalleryItem } from "./types";

/**
 * Gallery data access. A gallery is an asset index, not prose, so it lives as a
 * single manifest (content/gallery.json) rather than one MDX file per image.
 * Validated at build time so a malformed entry fails loudly.
 */

const MANIFEST = path.join(process.cwd(), "content", "gallery.json");

const REQUIRED: readonly (keyof GalleryItem)[] = [
  "id",
  "src",
  "type",
  "title",
  "aspect",
  "date",
];

function validate(item: Record<string, unknown>, index: number): GalleryItem {
  const missing = REQUIRED.filter((k) => {
    const v = item[k];
    return v === undefined || v === null || v === "";
  });
  if (missing.length > 0) {
    throw new Error(
      `content/gallery.json entry #${index} (id "${item.id ?? "?"}") is missing: ${missing.join(", ")}`,
    );
  }
  if (item.type !== "image" && item.type !== "video") {
    throw new Error(
      `content/gallery.json entry "${item.id}" has invalid type "${item.type}" (expected "image" or "video")`,
    );
  }
  return {
    id: String(item.id),
    src: String(item.src),
    type: item.type,
    title: String(item.title),
    caption: item.caption ? String(item.caption) : undefined,
    tags: Array.isArray(item.tags) ? (item.tags as string[]) : [],
    aspect: String(item.aspect),
    date: String(item.date),
    project: item.project ? String(item.project) : undefined,
  };
}

/** All gallery pieces, newest first. */
export function getGallery(): GalleryItem[] {
  if (!fs.existsSync(MANIFEST)) return [];
  const raw = JSON.parse(fs.readFileSync(MANIFEST, "utf8")) as unknown;
  if (!Array.isArray(raw)) {
    throw new Error("content/gallery.json must be a JSON array of gallery items.");
  }
  return raw
    .map((item, i) => validate(item as Record<string, unknown>, i))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Distinct tags across the gallery, for an optional filter. */
export function getGalleryTags(): string[] {
  return [...new Set(getGallery().flatMap((g) => g.tags))].sort();
}

/** Gallery pieces carrying a given tag. */
export function getGalleryByTag(tag: string): GalleryItem[] {
  return getGallery().filter((g) => g.tags.includes(tag));
}
