import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { ContourTexture } from "./ContourTexture";

/** GDV pattern files in public/images/brand/ (exported from the Figma board 32:225). */
export type PatternName =
  | "checker-white"
  | "checker-navy"
  | "checker-fade-white"
  | "checker-fade-navy"
  | "diagonal-white"
  | "diagonal-navy"
  | "contour-white";

type BrandPatternProps = {
  name: PatternName;
  /** Opacity 0–1. Figma uses low values: 0.03–0.1 for textures. */
  opacity: number;
  /** Position and size; defaults to covering the parent. */
  className?: string;
  /**
   * CSS mask, usually Figma's radial "fade" for that texture, e.g.
   * `radial-gradient(600px 336px at 300px 392px, #000, transparent)` (centre and radii in the
   * texture box's own pixels, as in the Figma mask SVG).
   */
  mask?: string;
  /**
   * Load immediately instead of lazily. Use for textures visible on first paint (top of a page):
   * a lazy one is fetched last and can end up as the page's slowest "largest paint".
   */
  eager?: boolean;
};

/**
 * Decorative brand texture. Put it first inside a `relative` parent and give the content after it
 * `relative` (or any position) so the content paints on top. No negative z-index, so it also works
 * on parents with their own background colour.
 */
export function BrandPattern({ name, opacity, className, mask, eager = false }: BrandPatternProps) {
  const style: CSSProperties = { opacity };
  if (mask) {
    style.maskImage = mask;
    style.WebkitMaskImage = mask;
  }
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute", className ?? "inset-0")} style={style}>
      {name === "contour-white" ? (
        // Pre-compressed copies; see ContourTexture.
        <ContourTexture eager={eager} highPriority={eager} />
      ) : (
        <Image
          src={`/images/brand/${name}.webp`}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
        />
      )}
    </div>
  );
}
