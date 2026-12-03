import type { Metadata } from "next";
import { changelog } from "@/lib/content";

export const metadata: Metadata = { title: "Changelog", description: "Updates and improvements to the MIDIS website." };

export default function ChangelogPage() {
  return (
    <section className="pb-20 pt-12 lg:pb-32 lg:pt-[72px]">
      <div className="container-x max-w-[1000px]">
        <h1 data-split className="text-center text-[clamp(38px,4.4vw,64px)] font-semibold tracking-[-0.02em]">Changelog</h1>
        <p data-reveal className="lead mt-5 text-center">Every update to the MIDIS website.</p>
        <ol className="mt-14 space-y-4">
          {changelog.map((c) => (
            <li key={c.version} data-reveal className="grid gap-4 rounded-3xl bg-white p-8 md:grid-cols-[200px_1fr]">
              <div>
                <span className="inline-block rounded-full bg-accent px-4 py-1.5 text-[14px] font-semibold text-white">{c.version}</span>
                <p className="mt-3 text-[15px] text-muted">{c.date}</p>
              </div>
              <ul className="space-y-2 text-[17px]">
                {c.notes.map((n) => <li key={n} className="flex gap-3"><span className="mt-[10px] size-[7px] shrink-0 rounded-full bg-accent" />{n}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
