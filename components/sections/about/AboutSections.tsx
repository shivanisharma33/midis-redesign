import Image from "next/image";
import { impact, team } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";
import { CenterHeading } from "@/components/ui/Heading";
import { ArrowLink } from "@/components/ui/ArrowButton";
import { Counter } from "@/components/ui/Counter";

export const QuoteMark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 40 30" className={className} fill="currentColor" aria-hidden><path d="M0 0h16v16L8 30H2l6-14H0zM22 0h16v16l-8 14h-6l6-14h-8z" /></svg>
);

export function Impact() {
  return (
    <section className="section-y">
      <div className="container-x">
        <CenterHeading title="Results That Power Real Business Growth" lead="We don't chase vanity metrics. We build systems that help you grow month after month." />
        <div data-reveal="stagger" className="mt-12 grid gap-4 md:grid-cols-[1fr_2fr] lg:mt-16">
          <figure className="flex flex-col rounded-3xl bg-accent p-8 text-white md:row-span-2">
            <QuoteMark className="w-10" />
            <blockquote className="mt-6 text-[22px] font-semibold leading-[1.4]">At the end of the day, you don&apos;t just need a website or a campaign. You need a partner who understands your goals and knows how to get you there. That&apos;s Midis.</blockquote>
            <figcaption className="mt-auto flex items-center gap-4 pt-10">
              <Logo className="size-14" />
              <span><span className="block font-semibold">Midis</span><span className="block text-[14px] text-white/80">Innovative solutions for modern challenges</span></span>
            </figcaption>
          </figure>
          <div className="grid gap-4 sm:grid-cols-2">
            {impact.map((s) => (
              <div key={s.label} className="flex min-h-[240px] flex-col justify-end rounded-3xl bg-cream p-6 transition-colors duration-500 hover:bg-[#e3d6c0]">
                <p className="text-[clamp(44px,4vw,56px)] font-semibold leading-none tracking-[-0.02em]"><Counter value={s.value} suffix={s.suffix} /></p>
                <p className="mt-3 text-[20px] text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section className="section-y">
      <div className="container-x">
        <CenterHeading title="Meet Our Dedicated Members" lead="The visionaries and specialists driving the future of Midis." />
        <div data-reveal="stagger" className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:mt-16 lg:grid-cols-4">
          <div className="col-span-2 flex flex-col rounded-2xl bg-cream p-6 md:col-span-1 md:aspect-[4/5]">
            <p className="text-[13px] uppercase tracking-wide text-muted">Join the team</p>
            <p className="mt-3 text-[24px] font-semibold leading-[1.25]">Join us today!</p>
            <p className="mt-3 text-[15px] leading-[1.6] text-muted">Let&apos;s build something amazing together.</p>
            <div className="mt-8 md:mt-auto"><ArrowLink href="/career" size="sm">Join Us</ArrowLink></div>
          </div>
          {team.map((m) => (
            <figure key={m.name} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white">
                <Image src={m.img} alt={`Portrait of ${m.name}`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
              </div>
              <figcaption className="mt-4">
                <span className="block text-[22px] font-medium">{m.name}</span>
                <span className="block text-[15px] text-muted">{m.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
