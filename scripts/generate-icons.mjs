// Builds the site icons from the Cerberus mark (public/images/brand/logo-icon-white.svg):
// the white mark on a rounded navy square, which stays readable at 16 px on light and dark tabs.
//
//   src/app/icon.svg        modern browsers (Next serves it as <link rel="icon">)
//   src/app/favicon.ico     16, 32 and 48 px, for browsers and tools that only ask for /favicon.ico
//   src/app/apple-icon.png  180 px, iOS home screen
//
// Run: npm run icons
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const NAVY = "#0e1f3d";

const mark = await readFile(path.join(ROOT, "public/images/brand/logo-icon-white.svg"), "utf8");
// Keep the mark's own coordinate system (44×49) by nesting it as an inner <svg>.
const inner = mark.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");

/** Mark centred on a 64×64 rounded square; `rounded` false gives a full square (iOS adds its own mask). */
function iconSvg({ rounded = true } = {}) {
  const markHeight = 44;
  const markWidth = (44 / 49) * markHeight;
  const x = (64 - markWidth) / 2;
  const y = (64 - markHeight) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect width="64" height="64" rx="${rounded ? 14 : 0}" fill="${NAVY}"/>
<svg x="${x.toFixed(2)}" y="${y}" width="${markWidth.toFixed(2)}" height="${markHeight}" viewBox="0 0 44 49" fill="none">${inner}</svg>
</svg>
`;
}

const png = (svg, size) => sharp(Buffer.from(svg), { density: 72 * (size / 64) * 4 }).resize(size, size).png().toBuffer();

/** A .ico file whose entries are PNGs (supported by every current browser and by Windows Vista+). */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + 16 * images.length;
  for (const { size, data } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); // palette
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4); // colour planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const rounded = iconSvg();
await writeFile(path.join(ROOT, "src/app/icon.svg"), rounded);

const sizes = [16, 32, 48];
const icoImages = await Promise.all(sizes.map(async (size) => ({ size, data: await png(rounded, size) })));
await writeFile(path.join(ROOT, "src/app/favicon.ico"), ico(icoImages));

await writeFile(path.join(ROOT, "src/app/apple-icon.png"), await png(iconSvg({ rounded: false }), 180));

console.log("Wrote src/app/icon.svg, favicon.ico (16/32/48), apple-icon.png (180)");
