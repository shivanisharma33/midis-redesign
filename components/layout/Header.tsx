"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, Menu, X } from "lucide-react";
import { mainNav, site } from "@/lib/content";
import { ArrowLink } from "@/components/ui/ArrowButton";
import { Logo } from "@/components/ui/Logo";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const isHome = pathname === "/";

  // Close menus on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) { setLastPath(pathname); setMobileOpen(false); }

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > 300 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMobileOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden && !mobileOpen ? -110 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow] duration-300 ${scrolled ? "bg-paper/90 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]" : "bg-paper"}`}
      >
        <div className="flex h-[88px] items-center justify-between px-[var(--gutter)] lg:h-[112px] lg:px-10">
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0"><Logo className="w-[170px] sm:w-[200px] lg:w-[230px]" /></Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {mainNav.map((l) => (
              <Link key={l.href} href={l.href} className={`group relative text-[16px] transition-colors hover:text-accent ${isActive(l.href) ? "text-accent" : "text-ink"}`}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block"><ArrowLink href="/contact" variant={isHome ? "white" : "accent"}>Contact Us</ArrowLink></span>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="grid size-12 cursor-pointer place-items-center rounded-full bg-ink text-white lg:hidden"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink pt-[88px] text-white lg:hidden"
          >
            <nav aria-label="Mobile" className="flex min-h-full flex-col px-[var(--gutter)] pb-10 pt-8">
              <ul className="space-y-1">
                {[...mainNav, { label: "Career", href: "/career" }, { label: "Contact", href: "/contact" }].map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.05, duration: 0.5 }}>
                    <Link href={l.href} className={`block py-2 text-[clamp(32px,9vw,48px)] font-semibold tracking-tight ${isActive(l.href) ? "text-accent" : ""}`}>{l.label}</Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-auto space-y-4 pt-10 text-[15px] text-white/80">
                <a href={`mailto:${site.email}`} className="flex items-start gap-3 break-all"><Mail className="mt-0.5 size-5 shrink-0 text-accent" />{site.email}</a>
                <p className="flex items-start gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-accent" />{site.address}</p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
