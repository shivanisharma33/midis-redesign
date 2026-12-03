import Image from "next/image";

/**
 * Original MIDIS artwork from midis.in, never recoloured.
 * light: the white "midis" wordmark, for dark backgrounds.
 * default: the round "m" mark, which reads on light backgrounds.
 */
export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return light ? (
    <Image src="/assets/brand/midis-logo-white.png" alt="MIDIS" width={1200} height={379} loading="eager" sizes="220px" className={`h-auto ${className}`} />
  ) : (
    <Image src="/assets/brand/midis-mark.png" alt="MIDIS" width={512} height={512} priority className={className} />
  );
}
