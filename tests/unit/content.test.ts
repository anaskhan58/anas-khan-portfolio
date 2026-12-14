import { describe, expect, it } from "vitest";
import { skillGroups } from "@/content/skills";
import { resources } from "@/content/resources";
import { milestones } from "@/content/milestones";
import { getAllProjects, getProjectBySlug, toSummary, validateProjects } from "@/lib/content/projects";
import { milestoneSchema, projectSchema, resourceSchema, type Project } from "@/lib/validation/schemas";

describe("project content", () => {
  const all = getAllProjects(true);

  it("validates every project against the schema", () => {
    for (const p of all) expect(() => projectSchema.parse(p)).not.toThrow();
  });

  it("requires a source for every metric", () => {
    for (const p of all) for (const m of p.metrics) expect(m.source.trim().length).toBeGreaterThan(0);
  });

  it("rejects duplicate slugs", () => {
    const p = all[0];
    expect(() => validateProjects([p, p])).toThrow(/Duplicate project slug/);
  });

  it("rejects non-https repository links", () => {
    const bad = { ...all[0], repo: "http://example.com" } as Project;
    expect(() => validateProjects([bad])).toThrow();
  });

  it("excludes drafts when drafts are not requested", () => {
    const published = getAllProjects(false);
    expect(published.every((p) => p.status === "published")).toBe(true);
    expect(published.length).toBeLessThan(all.length);
    expect(published.find((p) => p.slug === "proofline-sandbox")).toBeUndefined();
  });

  it("keeps the assessment project as a draft with no repository link", () => {
    const p = all.find((x) => x.slug === "proofline-sandbox");
    expect(p?.status).toBe("draft");
    expect(p?.repo).toBeNull();
  });

  it("states that MedOps AI data is synthetic", () => {
    expect(getProjectBySlug("medops-ai")?.dataNotice).toMatch(/synthetic/i);
  });

  it("does not report 264 as a single backend test number", () => {
    const medops = all.find((p) => p.slug === "medops-ai")!;
    expect(medops.metrics.some((m) => m.value === "264")).toBe(false);
  });

  it("produces summaries without case-study bodies", () => {
    const s = toSummary(all[0]);
    expect(s).not.toHaveProperty("caseStudy");
    expect(s).not.toHaveProperty("metrics");
  });

  it("has at least one featured, published project", () => {
    expect(getAllProjects(false).some((p) => p.featured)).toBe(true);
  });
});

describe("skills, resources and milestones", () => {
  it("links every skill to at least one existing project", () => {
    const slugs = new Set(getAllProjects(true).map((p) => p.slug));
    for (const g of skillGroups) {
      for (const s of g.skills) {
        expect(s.evidence.length, s.name).toBeGreaterThan(0);
        for (const e of s.evidence) expect(slugs.has(e), `${s.name} -> ${e}`).toBe(true);
      }
    }
  });

  it("links every skill to at least one published project", () => {
    const published = new Set(getAllProjects(false).map((p) => p.slug));
    for (const g of skillGroups)
      for (const s of g.skills)
        expect(
          s.evidence.some((e) => published.has(e)),
          s.name,
        ).toBe(true);
  });

  it("validates resources and has no duplicate URLs", () => {
    for (const r of resources) expect(() => resourceSchema.parse(r)).not.toThrow();
    expect(new Set(resources.map((r) => r.url)).size).toBe(resources.length);
  });

  it("validates milestones with unique ids", () => {
    for (const m of milestones) expect(() => milestoneSchema.parse(m)).not.toThrow();
    expect(new Set(milestones.map((m) => m.id)).size).toBe(milestones.length);
  });
});
