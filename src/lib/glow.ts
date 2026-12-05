type Glow = {
  /** CSS position of the glow centre, e.g. "90% 70%". */
  at: string;
  /** Peak opacity of the glow colour. */
  alpha: number;
};

type SectionGlowOptions = {
  maroon: Glow;
  blue: Glow;
  /** Solid colour under the glows. */
  base?: string;
};

/**
 * Background of most dark sections in Figma: a maroon glow and a blue glow over navy.
 * Figma draws them as radial gradients whose radii are 40% (maroon) and 55% (blue) of the
 * section's width and height in every section, so only the centres and strengths vary.
 * Returns a value for the CSS `background-image` property.
 */
export function sectionGlow({ maroon, blue, base = "#0e1f3d" }: SectionGlowOptions): string {
  return [
    `radial-gradient(ellipse 40% 40% at ${maroon.at}, rgba(102,23,15,${maroon.alpha}), transparent)`,
    `radial-gradient(ellipse 55% 55% at ${blue.at}, rgba(9,43,117,${blue.alpha}), transparent)`,
    `linear-gradient(${base}, ${base})`,
  ].join(", ");
}

/** The most common arrangement: blue glow top-left, maroon glow bottom-right. */
export const glowBlueLeft = sectionGlow({
  maroon: { at: "90% 70%", alpha: 0.22 },
  blue: { at: "12% 40%", alpha: 0.65 },
});

/** Mirrored: maroon glow bottom-left, blue glow right. */
export const glowBlueRight = sectionGlow({
  maroon: { at: "10% 70%", alpha: 0.32 },
  blue: { at: "88% 40%", alpha: 0.85 },
});

/** Dark ink band (Figma "CTA" and "From CAD to Track"): glows over #07101F. */
export function inkGlow(mirrored = false): string {
  return mirrored
    ? sectionGlow({ maroon: { at: "10% 70%", alpha: 0.22 }, blue: { at: "88% 40%", alpha: 0.65 }, base: "#07101f" })
    : sectionGlow({ maroon: { at: "90% 70%", alpha: 0.22 }, blue: { at: "12% 40%", alpha: 0.65 }, base: "#07101f" });
}
