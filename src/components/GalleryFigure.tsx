import Image from "next/image";
import { blurProps } from "@/lib/blur";
import type { GalleryItem } from "@/lib/types";

/** Presentational single gallery piece, sized to its own aspect ratio. */
export default function GalleryFigure({
  item,
  sizes,
  priority = false,
}: {
  item: GalleryItem;
  sizes?: string;
  priority?: boolean;
}) {
  const [w, h] = item.aspect.split("/").map((n) => Number(n.trim()) || 1);

  return (
    <figure
      className="relative w-full overflow-hidden bg-paper-2"
      style={{ aspectRatio: `${w} / ${h}` }}
    >
      {item.type === "video" ? (
        <video
          src={item.src}
          className="h-full w-full object-cover"
          muted
          loop
          playsInline
          autoPlay
        />
      ) : (
        <Image
          src={item.src}
          alt={item.title}
          fill
          priority={priority}
          sizes={sizes ?? "(max-width: 768px) 50vw, 33vw"}
          className="object-cover"
          {...blurProps(item.src)}
        />
      )}
    </figure>
  );
}
