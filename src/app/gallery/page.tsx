import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { GalleryIndexFromUrl, GalleryIndexView } from "@/components/gallery/GalleryIndex";
import { InstagramCta } from "@/components/gallery/InstagramCta";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageHero } from "@/components/ui/PageHero";
import { TapeDivider } from "@/components/ui/TapeDivider";
import { galleryHero } from "@/content/gallery";

export const metadata: Metadata = pageMetadata({ title: "Gallery", description: galleryHero.lead, path: "/gallery" });

/** Figma: Gallery (desktop 39:1065, mobile 177:2302). */
export default function GalleryPage() {
  return (
    <>
      <PageHero
        image="/images/banners/gallery.webp"
        eyebrow={
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Gallery", href: "/gallery" },
            ]}
          />
        }
        title={galleryHero.title}
        lead={galleryHero.lead}
      />
      <TapeDivider className="z-10 -mt-[49px] -mb-[61px] md:-mt-[65px] md:-mb-[65px]" />
      {/* ?car= and ?page= are read in the browser; the prerendered HTML shows all events, page 1. */}
      <Suspense fallback={<GalleryIndexView car="all" page={1} />}>
        <GalleryIndexFromUrl />
      </Suspense>
      <InstagramCta />
    </>
  );
}
