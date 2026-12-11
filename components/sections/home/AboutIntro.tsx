import { site } from "@/lib/content";

export function AboutIntro() {
  return (
    <section className="pb-10 pt-[70px] lg:pt-[88px]">
      <div className="container-x grid gap-10 md:grid-cols-2">
        <ul data-reveal="stagger" className="space-y-3 text-[18px] uppercase text-muted">
          {site.locations.map((l) => <li key={l}>{l}</li>)}
        </ul>
        <p data-text-fill className="text-[clamp(24px,2.4vw,32px)] font-semibold leading-[1.25] tracking-[-0.01em]">
          We design and develop modern websites and web applications that help your business look premium, earn trust and grow online.
        </p>
      </div>
    </section>
  );
}
