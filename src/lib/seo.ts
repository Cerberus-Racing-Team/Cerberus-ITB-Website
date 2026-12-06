import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Absolute origin of the site, for canonical URLs, Open Graph, the sitemap and robots.txt.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://cerberusracing.id) once the domain is live; until then
 * Vercel's production URL is used, and localhost in development.
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

/** The site-wide share image (built by `npm run og-image`). JPEG, which every platform accepts. */
const shareImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Cerberus Racing Team ITB logo over a photo of the CRT-02 Formula SAE car",
};

/**
 * Per-page metadata: title (put through the layout's "%s · Cerberus Racing Team ITB" template),
 * description, canonical URL, and matching Open Graph / X tags. A page that sets `openGraph`
 * replaces the layout's whole object, so the share image and card type are repeated here.
 */
export function pageMetadata({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  const fullTitle = title ? `${title} · ${site.name}` : site.name;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, title: fullTitle, description, url: path, images: [shareImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [shareImage] },
  };
}
