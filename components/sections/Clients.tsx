import Image from "next/image";
import { clients, industries } from "@/lib/content";
import { SplitHeading } from "@/components/ui/Heading";

/** A client's own logo where midis.in has a working file; otherwise the client's name. */
function LogoCard({ c }: { c: (typeof clients)[number] }) {
  return (
    <div className="flex h-[120px] shrink-0 items-center gap-3 rounded-2xl bg-white px-8 text-ink sm:h-[144px] sm:px-12">
      {c.logo ? (
        <Image src={c.logo} alt={c.name} width={c.w} height={c.h} unoptimized={c.logo.endsWith(".svg")} className="h-12 w-auto sm:h-16" />
      ) : (
        <span className="text-[22px] font-bold tracking-[-0.02em] sm:text-[28px]">{c.name}</span>
      )}
    </div>
  );
}

export function Clients({ className = "" }: { className?: string }) {
  const row = [...clients, ...clients];
  return (
    <section className={`overflow-hidden py-16 lg:py-20 ${className}`}>
      <div className="container-x">
        <SplitHeading title="Our Clients" lead={`Brands that trusted Midis with their growth — ${industries.join(" · ")}`} />
      </div>
      <div className="group mt-12 flex overflow-hidden lg:mt-16">
        <div className="flex w-max animate-marquee gap-5 pr-5 [--marquee-duration:40s] group-hover:[animation-play-state:paused]">
          {[...row, ...row, ...row].map((c, i) => <LogoCard key={i} c={c} />)}
        </div>
      </div>
    </section>
  );
}
