/**
 * Prints the /resume page of the static export to a PDF.
 *
 *   npm run build && npm run resume:pdf
 *
 * Needs a local Chrome/Chromium (set CHROME_PATH if it is not in the default
 * macOS location). The PDF is written to public/assets so it ships with every
 * later build; re-run this whenever the résumé content changes.
 */
import { execFile } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");
const target = path.join(root, "public/assets/Jash-Garach-Resume.pdf");
const chrome =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

if (!fs.existsSync(path.join(outDir, "resume/index.html"))) {
  console.error("[resume] out/resume/index.html not found — run `npm run build` first.");
  process.exit(1);
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

// Minimal static server that mounts out/ at the deployment base path.
const server = http.createServer((req, res) => {
  let pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  if (basePath && pathname.startsWith(basePath)) pathname = pathname.slice(basePath.length);
  let file = path.join(outDir, pathname);
  if (!file.startsWith(outDir)) return res.writeHead(403).end();
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": types[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();

// A throwaway profile keeps this run separate from any Chrome already open.
const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "resume-pdf-"));

try {
  // Async on purpose: the server above must stay responsive while Chrome runs.
  await promisify(execFile)(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-pdf-header-footer",
      `--user-data-dir=${profileDir}`,
      `--print-to-pdf=${target}`,
      `http://127.0.0.1:${port}${basePath}/resume/`,
    ],
    { timeout: 60_000 },
  );
  fs.copyFileSync(target, path.join(outDir, "assets/Jash-Garach-Resume.pdf"));
  console.log(`[resume] wrote ${path.relative(root, target)} (${Math.round(fs.statSync(target).size / 1024)} KB)`);
} finally {
  server.close();
  fs.rmSync(profileDir, { recursive: true, force: true });
}
