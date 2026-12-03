import type { Metadata } from "next";
import { DocPage } from "@/components/sections/DocPage";

export const metadata: Metadata = { title: "Licenses", description: "Licenses for fonts, icons, libraries and imagery used on this website." };

export default function LicensesPage() {
  return (
    <DocPage title="Licenses" lead="Every font, icon, image and library used on this site, and how it is licensed.">
      <h2>Fonts</h2>
      <ul>
        <li><strong>Urbanist</strong> — SIL Open Font License 1.1, served via Google Fonts.</li>
        <li><strong>Bebas Neue</strong> — SIL Open Font License 1.1, served via Google Fonts.</li>
      </ul>
      <h2>Icons</h2>
      <p><strong>Lucide</strong> icons are used under the ISC License. The value icons are original SVG artwork.</p>
      <h2>Brand &amp; imagery</h2>
      <ul>
        <li><strong>MIDIS logo, favicon and team photographs</strong> are taken from the official MIDIS website (midis.in) and belong to MIDIS.</li>
        <li><strong>Client logos</strong> (Alinkriti, Loyalist Exploration) belong to their respective owners and are shown as listed on midis.in.</li>
        <li><strong>Section artwork</strong> (the abstract orange gradients in <code>public/assets/abstract</code>) is original artwork generated from code in <code>scripts/generate-abstract.mjs</code>.</li>
        <li>The hero lettering texture is original artwork generated from code in <code>scripts/generate-assets.mjs</code>.</li>
      </ul>
      <h2>Libraries</h2>
      <ul>
        <li>Next.js, React — MIT License</li>
        <li>Tailwind CSS — MIT License</li>
        <li>GSAP &amp; ScrollTrigger — GreenSock Standard License (free for this use)</li>
        <li>Framer Motion — MIT License</li>
      </ul>
    </DocPage>
  );
}
