"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { heroCopy, heroStats, heroTags, site } from "@/lib/content";
import { Counter } from "@/components/ui/Counter";
import { ArrowLink } from "@/components/ui/ArrowButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WORD = "MARKETING";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(".hero-label", { y: 30, opacity: 0, duration: 0.9, stagger: 0.1 })
      .from(".hero-letter", { yPercent: 105, duration: 1.2, stagger: 0.05 }, 0.1)
      .fromTo(".hero-band", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" }, 0.35)
      .from(".hero-band-img", { scale: 1.35, duration: 1.8, ease: "expo.out" }, 0.45)
      .from(".hero-in", { y: 30, opacity: 0, duration: 0.9, stagger: 0.08 }, 1.0);

    // Scroll: word drifts up & fades slightly; band image parallaxes.
    gsap.to(".hero-word", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-band-img", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".hero-band", start: "top bottom", end: "bottom top", scrub: true } });
  }, { scope: ref });

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="px-[var(--gutter)] lg:px-16">
        <div className="flex items-center justify-between pt-4 text-[clamp(20px,2.6vw,36px)] font-semibold leading-none lg:pt-6">
          <span className="hero-label">©{site.year}</span>
          <span className="hero-label">AGENCY</span>
        </div>
        <h1 className="hero-word mt-4 text-center font-display leading-[0.8] tracking-[0.005em] lg:mt-6">
          <span className="sr-only">{site.name} — {site.tagline}</span>
          <span aria-hidden className="block overflow-hidden text-[24.6vw] text-transparent">
            {WORD.split("").map((c, i) => (
              <span key={i} className="hero-letter hero-fire inline-block" style={{ backgroundSize: `auto, ${Array(10).fill(`${WORD.length * 100}% 100%`).join(", ")}`, backgroundPosition: `0 0, ${Array(10).fill(`${(i / (WORD.length - 1)) * 100}% 50%`).join(", ")}` }}>{c}</span>
            ))}
          </span>
        </h1>
      </div>

      <div className="hero-band relative mt-8 overflow-hidden text-white lg:mt-[72px]">
        <Image src="/assets/abstract/hero-silk.webp" alt="" fill priority sizes="100vw" className="hero-band-img object-cover object-center" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(100deg,rgba(40,6,2,0.55)_0%,rgba(120,18,6,0.25)_45%,rgba(0,0,0,0)_100%)]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20" />
        <div className="relative flex min-h-[560px] flex-col justify-between px-[var(--gutter)] py-10 lg:min-h-[510px] lg:px-16 lg:py-10">
          <div className="grid grid-cols-3 gap-4">
            {heroStats.map((s, i) => (
              <div key={s.label} className={`hero-in ${i === 1 ? "text-center sm:text-left sm:justify-self-center" : i === 2 ? "justify-self-end text-right sm:text-left" : ""}`}>
                <p className="text-[clamp(24px,2.4vw,32px)] font-semibold leading-none">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-[clamp(13px,1.4vw,20px)] font-medium">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[380px]">
              <p className="hero-in text-[18px] font-medium leading-[1.5]">{heroCopy}</p>
              <div className="hero-in mt-6 flex flex-wrap gap-4">
                <ArrowLink href="/contact" variant="white-accent">Start a Project</ArrowLink>
                <ArrowLink href="/work" variant="outline-light" straight>View Our Work</ArrowLink>
              </div>
            </div>
            <ul className="flex max-w-[360px] flex-wrap gap-1.5 lg:justify-end">
              {heroTags.map((t) => (
                <li key={t} className="hero-in rounded-full border border-white/80 px-4 py-1.5 text-[16px] backdrop-blur-[2px] sm:text-[18px]">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
