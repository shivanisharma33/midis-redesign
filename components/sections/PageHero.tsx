import type { ReactNode } from "react";

/** Centered page title block used on inner pages (reference: Service / Work / Career heroes). */
export function PageHero({ title, lead, children, narrow = false }: { title: ReactNode; lead?: ReactNode; children?: ReactNode; narrow?: boolean }) {
  return (
    <section className="pb-14 pt-12 text-center lg:pb-20 lg:pt-[72px]">
      <div className={`container-x ${narrow ? "max-w-[1000px]" : ""}`}>
        <h1 data-split className="mx-auto max-w-[1180px] text-[clamp(38px,4.8vw,64px)] font-semibold leading-[1.15] tracking-[-0.02em]">{title}</h1>
        {lead && <p data-reveal data-delay="0.3" className="lead mx-auto mt-6 max-w-[460px]">{lead}</p>}
        {children && <div data-reveal data-delay="0.45" className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
