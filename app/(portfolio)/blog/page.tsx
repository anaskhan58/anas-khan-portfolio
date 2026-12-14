import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BlogList } from "@/components/blog/blog-list";
import { Container, PageHeader } from "@/components/shared/primitives";
import { getAllPosts } from "@/lib/content/blog";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Technical articles by Anas Khan on AI engineering, backend systems and how his projects were built.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();
  // The section stays hidden until at least one reviewed article is published.
  if (posts.length === 0) notFound();
  const categories = [...new Set(posts.map((p) => p.category))];
  const items = posts.map(({ slug, title, description, date, category, readingMinutes, draft }) => ({
    slug,
    title,
    description,
    date,
    category,
    readingMinutes,
    draft,
  }));

  return (
    <Container>
      <PageHeader eyebrow="Blog" title="Technical writing" description="Notes on how my projects were designed, tested and fixed." />
      <div className="py-10">
        <Suspense fallback={null}>
          <BlogList posts={items} categories={categories} />
        </Suspense>
      </div>
    </Container>
  );
}
