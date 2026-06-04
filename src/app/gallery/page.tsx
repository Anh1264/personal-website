import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";
import { getGallery } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery — Anh",
  description: "AI visual work: campaign imagery, concept frames, and look development.",
};

export default function GalleryPage() {
  const gallery = getGallery();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <header className="max-w-2xl">
        <h1 className="text-[clamp(2.25rem,6vw,4rem)] font-semibold tracking-[-0.02em]">
          Gallery
        </h1>
        <p className="mt-5 text-lg text-ink-soft">
          Campaign imagery, concept frames, and look development. Click any piece
          to enlarge.
        </p>
      </header>
      <div className="mt-12">
        <GalleryGrid items={gallery} />
      </div>
    </div>
  );
}
