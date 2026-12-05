"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { getGalleryEvent, perPage } from "@/content/gallery";
import { EventHeader } from "./EventHeader";
import { GalleryFilters } from "./GalleryFilters";
import { GallerySection } from "./GallerySection";
import { Lightbox } from "./Lightbox";
import { Pagination } from "./Pagination";
import { PhotoTile } from "./PhotoTile";
import { pageFromParam, responsivePages, visibilityClass } from "./responsivePages";
import { useScrollOnPageChange } from "./useScrollOnPageChange";

type View = { slug: string; page: number };

/**
 * Event page body: filters, header and the photo grid, 20 photos per page on desktop (4 columns)
 * and 6 on mobile (2 columns). Figma: "Gallery — Grand Launch" (81:900, mobile 178:2203).
 * The lightbox browses every photo of the event, across pages.
 */
export function EventGalleryView({ slug, page }: View) {
  const event = getGalleryEvent(slug);
  const [index, setIndex] = useState<number | null>(null);
  const scrollRef = useScrollOnPageChange(page);
  if (!event) return null;

  const pages = responsivePages(event.photos.length, perPage.photos, page);
  const hrefFor = (p: number) => (p > 1 ? `/gallery/${slug}?page=${p}` : `/gallery/${slug}`);

  return (
    <GallerySection ref={scrollRef} label={`${event.title} photos`} className="pt-12">
      <GalleryFilters active={slug} />

      <div className="flex flex-col gap-5 md:gap-6">
        <EventHeader event={event} backLink />
        <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
          {event.photos.map((photo, i) => (
            <PhotoTile
              key={photo.src}
              photo={photo}
              onOpen={() => setIndex(i)}
              index={i}
              className={visibilityClass(i, perPage.photos, pages)}
            />
          ))}
        </ul>
      </div>

      <Pagination className="flex md:hidden" {...pages.mobile} hrefFor={hrefFor} />
      <Pagination className="hidden md:flex" {...pages.desktop} hrefFor={hrefFor} />

      <Lightbox event={event} index={index} onIndexChange={setIndex} onClose={() => setIndex(null)} />
    </GallerySection>
  );
}

/** Reads `?page=`. Needs a Suspense boundary: the prerendered HTML is the fallback. */
export function EventGalleryFromUrl({ slug }: { slug: string }) {
  const params = useSearchParams();
  return <EventGalleryView slug={slug} page={pageFromParam(params.get("page"))} />;
}
