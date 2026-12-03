import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { works } from "@/lib/content";
import { Cta } from "@/components/sections/Cta";
import { ArrowLink } from "@/components/ui/ArrowButton";
import { QuoteMark } from "@/components/sections/about/AboutSections";

// All slugs are known at build time; unknown slugs block and return a real 404.
export const instant = false;

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const w = works.find((x) => x.slug === slug);
  return w ? { title: `${w.title} — Case Study`, description: w.summary, openGraph: { images: [w.img] } } : {};
}

export default async function WorkDetail({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const idx = works.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const w = works[idx];
  const next = works[(idx + 1) % works.length];

  const info = [["Client", w.client], ["Category", w.category], ["Work Period", w.period], ["Industry", w.industry]].filter((r): r is [string, string] => Boolean(r[1]));
  const sections = ([["The Challenge", w.challenge], ["Our Approach", w.solution], ["The Outcome", w.results]] as const).filter(([, ps]) => ps.length > 0);

  return (
    <>
      <section className="pt-12 lg:pt-[72px]">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-[760px]">
              <h1 data-split className="text-[clamp(40px,4.4vw,64px)] font-semibold leading-[1.1] tracking-[-0.02em]">{w.title}</h1>
              <ul data-reveal className="mt-4 flex flex-wrap gap-2">{w.services.map((s) => <li key={s} className="rounded-full bg-line/70 px-5 py-2.5 text-[14px]">{s}</li>)}</ul>
            </div>
            <p data-reveal className="max-w-[490px] text-[16px] leading-[1.6] text-muted">{w.summary}</p>
          </div>
          <div data-parallax="0.1" className="relative mt-10 aspect-[1200/500] overflow-hidden rounded-3xl">
            <Image src={w.img} alt={`${w.title} key visual`} fill priority sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
          </div>
          {w.stats.length > 0 && <div data-reveal="stagger" className={`mt-14 grid grid-cols-2 gap-4 ${w.stats.length > 2 ? "lg:grid-cols-4" : ""}`}>
            {w.stats.map((s) => (
              <div key={s.label} className="rounded-3xl bg-cream p-6 lg:p-12 lg:px-12">
                <p className="text-[clamp(26px,2.4vw,32px)] font-medium">{s.value}</p>
                <p className="mt-2 text-[15px]">{s.label}</p>
              </div>
            ))}
          </div>}
          <dl className="mt-14 border-t border-line">
            {info.map(([k, v]) => (
              <div key={k} data-reveal className="flex items-center justify-between gap-6 border-b border-line py-6">
                <dt className="text-[16px] text-muted">{k}</dt>
                <dd className="text-right text-[18px] font-medium sm:text-[20px]">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mx-auto max-w-[900px] py-16 lg:py-24">
            {sections.map(([h, ps]) => (
              <div key={h} data-reveal className="mb-12">
                <h2 className="text-[clamp(26px,2.4vw,32px)] font-semibold">{h}</h2>
                {ps.map((p) => <p key={p} className="mt-4 text-[18px] leading-[1.7] text-muted">{p}</p>)}
              </div>
            ))}
            {w.quote && (
              <figure data-reveal className="rounded-3xl bg-accent p-8 text-white lg:p-12">
                <QuoteMark className="w-10" />
                <blockquote className="mt-6 text-[22px] font-semibold leading-[1.4]">{w.quote.text}</blockquote>
                <figcaption className="mt-6 text-[15px] text-white/80">{w.quote.by}</figcaption>
              </figure>
            )}
          </div>
          <Link href={`/work/${next.slug}`} className="group relative block overflow-hidden rounded-3xl bg-ink p-8 text-white lg:p-14">
            <Image src={next.img} alt="" fill sizes="100vw" className="object-cover opacity-50 transition-all duration-700 group-hover:scale-105 group-hover:opacity-70" />
            <span className="relative block text-[16px] text-white/80">Next project</span>
            <span className="relative mt-2 block text-[clamp(40px,6vw,88px)] font-semibold tracking-[-0.03em]">{next.title}</span>
          </Link>
          <div className="mt-8 text-center"><ArrowLink href="/work" variant="outline-dark">All case studies</ArrowLink></div>
        </div>
      </section>
      <Cta />
    </>
  );
}

