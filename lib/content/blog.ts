import fs from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";
import { postFrontmatterSchema, type PostFrontmatter } from "@/lib/validation/schemas";
import { shouldIncludeDrafts } from "./drafts";

export const BLOG_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "blog");

export type TocItem = { id: string; text: string; depth: 2 | 3 };

export type Post = PostFrontmatter & {
  slug: string;
  readingMinutes: number;
  toc: TocItem[];
};

const WORDS_PER_MINUTE = 220;

/** Removes fenced code blocks so headings and word counts ignore code. */
function stripCode(markdown: string): string {
  return markdown.replace(/```[\s\S]*?```/g, "");
}

export function readingTime(markdown: string): number {
  const words = stripCode(markdown)
    .replace(/[#>*_`[\]()-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** Extracts h2/h3 headings with the same ids rehype-slug generates. */
export function extractToc(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  for (const line of stripCode(markdown).split(/\r?\n/)) {
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/[*_`]/g, "");
    items.push({ id: slugger.slug(text), text, depth: m[1].length as 2 | 3 });
  }
  return items;
}

export function parsePost(slug: string, source: string): Post {
  const { data, content } = matter(source);
  const result = postFrontmatterSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid frontmatter in content/blog/${slug}.mdx: ${result.error.message}`);
  }
  return { ...result.data, slug, readingMinutes: readingTime(content), toc: extractToc(content) };
}

function loadAllPosts(dir = BLOG_DIR): Post[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => parsePost(f.replace(/\.mdx$/, ""), fs.readFileSync(path.join(/*turbopackIgnore: true*/ dir, f), "utf8")))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getAllPosts(includeDrafts = shouldIncludeDrafts()): Post[] {
  const posts = loadAllPosts();
  return includeDrafts ? posts : posts.filter((p) => !p.draft);
}

export function getPublishedPosts(): Post[] {
  return getAllPosts(false);
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

/** Related posts: same category first, then shared tags, newest first. */
export function getRelatedPosts(post: Post, all: Post[], limit = 3): Post[] {
  return all
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      p,
      score: (p.category === post.category ? 2 : 0) + p.tags.filter((t) => post.tags.includes(t)).length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || (a.p.date < b.p.date ? 1 : -1))
    .slice(0, limit)
    .map((x) => x.p);
}
