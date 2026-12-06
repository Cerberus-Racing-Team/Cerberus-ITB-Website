// Builds the link-preview image (Open Graph / X / WhatsApp / LinkedIn) from brand files:
// the Home banner photo, a navy fade, the Cerberus mark and the white wordmark, plus the
// yellow/red racing stripes. No text rendering, so no font files are needed.
//
//   src/app/opengraph-image.jpg       1200×630, used by every page that does not set its own
//   src/app/opengraph-image.alt.txt   its alt text
//
// Run: npm run og-image
import { writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const W = 1200;
const H = 630;
const pub = (p) => path.join(ROOT, "public", p);

const photo = await sharp(pub("images/banners/home.webp")).resize(W, H, { fit: "cover", position: "bottom" }).toBuffer();

// Navy fade from the left (where the logo sits) and from the bottom, as in the site's heroes.
const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="l" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#0e1f3d" stop-opacity="0.96"/>
      <stop offset="0.55" stop-color="#0e1f3d" stop-opacity="0.6"/>
      <stop offset="1" stop-color="#0e1f3d" stop-opacity="0.15"/>
    </linearGradient>
    <linearGradient id="b" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0.55" stop-color="#0e1f3d" stop-opacity="0"/>
      <stop offset="1" stop-color="#0e1f3d" stop-opacity="0.9"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#l)"/>
  <rect width="100%" height="100%" fill="url(#b)"/>
  <rect x="0" y="${H - 22}" width="${W}" height="10" fill="#fcd816"/>
  <rect x="0" y="${H - 12}" width="${W}" height="12" fill="#b93326"/>
</svg>`);

const markHeight = 210;
const mark = await sharp(pub("images/brand/logo-icon-white.svg"), { density: 600 }).resize({ height: markHeight }).png().toBuffer();
const wordmarkWidth = 560;
const wordmark = await sharp(pub("images/brand/wordmark-white.webp")).resize({ width: wordmarkWidth }).png().toBuffer();
const wordmarkHeight = (await sharp(wordmark).metadata()).height;

const left = 84;
const top = 150;
const out = await sharp(photo)
  .composite([
    { input: fade, top: 0, left: 0 },
    { input: mark, top, left },
    { input: wordmark, top: top + markHeight + 40, left },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toBuffer();

await writeFile(path.join(ROOT, "src/app/opengraph-image.jpg"), out);
await writeFile(
  path.join(ROOT, "src/app/opengraph-image.alt.txt"),
  "Cerberus Racing Team ITB logo over a photo of the CRT-02 Formula SAE car",
);
console.log(`Wrote src/app/opengraph-image.jpg (${Math.round(out.length / 1024)} KB, ${W}×${H}) (wordmark ${wordmarkWidth}×${wordmarkHeight})`);
