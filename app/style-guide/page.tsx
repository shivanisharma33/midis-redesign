import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/ArrowButton";

export const metadata: Metadata = { title: "Style Guide", description: "MIDIS design tokens: colours, typography and components." };

const colors = [
  ["Accent", "var(--accent)", "#FF4C39"], ["Accent Deep", "var(--accent-deep)", "#ED2A15"], ["Accent Dark", "var(--accent-dark)", "#A51D0F"],
  ["Accent Soft", "var(--accent-soft)", "#FFA69D"], ["Ink", "var(--ink)", "#0A0A0A"], ["Muted", "var(--muted)", "#737373"],
  ["Paper", "var(--paper)", "#F3EEE7"], ["Cream", "var(--cream)", "#E9E0D0"], ["White", "#fff", "#FFFFFF"],
];
const type = [
  ["Display", "font-display text-[clamp(56px,10vw,96px)] leading-none", "MARKETING"],
  ["H1 / 64", "text-[64px] font-semibold tracking-[-0.02em] leading-[1.1]", "Heading One"],
  ["H2 / 48", "text-[48px] font-medium tracking-[-0.02em] leading-tight", "Heading Two"],
  ["H3 / 32", "text-[32px] font-semibold", "Heading Three"],
  ["H4 / 24", "text-[24px] font-medium", "Heading Four"],
  ["Body / 18", "text-[18px] text-muted", "Body copy for paragraphs and descriptions."],
  ["Small / 14", "text-[14px] text-muted", "Small text for captions and meta."],
];

export default function StyleGuidePage() {
  return (
    <section className="pb-20 pt-12 lg:pb-32 lg:pt-[72px]">
      <div className="container-x">
        <h1 data-split className="text-center text-[clamp(38px,4.4vw,64px)] font-semibold tracking-[-0.02em]">Style Guide</h1>
        <p data-reveal className="lead mt-5 text-center">The building blocks of the MIDIS website.</p>

        <h2 className="mt-16 text-[32px] font-semibold">Colours</h2>
        <div data-reveal="stagger" className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {colors.map(([n, v, hex]) => (
            <div key={n} className="overflow-hidden rounded-2xl bg-white">
              <div className="h-28 border-b border-line" style={{ background: v }} />
              <div className="p-4"><p className="font-medium">{n}</p><p className="text-[14px] text-muted">{hex}</p></div>
            </div>
          ))}
        </div>
        <div className="mt-4 h-28 rounded-2xl" style={{ background: "linear-gradient(90deg,#ff6a1f,#c81f0d 55%,#2a0300)" }} aria-label="Brand fire gradient" />

        <h2 className="mt-16 text-[32px] font-semibold">Typography</h2>
        <p className="mt-2 text-muted">Urbanist (UI & headings) · Bebas Neue (display)</p>
        <div className="mt-6 divide-y divide-line rounded-3xl bg-white px-6 sm:px-10">
          {type.map(([n, c, s]) => (
            <div key={n} className="grid items-center gap-4 py-6 md:grid-cols-[160px_1fr]">
              <span className="text-[14px] text-muted">{n}</span><span className={`${c} break-words`}>{s}</span>
            </div>
          ))}
        </div>

        <h2 className="mt-16 text-[32px] font-semibold">Buttons</h2>
        <div className="mt-6 flex flex-wrap items-center gap-4 rounded-3xl bg-white p-8">
          <ArrowLink href="/contact">Primary</ArrowLink>
          <ArrowLink href="/contact" variant="dark">Dark</ArrowLink>
          <ArrowLink href="/contact" variant="outline-dark">Outline</ArrowLink>
          <ArrowLink href="/work" variant="outline-dark" straight>Straight arrow</ArrowLink>
          <span className="rounded-xl bg-accent p-3"><ArrowLink href="/contact" variant="white-accent">On accent</ArrowLink></span>
        </div>

        <h2 className="mt-16 text-[32px] font-semibold">Tags</h2>
        <div className="mt-6 flex flex-wrap gap-2.5 rounded-3xl bg-white p-8">
          {["Clarity in positioning", "Media Planning", "Growth Systems"].map((t) => <span key={t} className="rounded-full bg-accent px-5 py-3 font-medium text-white">{t}</span>)}
          <span className="rounded-full bg-ink px-5 py-3 text-white">Active tab</span>
          <span className="rounded-full border border-ink/20 px-5 py-3 text-muted">Inactive tab</span>
        </div>
      </div>
    </section>
  );
}
