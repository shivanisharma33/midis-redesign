"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Counts up to `value` when scrolled into view. Server-renders the final value. */
export function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current!;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: value, duration: 1.8, ease: "power2.out",
      onStart: () => { el.textContent = `${prefix}0${suffix}`; },
      onUpdate: () => { el.textContent = `${prefix}${Math.round(obj.v)}${suffix}`; },
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });
  });
  return <span ref={ref}>{`${prefix}${value}${suffix}`}</span>;
}
