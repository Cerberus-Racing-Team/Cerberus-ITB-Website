import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EventGalleryFromUrl, EventGalleryView } from "@/components/gallery/EventGallery";
import { GalleryFilters } from "@/components/gallery/GalleryFilters";
import { GallerySection } from "@/components/gallery/GallerySection";
import { InstagramCta } from "@/components/gallery/InstagramCta";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageHero } from "@/components/ui/PageHero";
import { galleryEvents, galleryHero, getGalleryEvent } from "@/content/gallery";
import { pageMetadata } from "@/lib/seo";

type Params = PageProps<"/gallery/[event]">["params"];

export function generateStaticParams() {
  return galleryEvents.map((e) => ({ event: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/gallery/[event]">): Promise<Metadata> {
  const event = getGalleryEvent((await params).event);
  if (!event) return {};
  return pageMetadata({ title: `${event.title} · Gallery`, description: event.description, path: `/gallery/${event.slug}` });
}

const trail = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
];

async function EventBreadcrumb({ params }: { params: Params }) {
  const event = getGalleryEvent((await params).event);
  return <Breadcrumb items={event ? [...trail, { label: event.title, href: `/gallery/${event.slug}` }] : trail} />;
}

async function EventBody({ params }: { params: Params }) {
  const event = getGalleryEvent((await params).event);
  if (!event) notFound();
  // ?page= is read in the browser; the prerendered HTML shows page 1.
  return (
    <Suspense fallback={<EventGalleryView slug={event.slug} page={1} />}>
      <EventGalleryFromUrl slug={event.slug} />
    </Suspense>
  );
}

/** Shown only while a client navigation streams the event in: filters and the grid's height. */
function EventBodyPlaceholder() {
  return (
    <GallerySection label="Photos" className="pt-12">
      <GalleryFilters />
      <div className="min-h-[900px]" />
    </GallerySection>
  );
}

/**
 * Figma: "Gallery — Grand Launch" (81:900), JDMFest (81:1121), OHU (81:1342), ITB Insight (203:1889),
 * FSAE Japan (117:1488); mobile 178:2203 and siblings. Same banner and copy as /gallery.
 * `params` is only read inside Suspense boundaries, so every event link shares one prefetched shell
 * (Next 16 "instant navigation"); the five events are still prerendered in full.
 */
export default function GalleryEventPage({ params }: PageProps<"/gallery/[event]">) {
  return (
    <>
      <PageHero
        image="/images/banners/gallery.webp"
        eyebrow={
          <Suspense fallback={<Breadcrumb items={trail} />}>
            <EventBreadcrumb params={params} />
          </Suspense>
        }
        title={galleryHero.title}
        lead={galleryHero.lead}
      />
      <Suspense fallback={<EventBodyPlaceholder />}>
        <EventBody params={params} />
      </Suspense>
      <InstagramCta />
    </>
  );
}
