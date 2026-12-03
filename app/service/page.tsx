import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Opportunity } from "@/components/sections/Opportunity";
import { Services } from "@/components/sections/Services";
import { Faq } from "@/components/sections/Faq";
import { Pricing } from "@/components/sections/Pricing";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "Services",
  description: "Web design and development, SEO, graphic design, Google & Meta ads and AI solutions — everything you need under one roof from MIDIS.",
};

export default function ServicePage() {
  return (
    <>
      <PageHero title="Discover the Creativity & Our Expertise" lead="Mix and match services or build an end-to-end growth stack — so you don't have to juggle multiple agencies." />
      <Opportunity />
      <Services />
      <Faq />
      <Pricing />
      <Cta />
    </>
  );
}
