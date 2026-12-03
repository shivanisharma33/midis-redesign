import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "accent" | "white" | "outline-light" | "outline-dark" | "dark" | "white-accent";

const styles: Record<Variant, string> = {
  accent: "bg-accent text-white hover:bg-accent-deep",
  white: "bg-white text-ink hover:bg-cream-2",
  "white-accent": "bg-white text-accent hover:bg-cream-2",
  "outline-light": "border border-white/90 text-white hover:bg-white hover:text-accent",
  "outline-dark": "border border-ink/70 text-ink hover:bg-ink hover:text-white",
  dark: "bg-ink text-white hover:bg-ink-2",
};

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 rounded-full font-semibold whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60";

const sizes = { md: "h-14 px-5 text-[16px]", sm: "h-11 px-4 text-[14px]", lg: "h-[58px] px-6 text-[17px]" };

/** Double-arrow swap: the arrow slides out up-right while its twin slides in. */
function Arrow({ straight }: { straight?: boolean }) {
  const Icon = straight ? ArrowRight : ArrowUpRight;
  const out = straight ? "group-hover/btn:translate-x-5" : "group-hover/btn:translate-x-5 group-hover/btn:-translate-y-5";
  const inn = straight ? "-translate-x-5 group-hover/btn:translate-x-0" : "-translate-x-5 translate-y-5 group-hover/btn:translate-x-0 group-hover/btn:translate-y-0";
  return (
    <span className="relative inline-block size-5 overflow-hidden" aria-hidden>
      <Icon className={`absolute inset-0 size-5 transition-transform duration-500 ease-out-expo ${out}`} strokeWidth={2} />
      <Icon className={`absolute inset-0 size-5 transition-transform duration-500 ease-out-expo ${inn}`} strokeWidth={2} />
    </span>
  );
}

type Common = { children: ReactNode; variant?: Variant; size?: keyof typeof sizes; straight?: boolean; className?: string; noArrow?: boolean };

export function ArrowLink({ href, children, variant = "accent", size = "md", straight, className = "", noArrow, ...rest }: Common & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  const external = typeof href === "string" && /^(https?:|mailto:|tel:)/.test(href);
  const cls = `${base} ${sizes[size]} ${styles[variant]} ${className}`;
  const inner = (<><span>{children}</span>{!noArrow && <Arrow straight={straight} />}</>);
  if (external) return <a href={href as string} className={cls} target={String(href).startsWith("http") ? "_blank" : undefined} rel="noreferrer">{inner}</a>;
  return <Link href={href} className={cls} {...rest}>{inner}</Link>;
}

export function ArrowButton({ children, variant = "accent", size = "md", straight, className = "", noArrow, ...rest }: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={`${base} ${sizes[size]} ${styles[variant]} cursor-pointer ${className}`} {...rest}>
      <span>{children}</span>{!noArrow && <Arrow straight={straight} />}
    </button>
  );
}
