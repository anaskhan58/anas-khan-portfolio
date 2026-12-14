import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/content/blog";
import { OG_SIZE, renderOgImage } from "@/lib/seo/og";

export const alt = "Article by Anas Khan";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts(true).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  // Drafts are excluded in production, so their titles never appear in a public image.
  if (!post) notFound();
  return renderOgImage({
    eyebrow: `Article · ${post.category}`,
    title: post.title,
    subtitle: post.description,
  });
}
