import Image from "next/image";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/content";

/** Sticky glowing backdrop with the heading centred; review cards scroll up over it in two staggered columns. */
export function Testimonials() {
  return (
    <section className="relative bg-[#0a0502] text-white">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0"><Image src="/assets/abstract/testimonials-bg.webp" alt="" fill sizes="100vw" className="object-cover opacity-90" /></div>
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          <h2 data-split className="text-[clamp(40px,4.6vw,64px)] font-semibold leading-[1.1] tracking-[-0.02em]">Why Midis and<br />Not Someone Else?</h2>
          <p data-reveal className="mt-6 max-w-[430px] text-[17px] leading-[1.6]">Let&apos;s be honest: there are plenty of agencies out there. So why us? Here&apos;s what clients tell us.</p>
        </div>
      </div>

      <div className="container-x relative z-10 -mt-[35vh] flex flex-col gap-6 pb-[25vh] md:flex-row md:justify-between md:gap-10">
        {[0, 1].map((col) => (
          <div key={col} className={`flex flex-col gap-6 md:w-[413px] md:gap-[38vh] ${col ? "md:pt-[50vh]" : ""}`}>
            {testimonials.filter((_, i) => i % 2 === col).map((t) => (
              <figure key={t.name} data-reveal className="rounded-3xl bg-[#262626]/85 p-8 backdrop-blur-md">
                <div className="flex gap-1 text-accent" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, k) => <Star key={k} className="size-6 fill-current" strokeWidth={0} />)}
                </div>
                <blockquote className="mt-12 text-[18px] leading-[1.6] text-white/80">{t.quote}</blockquote>
                <figcaption className="mt-10 flex items-center gap-4 border-t border-white/10 pt-6">
                  {t.img ? <Image src={t.img} alt="" width={56} height={56} className="size-14 rounded-full object-cover" /> : <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-accent text-[18px] font-semibold">{t.name.split(" ").map((w) => w[0]).join("")}</span>}
                  <span>
                    <span className="block text-[18px] font-medium">{t.name}</span>
                    <span className="block text-[14px] text-white/60">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
