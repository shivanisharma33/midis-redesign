"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs, site } from "@/lib/content";
import { CenterHeading } from "@/components/ui/Heading";

export function Faq() {
  const tabs = Object.keys(faqs);
  const [tab, setTab] = useState(tabs[0]);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section-y">
      <div className="container-x">
        <CenterHeading title="Frequently Asked Question" lead={`Frequently asked questions about ${site.shortName} services`} />
        <div role="tablist" aria-label="FAQ categories" data-reveal className="mt-10 flex flex-wrap justify-center gap-2 lg:mt-14">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => { setTab(t); setOpen(null); }}
              className={`relative h-11 cursor-pointer rounded-full px-5 text-[15px] transition-colors ${tab === t ? "text-white" : "bg-white text-muted hover:text-ink"}`}
            >
              {tab === t && <motion.span layoutId="faq-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
              <span className="relative font-medium">{t}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            key={tab}
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="mt-10 space-y-2 lg:mt-14"
          >
            {faqs[tab].map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className="rounded-2xl bg-white">
                  <button
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 px-6 py-6 text-left text-[17px] font-medium sm:text-[18px]"
                  >
                    {f.q}
                    <span className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-300 ${isOpen ? "bg-accent" : "bg-ink"} text-white`}>
                      <Plus className={`size-5 transition-transform duration-500 ${isOpen ? "rotate-[135deg]" : ""}`} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[900px] px-6 pb-7 text-[16px] leading-[1.7] text-muted">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}
