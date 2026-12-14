import { describe, expect, it } from "vitest";
import { buildSearchString, categoryFromSlug, CATEGORY_SLUGS, filterProjects, normaliseQuery } from "@/lib/search/projects";
import { PROJECT_CATEGORIES } from "@/lib/validation/schemas";

const projects = [
  {
    title: "MedOps AI",
    tagline: "Agentic healthcare",
    summary: "Scheduling and RAG",
    categories: ["Agentic AI", "Backend Engineering"],
    stack: ["FastAPI", "PostgreSQL"],
  },
  {
    title: "AuditGuard AI",
    tagline: "Audit analytics",
    summary: "Control tests",
    categories: ["Analytics"],
    stack: ["pandas", "Streamlit"],
  },
  {
    title: "News",
    tagline: "Daily digest",
    summary: "Pipeline",
    categories: ["Data Engineering"],
    stack: ["PostgreSQL", "GitHub Actions"],
  },
];

describe("filterProjects", () => {
  it("returns everything for an empty query and no category", () => {
    expect(filterProjects(projects, "", null)).toHaveLength(3);
  });

  it("matches case-insensitively across stack", () => {
    expect(filterProjects(projects, "postgresql", null).map((p) => p.title)).toEqual(["MedOps AI", "News"]);
  });

  it("requires every term to match (AND)", () => {
    expect(filterProjects(projects, "postgresql fastapi", null).map((p) => p.title)).toEqual(["MedOps AI"]);
  });

  it("filters by category", () => {
    expect(filterProjects(projects, "", "Analytics").map((p) => p.title)).toEqual(["AuditGuard AI"]);
  });

  it("combines query and category", () => {
    expect(filterProjects(projects, "postgresql", "Data Engineering").map((p) => p.title)).toEqual(["News"]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterProjects(projects, "kubernetes-operator-xyz", null)).toEqual([]);
  });
});

describe("query handling", () => {
  it("normalises whitespace and caps length", () => {
    expect(normaliseQuery("  a   b  ")).toBe("a b");
    expect(normaliseQuery("x".repeat(200))).toHaveLength(80);
    expect(normaliseQuery(null)).toBe("");
  });

  it("maps every category to a unique slug and back", () => {
    const slugs = PROJECT_CATEGORIES.map((c) => CATEGORY_SLUGS[c]);
    expect(new Set(slugs).size).toBe(PROJECT_CATEGORIES.length);
    for (const c of PROJECT_CATEGORIES) expect(categoryFromSlug(CATEGORY_SLUGS[c])).toBe(c);
  });

  it("ignores unknown category slugs from the URL", () => {
    expect(categoryFromSlug("<script>")).toBeNull();
    expect(categoryFromSlug("")).toBeNull();
  });

  it("builds clean, encoded query strings", () => {
    expect(buildSearchString("", null)).toBe("");
    expect(buildSearchString("rag  agents", "Agentic AI")).toBe("?q=rag+agents&category=agentic-ai");
    expect(buildSearchString("a&b", null)).toBe("?q=a%26b");
  });
});
