"use client";

import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide scroll animation engine. Server components opt in with data attributes:
 *  data-reveal            fade + rise when entering the viewport (data-delay="0.1")
 *  data-reveal="stagger"  same, applied to each direct child in sequence
 *  data-split             heading words slide up from a mask
 *  data-text-fill         words fill from grey to ink while scrolling (scrubbed)
 *  data-parallax="0.15"   child image drifts vertically while scrolling
 */
export function ScrollAnimations() {
  useLayoutEffect(() => {
    const restore: (() => void)[] = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const splitWords = (el: HTMLElement, inner: string) => {
      const original = el.innerHTML;
      restore.push(() => { el.innerHTML = original; });
      const walk = (node: Node) => {
        Array.from(node.childNodes).forEach((child) => {
          if (child.nodeType === Node.TEXT_NODE) {
            const frag = document.createDocumentFragment();
            (child.textContent ?? "").split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
              const w = document.createElement("span");
              w.className = "inline-block overflow-hidden align-top pb-[0.08em] -mb-[0.08em]";
              const i = document.createElement("span");
              i.className = `inline-block ${inner}`;
              i.textContent = part;
              w.appendChild(i);
              frag.appendChild(w);
            });
            child.replaceWith(frag);
          } else if (child.nodeType === Node.ELEMENT_NODE && (child as HTMLElement).tagName !== "BR") {
            walk(child);
          }
        });
      };
      walk(el);
      return Array.from(el.querySelectorAll<HTMLElement>(`span.${inner.split(" ")[0]}`));
    };

    let ctx: gsap.Context | undefined;
    const init = () => { ctx = gsap.context(() => {
      if (reduce) {
        gsap.set("[data-reveal]", { opacity: 1 });
        return;
      }
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const stagger = el.dataset.reveal === "stagger";
        const targets = stagger ? Array.from(el.children) : [el];
        if (stagger) gsap.set(el, { opacity: 1 });
        gsap.fromTo(targets, { opacity: 0, y: 40 }, {
          opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: Number(el.dataset.delay ?? 0), stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const words = splitWords(el, "split-word");
        gsap.fromTo(words, { yPercent: 110 }, {
          yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.06, delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-text-fill]").forEach((el) => {
        const words = splitWords(el, "fill-word");
        gsap.fromTo(words, { opacity: 0.22 }, {
          opacity: 1, ease: "none", stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amt = Number(el.dataset.parallax || 0.12) * 100;
        const target = el.querySelector("img") ?? el;
        gsap.fromTo(target, { yPercent: -amt / 2, scale: 1.12 }, {
          yPercent: amt / 2, scale: 1.12, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

    }); ScrollTrigger.refresh(); };

    // Wait until React has hydrated every target (DOM nodes carry a __reactFiber key once
    // hydrated). Touching them earlier makes GSAP's inline styles collide with hydration.
    const SEL = "[data-reveal],[data-split],[data-text-fill],[data-parallax]";
    const isHydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber"));
    const started = performance.now();
    let raf = 0;
    const waitForHydration = () => {
      const pending = Array.from(document.querySelectorAll(SEL)).some((el) => !isHydrated(el));
      if (pending && performance.now() - started < 4000) { raf = requestAnimationFrame(waitForHydration); return; }
      init();
    };
    raf = requestAnimationFrame(waitForHydration);

    // Re-measure once fonts & images settle.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      cancelAnimationFrame(raf);
      ctx?.revert();
      restore.reverse().forEach((fn) => fn());
    };
  }, []);

  return null;
}
