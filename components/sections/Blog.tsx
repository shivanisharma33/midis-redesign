import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/content";
import { posts } from "@/lib/content";
import { ArrowLink } from "@/components/ui/ArrowButton";
import { SplitHeading } from "@/components/ui/Heading";

/** featured: full-width horizontal layout, used when a single article fills the row. */
export function BlogCard({ p, priority = false, featured = false }: { p: Post; priority?: boolean; featured?: boolean }) {
  return (
    <Link href={`/blog/${p.slug}`} className={`group rounded-2xl bg-white p-4 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)] ${featured ? "grid gap-6 md:grid-cols-[1.25fr_1fr] md:items-center md:gap-10 md:p-5" : "block"}`}>
      <div className="relative aspect-[558/356] overflow-hidden rounded-xl">
        <Image src={p.img} alt="" fill priority={priority} sizes={featured ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 50vw, 100vw"} className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110" />
        <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-cream-2/95 px-4 py-2 text-[13px]">
          <span className="size-1.5 rounded-full bg-accent" />{p.category}
        </span>
      </div>
      <div className={featured ? "md:pr-6" : ""}>
        <h3 className={`mt-5 font-medium leading-snug transition-colors group-hover:text-accent ${featured ? "text-[clamp(22px,2.2vw,32px)] md:mt-0" : "text-[clamp(19px,1.6vw,22px)]"}`}>{p.title}</h3>
        <p className="mt-2 text-[15px] leading-[1.6] text-muted">{p.excerpt}</p>
        {featured && <span className="mt-6 inline-flex h-11 items-center rounded-full bg-accent px-5 text-[15px] font-semibold text-white transition-colors group-hover:bg-accent-deep">Read This Post</span>}
      </div>
    </Link>
  );
}

export function BlogSection() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SplitHeading title="Blogs" lead="Insights • Strategy • Innovation" />
        <div data-reveal className="mt-6"><ArrowLink href="/blog">Read the Blog</ArrowLink></div>
        <div data-reveal="stagger" className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.length === 1 ? <div className="md:col-span-2 lg:col-span-3"><BlogCard p={posts[0]} featured /></div> : posts.slice(0, 3).map((p) => <BlogCard key={p.slug} p={p} />)}
        </div>
      </div>
    </section>
  );
}
