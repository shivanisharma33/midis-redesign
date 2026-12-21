"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { whyChoose } from "@/lib/content";

/** "Why choose Starvora" list over the glow backdrop; hovering a row highlights it and tilts the image card. */
export function Awards() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <section className="relative overflow-hidden bg-ink py-[70px] text-white lg:py-[100px]">
      <Image src="/assets/abstract/why-choose-bg.webp" alt="" fill sizes="100vw" className="object-cover object-center" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,3,2,0.85)_0%,rgba(7,3,2,0.55)_50%,rgba(7,3,2,0.1)_100%)]" />
      <div className="container-x relative">
        <h2 data-split className="text-[clamp(40px,4.4vw,64px)] font-semibold tracking-[-0.02em]">Why Choose Starvora</h2>
        <p data-reveal className="mt-3 text-[16px] text-white/50">For your success</p>
        <div className="mt-12 grid items-end gap-10 lg:grid-cols-[285px_1fr] lg:gap-14">
          <motion.div
            animate={{ rotate: hover === null ? 0 : (hover % 2 ? 3 : -3), y: hover === null ? 0 : -6 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="relative hidden aspect-[285/370] overflow-hidden rounded-2xl lg:block"
          >
            <Image src="/assets/abstract/why-choose-card.webp" alt="" fill sizes="285px" className="object-cover" />
          </motion.div>
          <ul className="border-t border-white/15">
            {whyChoose.map((a, i) => (
              <li
                key={a.title}
                data-reveal
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                className={`grid grid-cols-[24px_1fr] items-center gap-4 border-b border-white/15 py-6 transition-colors duration-300 sm:grid-cols-[1fr_6fr] ${hover === i ? "text-white" : "text-white/55"}`}
              >
                <span aria-hidden className={`size-2.5 rounded-full transition-colors ${hover === i ? "bg-accent" : "bg-white/40"}`} />
                <span className="text-right text-[18px] sm:text-[20px]">{a.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
