import { tickerItems } from "@/lib/content";

export function Ticker() {
  const items = [...tickerItems, ...tickerItems];
  return (
    <div className="overflow-hidden border-b border-ink/20 py-6 lg:py-8" aria-label="Services">
      <div className="flex w-max animate-marquee [--marquee-duration:35s]">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-2 whitespace-nowrap border-l border-ink/20 px-9 text-[16px] uppercase text-ink/80 sm:text-[18px]">
            <span className="text-accent">/</span> {t}
          </span>
        ))}
      </div>
    </div>
  );
}
