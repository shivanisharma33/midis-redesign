import { Hero } from "@/components/sections/home/Hero";
import { Ticker } from "@/components/sections/home/Ticker";
import { AboutIntro } from "@/components/sections/home/AboutIntro";
import { Process } from "@/components/sections/home/Process";
import { Values } from "@/components/sections/Values";
import { Services } from "@/components/sections/Services";
import { WorkStack } from "@/components/sections/WorkStack";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { BlogSection } from "@/components/sections/Blog";
import { Cta } from "@/components/sections/Cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <AboutIntro />
      <Process />
      <Values />
      <Services />
      <WorkStack />
      <Testimonials />
      <Pricing />
      <Faq />
      <BlogSection />
      <Cta />
    </>
  );
}
