// Small lossy copies of the contour texture (assets/brand/contour-white.png).
//
// The texture sits behind every hero and the footer at 3–10% opacity. Its lines live in the
// alpha channel, which next/image always keeps lossless, so the optimised file stayed 230 KB on
// phones and ~950 KB on wide screens. These copies compress alpha too (invisible at that opacity):
//
//   public/images/brand/contour-white-800.webp    phones and tablets (~70 KB)
//   public/images/brand/contour-white-1600.webp   desktops (~200 KB)
//
// Used by src/components/ui/ContourTexture.tsx. Run: npm run textures
import { writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const src = path.join(ROOT, "assets/brand/contour-white.png");

for (const width of [800, 1600]) {
  const out = await sharp(src).resize({ width }).webp({ quality: 30, alphaQuality: 30, effort: 6 }).toBuffer();
  const rel = `public/images/brand/contour-white-${width}.webp`;
  await writeFile(path.join(ROOT, rel), out);
  console.log(`${rel}  ${Math.round(out.length / 1024)} KB`);
}
