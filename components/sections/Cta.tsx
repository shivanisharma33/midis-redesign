"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLink } from "@/components/ui/ArrowButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Glossy red petal ring — an original take on the reference's 3D CTA ornament. */
function PetalRing() {
  const petals = 9;
  return (
    <svg viewBox="-160 -160 320 320" className="size-full drop-shadow-[0_30px_40px_rgba(165,29,15,0.35)]" aria-hidden>
      <defs>
        <radialGradient id="petal" cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#ffd6cf" />
          <stop offset="0.25" stopColor="#ff5a47" />
          <stop offset="0.65" stopColor="#c81f0d" />
          <stop offset="1" stopColor="#5a0804" />
        </radialGradient>
        <linearGradient id="shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: petals }, (_, i) => (
        <g key={i} transform={`rotate(${(360 / petals) * i}) translate(0 -78) rotate(28)`}>
          <path d="M-34 -10 C-40 -60 30 -78 52 -40 C66 -14 40 30 4 40 C-22 46 -30 20 -34 -10Z" fill="url(#petal)" stroke="#ff8a7a" strokeOpacity="0.4" />
          <path d="M-20 -22 C-18 -48 18 -58 34 -38" stroke="url(#shine)" strokeWidth="7" fill="none" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

export function Cta({ title = "Let's Build Something Amazing Together", lead = "Let's talk about where you want your business to be six months from now." }: { title?: string; lead?: string }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.to(".cta-ring", { rotate: 360, duration: 24, repeat: -1, ease: "none" });
    gsap.fromTo(".cta-ring-wrap", { scale: 0.6, rotate: -60 }, {
      scale: 1, rotate: 0, ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top bottom", end: "center center", scrub: 1 },
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="overflow-hidden pb-20 pt-24 text-center lg:pb-[80px] lg:pt-[140px]">
      <div className="container-x">
        <div className="cta-ring-wrap mx-auto size-[200px] sm:size-[280px]"><div className="cta-ring size-full"><PetalRing /></div></div>
        <h2 data-split className="h-display mt-10">{title}</h2>
        <p data-reveal className="lead mt-6">{lead}</p>
        <div data-reveal data-delay="0.15" className="mt-8"><ArrowLink href="/contact">Let&apos;s Get Started</ArrowLink></div>
      </div>
    </section>
  );
}
