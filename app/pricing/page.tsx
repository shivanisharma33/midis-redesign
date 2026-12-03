import type { Metadata } from "next";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "Packages",
  description: "Digital & creative, growth & marketing, and AI & automation services from MIDIS — every package is quoted after a free consultation.",
};

export default function PricingPage() {
  return (
    <>
      <Pricing as="h1" />
      <Faq />
      <Cta title="Book a Free Consultation" />
    </>
  );
}
