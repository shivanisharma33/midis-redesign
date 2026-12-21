import Image from "next/image";
import { values } from "@/lib/content";
import { SplitHeading } from "@/components/ui/Heading";

const icons: Record<string, React.ReactNode> = {
  users: (<g fill="#1f2124"><circle cx="20" cy="6" r="4" /><path d="M14 16c0-4 12-4 12 0v1H14z" /><circle cx="9" cy="23" r="3.6" /><path d="M3 33c0-4 12-4 12 0v1H3z" /><circle cx="31" cy="23" r="3.6" /><path d="M25 33c0-4 12-4 12 0v1H25z" /><path d="M20 18v5M12 26l6-3M28 26l-6-3" stroke="#1f2124" strokeWidth="2" /></g>),
  bulb: (<g fill="none" stroke="#1f2124" strokeWidth="2.6"><path d="M12 24a10 10 0 1 1 16 0c-2 2-3 4-3 6H15c0-2-1-4-3-6z" /><path d="M15 34h10M17 38h6M16 16l4 5 4-5M20 21v9" /></g>),
  nodes: (<g fill="#1f2124"><rect x="4" y="3" width="13" height="13" rx="3" /><rect x="23" y="24" width="13" height="13" rx="3" /><rect x="4" y="24" width="10" height="13" rx="3" /><path d="M10 16v12M14 30h9" stroke="#1f2124" strokeWidth="3" /></g>),
};

function ValueItem({ v }: { v: (typeof values)[number] }) {
  return (
    <div className="group flex min-h-[230px] flex-col rounded-2xl bg-white p-7 transition-shadow duration-500 hover:shadow-[0_30px_60px_-35px_rgba(0,0,0,0.35)] md:p-8">
      <span className="grid size-14 place-items-center rounded-xl bg-cream transition-colors duration-500 group-hover:bg-accent/15">
        <svg viewBox="0 0 40 40" className="size-8" aria-hidden>{icons[v.icon]}</svg>
      </span>
      <h3 className="mt-10 text-[20px] font-medium md:mt-auto md:pt-10">{v.title}</h3>
      <p className="mt-3 text-[16px] leading-[1.7] text-muted">{v.text}</p>
    </div>
  );
}

export function Values() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SplitHeading title="What You'll Gain With Starvora" lead="When you work with Starvora, you're not just hiring a vendor — you're gaining a long-term technology partner." alignLead="right" />
        <div data-reveal="stagger" className="mt-12 grid gap-4 md:grid-cols-2 md:gap-6 lg:mt-16">
          <div data-parallax="0.12" className="relative aspect-[59/35] overflow-hidden rounded-2xl">
            <Image src="/assets/abstract/values-partnership.webp" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[center_35%]" />
          </div>
          {values.map((v) => <ValueItem key={v.title} v={v} />)}
        </div>
      </div>
    </section>
  );
}
