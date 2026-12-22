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

// ── Icon: a serif J with the accent full stop ──────────────────────────────
const icon = (radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${radius}" fill="${INK}"/>
  <text x="27" y="46" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="42" fill="${PAPER}">J</text>
  <circle cx="45" cy="42.5" r="4.25" fill="${ACCENT}"/>
</svg>`;

fs.writeFileSync(path.join(assets, "icon.svg"), icon(14));

const png = (size, radius = 14) =>
  sharp(Buffer.from(icon(radius)), { density: 600 }).resize(size, size).png().toBuffer();

fs.writeFileSync(path.join(assets, "favicon-32.png"), await png(32));
fs.writeFileSync(path.join(assets, "favicon-192.png"), await png(192));
// iOS applies its own mask, so the touch icon is full-bleed.
fs.writeFileSync(path.join(assets, "apple-touch-icon.png"), await png(180, 0));

// favicon.ico: a single 48px PNG in an ICO container.
const ico48 = await png(48);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // one image
header.writeUInt8(48, 6);
header.writeUInt8(48, 7);
header.writeUInt16LE(1, 10); // planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(ico48.length, 14);
header.writeUInt32LE(22, 18); // offset
const ico = Buffer.concat([header, ico48]);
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
