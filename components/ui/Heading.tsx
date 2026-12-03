import type { ReactNode } from "react";

/** Centered section heading: big title + muted lead (reference: "What we offer / Service"). */
export function CenterHeading({ title, lead, className = "", as: Tag = "h2" }: { title: ReactNode; lead?: ReactNode; className?: string; as?: "h1" | "h2" }) {
  return (
    <div className={`mx-auto max-w-[900px] text-center ${className}`}>
      <Tag data-split className="h-display">{title}</Tag>
      {lead && <p data-reveal data-delay="0.2" className="lead mx-auto mt-6 max-w-[660px]">{lead}</p>}
    </div>
  );
}

/** Split heading: title left, lead right (reference: "Our Clients", "Our Values"). */
export function SplitHeading({ title, lead, className = "", dark = false, alignLead = "left" }: { title: ReactNode; lead?: ReactNode; className?: string; dark?: boolean; alignLead?: "left" | "right" }) {
  return (
    <div className={`flex flex-col justify-between gap-6 md:flex-row md:items-start ${className}`}>
      <h2 data-split className={`h-display max-w-[560px] ${dark ? "text-white" : ""}`}>{title}</h2>
      {lead && (
        <p data-reveal className={`max-w-[470px] text-[16px] leading-[1.6] md:pt-3 ${dark ? "text-white/50" : "text-muted"} ${alignLead === "right" ? "md:text-right" : ""}`}>{lead}</p>
      )}
    </div>
  );
}

/** Label-left / statement-right intro (reference: "Opportunity", "About Us"). */
export function Statement({ label, children, fill = true, aside }: { label: ReactNode; children: ReactNode; fill?: boolean; aside?: ReactNode }) {
  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,340px)_1fr] md:gap-6">
      <div className="text-[18px] text-muted">{label}{aside}</div>
      <p {...(fill ? { "data-text-fill": "" } : { "data-reveal": "" })} className="text-[clamp(22px,2.4vw,32px)] font-semibold leading-[1.25] tracking-[-0.01em]">{children}</p>
    </div>
  );
}
