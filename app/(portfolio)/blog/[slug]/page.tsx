import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/shared/json-ld";
import { Badge, Container } from "@/components/shared/primitives";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/content/blog";
import { articleJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { formatDate } from "@/lib/utils/format";

/**
 * Cache Components requires at least one param, so drafts are listed too;
 * in production the page calls notFound() for them, prerendering a 404.
 */
export function generateStaticParams() {
  return getAllPosts(true).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    noIndex: post.draft,
    defaultImage: false,
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const { default: Content } = await import(`@/content/blog/${post.slug}.mdx`);
  const related = getRelatedPosts(post, getAllPosts());

  return (
    <Container>
      <JsonLd data={articleJsonLd(post)} />
      <div className="pt-10">
        <Link href="/blog" className="text-muted hover:text-fg inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft className="size-4" aria-hidden="true" /> All articles
        </Link>
      </div>
      <div className="grid gap-12 pt-8 pb-12 lg:grid-cols-[1fr_14rem]">
        <article className="max-w-[44rem] min-w-0">
          <header className="border-border border-b pb-8">
            <p className="text-subtle flex flex-wrap items-center gap-2 text-sm">
              <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read · <Badge>{post.category}</Badge>
              {post.draft ? <Badge className="border-amber-500/40 text-amber-500">Draft (dev only)</Badge> : null}
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{post.title}</h1>
            <p className="text-muted mt-4 text-lg">{post.description}</p>
          </header>
          <div className="prose-article pt-8">
            <Content />
          </div>
        </article>
        {post.toc.length > 0 ? (
          <nav aria-label="Table of contents" className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-subtle mb-3 text-xs font-medium tracking-wider uppercase">On this page</p>
              <ul className="space-y-2 text-sm">
                {post.toc.map((t) => (
                  <li key={t.id} className={t.depth === 3 ? "pl-3" : undefined}>
                    <a href={`#${t.id}`} className="text-muted hover:text-fg">
                      {t.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        ) : null}
      </div>
      {related.length > 0 ? (
        <section aria-labelledby="related" className="border-border border-t py-10">
          <h2 id="related" className="text-lg font-semibold">
            Related articles
          </h2>
          <ul className="mt-4 space-y-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/blog/${r.slug}`} className="text-muted hover:text-fg">
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </Container>
  );
}
