"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { posts } from "@/lib/content";
import { BlogCard } from "@/components/sections/Blog";

/** Category tabs + filtered post grid (reference: blog listing). */
export function BlogIndex() {
  const cats = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  return (
    <div className="container-x pb-20 lg:pb-32">
      <div role="tablist" aria-label="Blog categories" data-reveal className="flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`relative h-11 cursor-pointer rounded-full px-5 text-[15px] ${cat === c ? "text-white" : "bg-white text-muted hover:text-ink"}`}>
            {cat === c && <motion.span layoutId="blog-tab" className="absolute inset-0 rounded-full bg-ink" />}
            <span className="relative font-medium">{c}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="mt-12 grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div key={p.slug} className={list.length === 1 ? "md:col-span-2" : undefined} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, delay: i * 0.05 }}>
              <BlogCard p={p} priority={i < 2} featured={list.length === 1} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
