import { cn } from "@/lib/cn";

type EdgeFadeProps = {
  side: "top" | "bottom";
  /** Colour faded into: navy (#0E1F3D) or ink (#07101F), as in Figma's "edge-fade" layers. */
  color?: "navy" | "ink";
  className?: string;
};

/**
 * 200 px gradient at a section's top or bottom edge so neighbouring sections blend
 * (Figma layers "edge-fade/top" and "edge-fade/bottom"). The parent must be `relative`.
 */
export function EdgeFade({ side, color = "navy", className }: EdgeFadeProps) {
  const solid = color === "navy" ? "from-navy" : "from-ink";
  const mid = color === "navy" ? "via-navy/50" : "via-ink/50";
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 h-[200px] to-transparent",
        side === "top" ? "top-0 bg-linear-to-b" : "bottom-0 bg-linear-to-t",
        solid,
        mid,
        className,
      )}
    />
  );
}
