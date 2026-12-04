import Image from "next/image";
import { cn } from "@/lib/cn";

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
  /** Opacity 0–1. Figma uses low values: 0.03–0.06 for contour, up to ~0.2 for checker fades. */
  opacity: number;
  /** Position and size; defaults to covering the parent. */
  className?: string;
};

/**
 * Decorative brand texture. Put it first inside a `relative` parent and give the content after it
 * `relative` (or any position) so the content paints on top. No negative z-index, so it also works
 * on parents with their own background colour.
 */
export function BrandPattern({ name, opacity, className }: BrandPatternProps) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute", className ?? "inset-0")} style={{ opacity }}>
      <Image src={`/images/brand/${name}.webp`} alt="" fill sizes="100vw" className="object-cover" />
    </div>
  );
}
