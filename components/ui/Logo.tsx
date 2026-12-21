import Image from "next/image";

/**
 * Starvora Solutions logo artwork (public/assets/brand).
 * variant "horizontal": star mark + wordmark lockup, for the header and footer.
 * variant "full": stacked primary logo (star above the wordmark).
 * variant "mark": the star icon only.
 * Pass light on dark backgrounds: the charcoal ink becomes white, the orange stays.
 */
export function Logo({ className = "", light = false, variant = "horizontal" }: { className?: string; light?: boolean; variant?: "horizontal" | "full" | "mark" }) {
  if (variant === "mark") {
    return <Image src="/assets/brand/starvora-mark.png" alt="Starvora" width={800} height={694} className={`h-auto ${className}`} />;
  }
  if (variant === "full") {
    return <Image src={light ? "/assets/brand/starvora-logo-white.png" : "/assets/brand/starvora-logo.png"} alt="Starvora Solutions" width={1400} height={1285} sizes="260px" className={`h-auto ${className}`} />;
  }
  return <Image src={light ? "/assets/brand/starvora-horizontal-white.png" : "/assets/brand/starvora-horizontal.png"} alt="Starvora Solutions" width={1300} height={300} priority sizes="260px" className={`h-auto ${className}`} />;
}
