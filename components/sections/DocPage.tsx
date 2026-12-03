import type { ReactNode } from "react";

/** Long-form text page (legal, licenses, instructions). */
export function DocPage({ title, lead, updated, children }: { title: string; lead?: string; updated?: string; children: ReactNode }) {
  return (
    <section className="pb-20 pt-12 lg:pb-32 lg:pt-[72px]">
      <div className="container-x">
        <header className="mx-auto max-w-[900px] text-center">
          <h1 data-split className="text-[clamp(38px,4.4vw,64px)] font-semibold leading-[1.1] tracking-[-0.02em]">{title}</h1>
          {lead && <p data-reveal className="lead mx-auto mt-5 max-w-[560px]">{lead}</p>}
          {updated && <p data-reveal className="mt-4 text-[14px] text-muted">Last updated: {updated}</p>}
        </header>
        <div data-reveal className="rich mx-auto mt-14 max-w-[820px] rounded-3xl bg-white p-6 text-[17px] leading-[1.75] text-muted sm:p-12 [&_h2]:text-ink [&_h3]:text-ink [&_strong]:text-ink [&_a]:text-accent [&_a]:underline [&_code]:break-all [&_code]:rounded [&_code]:bg-cream [&_code]:px-1.5 [&_code]:text-ink">
          {children}
        </div>
      </div>
    </section>
  );
}
