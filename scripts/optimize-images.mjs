#!/usr/bin/env node
// Converts the original photos (outside the repo) into size-capped WebP files in public/images
// and writes the gallery manifest to src/data/gallery.generated.json.
//
//   npm run images            # only (re)builds outputs older than their source
//   npm run images -- --force # rebuilds everything
//
// Source root for photos/models: $ASSETS_SRC, default the folder above the repo (ITB/Cerberus),
// which holds Gallery/<car>/<event>/*.jpg and CRT/. Figma exports live in the repo: assets/<group>/.

import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.resolve(process.env.ASSETS_SRC ?? path.join(ROOT, ".."));
const OUT = path.join(ROOT, "public", "images");
const MANIFEST = path.join(ROOT, "src", "data", "gallery.generated.json");
const FORCE = process.argv.includes("--force");

export const LIMITS = {
  gallery: { maxBytes: 500_000, maxEdge: 2400, startQuality: 82 },
  banner: { maxBytes: 1_000_000, maxEdge: 2880, startQuality: 85 },
  other: { maxBytes: 500_000, maxEdge: 2000, startQuality: 85 },
  // Flat graphics from Figma: lossless keeps edges and gradients clean; lossy only as fallback.
  figma: { maxBytes: 500_000, maxEdge: 2400, startQuality: 90, lossless: true },
};
const MIN_QUALITY = 70;

// Hero images per page. Mapping verified against the Figma photo library (see docs/PLAN.md).
const BANNERS = [
  ["home", "Gallery/CRT-02/JDMFest/SHL00021.JPG"],
  ["about", "Gallery/CRT-02/Grand Launch/PDA09265.JPG"],
  ["cars", "Gallery/CRT-02/JDMFest/SHL00129.JPG"],
  ["team", "Gallery/CRT-02/OHU/Salinan SHL09703.JPG"],
  ["gallery", "Gallery/CRT-02/Grand Launch/PDA08912.JPG"],
  ["sponsors", "Gallery/CRT-02/Grand Launch/DSCF9647.JPG"],
  ["contact", "Gallery/CRT-02/OHU/Salinan SHL09713.JPG"],
];

// Extra one-off images ([output under public/images, source under ASSETS_SRC]). Empty since the
// CRT-01 livery images were dropped (2026-12-05): the cars use their 3D models and gallery photos.
const OTHER = [];

const IMAGE_EXT = /\.(jpe?g|png)$/i;

export function slugify(name) {
  return name
    .replace(IMAGE_EXT, "")
    .replace(/^(copy of|salinan)\s+/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Encodes `input` as WebP under `limit.maxBytes`, lowering quality first, then dimensions. */
async function encode(input, limit) {
  let edge = limit.maxEdge;
  if (limit.lossless) {
    const res = await sharp(input)
      .resize({ width: edge, height: edge, fit: "inside", withoutEnlargement: true })
      .webp({ lossless: true, effort: 6 })
      .toBuffer({ resolveWithObject: true });
    if (res.data.length <= limit.maxBytes) return { ...res, quality: "lossless" };
  }
  for (;;) {
    // rotate() with no argument bakes the EXIF orientation; sharp drops metadata by default.
    const base = sharp(input).rotate().resize({
      width: edge,
      height: edge,
      fit: "inside",
      withoutEnlargement: true,
    });
    const tryQuality = async (quality) =>
      base.clone().webp({ quality, alphaQuality: 90, effort: 5, smartSubsample: true }).toBuffer({ resolveWithObject: true });

    let best = null;
    let lo = MIN_QUALITY;
    let hi = limit.startQuality;
    // Binary search for the highest quality that fits.
    while (lo <= hi) {
      const q = Math.floor((lo + hi) / 2);
      const res = await tryQuality(q);
      if (res.data.length <= limit.maxBytes) {
        best = { ...res, quality: q };
        lo = q + 1;
      } else {
        hi = q - 1;
      }
    }
    if (best) return best;
    edge = Math.round(edge * 0.85);
  }
}

function isFresh(out, src) {
  return !FORCE && existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs;
}

async function write(outRel, srcAbs, limit) {
  const outAbs = path.join(OUT, outRel);
  mkdirSync(path.dirname(outAbs), { recursive: true });
  if (isFresh(outAbs, srcAbs)) {
    const meta = await sharp(outAbs).metadata();
    return { width: meta.width, height: meta.height, bytes: statSync(outAbs).size, quality: null, skipped: true };
  }
  const { data, info, quality } = await encode(srcAbs, limit);
  writeFileSync(outAbs, data);
  return { width: info.width, height: info.height, bytes: data.length, quality, skipped: false };
}

function listDirs(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
}

async function main() {
  const report = [];
  const log = (kind, rel, r) => {
    report.push({ kind, rel, ...r });
    const kb = (r.bytes / 1000).toFixed(0).padStart(5);
    console.log(`${kind.padEnd(7)} ${kb} kB  ${r.width}x${r.height}  ${r.quality === "lossless" ? "lossless" : `q${r.quality ?? "--"}`}  ${rel}${r.skipped ? "  (up to date)" : ""}`);
  };

  // Gallery: Gallery/<car>/<event>/<photo>
  const galleryRoot = path.join(SRC, "Gallery");
  const events = [];
  for (const car of listDirs(galleryRoot)) {
    for (const event of listDirs(path.join(galleryRoot, car))) {
      const dir = path.join(galleryRoot, car, event);
      const files = readdirSync(dir).filter((f) => IMAGE_EXT.test(f)).sort();
      const used = new Set();
      const photos = [];
      for (const file of files) {
        let slug = slugify(file);
        for (let n = 2; used.has(slug); n++) slug = `${slugify(file)}-${n}`;
        used.add(slug);
        const rel = `gallery/${slugify(car)}/${slugify(event)}/${slug}.webp`;
        const r = await write(rel, path.join(dir, file), LIMITS.gallery);
        log("gallery", rel, r);
        photos.push({
          src: `/images/${rel}`,
          width: r.width,
          height: r.height,
          source: `${car}/${event}/${file}`,
        });
      }
      events.push({ car: slugify(car), carLabel: car, slug: slugify(event), title: event, photos });
    }
  }

  for (const [name, src] of BANNERS) {
    const rel = `banners/${name}.webp`;
    log("banner", rel, await write(rel, path.join(SRC, src), LIMITS.banner));
  }

  for (const [rel, src] of OTHER) {
    log("other", rel, await write(rel, path.join(SRC, src), LIMITS.other));
  }

  // Assets exported from Figma (brand patterns/logos, sponsor logos): assets/<group>/<name>.png
  const exportsRoot = path.join(ROOT, "assets");
  if (existsSync(exportsRoot)) {
    for (const group of listDirs(exportsRoot)) {
      const dir = path.join(exportsRoot, group);
      for (const file of readdirSync(dir).filter((f) => IMAGE_EXT.test(f)).sort()) {
        const rel = `${slugify(group)}/${slugify(file)}.webp`;
        log("other", rel, await write(rel, path.join(dir, file), LIMITS.figma));
      }
    }
  }

  mkdirSync(path.dirname(MANIFEST), { recursive: true });
  writeFileSync(MANIFEST, JSON.stringify({ events }, null, 2) + "\n");

  const count = (k) => report.filter((r) => r.kind === k).length;
  const over = report.filter((r) => r.bytes > LIMITS[r.kind].maxBytes);
  console.log(
    `\n${count("gallery")} gallery, ${count("banner")} banner, ${count("other")} other. ` +
      `Largest gallery: ${Math.max(...report.filter((r) => r.kind === "gallery").map((r) => r.bytes))} B, ` +
      `largest banner: ${Math.max(...report.filter((r) => r.kind === "banner").map((r) => r.bytes))} B.`,
  );
  if (over.length) {
    console.error("Over limit:", over.map((r) => r.rel));
    process.exit(1);
  }
  console.log(`Manifest: ${path.relative(ROOT, MANIFEST)} (${events.length} events)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
