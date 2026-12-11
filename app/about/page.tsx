import type { Metadata } from "next";
import { Statement } from "@/components/ui/Heading";
import { Founder, Impact } from "@/components/sections/about/AboutSections";
import { Awards } from "@/components/sections/about/Awards";
import { Values } from "@/components/sections/Values";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "About",
  description: "Nexora Technologies LLC designs and develops modern, premium websites and web applications for growing businesses.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-12 lg:pt-[72px]">
        <div className="container-x">
          <h1 className="sr-only">About Nexora Technologies LLC</h1>
          <Statement label="Not Just Another Web Agency">
            At Nexora, we look at things differently. We don&apos;t just deliver a website and move on. We build a digital presence that lasts. A website that isn&apos;t just beautiful but also fast. Code that isn&apos;t just working but clean and scalable. A partnership that doesn&apos;t end at launch.
          </Statement>
        </div>
      </section>
      <Impact />
      <Founder />
      <Values />
      <Awards />
      <Faq />
      <Cta />
    </>
  );
}
