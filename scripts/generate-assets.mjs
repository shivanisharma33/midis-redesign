// Generates MIDIS' original raster artwork (orange motion-blur silhouettes, flame
// gradients, glass glow, case-study covers...) by rendering SVG in headless Chrome.
// Run: node scripts/generate-assets.mjs   -> writes to public/assets/
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("public/assets");
fs.mkdirSync(OUT, { recursive: true });

// ---------- building blocks ----------
const grain = (o = 0.18) => `
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/>
  <feColorMatrix type="saturate" values="0"/></filter>
  <rect width="100%" height="100%" filter="url(#grain)" opacity="${o}" style="mix-blend-mode:overlay"/>`;

const blur = (id, x, y = x) =>
  `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${x} ${y}"/></filter>`;

// front-facing head & shoulders, drawn in a 400x600 box
const bust = (hair = 0) => {
  const hairs = [
    `<ellipse cx="200" cy="160" rx="92" ry="104"/>`,
    `<path d="M95 190 C80 80 160 40 215 52 C300 64 330 140 312 230 C330 330 320 420 290 470 L110 470 C80 400 70 300 95 190Z"/>`,
    `<path d="M110 150 C120 70 190 50 240 70 C300 90 310 150 296 190 C280 150 250 130 200 128 C150 130 120 160 110 190Z"/>`,
    `<path d="M100 200 C90 100 150 60 210 62 C280 66 320 120 305 210 C330 260 300 300 290 280 C292 230 280 180 200 150 C140 170 110 230 112 290 C90 300 80 250 100 200Z"/>`,
  ];
  return `<g>${hairs[hair % hairs.length]}
    <ellipse cx="200" cy="190" rx="70" ry="88"/>
    <path d="M168 260 L232 260 L240 345 L160 345Z"/>
    <path d="M30 600 C30 455 105 392 200 386 C295 392 370 455 370 600Z"/></g>`;
};

// side profile facing left, drawn in a 400x600 box
const profile = () => `<path d="M232 118 C172 108 132 150 129 205 C128 225 121 238 111 252 C105 260 112 266 121 268 C118 280 123 288 127 292 C123 300 127 310 137 312 C151 316 161 322 163 340 L160 372 C118 388 72 424 52 520 L48 600 L384 600 L382 482 C362 422 322 392 292 382 L286 322 C312 292 322 252 317 206 C312 150 282 124 232 118Z"/>`;

const svg = (w, h, body, defs = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>${body}</svg>`;

// Motion-blurred figure: blurred trails + a softer core silhouette.
const figure = (shape, { x, y, s, fill = "#1a0300", flip = false, trail = 60 }) => {
  const tf = `translate(${x} ${y}) scale(${flip ? -s : s} ${s})${flip ? " translate(-400 0)" : ""}`;
  return `
    <g transform="${tf}" fill="${fill}" opacity="0.55" filter="url(#mb)">${shape}</g>
    <g transform="translate(${trail} 0) ${tf}" fill="${fill}" opacity="0.35" filter="url(#mb)">${shape}</g>
    <g transform="${tf}" fill="${fill}" opacity="0.92" filter="url(#soft)">${shape}</g>`;
};

const orangeField = (w, h, a = "#ff5a1f", b = "#c21a00", c = "#3a0500") => `
  <linearGradient id="of" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>
  <radialGradient id="glow" cx=".3" cy=".25" r=".7"><stop offset="0" stop-color="#ffb070" stop-opacity=".8"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient>
  ${blur("mb", 38, 3)}${blur("soft", 6)}${blur("streak", 30, 2)}`;

const streaks = (w, h, n = 14, color = "#ffd0a0", seed = 1) => {
  let r = seed;
  const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  let s = "";
  for (let i = 0; i < n; i++) {
    const y = rnd() * h, x = rnd() * w * 0.6, len = w * (0.3 + rnd() * 0.6);
    s += `<rect x="${x}" y="${y}" width="${len}" height="${2 + rnd() * 10}" fill="${color}" opacity="${0.08 + rnd() * 0.2}" filter="url(#streak)"/>`;
  }
  return s;
};

const vignette = (o = 0.75) => `
  <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${o}"/></radialGradient>`;


// Editorial "studio" portrait: soft backdrop + motion-blurred dark figure(s)
const studio = (name, w, h, [a, b], figs, fig = "#151110") =>
  add(name, w, h,
    `<linearGradient id="sb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
     <radialGradient id="sl" cx=".72" cy=".2" r=".65"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
     ${blur("mb", 30, 3)}${blur("soft", 5)}${blur("streak", 30, 2)}${vignette(0.25)}`,
    `<rect width="100%" height="100%" fill="url(#sb)"/><rect width="100%" height="100%" fill="url(#sl)"/>
     ${figs.map((f) => figure(f.shape, { fill: fig, trail: 45, ...f })).join("")}
     <rect width="100%" height="100%" fill="url(#vig)"/>${grain(0.14)}`);

// ---------- asset definitions ----------
const assets = [];
const add = (name, w, h, defs, body, type = "jpeg") => assets.push({ name, w, h, html: svg(w, h, body, defs), type });

// Process / opportunity / contact: orange motion-blur portraits
const portraitSet = [
  ["process-1", profile(), { flip: false, hair: 0 }, ["#ff5a1f", "#d22a00", "#4a0800"]],
  ["process-2", bust(2), { flip: false }, ["#ff4a12", "#c41f00", "#3a0500"]],
  ["process-3", profile(), { flip: true }, ["#ff6a1a", "#ff4d0d", "#7a1200"]],
  ["process-4", bust(1), { flip: true }, ["#ff5a1f", "#b81800", "#2a0300"]],
  ["opportunity-insight", profile(), { flip: false }, ["#ff6a1f", "#d23000", "#3a0500"]],
  ["contact", bust(3), { flip: false }, ["#ff5212", "#c42200", "#250200"]],
];
for (const [name, shape, opt, cols] of portraitSet) {
  const w = 700, h = 1000;
  add(name, w, h, orangeField(w, h, ...cols) + vignette(0.5),
    `<rect width="100%" height="100%" fill="url(#of)"/><rect width="100%" height="100%" fill="url(#glow)"/>
     ${streaks(w, h, 18, "#ffc59a", name.length * 7)}
     ${figure(shape, { x: opt.flip ? 160 : 90, y: 230, s: 1.25, flip: opt.flip, fill: "#1c0200" })}
     ${streaks(w, h, 10, "#ff9a5a", name.length * 13)}
     <rect width="100%" height="100%" fill="url(#vig)"/>${grain(0.22)}`);
}

// Hero band: deep red, big portrait, light streak across eyes
{
  const w = 1920, h = 760;
  add("hero-band", w, h,
    `<linearGradient id="hb" x1="0" x2="1"><stop offset="0" stop-color="#9e0008"/><stop offset=".45" stop-color="#d0000d"/><stop offset="1" stop-color="#e8101a"/></linearGradient>
     <radialGradient id="hl" cx=".5" cy=".55" r=".45"><stop offset="0" stop-color="#ff5a3a" stop-opacity=".55"/><stop offset="1" stop-color="#ff0000" stop-opacity="0"/></radialGradient>
     <linearGradient id="face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0505"/><stop offset=".5" stop-color="#5a0f0a"/><stop offset="1" stop-color="#140202"/></linearGradient>
     ${blur("mb", 26, 4)}${blur("soft", 4)}${blur("streak", 40, 6)}${blur("hair", 10)}${vignette(0.45)}`,
    `<rect width="100%" height="100%" fill="url(#hb)"/><rect width="100%" height="100%" fill="url(#hl)"/>
     ${figure(profile(), { x: 620, y: -120, s: 1.75, fill: "#1a0101", trail: 90 })}
     <rect x="700" y="250" width="520" height="70" rx="35" fill="#ff9a80" opacity=".28" filter="url(#streak)"/>
     ${streaks(w, h, 16, "#ff8a70", 5)}
     <rect width="100%" height="100%" fill="url(#vig)"/>${grain(0.2)}`);
}

// Fiery fill for the MARKETING display word
{
  const w = 1800, h = 520;
  add("hero-text-fill", w, h,
    `<linearGradient id="tf" x1="0" x2="1"><stop offset="0" stop-color="#5a0400"/><stop offset=".18" stop-color="#ff5a00"/><stop offset=".36" stop-color="#ff6a00"/><stop offset=".48" stop-color="#1a0200"/><stop offset=".62" stop-color="#ff5c00"/><stop offset=".8" stop-color="#ff4a00"/><stop offset="1" stop-color="#4a0300"/></linearGradient>
     <radialGradient id="tg" cx=".3" cy=".4" r=".5"><stop offset="0" stop-color="#ff9a3a" stop-opacity=".7"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
     ${blur("streak", 40, 8)}${blur("mb", 60, 6)}`,
    `<rect width="100%" height="100%" fill="url(#tf)"/><rect width="100%" height="100%" fill="url(#tg)"/>
     <ellipse cx="900" cy="560" rx="500" ry="200" fill="#2a0300" opacity=".7" filter="url(#mb)"/>
     <ellipse cx="1500" cy="80" rx="300" ry="120" fill="#3a0400" opacity=".6" filter="url(#mb)"/>
     ${streaks(w, h, 20, "#ffb070", 3)}${grain(0.15)}`);
}

// Services dark background with amber light swirl
{
  const w = 1920, h = 1000;
  add("services-bg", w, h,
    `<radialGradient id="sb" cx=".6" cy=".4" r=".8"><stop offset="0" stop-color="#2a1206"/><stop offset="1" stop-color="#0c0401"/></radialGradient>
     <linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#ffb46a" stop-opacity="0"/><stop offset=".5" stop-color="#ffb46a"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></linearGradient>
     ${blur("b1", 30)}${blur("b2", 8)}`,
    `<rect width="100%" height="100%" fill="url(#sb)"/>
     <path d="M500 1000 C700 600 1000 300 1500 120 C1700 60 1900 120 1950 180" stroke="url(#sw)" stroke-width="160" fill="none" opacity=".35" filter="url(#b1)"/>
     <path d="M560 1000 C760 620 1040 330 1520 160" stroke="#ffd2a0" stroke-width="14" fill="none" opacity=".35" filter="url(#b2)"/>
     <path d="M620 1000 C820 660 1100 380 1600 210" stroke="#ff8a3a" stroke-width="40" fill="none" opacity=".25" filter="url(#b1)"/>
     ${Array.from({ length: 26 }, (_, i) => `<circle cx="${900 + ((i * 137) % 700)}" cy="${120 + ((i * 89) % 600)}" r="${2 + (i % 4)}" fill="#ffd9b0" opacity="${0.25 + (i % 5) / 10}"/>`).join("")}
     ${grain(0.18)}`);
}

// Testimonial backdrop: glowing glass rounded square
{
  const w = 1920, h = 1200;
  add("testimonial-bg", w, h,
    `<radialGradient id="tb" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#2a1205"/><stop offset="1" stop-color="#080200"/></radialGradient>
     <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe0b0"/><stop offset=".5" stop-color="#ff9a3a" stop-opacity=".4"/><stop offset="1" stop-color="#ffcf8a"/></linearGradient>
     ${blur("b1", 60)}${blur("b2", 6)}${blur("b3", 120, 20)}`,
    `<rect width="100%" height="100%" fill="url(#tb)"/>
     <ellipse cx="900" cy="700" rx="700" ry="140" fill="#ff8a2a" opacity=".22" filter="url(#b3)" transform="rotate(-25 900 700)"/>
     <ellipse cx="1300" cy="40" rx="200" ry="120" fill="#8a6aa0" opacity=".25" filter="url(#b1)"/>
     <g transform="rotate(-18 960 600)">
       <rect x="760" y="420" width="400" height="360" rx="90" fill="#ff9a3a" opacity=".25" filter="url(#b1)"/>
       <rect x="760" y="420" width="400" height="360" rx="90" fill="none" stroke="url(#gl)" stroke-width="14" opacity=".9" filter="url(#b2)"/>
       <rect x="790" y="450" width="340" height="300" rx="70" fill="none" stroke="#ffd2a0" stroke-width="4" opacity=".5"/>
     </g>
     ${Array.from({ length: 18 }, (_, i) => `<circle cx="${1050 + ((i * 53) % 260)}" cy="${300 + ((i * 71) % 200)}" r="${3 + (i % 5)}" fill="none" stroke="#ffcf9a" stroke-width="2" opacity=".6"/>`).join("")}
     ${grain(0.15)}`);
}

// Service visuals (one per service)
const serviceVisuals = [
  // Digital marketing: rising bars + orb
  `<rect width="100%" height="100%" fill="#f3ece2"/>
   <circle cx="520" cy="260" r="170" fill="url(#o1)" filter="url(#s)"/>
   ${[0, 1, 2, 3, 4].map((i) => `<rect x="${110 + i * 105}" y="${880 - (i + 1) * 110}" width="70" height="${(i + 1) * 110}" rx="16" fill="${i === 4 ? "#ff4c39" : "#1a1410"}" opacity="${i === 4 ? 1 : 0.15 + i * 0.15}"/>`).join("")}
   <path d="M120 760 L240 680 L350 700 L460 560 L600 430" stroke="#ff4c39" stroke-width="10" fill="none" stroke-linecap="round"/>`,
  // Visual identity: type & swatches
  `<rect width="100%" height="100%" fill="#0f0b09"/>
   <text x="80" y="420" font-family="Bebas Neue, Impact, sans-serif" font-size="340" fill="url(#o1)">Aa</text>
   ${["#ff4c39", "#ffa69d", "#f4efe7", "#881f14"].map((c, i) => `<circle cx="${140 + i * 150}" cy="700" r="58" fill="${c}"/>`).join("")}
   <rect x="80" y="820" width="540" height="2" fill="#ffffff" opacity=".25"/>`,
  // Brand strategy: concentric target
  `<rect width="100%" height="100%" fill="url(#o2)"/>
   ${[340, 260, 180, 100].map((r, i) => `<circle cx="350" cy="500" r="${r}" fill="none" stroke="#fff" stroke-width="3" opacity="${0.25 + i * 0.18}"/>`).join("")}
   <circle cx="350" cy="500" r="40" fill="#fff"/>
   <path d="M350 500 L620 220" stroke="#1a0200" stroke-width="8"/><path d="M600 210 L640 205 L630 245Z" fill="#1a0200"/>`,
  // Media planning: screens grid
  `<rect width="100%" height="100%" fill="#1a1210"/>
   ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${80 + (i % 2) * 290}" y="${120 + Math.floor(i / 2) * 260}" width="250" height="210" rx="22" fill="${i === 2 ? "url(#o1)" : "#2a201c"}"/>`).join("")}
   <circle cx="205" cy="225" r="40" fill="#ff4c39"/><path d="M195 205 L225 225 L195 245Z" fill="#fff"/>`,
];
serviceVisuals.forEach((body, i) => {
  add(`service-${i + 1}`, 700, 1000,
    `<radialGradient id="o1" cx=".35" cy=".35"><stop offset="0" stop-color="#ffb070"/><stop offset=".6" stop-color="#ff4c39"/><stop offset="1" stop-color="#a51d0f"/></radialGradient>
     <linearGradient id="o2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6a3a"/><stop offset="1" stop-color="#a51d0f"/></linearGradient>${blur("s", 2)}`,
    body + grain(0.12));
});

// Case-study covers (fictional MIDIS client brands)
const works = [
  ["work-lumora", ["#c9ccd2", "#f0a040", "#ff2a10"], "Lumora", "#fff", "light"],
  ["work-voltix", ["#050a2a", "#0a2a9a", "#5a8aff"], "voltix", "#fff", "dark"],
  ["work-meridian", ["#e0dedc", "#ff4a12", "#bfbfbf"], "Meridian", "#fff", "split"],
  ["work-northcap", ["#0a0612", "#2a0a3a", "#ff5a2a"], "northcap", "#fff", "dark"],
];
for (const [name, [a, b, c], word, fg, mode] of works) {
  const w = 1200, h = 1100;
  const mark = mode === "dark"
    ? `<rect x="250" y="500" width="70" height="70" fill="${fg}"/><path d="M320 570 L380 570 L380 640 L340 640Z" fill="${fg}"/>`
    : `<circle cx="300" cy="560" r="70" fill="${fg}" opacity=".9"/><path d="M300 500 L340 620 L300 600 L260 620Z" fill="${a}"/>`;
  add(name, w, h,
    `<radialGradient id="wa" cx="${mode === "light" ? ".8" : ".75"}" cy="${mode === "light" ? ".85" : ".15"}" r=".9"><stop offset="0" stop-color="${c}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></radialGradient>
     ${blur("b1", 80)}`,
    `<rect width="100%" height="100%" fill="url(#wa)"/>
     <ellipse cx="${mode === "split" ? 300 : 900}" cy="${mode === "split" ? 200 : 300}" rx="420" ry="900" fill="${mode === "dark" ? "#000" : "#fff"}" opacity=".25" filter="url(#b1)" transform="rotate(30 600 550)"/>
     ${mark}
     <text x="420" y="600" font-family="Urbanist, Arial, sans-serif" font-weight="500" font-size="130" letter-spacing="-4" fill="${fg}">${word}</text>
     ${grain(0.2)}`);
}

// Blog covers
const blogs = [
  ["blog-campaigns", `<rect width="100%" height="100%" fill="#f1e9df"/><circle cx="820" cy="380" r="260" fill="url(#o1)"/>
     ${[0, 1, 2, 3].map((i) => `<rect x="${140 + i * 120}" y="${640 - i * 80}" width="80" height="${140 + i * 80}" rx="14" fill="#1a1410" opacity="${0.25 + i * 0.2}"/>`).join("")}
     <path d="M150 300 L520 300" stroke="#ff4c39" stroke-width="6" stroke-dasharray="18 14"/>`],
  ["blog-psychology", `<rect width="100%" height="100%" fill="#0e0e0e"/>
     ${Array.from({ length: 24 }, (_, i) => `<path d="M0 ${40 + i * 34} C300 ${10 + i * 34} 600 ${80 + i * 34} 1200 ${30 + i * 34}" stroke="#f4efe7" stroke-width="10" fill="none" opacity=".85"/>`).join("")}
     <ellipse cx="600" cy="420" rx="260" ry="190" fill="url(#o1)"/>`],
  ["blog-design", `<rect width="100%" height="100%" fill="#2a1a12"/><rect x="380" y="200" width="440" height="520" rx="30" fill="#f1e6d4"/>
     <path d="M470 200 C470 90 730 90 730 200" stroke="#f1e6d4" stroke-width="22" fill="none"/>
     <text x="600" y="470" text-anchor="middle" font-family="Bebas Neue, Impact" font-size="120" fill="#ff4c39">MIDIS</text>`],
  ["blog-media", `<rect width="100%" height="100%" fill="#ece6dc"/>
     <rect x="360" y="180" width="480" height="440" rx="10" fill="#fff"/>
     ${Array.from({ length: 8 }, (_, i) => `<rect x="400" y="${220 + i * 48}" width="${200 + ((i * 97) % 200)}" height="14" rx="7" fill="#1a1410" opacity=".2"/>`).join("")}
     <circle cx="200" cy="260" r="90" fill="#1a1410"/><circle cx="200" cy="260" r="45" fill="#3a3a3a"/>
     <circle cx="1000" cy="620" r="110" fill="#1a1410"/><circle cx="1000" cy="620" r="55" fill="#3a3a3a"/>
     <rect x="900" y="160" width="160" height="200" fill="#ff4c39" transform="rotate(15 980 260)"/>`],
];
for (const [name, body] of blogs) {
  add(name, 1200, 800,
    `<radialGradient id="o1" cx=".35" cy=".35"><stop offset="0" stop-color="#ffb070"/><stop offset=".6" stop-color="#ff4c39"/><stop offset="1" stop-color="#a51d0f"/></radialGradient>`,
    body + grain(0.12));
}

// Team / avatars / values / opportunity / career: editorial motion-blur portraits
const teamDefs = [
  ["team-1", ["#ebe7e1", "#c8c0b5"], bust(2), false],
  ["team-2", ["#e7e3dd", "#b5ada2"], profile(), false],
  ["team-3", ["#eee9e2", "#d2c8bc"], bust(0), true],
  ["team-4", ["#e9e3da", "#c4b8aa"], bust(3), false],
  ["team-5", ["#ded5cb", "#b4a594"], profile(), true],
  ["team-6", ["#efe9e2", "#cdc3b8"], bust(1), false],
];
for (const [name, cols, shape, flip] of teamDefs)
  studio(name, 600, 800, cols, [{ shape, x: flip ? 90 : 60, y: 200, s: 1.2, flip }]);
studio("values", 1200, 720, ["#ff7a2e", "#8a1600"], [
  { shape: bust(1), x: 60, y: 210, s: 0.95 },
  { shape: bust(3), x: 380, y: 150, s: 1.05 },
  { shape: profile(), x: 700, y: 190, s: 1.0, flip: true },
  { shape: bust(0), x: 860, y: 90, s: 0.9 },
], "#1c0300");
studio("opportunity-growth", 700, 1000, ["#bcb3a8", "#4a423a"], [{ shape: bust(2), x: 110, y: 230, s: 1.2 }], "#1a1410");
studio("career-portrait", 1000, 640, ["#d9b8a8", "#efe4d8"], [{ shape: bust(1), x: 330, y: 110, s: 1.05 }], "#1c1412");

// Award trophy
add("award", 500, 640,
  `<linearGradient id="ab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f4f4"/><stop offset="1" stop-color="#d6d6d6"/></linearGradient>${blur("sh", 14)}`,
  `<rect width="100%" height="100%" fill="url(#ab)"/>
   <ellipse cx="260" cy="560" rx="120" ry="18" fill="#000" opacity=".25" filter="url(#sh)"/>
   <path d="M190 110 L320 110 L320 560 L190 560Z" fill="#ff6a1a"/>
   <path d="M190 110 L320 110 L320 230 L250 300 L190 230Z" fill="#1a1a1a"/>
   <path d="M190 330 L320 420 L320 470 L190 380Z" fill="#1a1a1a"/>
   <rect x="200" y="480" width="110" height="60" fill="#111"/><rect x="212" y="494" width="60" height="6" fill="#fff" opacity=".6"/>
   <rect x="212" y="508" width="40" height="4" fill="#fff" opacity=".4"/>${grain(0.08)}`);

// Open Graph image
{
  const w = 1200, h = 630;
  add("og", w, h,
    `<linearGradient id="og" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ff6a1f"/><stop offset=".6" stop-color="#c81f0d"/><stop offset="1" stop-color="#2a0300"/></linearGradient>`,
    `<rect width="100%" height="100%" fill="#f4efe7"/>
     <text x="600" y="400" text-anchor="middle" font-family="Bebas Neue, Impact" font-size="360" fill="url(#og)">MIDIS</text>
     <text x="600" y="500" text-anchor="middle" font-family="Urbanist, Arial" font-size="40" fill="#0a0a0a">Brand · Marketing · Media</text>${grain(0.08)}`);
}

// ---------- render ----------
const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
const page = await browser.newPage();
const fontCss = `<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Urbanist:wght@400;500;600&display=block" rel="stylesheet">`;
// Only abstract textures are still generated; photos, logos and team portraits are MIDIS's own assets from midis.in.
const KEEP = new Set(["hero-text-fill"]);
for (const a of assets.filter((x) => KEEP.has(x.name))) {
  await page.setViewportSize({ width: a.w, height: a.h });
  await page.setContent(`<html><head>${fontCss}<style>html,body{margin:0;background:#000}</style></head><body>${a.html}</body></html>`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const file = path.join(OUT, `${a.name}.${a.type === "png" ? "png" : "jpg"}`);
  await page.screenshot({ path: file, type: a.type, quality: a.type === "jpeg" ? 86 : undefined, clip: { x: 0, y: 0, width: a.w, height: a.h } });
  console.log("wrote", path.relative(process.cwd(), file));
}
await browser.close();
