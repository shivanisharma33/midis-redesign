import Image from "next/image";
import { Gem, Layers, Rocket, ShieldCheck } from "lucide-react";
import { founder } from "@/lib/content";
import { ArrowLink } from "@/components/ui/ArrowButton";
import { Logo } from "@/components/ui/Logo";
import { CenterHeading } from "@/components/ui/Heading";

export const QuoteMark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 40 30" className={className} fill="currentColor" aria-hidden><path d="M0 0h16v16L8 30H2l6-14H0zM22 0h16v16l-8 14h-6l6-14h-8z" /></svg>
);

/** Brand notes from the Nexora brand guidelines. */
const notes = [
  { icon: Rocket, title: "Modern", text: "Contemporary, clean and relevant." },
  { icon: Gem, title: "Premium", text: "High-quality, refined and professional." },
  { icon: Layers, title: "Innovative", text: "Forward-thinking and technology-driven." },
  { icon: ShieldCheck, title: "Trustworthy", text: "Reliable, secure and built for long-term value." },
];

export function Impact() {
  return (
    <section className="section-y">
      <div className="container-x">
        <CenterHeading title="Built for a Connected, Intelligent Future" lead="We don't just launch websites. We build digital foundations that help your business grow." />
        <div data-reveal="stagger" className="mt-12 grid gap-4 md:grid-cols-[1fr_2fr] lg:mt-16">
          <figure className="flex flex-col rounded-3xl bg-accent p-8 text-white md:row-span-2">
            <QuoteMark className="w-10" />
            <blockquote className="mt-6 text-[22px] font-semibold leading-[1.4]">You don&apos;t just need a website. You need a partner who understands your goals and builds the technology to reach them. That&apos;s Nexora.</blockquote>
            <figcaption className="mt-auto flex items-center gap-4 pt-10">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white p-2"><Logo variant="mark" className="w-full" /></span>
              <span><span className="block font-semibold">Nexora Technologies LLC</span><span className="block text-[14px] text-white/80">Web design &amp; development</span></span>
            </figcaption>
          </figure>
          <div className="grid gap-4 sm:grid-cols-2">
            {notes.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex min-h-[240px] flex-col justify-end rounded-3xl bg-cream p-6 transition-colors duration-500 hover:bg-[#dde1e6]">
                <span className="grid size-14 place-items-center rounded-xl bg-white text-accent"><Icon className="size-7" /></span>
                <p className="mt-auto pt-8 font-heading text-[clamp(28px,2.6vw,36px)] font-semibold leading-none tracking-[-0.02em]">{title}</p>
                <p className="mt-3 text-[18px] text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Founder() {
  const initials = founder.name.split(" ").map((w) => w[0]).join("");
  return (
    <section className="section-y">
      <div className="container-x">
        <CenterHeading title="Meet Our Founder" lead="The person behind Nexora Technologies LLC." />
        <div data-reveal className="mx-auto mt-12 grid max-w-[1000px] items-center gap-8 overflow-hidden rounded-3xl bg-white p-6 sm:p-10 md:grid-cols-[320px_1fr] lg:mt-16 lg:gap-14">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink">
            {founder.img ? (
              <Image src={founder.img} alt={`Portrait of ${founder.name}`} fill sizes="320px" className="object-cover" />
            ) : (
              <div className="grid size-full place-items-center bg-[radial-gradient(90%_70%_at_30%_20%,rgba(255,106,0,0.45),transparent_60%),radial-gradient(80%_60%_at_90%_100%,rgba(228,77,0,0.35),transparent_60%)]">
                <span aria-hidden className="font-heading text-[96px] font-bold tracking-[-0.04em] text-white">{initials}</span>
              </div>
            )}
          </div>
          <div>
            <p className="text-[15px] font-medium uppercase tracking-[0.18em] text-accent">{founder.role}</p>
            <h3 className="mt-3 text-[clamp(32px,3.4vw,48px)] font-semibold leading-[1.1] tracking-[-0.02em]">{founder.name}</h3>
            <p className="mt-6 text-[17px] leading-[1.7] text-muted">{founder.bio}</p>
            <div className="mt-8"><ArrowLink href="/contact">Get in Touch</ArrowLink></div>
          </div>
        </div>
      </div>
    </section>
  );
}
