import Image from "next/image";
import { TrendingUp } from "lucide-react";
import { heroTags } from "@/lib/content";
import { Statement } from "@/components/ui/Heading";

function MediaCard({ img, title, children, priority = false }: { img: string; title: string; children: React.ReactNode; priority?: boolean }) {
  return (
    <article className="group relative flex min-h-[440px] min-w-0 flex-col sm:aspect-[387/500] sm:min-h-0 overflow-hidden rounded-3xl p-8 text-white">
      <Image src={img} alt="" fill priority={priority} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 via-40% to-black/80" />
      <div className="relative flex items-start justify-between">
        <h3 className="text-[24px] font-medium">{title}</h3>
        <span className="grid size-12 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45"><TrendingUp className="size-5" /></span>
      </div>
      <div className="relative mt-auto">{children}</div>
    </article>
  );
}

export function Opportunity() {
  return (
    <section className="pb-4 pt-10 lg:pt-[88px]">
      <div className="container-x">
        <Statement label="Who Are We?">
          Nexora Technologies LLC is a web design and development company. We help businesses stand out online with premium design, clean code and websites that are fast, secure and built to grow.
        </Statement>
        <div data-reveal="stagger" className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          <MediaCard img="/assets/abstract/experience-card.webp" title="Design" priority>
            <p className="font-heading text-[32px] font-semibold leading-none">Premium</p>
            <p className="mt-3 max-w-[300px] text-[20px] leading-[1.4]">Interfaces that reflect your brand and win trust</p>
          </MediaCard>
          <MediaCard img="/assets/abstract/reviews-card.webp" title="Development">
            <p className="font-heading text-[32px] font-semibold leading-none">Built to Scale</p>
            <p className="mt-3 max-w-[320px] text-[20px] leading-[1.4]">Fast, secure code on a modern stack</p>
          </MediaCard>
          <article className="flex min-h-[440px] flex-col rounded-3xl bg-cream p-8 sm:col-span-2 sm:aspect-auto sm:min-h-[360px] lg:col-span-1 lg:aspect-[387/500]">
            <h3 className="max-w-[320px] text-[24px] font-medium leading-[1.35]">Let&apos;s create something extraordinary!</h3>
            <ul className="mt-auto flex flex-wrap gap-2.5 pt-10">
              {heroTags.map((t) => <li key={t} className="rounded-full bg-accent px-5 py-3.5 text-[16px] font-medium text-white transition-transform duration-300 hover:-translate-y-1">{t}</li>)}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
