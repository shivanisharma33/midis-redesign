import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Opportunity } from "@/components/sections/Opportunity";
import { Services } from "@/components/sections/Services";
import { Faq } from "@/components/sections/Faq";
import { Pricing } from "@/components/sections/Pricing";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "Services",
  description: "Web design, web development, e-commerce, web applications and website care — everything you need under one roof from Nexora Technologies LLC.",
};

export default function ServicePage() {
  return (
    <>
      <PageHero title="Discover the Creativity & Our Expertise" lead="Design, development and ongoing care for your website — all from one team." />
      <Opportunity />
      <Services />
      <Faq />
      <Pricing />
      <Cta />
    </>
  );
}
