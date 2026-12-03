// Visual QA helper: full-page screenshots of a URL at a given width.
// Usage: node scripts/shot.mjs <url> <outDir> [width=1440] [name]
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [, , url, outDir, widthArg = "1440", nameArg] = process.argv;
if (!url || !outDir) {
  console.error("usage: node scripts/shot.mjs <url> <outDir> [width] [name]");
  process.exit(1);
}
const width = Number(widthArg);
fs.mkdirSync(outDir, { recursive: true });
const name = nameArg ?? (new URL(url).pathname.replace(/\//g, "_") || "_home");

const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: Number(process.env.SCALE ?? 1) });
await page.goto(url, { waitUntil: "load", timeout: 60000 });
// Scroll through the page so scroll-triggered animations play and lazy images load.
const total = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < total; y += 500) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(120);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(800);
const overflow = await page.evaluate(
  () => document.documentElement.scrollWidth - document.documentElement.clientWidth
);
const h = await page.evaluate(() => document.documentElement.scrollHeight);
// Capture in viewport-height slices (sticky/fixed elements break single full-page shots).
const sliceH = 1800;
let i = 0;
for (let y = 0; y < h; y += sliceH) {
  await page.setViewportSize({ width, height: Math.min(sliceH, h - y) });
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, `${name}-${width}-${String(i++).padStart(2, "0")}.png`) });
}
console.log(JSON.stringify({ url, width, height: h, slices: i, horizontalOverflow: overflow }));
await browser.close();
