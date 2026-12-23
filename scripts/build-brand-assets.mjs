/**
 * Generates the favicon set and the social sharing image.
 *
 *   node scripts/build-brand-assets.mjs
 *
 * Run after scripts/build-images.mjs (the sharing image uses the full-frame crop).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assets = path.join(root, "public/assets");

const INK = "#16181b";
const PAPER = "#f6f4ef";
const ACCENT = "#ff8a61";
const ACCENT_DEEP = "#b53814";
const MUTED = "#5c5f66";

// ── Logo mark: the Fraunces J with the accent full stop ───────────────────
// The J is the site's display face (Fraunces, weight 600, optical size 36)
// converted to an outline, so the mark renders the same on every device
// instead of depending on an installed font.
const J =
  "M35.13 44.37Q35.13 47.81 32.04 49.9Q28.96 52 23.73 52Q18.81 52 16.11 50.07Q13.41 48.14 13.41 44.93Q13.41 42.94 14.5 41.7Q15.59 40.46 17.49 40.46Q19.09 40.46 20.09 41.57Q21.1 42.69 21.1 44.7L21.1 46.72Q21.1 48.14 21.81 48.95Q22.53 49.76 24.18 49.76Q25.85 49.76 26.94 48.84Q28.03 47.92 28.03 46.16Q28.03 44.79 27.42 43.59Q26.8 42.38 25.99 41.04Q25.18 39.7 24.57 37.95Q23.95 36.21 23.95 33.77L23.95 16.33Q23.95 15.72 23.63 15.31Q23.31 14.91 22.64 14.8L20.63 14.46Q19.98 14.32 19.7 14.01Q19.42 13.71 19.42 13.17Q19.42 12.61 19.8 12.31Q20.18 12 20.93 12L35.08 12Q35.86 12 36.22 12.31Q36.59 12.61 36.59 13.15Q36.59 14.1 35.47 14.43L33.85 14.8Q33.2 14.99 32.85 15.35Q32.51 15.72 32.51 16.3L32.51 33.27Q32.51 35.28 32.9 36.71Q33.29 38.14 33.81 39.31Q34.32 40.48 34.73 41.67Q35.13 42.86 35.13 44.37Z";

const icon = (radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${radius}" fill="${INK}"/>
  <path d="${J}" fill="${PAPER}"/>
  <circle cx="45.34" cy="46.75" r="5.25" fill="${ACCENT}"/>
</svg>`;

// The SVG favicon flips to a paper tile when the browser is in dark mode, so
// it does not sink into a dark tab bar. The PNG and ICO fallbacks stay ink.
const adaptiveIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <style>
    .tile { fill: ${INK}; } .j { fill: ${PAPER}; } .dot { fill: ${ACCENT}; }
    @media (prefers-color-scheme: dark) {
      .tile { fill: ${PAPER}; } .j { fill: ${INK}; } .dot { fill: ${ACCENT_DEEP}; }
    }
  </style>
  <rect class="tile" width="64" height="64" rx="14"/>
  <path class="j" d="${J}"/>
  <circle class="dot" cx="45.34" cy="46.75" r="5.25"/>
</svg>
`;

fs.writeFileSync(path.join(assets, "icon.svg"), adaptiveIcon);

const png = (size, radius = 14) =>
  sharp(Buffer.from(icon(radius)), { density: 600 }).resize(size, size).png().toBuffer();

fs.writeFileSync(path.join(assets, "favicon-32.png"), await png(32));
fs.writeFileSync(path.join(assets, "favicon-192.png"), await png(192));
// iOS applies its own mask, so the touch icon is full-bleed.
fs.writeFileSync(path.join(assets, "apple-touch-icon.png"), await png(180, 0));

// favicon.ico: 16, 32 and 48px PNGs in one ICO container.
const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map((size) => png(size)));
const icoDir = Buffer.alloc(6 + 16 * icoSizes.length);
icoDir.writeUInt16LE(1, 2); // type: icon
icoDir.writeUInt16LE(icoSizes.length, 4);
let icoOffset = icoDir.length;
icoSizes.forEach((size, i) => {
  const entry = 6 + 16 * i;
  icoDir.writeUInt8(size, entry);
  icoDir.writeUInt8(size, entry + 1);
  icoDir.writeUInt16LE(1, entry + 4); // planes
  icoDir.writeUInt16LE(32, entry + 6); // bits per pixel
  icoDir.writeUInt32LE(icoImages[i].length, entry + 8);
  icoDir.writeUInt32LE(icoOffset, entry + 12);
  icoOffset += icoImages[i].length;
});
const ico = Buffer.concat([icoDir, ...icoImages]);
fs.writeFileSync(path.join(root, "app/favicon.ico"), ico);
fs.writeFileSync(path.join(root, "public/favicon.ico"), ico);

// ── Social sharing image, 1200×630 ─────────────────────────────────────────
const W = 1200;
const H = 630;
const photoW = 504; // 4:5 at full height

const text = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${PAPER}"/>
  <text x="72" y="112" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="26" font-weight="500" fill="${INK}">Jash Garach</text>
  <text x="72" y="148" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="24" fill="${MUTED}">Software Engineer · Android &amp; Flutter</text>
  <g font-family="Georgia, 'Times New Roman', serif" font-size="62" fill="${INK}" letter-spacing="-1.2">
    <text x="72" y="290">Android and Flutter</text>
    <text x="72" y="364">apps that stay fast,</text>
    <text x="72" y="438">clear and dependable.</text>
  </g>
  <rect x="72" y="514" width="40" height="2" fill="${ACCENT_DEEP}"/>
  <text x="72" y="560" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="22" fill="${MUTED}">5+ years in mobile · Hyderabad, India</text>
</svg>`;

const manifest = JSON.parse(fs.readFileSync(path.join(root, "lib/portrait-manifest.json"), "utf8"));
const fullWidth = Math.max(...manifest.full.widths);
const photo = await sharp(path.join(assets, `portrait/full-${fullWidth}.jpg`))
  .resize({ width: photoW, height: H, fit: "cover" })
  .toBuffer();

await sharp(Buffer.from(text))
  .composite([{ input: photo, left: W - photoW, top: 0 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(assets, "og.jpg"));

console.log("[brand] icon.svg, favicons, apple-touch-icon, favicon.ico, og.jpg");
