import type { Metadata } from "next";
import { DocPage } from "@/components/sections/DocPage";

export const metadata: Metadata = { title: "Instructions", description: "How to edit and maintain the MIDIS website." };

export default function InstructionsPage() {
  return (
    <DocPage title="Instructions" lead="A quick guide to editing and maintaining this website.">
      <h2>Editing content</h2>
      <p>All copy and data — services, case studies, blog posts, packages, team, FAQs and contact details — lives in <code>lib/content.ts</code>. Edit it and the whole site updates.</p>
      <h2>Images</h2>
      <p>Images live in <code>public/assets</code>. The logo, team portraits and photography come from midis.in; replace any file with a new one of the same name. The abstract background textures can be regenerated with <code>node scripts/generate-assets.mjs</code>.</p>
      <h2>Design tokens</h2>
      <p>Colours, fonts and spacing are CSS variables at the top of <code>app/globals.css</code>. Change <code>--accent</code> to re-theme every button, tag and highlight.</p>
      <h2>Animations</h2>
      <p>Add <code>data-reveal</code>, <code>data-split</code>, <code>data-text-fill</code> or <code>data-parallax</code> to any element to opt into the scroll animations defined in <code>components/providers/ScrollAnimations.tsx</code>.</p>
      <h2>Forms</h2>
      <p>Contact, newsletter and career application forms are handled by server actions in <code>app/actions.ts</code>. Set the <code>FORM_WEBHOOK_URL</code> environment variable to forward submissions to your email service or CRM.</p>
    </DocPage>
  );
}
