"use client";

import { useEffect } from "react";
import Image from "next/image";
import { blurProps } from "@/lib/blur";
import type { GalleryItem } from "@/lib/types";

/** Full-screen lightbox overlay with keyboard navigation. */
export default function GalleryLightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (delta: number) => void;
}) {
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(1);
      if (e.key === "ArrowLeft") onNavigate(-1);
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose, onNavigate]);

  if (!open || index === null) return null;
  const item = items[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink/95 p-4 sm:p-8"
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 text-sm uppercase tracking-[0.14em] text-paper/80 hover:text-paper"
      >
        Close &times;
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(-1);
        }}
        aria-label="Previous"
        className="absolute left-2 top-1/2 -translate-y-1/2 px-3 py-6 text-2xl text-paper/70 hover:text-paper sm:left-6"
      >
        &larr;
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(1);
        }}
        aria-label="Next"
        className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-6 text-2xl text-paper/70 hover:text-paper sm:right-6"
      >
        &rarr;
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative h-[82vh] w-full max-w-5xl"
      >
        {item.type === "video" ? (
          <video
            src={item.src}
            controls
            autoPlay
            loop
            className="h-full w-full object-contain"
          />
        ) : (
          <Image
            src={item.src}
            alt={item.title}
            fill
            sizes="90vw"
            className="object-contain"
            {...blurProps(item.src)}
          />
        )}
      </div>

      <p className="mt-4 text-center text-sm text-paper/80" onClick={(e) => e.stopPropagation()}>
        <span className="text-paper">{item.title}</span>
        {item.caption && <span className="text-paper/60"> — {item.caption}</span>}
      </p>
    </div>
  );
}
