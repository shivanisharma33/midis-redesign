import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, MessageSquareText } from "lucide-react";
import { site } from "@/lib/content";
import { ContactForm } from "@/components/ui/Forms";
import { CenterHeading } from "@/components/ui/Heading";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free consultation with Nexora Technologies LLC about your website or web application.",
};

const cards = [
  { icon: MessageSquareText, title: site.email, sub: "Email us", href: `mailto:${site.email}` },
  { icon: MapPin, title: "Our Office", sub: site.address, href: `https://maps.google.com/?q=${encodeURIComponent(site.address)}` },
];

export default function ContactPage() {
  return (
    <>
      <section className="pt-12 lg:pt-[72px]">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <h1 data-split className="text-[clamp(40px,4.4vw,64px)] font-semibold leading-[1.1] tracking-[-0.02em]">Book a Consultation</h1>
            <p data-reveal className="max-w-[370px] text-[16px] leading-[1.6] text-muted md:text-right">Tell us about your website or web app. We&apos;ll get back to you with ideas and next steps.</p>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-14">
            <div data-reveal className="relative aspect-[572/612] overflow-hidden rounded-2xl">
              <Image src="/assets/abstract/contact-glow.webp" alt="" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div data-reveal data-delay="0.15"><ContactForm /></div>
          </div>
        </div>
      </section>
      <section className="section-y">
        <div className="container-x">
          <CenterHeading title={<>Build Your Website<br />With Nexora</>} lead="Take the first step towards digital excellence. During our consultation, we'll review your current website and goals, and plan the right solution together." />
          <div data-reveal="stagger" className="mt-12 grid gap-4 sm:grid-cols-2">
            {cards.map(({ icon: Icon, title, sub, href }) => (
              <a key={title} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex flex-col items-center rounded-2xl bg-cream px-6 py-8 text-center transition-colors duration-500 hover:bg-[#dde1e6]">
                <span className="grid size-16 place-items-center rounded-xl bg-accent/15 text-accent transition-transform duration-500 group-hover:-translate-y-1"><Icon className="size-6" /></span>
                <span className="mt-8 break-all text-[20px] font-medium sm:break-normal sm:text-[22px]">{title}</span>
                <span className="mt-2 text-[15px] text-muted">{sub}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <Faq />
      <Cta />
    </>
  );
}
