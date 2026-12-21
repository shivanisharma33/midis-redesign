"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Full-width footer wordmark with orange→charcoal fade; letters rise in as the footer scrolls into view. */
export function BigWordmark({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useGSAP(() => {
    gsap.from(ref.current!.querySelectorAll("tspan"), {
      yPercent: 60, opacity: 0, stagger: 0.08, duration: 1.2, ease: "power4.out",
      scrollTrigger: { trigger: ref.current, start: "top 95%", once: true },
    });
  }, { scope: ref });
  return (
    <svg ref={ref} viewBox="0 0 1000 245" className={`block w-full ${className}`} aria-hidden>
      <defs>
        <linearGradient id="wm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff6a00" />
          <stop offset="0.55" stopColor="#e44d00" />
          <stop offset="1" stopColor="#1f2124" />
        </linearGradient>
      </defs>
      <text x="0" y="232" textLength="1000" lengthAdjust="spacingAndGlyphs" fontFamily="var(--font-montserrat), sans-serif" fontWeight="800" fontSize="300" fill="url(#wm)" letterSpacing="-6">
        {"STARVORA".split("").map((c, i) => <tspan key={i}>{c}</tspan>)}
      </text>
    </svg>
  );
}
