import { cn } from "@/lib/cn";

type ContourTextureProps = {
  className?: string;
  /** For textures visible on first paint (top of a page). */
  eager?: boolean;
  /**
   * Fetch ahead of other images. Only where the texture is the page's largest element (Team,
   * 404); behind a hero photo it must not compete with the photo.
   */
  highPriority?: boolean;
  /** Rendered width hint, as for next/image `sizes`. */
  sizes?: string;
};

/**
 * The GDV contour texture as a plain responsive <img> filling its parent (object-cover).
 * Not next/image on purpose: the texture's lines are in the alpha channel, which the Next image
 * optimiser keeps lossless (230 KB on phones). These pre-made copies compress alpha too and are
 * 3x smaller, with no visible difference at the 3–10% opacity the site uses
 * (`npm run textures` builds them).
 */
export function ContourTexture({ className, eager = false, highPriority = false, sizes = "100vw" }: ContourTextureProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- pre-optimised files, see above
    <img
      src="/images/brand/contour-white-800.webp"
      srcSet="/images/brand/contour-white-800.webp 800w, /images/brand/contour-white-1600.webp 1600w"
      sizes={sizes}
      alt=""
      aria-hidden="true"
      decoding="async"
      loading={eager ? "eager" : "lazy"}
      {...(highPriority ? { fetchPriority: "high" as const } : {})}
      className={cn("pointer-events-none absolute inset-0 size-full object-cover", className)}
    />
  );
}
