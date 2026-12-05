"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { carSeasons, galleryEvents, perPage, type GalleryEvent } from "@/content/gallery";
import { EventHeader } from "./EventHeader";
import { GalleryFilters } from "./GalleryFilters";
import { GallerySection } from "./GallerySection";
import { Lightbox } from "./Lightbox";
import { Pagination } from "./Pagination";
import { PhotoTile } from "./PhotoTile";
import { pageFromParam, responsivePages, visibilityClass } from "./responsivePages";
import { useScrollOnPageChange } from "./useScrollOnPageChange";

type View = { car: string; page: number };

/**
 * /gallery body: filters, one group per event with four preview photos, pagination. On mobile the
 * groups are split three per page (Figma 177:2302 and "Page 2" 200:3334); on desktop all fit on one.
 */
export function GalleryIndexView({ car, page }: View) {
  const [open, setOpen] = useState<{ event: GalleryEvent; index: number } | null>(null);
  const scrollRef = useScrollOnPageChange(page);

  const carKnown = carSeasons.some((s) => s.car === car);
  const events = carKnown ? galleryEvents.filter((e) => e.car === car) : galleryEvents;
  const pages = responsivePages(events.length, perPage.groups, page);
  const query = (p: number) => {
    const params = new URLSearchParams();
    if (carKnown) params.set("car", car);
    if (p > 1) params.set("page", String(p));
    const s = params.toString();
    return s ? `/gallery?${s}` : "/gallery";
  };

  return (
    <GallerySection ref={scrollRef} label="Events" className="pt-[76px]">
      <GalleryFilters car={carKnown ? car : "all"} />

      {events.map((event, i) => (
        <section key={event.slug} aria-label={event.title} className={visibilityClass(i, perPage.groups, pages)}>
          <Reveal className="flex flex-col gap-5 md:gap-6">
            <EventHeader
              event={event}
              action={
                <ButtonLink href={`/gallery/${event.slug}`} variant="outline" className="w-fit">
                  See all photos
                </ButtonLink>
              }
            />
            <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
              {event.preview.map((photo, j) => (
                <PhotoTile
                  key={photo.src}
                  index={j}
                  photo={photo}
                  onOpen={() => setOpen({ event, index: event.photos.indexOf(photo) })}
                />
              ))}
            </ul>
          </Reveal>
        </section>
      ))}

      <Pagination className="flex md:hidden" {...pages.mobile} hrefFor={query} />
      <Pagination className="hidden md:flex" {...pages.desktop} hrefFor={query} />

      {/* Kept mounted so closing the dialog returns focus to the photo that opened it. */}
      <Lightbox
        event={open?.event ?? events[0] ?? galleryEvents[0]}
        index={open?.index ?? null}
        onIndexChange={(index) => setOpen((o) => (o ? { ...o, index } : o))}
        onClose={() => setOpen(null)}
      />
    </GallerySection>
  );
}

/** Reads `?car=` and `?page=`. Needs a Suspense boundary: the prerendered HTML is the fallback. */
export function GalleryIndexFromUrl() {
  const params = useSearchParams();
  return <GalleryIndexView car={params.get("car") ?? "all"} page={pageFromParam(params.get("page"))} />;
}
