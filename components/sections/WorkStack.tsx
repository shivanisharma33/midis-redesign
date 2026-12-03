"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { works, type Work } from "@/lib/content";
import { ArrowLink } from "@/components/ui/ArrowButton";
import { CenterHeading } from "@/components/ui/Heading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Dot = () => <span className="size-[10px] shrink-0 rounded-full bg-accent" />;

function WorkCard({ w, priority = false }: { w: Work; priority?: boolean }) {
  return (
    <article className="work-card grid overflow-hidden rounded-3xl bg-white shadow-[0_-20px_40px_-30px_rgba(0,0,0,0.25)] md:grid-cols-[1fr_1.1fr] lg:min-h-[580px]">
      <div className="order-2 flex flex-col p-7 md:order-1 lg:p-12">
        <h3 className="text-[24px] font-medium">{w.title}</h3>
        <p className="mt-2 text-[17px] leading-[1.65] text-muted">{w.summary}</p>
        <div className="mt-6 border-t border-ink/20 pt-8">
          <p className="text-[15px] text-muted">Client:</p>
          <p className="mt-3 flex items-center gap-3 text-[20px]"><Dot />{w.client}</p>
        </div>
        <div className="mt-6 border-t border-ink/20 pt-8">
          <p className="text-[15px] text-muted">Services:</p>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[20px]">{w.services.map((s) => <span key={s} className="flex items-center gap-3"><Dot />{s}</span>)}</p>
        </div>
        <div className="mt-10 lg:mt-auto lg:pt-10"><ArrowLink href={`/work/${w.slug}`}>See More</ArrowLink></div>
      </div>
      <div className="relative order-1 aspect-[16/11] overflow-hidden md:order-2 md:aspect-auto">
        <Image src={w.img} alt={`${w.title} case study cover`} fill priority={priority} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo hover:scale-105" />
      </div>
    </article>
  );
}

/** Case studies that stick and stack: each card pins under the header while the next slides over it. */
export function WorkStack({ heading = true, as = "h2" }: { heading?: boolean; as?: "h1" | "h2" }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".work-card");
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card, {
          scale: 0.94, ease: "none", transformOrigin: "center top",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 140px", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} className={heading ? "section-y" : "pb-20 pt-12 lg:pb-32 lg:pt-16"}>
      <div className="container-x">
        {heading && <CenterHeading as={as} title="Transforming Visions & Impact" lead="Stories of transformation through design, branding, SEO & AI-driven solutions. At Midis, we do more than deliver services — we craft experiences." />}
        <div className="mt-12 space-y-5 lg:mt-16">
          {works.map((w, i) => (
            <div key={w.slug} className="md:sticky" style={{ top: `${120 + i * 16}px` }}>
              <WorkCard w={w} priority={!heading && i < 2} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
