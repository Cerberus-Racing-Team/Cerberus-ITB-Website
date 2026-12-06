import type { MetadataRoute } from "next";
import { galleryEvents } from "@/content/gallery";
import { allPages } from "@/content/site";
import { siteUrl } from "@/lib/seo";

/** /sitemap.xml: every page in the navigation plus each gallery event page. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const pages = ["/", ...allPages.map((p) => p.href).filter((href) => href !== "/")];
  return [
    ...pages.map((path) => ({
      url: `${base}${path === "/" ? "" : path}`,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...galleryEvents.map((e) => ({
      url: `${base}/gallery/${e.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
