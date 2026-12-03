import Link from "next/link";
import { ArrowLink } from "@/components/ui/ArrowButton";

export default function NotFound() {
  return (
    <section className="grid min-h-[75vh] place-items-center overflow-hidden py-20 text-center">
      <div className="container-x">
        <p className="font-display text-[clamp(140px,34vw,420px)] leading-[0.8] text-gradient-fire">404</p>
        <h1 className="mt-6 text-[clamp(30px,3.4vw,48px)] font-semibold tracking-[-0.02em]">Oops! Page not found</h1>
        <p className="lead mx-auto mt-4 max-w-[440px]">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ArrowLink href="/">Back to Home</ArrowLink>
          <Link href="/contact" className="inline-flex h-14 items-center rounded-full border border-ink/60 px-6 font-semibold transition-colors hover:bg-ink hover:text-white">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
