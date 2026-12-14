"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/shared/primitives";
import { formatDate } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

export type BlogListItem = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  readingMinutes: number;
  draft: boolean;
};

export function BlogList({ posts, categories }: { posts: BlogListItem[]; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const q = query.trim().toLowerCase();
  const results = posts.filter(
    (p) => (!category || p.category === category) && (!q || `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(q)),
  );

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <label htmlFor="blog-search" className="sr-only">
          Search articles
        </label>
        <input
          id="blog-search"
          type="search"
          value={query}
          maxLength={80}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles"
          className="border-border bg-surface placeholder:text-subtle h-11 w-full max-w-sm rounded-lg border px-3 text-sm"
        />
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {[null, ...categories].map((c) => (
            <button
              key={c ?? "all"}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "min-h-9 rounded-full border px-3.5 text-sm",
                category === c ? "border-fg bg-fg text-bg" : "border-border text-muted hover:text-fg",
              )}
            >
              {c ?? "All"}
            </button>
          ))}
        </div>
      </div>
      {results.length === 0 ? (
        <p className="text-muted mt-10" role="status">
          No articles match your search.
        </p>
      ) : (
        <ul className="divide-border border-border mt-8 divide-y border-y">
          {results.map((p) => (
            <li key={p.slug}>
              <article className="py-6">
                <p className="text-subtle flex flex-wrap items-center gap-2 text-sm">
                  <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingMinutes} min read · <Badge>{p.category}</Badge>
                  {p.draft ? <Badge className="border-amber-500/40 text-amber-500">Draft (dev only)</Badge> : null}
                </p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight">
                  <Link href={`/blog/${p.slug}`} className="hover:underline">
                    {p.title}
                  </Link>
                </h2>
                <p className="text-muted mt-2">{p.description}</p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
