import { PROJECT_CATEGORIES, type ProjectCategory } from "@/lib/validation/schemas";

export type SearchableProject = {
  title: string;
  tagline: string;
  summary: string;
  categories: readonly string[];
  stack: readonly string[];
};

export const CATEGORY_SLUGS: Record<ProjectCategory, string> = {
  "Artificial Intelligence": "ai",
  "Agentic AI": "agentic-ai",
  "Backend Engineering": "backend",
  "Data Engineering": "data",
  "Full Stack": "full-stack",
  "DevOps and Infrastructure": "devops",
  Analytics: "analytics",
  "Engineering Assessments": "assessments",
};

export function categoryFromSlug(slug: string | null | undefined): ProjectCategory | null {
  if (!slug) return null;
  const match = PROJECT_CATEGORIES.find((c) => CATEGORY_SLUGS[c] === slug);
  return match ?? null;
}

/** Normalises user input: trims, collapses whitespace, caps length (untrusted URL input). */
export function normaliseQuery(raw: string | null | undefined): string {
  if (!raw) return "";
  return raw.replace(/\s+/g, " ").trim().slice(0, 80);
}

/**
 * Case-insensitive search across title, tagline, summary, categories and stack.
 * Every whitespace-separated term must match somewhere (AND semantics).
 */
export function filterProjects<T extends SearchableProject>(
  projects: readonly T[],
  query: string,
  category: ProjectCategory | null,
): T[] {
  const terms = normaliseQuery(query).toLowerCase().split(" ").filter(Boolean);
  return projects.filter((p) => {
    if (category && !p.categories.includes(category)) return false;
    if (terms.length === 0) return true;
    const haystack = [p.title, p.tagline, p.summary, ...p.categories, ...p.stack].join(" ").toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
}

/** Builds the query string for a filter state; omits empty values for clean URLs. */
export function buildSearchString(query: string, category: ProjectCategory | null): string {
  const params = new URLSearchParams();
  const q = normaliseQuery(query);
  if (q) params.set("q", q);
  if (category) params.set("category", CATEGORY_SLUGS[category]);
  const s = params.toString();
  return s ? `?${s}` : "";
}
