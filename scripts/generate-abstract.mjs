// Renders the site's abstract artwork (orange-gradient brand imagery) to public/assets/abstract/*.webp.
// Everything is drawn from code: no third-party imagery. Run: node scripts/generate-abstract.mjs
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const OUT = "public/assets/abstract";
mkdirSync(OUT, { recursive: true });

const C = {
  accent: "#ff4c39", deep: "#ed2a15", dark: "#a51d0f", amber: "#ff8a3d", gold: "#ffb36b",
  peach: "#ffd2b0", ember: "#5c0d05", night: "#120504", black: "#070302", paper: "#f3eee7",
};

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** Large soft colour field: blurred ellipses on a base colour. */
function mesh(w, h, r, base, blobs) {
  const blur = Math.round(Math.min(w, h) * 0.09);
  const shapes = blobs.map(([color, x, y, s, o = 1]) =>
    `<ellipse cx="${x * w}" cy="${y * h}" rx="${s * w * (0.8 + r() * 0.4)}" ry="${s * h * (0.8 + r() * 0.4)}" fill="${color}" opacity="${o}"/>`).join("");
  return `<rect width="${w}" height="${h}" fill="${base}"/>
  <g filter="url(#blurBig)">${shapes}</g>
  <defs><filter id="blurBig" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${blur}"/></filter></defs>`;
}

/** Silk-like bundle of thin bezier lines. */
function ribbons(w, h, r, { count = 70, y0 = 0.55, amp = 0.22, colors = [C.gold, C.accent, C.dark], width = 2.2, opacity = 0.9, tilt = -0.15 } = {}) {
  width = width * Math.max(1, w / 1600);
  const id = "rib" + Math.floor(r() * 1e6);
  let paths = "";
  const ph = r() * 6;
  for (let i = 0; i < count; i++) {
    const t = i / count;
    const off = (t - 0.5) * h * 0.38;
    const y = (k) => h * y0 + off + Math.sin(ph + k * 2.6 + t * 1.8) * h * amp * (0.6 + t * 0.6) + (k - 0.5) * h * tilt;
    paths += `<path d="M ${-0.1 * w} ${y(0)} C ${0.3 * w} ${y(0.33)}, ${0.6 * w} ${y(0.66)}, ${1.1 * w} ${y(1)}" stroke="url(#${id})" stroke-width="${width}" fill="none" opacity="${Math.min(1, opacity * (0.45 + 0.75 * Math.sin(t * Math.PI))).toFixed(3)}"/>`;
  }
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="${colors[2]}" stop-opacity="0"/><stop offset="0.25" stop-color="${colors[1]}"/><stop offset="0.5" stop-color="${C.peach}"/>
    <stop offset="0.65" stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}" stop-opacity="0.1"/></linearGradient></defs>
    <g filter="url(#silkGlow)">${paths}</g>
    <defs><filter id="silkGlow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${Math.round(w * 0.004)}" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
}

/** Glossy 3D-looking spheres. */
function orbs(w, h, r, list) {
  let out = `<defs>
    <radialGradient id="orb" cx="0.36" cy="0.3" r="0.75"><stop offset="0" stop-color="${C.peach}"/><stop offset="0.22" stop-color="${C.amber}"/>
      <stop offset="0.55" stop-color="${C.accent}"/><stop offset="0.85" stop-color="${C.dark}"/><stop offset="1" stop-color="${C.ember}"/></radialGradient>
    <radialGradient id="orbShine" cx="0.35" cy="0.25" r="0.3"><stop offset="0" stop-color="#fff" stop-opacity="0.75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <filter id="orbShadow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${Math.round(w * 0.025)}"/></filter></defs>`;
  for (const [x, y, s] of list) {
    const R = s * Math.min(w, h);
    out += `<ellipse cx="${x * w + R * 0.15}" cy="${y * h + R * 0.9}" rx="${R * 0.9}" ry="${R * 0.25}" fill="${C.black}" opacity="0.35" filter="url(#orbShadow)"/>
      <circle cx="${x * w}" cy="${y * h}" r="${R}" fill="url(#orb)"/><circle cx="${x * w}" cy="${y * h}" r="${R}" fill="url(#orbShine)"/>`;
  }
  return out;
}

/** Concentric glowing rings. */
function rings(w, h, r, { cx = 0.6, cy = 0.5, n = 14, color = C.accent, max = 0.75, glow = true } = {}) {
  let out = `<defs><filter id="ringGlow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${Math.round(w * 0.006)}" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <linearGradient id="ringG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.gold}"/><stop offset="0.5" stop-color="${color}"/><stop offset="1" stop-color="${C.dark}" stop-opacity="0.2"/></linearGradient></defs><g ${glow ? 'filter="url(#ringGlow)"' : ""}>`;
  const M = Math.max(w, h);
  for (let i = 1; i <= n; i++) {
    const rad = (i / n) ** 1.25 * M * max;
    out += `<circle cx="${cx * w}" cy="${cy * h}" r="${rad}" fill="none" stroke="url(#ringG)" stroke-width="${(1.2 + (n - i) * 0.25).toFixed(2)}" opacity="${(0.95 - i / n * 0.7).toFixed(2)}" stroke-dasharray="${i % 3 === 0 ? `${M * 0.02} ${M * 0.012}` : "none"}"/>`;
  }
  return out + `</g>`;
}

/** Frosted glass panels layered over a colour field. */
function glass(w, h, r, panels) {
  let out = `<defs><linearGradient id="glassFill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.34"/><stop offset="1" stop-color="#fff" stop-opacity="0.06"/></linearGradient>
    <linearGradient id="glassEdge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.8"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.12"/><stop offset="1" stop-color="#fff" stop-opacity="0.45"/></linearGradient>
    <filter id="glassShadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${Math.round(w * 0.02)}"/></filter></defs>`;
  for (const [x, y, pw, ph, rot] of panels) {
    const X = x * w, Y = y * h, W = pw * w, H = ph * h, rad = Math.min(W, H) * 0.12;
    out += `<g transform="rotate(${rot} ${X + W / 2} ${Y + H / 2})">
      <rect x="${X + W * 0.04}" y="${Y + H * 0.08}" width="${W}" height="${H}" rx="${rad}" fill="${C.black}" opacity="0.28" filter="url(#glassShadow)"/>
      <rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="${rad}" fill="url(#glassFill)" stroke="url(#glassEdge)" stroke-width="${Math.max(2, w * 0.0015)}"/></g>`;
  }
  return out;
}

/** Perspective floor grid with a glowing horizon. */
function grid(w, h, r, { horizon = 0.52 } = {}) {
  const hy = h * horizon, vx = w * 0.5;
  let lines = "";
  for (let i = -18; i <= 18; i++) lines += `<line x1="${vx}" y1="${hy}" x2="${vx + i * w * 0.12}" y2="${h * 1.05}" />`;
  for (let j = 1; j <= 14; j++) { const y = hy + (h - hy) * (j / 14) ** 2.1; lines += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" />`; }
  return `<defs><linearGradient id="gridFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.gold}" stop-opacity="0"/><stop offset="0.5" stop-color="${C.accent}" stop-opacity="0.75"/><stop offset="1" stop-color="${C.amber}" stop-opacity="0.95"/></linearGradient>
    <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${C.peach}"/><stop offset="0.35" stop-color="${C.amber}" stop-opacity="0.9"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="${vx}" cy="${hy}" rx="${w * 0.42}" ry="${h * 0.22}" fill="url(#sun)"/>
    <g stroke="url(#gridFade)" stroke-width="${Math.max(1.5, w * 0.0012)}" opacity="0.9"><svg x="0" y="${hy}" width="${w}" height="${h - hy}" viewBox="0 ${hy} ${w} ${h - hy}" overflow="hidden">${lines}</svg></g>`;
}

const grain = (w, h, o = 0.07) => `<defs><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></defs>
  <rect width="${w}" height="${h}" filter="url(#grain)" opacity="${o}" style="mix-blend-mode:overlay"/>`;

const vignette = (w, h, o = 0.55) => `<defs><radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${o}"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#vig)"/>`;

// [name, width, height, seed, build(w,h,r) => svg body]
const ART = [
  ["hero-silk", 2400, 1350, 11, (w, h, r) => mesh(w, h, r, C.night, [[C.dark, 0.2, 0.3, 0.4], [C.accent, 0.75, 0.6, 0.35], [C.amber, 0.9, 0.2, 0.2, 0.7], [C.ember, 0.1, 0.9, 0.35]]) + ribbons(w, h, r, { count: 110, y0: 0.5, amp: 0.2, width: 2.4 }) + vignette(w, h, 0.4)],

  ["process-research", 1200, 1600, 21, (w, h, r) => mesh(w, h, r, C.ember, [[C.accent, 0.3, 0.25, 0.45], [C.dark, 0.8, 0.8, 0.5], [C.amber, 0.7, 0.15, 0.2, 0.6]]) + orbs(w, h, r, [[0.62, 0.52, 0.24], [0.28, 0.72, 0.11], [0.82, 0.8, 0.07]])],
  ["process-strategy", 1200, 1600, 22, (w, h, r) => mesh(w, h, r, C.night, [[C.dark, 0.5, 0.3, 0.5], [C.accent, 0.2, 0.7, 0.35], [C.gold, 0.9, 0.5, 0.2, 0.5]]) + ribbons(w, h, r, { count: 80, y0: 0.55, amp: 0.3, tilt: 0.4, width: 2 })],
  ["process-develop", 1200, 1600, 23, (w, h, r) => mesh(w, h, r, C.dark, [[C.accent, 0.7, 0.3, 0.5], [C.ember, 0.2, 0.85, 0.5], [C.gold, 0.25, 0.2, 0.25, 0.7]]) + glass(w, h, r, [[0.18, 0.3, 0.55, 0.22, -8], [0.32, 0.5, 0.55, 0.22, 6]])],
  ["process-optimize", 1200, 1600, 24, (w, h, r) => mesh(w, h, r, C.night, [[C.accent, 0.5, 0.45, 0.4], [C.ember, 0.1, 0.9, 0.4]]) + rings(w, h, r, { cx: 0.55, cy: 0.42, n: 16, max: 0.85 })],

  ["service-web-designing", 1600, 1800, 31, (w, h, r) => mesh(w, h, r, C.accent, [[C.gold, 0.25, 0.2, 0.4], [C.dark, 0.8, 0.85, 0.5], [C.peach, 0.15, 0.6, 0.2, 0.6]]) + glass(w, h, r, [[0.14, 0.2, 0.5, 0.36, -6], [0.38, 0.42, 0.48, 0.34, 5]])],
  ["service-web-development", 1600, 1800, 32, (w, h, r) => mesh(w, h, r, C.night, [[C.dark, 0.5, 0.2, 0.5], [C.ember, 0.5, 0.95, 0.5]]) + grid(w, h, r, { horizon: 0.5 })],
  ["service-seo", 1600, 1800, 33, (w, h, r) => mesh(w, h, r, C.ember, [[C.accent, 0.4, 0.4, 0.4], [C.gold, 0.15, 0.1, 0.25, 0.6]]) + rings(w, h, r, { cx: 0.42, cy: 0.42, n: 12, max: 0.7 })],
  ["service-graphic", 1600, 1800, 34, (w, h, r) => mesh(w, h, r, C.paper, [[C.peach, 0.3, 0.3, 0.45], [C.accent, 0.85, 0.8, 0.35, 0.9], [C.gold, 0.8, 0.15, 0.25, 0.8]]) + orbs(w, h, r, [[0.38, 0.45, 0.2], [0.68, 0.66, 0.13], [0.25, 0.8, 0.08]])],
  ["service-ads", 1600, 1800, 35, (w, h, r) => mesh(w, h, r, C.dark, [[C.accent, 0.7, 0.3, 0.45], [C.gold, 0.2, 0.8, 0.3, 0.7], [C.ember, 0.1, 0.1, 0.3]]) + ribbons(w, h, r, { count: 90, y0: 0.5, amp: 0.28, tilt: -0.5, colors: [C.peach, C.gold, C.dark], width: 2.2, opacity: 0.6 })],

  ["case-ai-chatbot", 2000, 1250, 41, (w, h, r) => mesh(w, h, r, C.night, [[C.accent, 0.65, 0.45, 0.35], [C.dark, 0.2, 0.6, 0.4]]) + orbs(w, h, r, [[0.62, 0.48, 0.3], [0.35, 0.68, 0.1]])],
  ["case-seo-content", 2000, 1250, 42, (w, h, r) => mesh(w, h, r, C.accent, [[C.gold, 0.2, 0.25, 0.4], [C.dark, 0.85, 0.85, 0.45], [C.peach, 0.5, 0.05, 0.2, 0.6]]) + rings(w, h, r, { cx: 0.7, cy: 0.55, n: 13, max: 0.6, color: C.peach })],
  ["case-branding", 2000, 1250, 43, (w, h, r) => mesh(w, h, r, C.paper, [[C.peach, 0.2, 0.3, 0.35], [C.accent, 0.75, 0.55, 0.3], [C.gold, 0.45, 0.9, 0.3, 0.8]]) + glass(w, h, r, [[0.2, 0.22, 0.32, 0.5, -10], [0.45, 0.3, 0.32, 0.5, 4]])],
  ["case-generative-ai", 2000, 1250, 44, (w, h, r) => mesh(w, h, r, C.black, [[C.dark, 0.5, 0.5, 0.45], [C.accent, 0.85, 0.3, 0.25, 0.8]]) + ribbons(w, h, r, { count: 120, y0: 0.5, amp: 0.25, width: 1.6, opacity: 0.7 }) + vignette(w, h, 0.5)],

  ["blog-growth", 2000, 1300, 51, (w, h, r) => mesh(w, h, r, C.dark, [[C.accent, 0.3, 0.4, 0.4], [C.gold, 0.8, 0.25, 0.3, 0.8], [C.ember, 0.7, 0.95, 0.4]]) + grid(w, h, r, { horizon: 0.58 })],
  ["contact-glow", 1600, 1600, 52, (w, h, r) => mesh(w, h, r, C.accent, [[C.peach, 0.3, 0.25, 0.4], [C.dark, 0.8, 0.85, 0.5], [C.gold, 0.85, 0.2, 0.25, 0.7]]) + ribbons(w, h, r, { count: 70, y0: 0.62, amp: 0.18, tilt: -0.3, colors: [C.paper, C.peach, C.accent], opacity: 0.55 })],
  ["values-partnership", 2000, 1200, 53, (w, h, r) => mesh(w, h, r, C.paper, [[C.peach, 0.25, 0.4, 0.4], [C.accent, 0.72, 0.5, 0.32], [C.gold, 0.5, 0.05, 0.25, 0.8]]) + orbs(w, h, r, [[0.42, 0.5, 0.22], [0.62, 0.58, 0.22]])],
  ["experience-card", 1200, 1550, 54, (w, h, r) => mesh(w, h, r, C.night, [[C.dark, 0.5, 0.3, 0.5], [C.accent, 0.8, 0.15, 0.3, 0.8]]) + rings(w, h, r, { cx: 0.75, cy: 0.25, n: 14, max: 0.8 }) + vignette(w, h, 0.4)],
  ["reviews-card", 1200, 1550, 55, (w, h, r) => mesh(w, h, r, C.ember, [[C.accent, 0.3, 0.25, 0.45], [C.gold, 0.85, 0.35, 0.25, 0.7]]) + ribbons(w, h, r, { count: 70, y0: 0.35, amp: 0.22, tilt: 0.3, width: 2 }) + vignette(w, h, 0.4)],

  ["testimonials-bg", 2400, 1600, 61, (w, h, r) => mesh(w, h, r, C.black, [[C.dark, 0.5, 0.55, 0.35, 0.8], [C.accent, 0.5, 0.6, 0.15, 0.5]]) + ribbons(w, h, r, { count: 90, y0: 0.62, amp: 0.12, tilt: 0, width: 1.6, opacity: 0.45 }) + vignette(w, h, 0.7)],
  ["why-choose-bg", 2400, 1350, 62, (w, h, r) => mesh(w, h, r, C.black, [[C.ember, 0.85, 0.5, 0.4], [C.dark, 1.0, 0.1, 0.25, 0.8]]) + rings(w, h, r, { cx: 0.95, cy: 0.5, n: 18, max: 0.75, glow: false })],
  ["why-choose-card", 1000, 1300, 63, (w, h, r) => mesh(w, h, r, C.dark, [[C.accent, 0.4, 0.3, 0.45], [C.gold, 0.8, 0.7, 0.3, 0.8]]) + orbs(w, h, r, [[0.5, 0.48, 0.28]])],
];

for (const [name, w, h, seed, build] of ART) {
  const r = rng(seed);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${build(w, h, r)}${grain(w, h)}</svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 86, smartSubsample: true }).toFile(`${OUT}/${name}.webp`);
  console.log("wrote", name);
}
