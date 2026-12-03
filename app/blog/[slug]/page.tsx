import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { posts } from "@/lib/content";
import { BlogCard } from "@/components/sections/Blog";
import { SidebarSubscribe } from "@/components/ui/Forms";

// All slugs are known at build time; unknown slugs block and return a real 404.
export const instant = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.excerpt, openGraph: { type: "article", images: [p.img] } } : {};
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((x) => x.slug === slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <article className="pb-20 pt-12 lg:pb-32 lg:pt-[72px]">
      <div className="container-x">
        <header className="mx-auto max-w-[1000px] text-center">
          <h1 data-split className="text-[clamp(36px,4.4vw,64px)] font-semibold leading-[1.15] tracking-[-0.02em]">{post.title}</h1>
          <p data-reveal className="lead mx-auto mt-6 max-w-[440px]">{post.excerpt}</p>
        </header>
        <div data-parallax="0.08" className="relative mt-12 aspect-[1200/500] overflow-hidden rounded-3xl">
          <Image src={post.img} alt="" fill priority sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
        </div>
        <div className="mt-6 grid grid-cols-3 text-[15px]">
          <span>{post.read ?? "Midis"}</span>
          <span className="text-center">{post.category}</span>
          <time className="text-right">{post.date}</time>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-[1fr_350px] lg:gap-14">
          <div className="rich max-w-[800px] text-[17px] leading-[1.75] text-muted">
            {post.body.map((b) => (
              <section key={b.h} data-reveal>
                <h2 className="!mt-0 text-ink">{b.h}</h2>
                {b.p.map((t) => <p key={t}>{t}</p>)}
              </section>
            ))}
            {post.pullQuote && <blockquote>{post.pullQuote}</blockquote>}
          </div>
          <aside className="lg:sticky lg:top-[140px] lg:self-start"><SidebarSubscribe /></aside>
        </div>

        {related.length > 0 && <section className="mt-20 lg:mt-28">
          <h2 data-split className="h-display">Related Articles</h2>
          <div data-reveal="stagger" className="mt-10 grid gap-5 md:grid-cols-2">{related.map((p) => <BlogCard key={p.slug} p={p} />)}</div>
        </section>}
      </div>
    </article>
  );
}

