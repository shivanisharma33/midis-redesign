"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services } from "@/lib/content";
import { ArrowLink } from "@/components/ui/ArrowButton";
import { CenterHeading } from "@/components/ui/Heading";

const ease = [0.16, 1, 0.3, 1] as const;

/** Hover (desktop) / tap (touch) accordion: the active row expands into a dark media panel. */
export function Services() {
  const [active, setActive] = useState(0);

  return (
    <section className="pt-[70px] lg:pt-[128px]">
      <div className="container-x">
        <CenterHeading title="Empowering Digital Growth for Startups" lead="We blend performance with creativity to offer powerful digital marketing strategies — SEO, branding, and social media solutions that get results for global brands." />
      </div>
      <div className="mt-12 lg:mt-16">
        {services.map((s, i) => {
          const open = active === i;
          return (
            <div
              key={s.title}
              onMouseEnter={() => setActive(i)}
              className={`relative overflow-hidden border-t border-ink/15 transition-colors duration-500 first:border-t-0 ${open ? "text-white" : ""}`}
            >
              <AnimatePresence>
                {open && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="absolute inset-0 -z-0">
                    <div className="size-full bg-[radial-gradient(120%_90%_at_85%_10%,rgba(255,76,57,0.28),transparent_55%),radial-gradient(90%_80%_at_10%_100%,rgba(165,29,15,0.35),transparent_60%),linear-gradient(180deg,#150806,#0a0403)]" />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="container-x relative">
                <div className="grid grid-cols-[40px_1fr] gap-x-4 pb-10 pt-10 lg:grid-cols-[42px_387px_1fr_auto] lg:gap-x-0 lg:pb-12 lg:pt-12">
                  <span className="pt-1 text-[18px] font-medium sm:text-[20px] lg:row-start-1">{s.n}</span>
                  <button onClick={() => setActive(i)} aria-expanded={open} className="cursor-pointer text-left lg:col-start-3 lg:row-start-1 lg:pl-[38px]">
                    <span className={`block text-[15px] ${open ? "text-white/90" : "text-ink/80"}`}>{s.category}</span>
                    <span className="mt-2 block text-[clamp(30px,3.4vw,48px)] font-medium leading-tight tracking-[-0.02em]">{s.title}</span>
                  </button>
                  <span className="col-start-2 mt-5 lg:col-start-4 lg:row-start-1 lg:mt-1"><ArrowLink href="/contact">Start a Project</ArrowLink></span>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key="img"
                        initial={{ height: 0, clipPath: "inset(100% 0 0 0 round 20px)" }}
                        animate={{ height: "auto", clipPath: "inset(0% 0 0 0 round 20px)" }}
                        exit={{ height: 0, clipPath: "inset(100% 0 0 0 round 20px)" }}
                        transition={{ duration: 0.8, ease }}
                        className="col-span-2 row-start-3 mt-8 overflow-hidden rounded-[20px] lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0"
                      >
                        <div className="relative aspect-[4/3] w-full sm:max-w-[560px] lg:aspect-[387/500] lg:max-w-[387px]">
                          <Image src={s.img} alt="" fill sizes="(min-width: 1024px) 387px, 90vw" className="object-cover" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key="body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.8, ease }}
                        className="col-span-2 row-start-4 overflow-hidden lg:col-span-2 lg:col-start-3 lg:row-start-2 lg:self-end lg:pl-[38px]"
                      >
                        <div className="pt-8 lg:pt-10">
                          {s.count !== undefined && <p className="mb-2 text-[24px] font-semibold"><span className="text-[44px] tracking-[-0.02em]">{s.count}+</span> projects done</p>}
                          <p className="max-w-[720px] text-[17px] leading-[1.6]">{s.text}</p>
                          <ul className={`mt-8 grid grid-cols-2 gap-3 sm:gap-5 ${s.tags.length > 3 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
                            {s.tags.map((t) => (
                              <li key={t} className={`flex min-h-[76px] items-center rounded-[20px] bg-cream-2 px-5 py-4 text-[16px] leading-tight text-ink sm:min-h-[112px] sm:px-6 sm:py-5 ${s.tags.length > 3 ? "sm:text-[20px]" : "sm:text-[22px]"}`}>{t}</li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
