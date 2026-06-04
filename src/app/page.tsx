import Link from "next/link";
import Hero from "@/components/Hero";
import GalleryGrid from "@/components/GalleryGrid";
import FeaturedProjects from "@/components/FeaturedProjects";
import { getGallery } from "@/lib/gallery";
import { getFeaturedProjects } from "@/lib/projects";

export default function Home() {
  const gallery = getGallery().slice(0, 9);
  const featured = getFeaturedProjects();

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-6 pb-8">
        <GalleryGrid items={gallery} />
        <div className="mt-8 border-t border-hairline pt-6">
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink"
          >
            See the full gallery
            <span className="text-accent transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </div>
      </section>

      <FeaturedProjects projects={featured} />

      <section className="border-t border-hairline">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <h2 className="max-w-3xl text-[clamp(1.75rem,4vw,2.75rem)] font-semibold tracking-[-0.02em]">
            Working on something? I&apos;d love to see the brief.
          </h2>
          <a
            href="mailto:vuquocanh12052007@gmail.com"
            className="mt-8 inline-block bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
            Get in touch
          </a>
        </div>
      </section>
    </>
  );
}
