import type { Metadata } from "next";
import Image from "next/image";
import { Countdown } from "@/components/ui/Countdown";
import { SidebarSubscribe } from "@/components/ui/Forms";

export const metadata: Metadata = { title: "Coming Soon", description: "Something new from Starvora is on the way." };

export default function ComingSoonPage() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white lg:py-32">
      <Image src="/assets/hero-text-fill.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-40" />
      <div className="container-x relative text-center">
        <p data-reveal className="text-[16px] uppercase tracking-[0.2em] text-white/70">Something new is on the way</p>
        <h1 data-split className="mt-4 font-display text-[clamp(80px,16vw,220px)] leading-[0.85]">Coming Soon</h1>
        <div data-reveal className="mt-10"><Countdown target="2027-02-01T09:00:00Z" /></div>
        <div data-reveal className="mx-auto mt-12 max-w-[400px] text-left text-ink"><SidebarSubscribe /></div>
      </div>
    </section>
  );
}
