import { describe, expect, it } from "vitest";
import { resolveSiteUrl } from "@/config/site";
import { getSocialLinks, social } from "@/config/social";
import { extractToc, getAllPosts, getRelatedPosts, parsePost, readingTime, type Post } from "@/lib/content/blog";
import { shouldIncludeDrafts } from "@/lib/content/drafts";
import { serializeJsonLd } from "@/lib/seo/json-ld";
import { formatDate } from "@/lib/utils/format";

/** Builds a typed environment object for tests. */
const env = (o: Record<string, string>) => o as unknown as NodeJS.ProcessEnv;

const sample = `---
title: "Hello"
description: "A test post"
date: "2026-12-01"
category: "Engineering"
tags: ["a"]
draft: false
---

## First heading

Some words here.

\`\`\`ts
## not a heading
\`\`\`

### Sub *heading*
`;

describe("blog utilities", () => {
  it("parses frontmatter, reading time and table of contents", () => {
    const post = parsePost("hello", sample);
    expect(post.title).toBe("Hello");
    expect(post.readingMinutes).toBe(1);
    expect(post.toc).toEqual([
      { id: "first-heading", text: "First heading", depth: 2 },
      { id: "sub-heading", text: "Sub heading", depth: 3 },
    ]);
  });

  it("rejects invalid frontmatter", () => {
    expect(() => parsePost("bad", "---\ntitle: x\n---\nbody")).toThrow(/Invalid frontmatter/);
  });

  it("ignores code when counting words", () => {
    const code = "```\n" + "word ".repeat(5000) + "\n```";
    expect(readingTime(code)).toBe(1);
    expect(readingTime("word ".repeat(1100))).toBe(5);
  });

  it("de-duplicates heading ids like rehype-slug", () => {
    expect(extractToc("## Same\n## Same").map((t) => t.id)).toEqual(["same", "same-1"]);
  });

  it("loads repository posts and hides drafts when asked", () => {
    const all = getAllPosts(true);
    expect(all.length).toBeGreaterThan(0);
    expect(getAllPosts(false).every((p) => !p.draft)).toBe(true);
  });

  it("ranks related posts by category and tags", () => {
    const base = { description: "d", date: "2026-01-01", draft: false, readingMinutes: 1, toc: [] };
    const a: Post = { ...base, slug: "a", title: "A", category: "Engineering", tags: ["x"] };
    const b: Post = { ...base, slug: "b", title: "B", category: "Engineering", tags: [] };
    const c: Post = { ...base, slug: "c", title: "C", category: "Career", tags: ["x"] };
    const d: Post = { ...base, slug: "d", title: "D", category: "Career", tags: [] };
    expect(getRelatedPosts(a, [a, b, c, d]).map((p) => p.slug)).toEqual(["b", "c"]);
  });
});

describe("drafts", () => {
  it("includes drafts only in development or when forced", () => {
    expect(shouldIncludeDrafts(env({ NODE_ENV: "development" }))).toBe(true);
    expect(shouldIncludeDrafts(env({ NODE_ENV: "production" }))).toBe(false);
    expect(shouldIncludeDrafts(env({ NODE_ENV: "production", SHOW_DRAFTS: "1" }))).toBe(true);
  });
});

describe("site configuration", () => {
  it("resolves the canonical URL in priority order", () => {
    expect(resolveSiteUrl(env({ NEXT_PUBLIC_SITE_URL: "https://example.com/" }))).toBe("https://example.com");
    expect(resolveSiteUrl(env({ VERCEL_PROJECT_PRODUCTION_URL: "x.vercel.app" }))).toBe("https://x.vercel.app");
    expect(resolveSiteUrl(env({}))).toBe("https://anas-khan-portfolio.vercel.app");
  });

  it("only returns configured social links", () => {
    const links = getSocialLinks({ ...social, linkedin: null, twitter: null, email: null, phone: null });
    expect(links.map((l) => l.id)).toEqual(["github"]);
    const withEmail = getSocialLinks({ ...social, email: "a@b.dev" });
    expect(withEmail.find((l) => l.id === "email")?.href).toBe("mailto:a@b.dev");
  });
});

describe("SEO helpers", () => {
  it("escapes < in JSON-LD so content cannot close the script tag", () => {
    const out = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out).name).toBe("</script><script>alert(1)</script>");
  });

  it("formats dates without timezone drift", () => {
    expect(formatDate("2026-12-14")).toBe("14 Dec 2026");
  });
});
