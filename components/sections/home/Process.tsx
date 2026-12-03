"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { process } from "@/lib/content";
import { SplitHeading } from "@/components/ui/Heading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Dark pinned section: process cards rise into a row one after another as you scroll. */
export function Process() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".process-card");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".process-pin", start: "top top", end: "+=220%", pin: true, scrub: 0.8, anticipatePin: 1 },
      });
      cards.slice(1).forEach((c, i) => {
        tl.fromTo(c, { y: () => window.innerHeight * 0.85, rotate: 6 }, { y: 0, rotate: 0, ease: "power2.out", duration: 1 }, i * 0.85);
      });
      tl.to({}, { duration: 0.4 });
    });
    mm.add("(max-width: 1023px)", () => {
      gsap.utils.toArray<HTMLElement>(".process-card").forEach((c) => {
        gsap.from(c, { y: 60, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 90%", once: true } });
      });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} className="bg-ink text-white">
      <div className="process-pin flex min-h-screen flex-col justify-center py-[70px] lg:py-[88px]">
        <div className="container-x">
          <SplitHeading dark title={<>Our<br />Process</>} lead="From insight to impact. We believe in data-driven strategy and human-centric design — every project follows a clear path from research to measurable outcomes." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {process.map((p) => (
              <article key={p.n} className="process-card group relative aspect-[285/420] overflow-hidden rounded-[20px] will-change-transform">
                <Image src={p.img} alt="" fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05)_0%,rgba(20,3,0,0.15)_45%,rgba(14,2,0,0.75)_100%)]" />
                <div className="relative flex h-full flex-col p-12 px-[clamp(28px,3.3vw,48px)]">
                  <span className="self-end text-[clamp(56px,5vw,72px)] font-semibold leading-none tracking-[-0.03em]">{p.n}</span>
                  <h3 className="mt-[clamp(32px,4vw,64px)] text-[24px] font-semibold">{p.title}</h3>
                  <p className="mt-6 text-[17px] leading-[1.65]">{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
