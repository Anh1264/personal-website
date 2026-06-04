"use client";

import { useState, useCallback } from "react";
import type { GalleryItem } from "@/lib/types";
import GalleryFigure from "./GalleryFigure";
import GalleryLightbox from "./GalleryLightbox";

/** Masonry gallery. Varied aspect ratios, breakpoint-free columns, click to enlarge. */
export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);

  const navigate = useCallback(
    (delta: number) => {
      setIndex((i) =>
        i === null ? i : (i + delta + items.length) % items.length,
      );
    },
    [items.length],
  );

  if (items.length === 0) return null;

  return (
    <>
      <div className="gap-4 [column-fill:_balance] columns-2 sm:columns-2 lg:columns-3">
        {items.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setIndex(i)}
            aria-label={`Open ${item.title}`}
            className="group mb-4 block w-full break-inside-avoid text-left"
          >
            <span className="relative block overflow-hidden">
              <GalleryFigure
                item={item}
                priority={i < 3}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
              />
              <span className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors group-hover:bg-ink/10" />
            </span>
          </button>
        ))}
      </div>

      <GalleryLightbox
        items={items}
        index={index}
        onClose={() => setIndex(null)}
        onNavigate={navigate}
      />
    </>
  );
}
