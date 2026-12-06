import { NextResponse, type NextRequest } from "next/server";
import manifest from "@/data/gallery.generated.json";

const eventSlugs = new Set(manifest.events.map((e) => e.slug));

/**
 * Real 404 for unknown gallery events. The event page reads its slug inside Suspense (for instant
 * navigation), so by the time it calls notFound() the response has started with status 200 (only a
 * noindex tag). Checking here, before rendering, lets an unknown /gallery/<slug> fall through to
 * the normal not-found page with status 404. Known slugs pass untouched.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !eventSlugs.has(slug)) {
    return NextResponse.rewrite(new URL("/_unknown-gallery-event", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/gallery/:slug",
};
