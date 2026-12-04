#!/usr/bin/env node
// Fails (exit 1) if any image in public/images breaks the size rules in docs/PLAN.md:
//   banners/ ≤ 1,000,000 B, everything else ≤ 500,000 B, raster images must be .webp.

import { readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMAGES = path.join(ROOT, "public", "images");

function* walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (!e.name.startsWith(".")) yield p;
  }
}

const problems = [];
const totals = {};
for (const file of walk(IMAGES)) {
  const rel = path.relative(IMAGES, file);
  const group = rel.split(path.sep)[0];
  const limit = group === "banners" ? 1_000_000 : 500_000;
  const size = statSync(file).size;
  totals[group] = (totals[group] ?? 0) + 1;
  if (/\.(jpe?g|png|gif|avif)$/i.test(rel)) problems.push(`${rel}: not WebP`);
  if (size > limit) problems.push(`${rel}: ${size} B > ${limit} B`);
}

console.log("Images per folder:", totals);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("All images within limits.");
