import Image from "next/image";

/**
 * Nexora Technologies LLC logo artwork (public/assets/brand).
 * variant "horizontal": mark + wordmark lockup, for the header.
 * variant "full": stacked primary logo; pass light for dark backgrounds (white wordmark).
 * variant "mark": the N icon only.
 */
export function Logo({ className = "", light = false, variant = "horizontal" }: { className?: string; light?: boolean; variant?: "horizontal" | "full" | "mark" }) {
  if (variant === "mark") {
    return <Image src="/assets/brand/nexora-mark.png" alt="Nexora" width={789} height={390} className={`h-auto ${className}`} />;
  }
  if (variant === "full") {
    return <Image src={light ? "/assets/brand/nexora-logo-white.png" : "/assets/brand/nexora-logo.png"} alt="Nexora Technologies LLC" width={1323} height={709} sizes="260px" className={`h-auto ${className}`} />;
  }
  return <Image src="/assets/brand/nexora-horizontal.png" alt="Nexora Technologies LLC" width={1836} height={300} priority sizes="260px" className={`h-auto ${className}`} />;
}
