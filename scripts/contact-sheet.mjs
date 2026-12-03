// Dev helper: renders a contact sheet of public/assets for quick visual review.
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
const out = process.argv[2];
const files = fs.readdirSync("public/assets").filter((f) => f.endsWith(".jpg"));
const html = `<body style="margin:0;background:#888;display:flex;flex-wrap:wrap;gap:6px;padding:6px;width:1200px">${files
  .map((f) => `<figure style="margin:0;font:11px sans-serif"><img src="data:image/jpeg;base64,${fs.readFileSync(path.join("public/assets", f)).toString("base64")}" style="height:150px;display:block"><figcaption>${f}</figcaption></figure>`)
  .join("")}</body>`;
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1212, height: 800 } });
await p.setContent(html);
await p.screenshot({ path: out, fullPage: true });
await b.close();
