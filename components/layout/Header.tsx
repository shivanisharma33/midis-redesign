"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { allPages, mainNav, site } from "@/lib/content";
import { ArrowLink } from "@/components/ui/ArrowButton";
import { Logo } from "@/components/ui/Logo";

const groups = [
  { title: "Main Pages", links: allPages.main },
  { title: "CMS Pages", links: allPages.cms },
  { title: "Utility Pages", links: allPages.utility },
  { title: "Legal", links: allPages.legal },
];

export function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const isHome = pathname === "/";

  // Close menus on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) { setLastPath(pathname); setMegaOpen(false); setMobileOpen(false); }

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
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMobileOpen(false); setMegaOpen(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden && !megaOpen && !mobileOpen ? -110 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow] duration-300 ${scrolled || megaOpen ? "bg-paper/90 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]" : "bg-paper"}`}
      >
        <div className="flex h-[88px] items-center justify-between px-[var(--gutter)] lg:h-[112px] lg:px-10">
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0"><Logo className="size-11 lg:size-12" /></Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {mainNav.map((l) => (
              <Link key={l.href} href={l.href} className={`group relative text-[16px] transition-colors hover:text-accent ${isActive(l.href) ? "text-accent" : "text-ink"}`}>
                {l.label}
              </Link>
            ))}
            <div className="relative" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
              <button
                aria-expanded={megaOpen}
                aria-controls="mega-menu"
                onClick={() => setMegaOpen((v) => !v)}
                className="flex cursor-pointer items-center gap-1 text-[16px] transition-colors hover:text-accent"
              >
                All Pages <ChevronDown className={`size-4 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    id="mega-menu"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 top-full w-[760px] -translate-x-1/2 pt-6"
                  >
                    <div className="grid grid-cols-4 gap-6 rounded-3xl bg-white p-8 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.25)]">
                      {groups.map((g) => (
                        <div key={g.title}>
                          <p className="mb-4 text-[14px] text-muted">{g.title}</p>
                          <ul className="space-y-2.5">
                            {g.links.map((l) => (
                              <li key={l.href}>
                                <Link href={l.href} className={`text-[15px] transition-colors hover:text-accent ${pathname === l.href ? "text-accent" : ""}`}>{l.label}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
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
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-auto grid grid-cols-2 gap-6 pt-10 text-[15px]">
                {groups.slice(1).map((g) => (
                  <div key={g.title}>
                    <p className="mb-3 text-white/50">{g.title}</p>
                    <ul className="space-y-2">{g.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
                  </div>
                ))}
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
