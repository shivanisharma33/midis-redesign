import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { BlogIndex } from "@/components/sections/BlogIndex";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights, strategy and innovation from the Nexora team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero title="Blogs" lead="Insights • Strategy • Innovation" />
      <BlogIndex />
    </>
  );
}
