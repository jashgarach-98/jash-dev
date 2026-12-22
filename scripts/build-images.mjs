/**
 * Generates every portrait variant used on the site from one source photo.
 *
 *   node scripts/build-images.mjs
 *
 * To change the photograph, replace public/assets/profile.jpg (ideally a
 * 1600px+ original) and re-run this script. Crops are fractions of the source
 * and sizes above the source resolution are skipped, so a larger original
 * simply yields sharper variants. If the new photo is framed differently,
 * adjust the `crop` fractions below.
 *
 * The widths actually produced are written to lib/portrait-manifest.json,
 * which components/site/Portrait.tsx reads — nothing else needs editing.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "public/assets/profile.jpg");
const outDir = path.join(root, "public/assets/portrait");

/** left/top/width/height are fractions of the source image. */
const variants = [
  // 4:5 — the full frame: about section and the social sharing image
  { name: "full", crop: { left: 0, top: 0, width: 1, height: 1 }, widths: [360, 576, 760, 1080] },
  // 1:1 — head and shoulders: shown as a circle in the homepage hero
  { name: "headshot", crop: { left: 0.08, top: 0.064, width: 0.802, height: 0.642 }, widths: [320, 640, 960] },
  // 1:1 tight — avatar, structured data
  { name: "square", crop: { left: 0.205, top: 0.086, width: 0.553, height: 0.4425 }, widths: [160, 400, 800] },
];

// Start clean so variants from a previous photo never linger.
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const meta = await sharp(source).metadata();
const manifest = {};

for (const variant of variants) {
  const region = {
    left: Math.round(variant.crop.left * meta.width),
    top: Math.round(variant.crop.top * meta.height),
    width: Math.round(variant.crop.width * meta.width),
    height: Math.round(variant.crop.height * meta.height),
  };
  const ratio = region.height / region.width;
  manifest[variant.name] = { ratio: Number(ratio.toFixed(4)), widths: [] };

  // Never upscale: cap each size at the crop's own width, then drop any size
  // that lands within 25% of the next one so near-duplicates aren't shipped.
  const capped = [...new Set(variant.widths.map((width) => Math.min(width, region.width)))];
  const widths = capped.filter((w, i) => i === capped.length - 1 || capped[i + 1] >= w * 1.25);

  for (const w of widths) {
    const base = sharp(source).extract(region).resize({ width: w });
    const stem = path.join(outDir, `${variant.name}-${w}`);

    await base.clone().avif({ quality: 55, effort: 6 }).toFile(`${stem}.avif`);
    await base.clone().webp({ quality: 78 }).toFile(`${stem}.webp`);
    await base.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(`${stem}.jpg`);

    manifest[variant.name].widths.push(w);
    console.log(`[images] ${variant.name}-${w} (${w}×${Math.round(w * ratio)})`);
  }
}

fs.writeFileSync(
  path.join(root, "lib/portrait-manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);
console.log("[images] wrote lib/portrait-manifest.json");
