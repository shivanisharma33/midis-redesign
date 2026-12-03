import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { allPages, site } from "@/lib/content";
import { NewsletterForm } from "@/components/ui/Forms";
import { Logo } from "@/components/ui/Logo";
import { BigWordmark } from "@/components/ui/BigWordmark";

const cols = [
  { title: "Main Pages", links: allPages.main.filter((l) => l.href !== "/") },
  { title: "CMS Pages", links: allPages.cms },
  { title: "Utility Pages", links: allPages.utility },
  { title: "Legal", links: allPages.legal },
  { title: "Social Links", links: site.socials },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="px-[var(--gutter)] pt-20 lg:px-10 lg:pt-[88px]">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          <div className="max-w-[400px]">
            <Logo light className="w-[180px] lg:w-[220px]" />
            <p className="mt-6 text-[14px] leading-[1.45]">{site.description}</p>
          </div>
          <div className="w-full max-w-[446px]">
            <p className="mb-4 text-[20px] font-medium">Subscribe to Our Newsletter</p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1fr_1.1fr_1.1fr_1.3fr_1fr_1.25fr]">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="mb-5 text-[18px] text-white/60">{c.title}</p>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith("http") ? (
                      <a href={l.href} target="_blank" rel="noreferrer" className="text-[16px] transition-colors hover:text-accent">{l.label}</a>
                    ) : (
                      <Link href={l.href} className="text-[16px] transition-colors hover:text-accent">{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-1">
            <p className="mb-5 text-[18px] text-white/60">Have a question?</p>
            <ul className="space-y-4">
              {[
                ...site.phones.map((p) => ({ icon: Phone, label: p.label, sub: p.country, href: p.href })),
                { icon: MessageCircle, label: site.email, sub: "Email us", href: `mailto:${site.email}` },
                { icon: MapPin, label: "Sector 73, Sahibzada Ajit Singh Nagar, Punjab 160055", sub: "Our office", href: `https://maps.google.com/?q=${encodeURIComponent(site.address)}` },
              ].map(({ icon: Icon, label, sub, href }) => (
                <li key={label} className="flex gap-4">
                  <Icon className="mt-1 size-5 shrink-0" />
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="group">
                    <span className="block text-[16px] transition-colors group-hover:text-accent">{label}</span>
                    <span className="block text-[12px] text-white/70">{sub}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <BigWordmark className="mt-16 lg:mt-20" />

        <div className="mt-8 border-t border-white/40 py-8 text-center text-[14px] sm:text-[16px]">
          © {site.year} {site.name}. All rights reserved. | {site.tagline}
        </div>
      </div>
    </footer>
  );
}
