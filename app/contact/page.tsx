import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, MessageSquareText, Phone } from "lucide-react";
import { site } from "@/lib/content";
import { ContactForm } from "@/components/ui/Forms";
import { CenterHeading } from "@/components/ui/Heading";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a consultation with MIDIS. Email hello@midis.in or call us in the United States or India.",
};

const cards = [
  { icon: MessageSquareText, title: site.email, sub: "Email us", href: `mailto:${site.email}` },
  ...site.phones.map((p) => ({ icon: Phone, title: p.label, sub: `Call us — ${p.country}`, href: p.href })),
  { icon: MapPin, title: "Our Office", sub: site.address, href: `https://maps.google.com/?q=${encodeURIComponent(site.address)}` },
];

export default function ContactPage() {
  return (
    <>
      <section className="pt-12 lg:pt-[72px]">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <h1 data-split className="text-[clamp(40px,4.4vw,64px)] font-semibold leading-[1.1] tracking-[-0.02em]">Book a Consultation</h1>
            <p data-reveal className="max-w-[370px] text-[16px] leading-[1.6] text-muted md:text-right">Partner with a leading digital marketing agency that understands your goals and delivers proven results.</p>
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
          <CenterHeading title={<>Grow Your Business<br />With Midis</>} lead="Take the first step towards digital excellence. During our consultation, we'll analyze your current presence and build a roadmap for your growth." />
          <div data-reveal="stagger" className="mt-12 grid gap-4 sm:grid-cols-2">
            {cards.map(({ icon: Icon, title, sub, href }) => (
              <a key={title} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex flex-col items-center rounded-2xl bg-cream px-6 py-8 text-center transition-colors duration-500 hover:bg-[#e3d6c0]">
                <span className="grid size-16 place-items-center rounded-xl bg-[#e3c98f]/70 transition-transform duration-500 group-hover:-translate-y-1"><Icon className="size-6" /></span>
                <span className="mt-8 text-[20px] font-medium sm:text-[24px]">{title}</span>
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
