import type { Metadata } from "next";
import { Statement } from "@/components/ui/Heading";
import { Impact, Team } from "@/components/sections/about/AboutSections";
import { Awards } from "@/components/sections/about/Awards";
import { Clients } from "@/components/sections/Clients";
import { Values } from "@/components/sections/Values";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "About",
  description: "MIDIS specializes in accelerating startup growth — building bold, memorable brands with precision, creativity, and impact.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-12 lg:pt-[72px]">
        <div className="container-x">
          <h1 className="sr-only">About MIDIS</h1>
          <Statement label="Not Just Another Digital Agency">
            At Midis, we look at things differently. We&apos;re not just about delivering a service and moving on. We&apos;re about building a brand presence that lasts. A website that isn&apos;t just pretty but also fast. Content that isn&apos;t just SEO-friendly but actually enjoyable to read. Campaigns that don&apos;t just get clicks but bring customers who stick.
          </Statement>
        </div>
      </section>
      <Impact />
      <Clients />
      <Values />
      <Team />
      <Awards />
      <Faq />
      <Cta />
    </>
  );
}
