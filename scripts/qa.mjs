// QA sweep: every route x viewport width -> horizontal overflow, console errors,
// failed requests and broken internal links. Usage: node scripts/qa.mjs [baseUrl]
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3210";
const widths = [1920, 1440, 1366, 1280, 1024, 768, 430, 390, 375, 320];
const routes = [
  "/", "/service", "/work", "/work/ai-chatbot-for-client-b", "/work/seo-content-for-client-c", "/work/branding-revamp-for-client-a", "/work/generative-ai-for-client-d", "/about", "/pricing",
  "/blog", "/blog/how-midis-is-transforming-businesses-with-smart-digital-growth",
  "/career", "/contact", "/style-guide", "/licenses",
  "/changelog", "/coming-soon", "/instructions", "/401", "/privacy-policy", "/404",
];

const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
const problems = [];
const links = new Set();

for (const width of widths) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await ctx.newPage();
  let current = "";
  page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") problems.push(`[${width}] ${current} console.${m.type()}: ${m.text().slice(0, 200)}`); });
  page.on("pageerror", (e) => problems.push(`[${width}] ${current} pageerror: ${e.message.slice(0, 200)}`));
  page.on("requestfailed", (r) => problems.push(`[${width}] ${current} requestfailed: ${r.url()}`));
  page.on("response", (r) => { if (r.status() >= 400 && !r.url().endsWith("/404") && r.url().startsWith(base)) problems.push(`[${width}] ${current} HTTP ${r.status()}: ${r.url()}`); });
  for (const route of routes) {
    current = route;
    await page.goto(base + route, { waitUntil: "load" });
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 700) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(40); }
    await page.waitForTimeout(300);
    const res = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const over = document.documentElement.scrollWidth - vw;
      const culprits = over > 0 ? Array.from(document.querySelectorAll("body *")).filter((el) => { const r = el.getBoundingClientRect(); return r.right > vw + 1 && getComputedStyle(el).position !== "fixed"; }).slice(0, 3).map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`) : [];
      const hidden = Array.from(document.querySelectorAll("[data-reveal]")).filter((el) => getComputedStyle(el).opacity === "0").length;
      const brokenImgs = Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0 && i.loading !== "lazy").map((i) => i.src);
      const hrefs = Array.from(document.querySelectorAll("a[href]")).map((a) => a.getAttribute("href"));
      return { over, culprits, hidden, brokenImgs, hrefs };
    });
    if (res.over > 0) problems.push(`[${width}] ${route} horizontal overflow ${res.over}px: ${res.culprits.join(" | ")}`);
    if (res.hidden) problems.push(`[${width}] ${route} ${res.hidden} reveal element(s) still hidden after full scroll`);
    res.brokenImgs.forEach((s) => problems.push(`[${width}] ${route} broken image ${s}`));
    res.hrefs.forEach((hr) => hr && hr.startsWith("/") && links.add(hr.split("#")[0]));
  }
  await ctx.close();
}

// Verify every internal link resolves.
for (const l of links) {
  if (!l) continue;
  const r = await fetch(base + l);
  if (r.status >= 400 && l !== "/404") problems.push(`broken link ${l} -> ${r.status}`);
}
await browser.close();
console.log(`Checked ${routes.length} routes x ${widths.length} widths, ${links.size} internal links.`);
console.log(problems.length ? problems.join("\n") : "No problems found.");
