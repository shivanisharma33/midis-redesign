import Link from "next/link";
import { plans } from "@/lib/content";
import { CenterHeading } from "@/components/ui/Heading";

/** Service packages. MIDIS quotes every package after a consultation, so no prices are shown. */
export function Pricing({ as = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section className={as === "h1" ? "pb-20 pt-12 lg:pb-32 lg:pt-16" : "section-y"}>
      <div className="container-x">
        <CenterHeading
          as={as}
          title="Everything You Need Under One Roof"
          lead="Mix and match services or build an end-to-end growth stack. We design, develop, write, run ads, and integrate AI — so you don't have to juggle multiple agencies."
        />

        <div data-reveal="stagger" className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {plans.map((p) => {
            const dark = Boolean(p.badge);
            return (
              <article key={p.name} className={`group flex flex-col rounded-3xl p-2 transition-transform duration-500 hover:-translate-y-2 ${dark ? "bg-ink text-white" : "bg-white"}`}>
                <div className="p-4 pb-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[24px] font-semibold">{p.name}</h3>
                    {p.badge && <span className="shrink-0 rounded-full bg-cream-2 px-4 py-2 text-[13px] font-semibold text-ink">{p.badge}</span>}
                  </div>
                  <p className={`mt-2 min-h-[56px] text-[18px] ${dark ? "text-white/60" : "text-muted"}`}>{p.note}</p>
                  <p className="mt-8 text-[15px] font-medium">Quoted after a free consultation</p>
                  <Link
                    href="/contact"
                    className={`mt-4 flex h-[52px] items-center justify-center rounded-full font-semibold transition-colors ${dark ? "bg-accent text-white hover:bg-accent-deep" : "border border-ink/60 hover:bg-ink hover:text-white"}`}
                  >
                    Book a Free Consultation
                  </Link>
                </div>
                <div className="flex-1 rounded-[20px] bg-cream-2 p-4 pb-5 text-ink">
                  <p className="text-[18px] font-medium">Services:</p>
                  <ul className="mt-4 space-y-3 text-[15px]">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3"><span className="mt-[7px] size-[7px] shrink-0 rounded-full bg-accent" />{f}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
