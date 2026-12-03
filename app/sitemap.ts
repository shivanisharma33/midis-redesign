import type { MetadataRoute } from "next";
import { posts, site, works } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/service", "/work", "/about", "/pricing", "/blog", "/career", "/contact", "/privacy-policy", "/licenses", "/style-guide", "/changelog", "/instructions"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...works.map((w) => ({ url: `${site.url}/work/${w.slug}` })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}` })),
  ];
}
