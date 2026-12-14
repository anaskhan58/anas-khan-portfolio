import { aiNewsAggregator } from "@/content/projects/ai-news-aggregator";
import { auditguardAi } from "@/content/projects/auditguard-ai";
import { engineeringPortfolio } from "@/content/projects/engineering-portfolio";
import { finopsAi } from "@/content/projects/finops-ai";
import { investmentPortfolioTracker } from "@/content/projects/investment-portfolio-tracker";
import { localaiStudio } from "@/content/projects/localai-studio";
import { medopsAi } from "@/content/projects/medops-ai";
import { prooflineSandbox } from "@/content/projects/proofline-sandbox";
import { projectSchema, type Project } from "@/lib/validation/schemas";
import { shouldIncludeDrafts } from "./drafts";

/** Register new projects here. Order on the site comes from `order`. */
const RAW_PROJECTS: Project[] = [
  medopsAi,
  auditguardAi,
  aiNewsAggregator,
  finopsAi,
  engineeringPortfolio,
  prooflineSandbox,
  investmentPortfolioTracker,
  localaiStudio,
];

/** Validates every project; throws at build time on invalid content. */
export function validateProjects(projects: Project[]): Project[] {
  const seen = new Set<string>();
  return projects.map((p) => {
    const parsed = projectSchema.parse(p);
    if (seen.has(parsed.slug)) throw new Error(`Duplicate project slug: ${parsed.slug}`);
    seen.add(parsed.slug);
    return parsed;
  });
}

const ALL_PROJECTS = validateProjects(RAW_PROJECTS).sort((a, b) => a.order - b.order);

export function getAllProjects(includeDrafts = shouldIncludeDrafts()): Project[] {
  return includeDrafts ? ALL_PROJECTS : ALL_PROJECTS.filter((p) => p.status === "published");
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

/** Lightweight shape sent to the client-side search; keeps the payload small. */
export type ProjectSummary = Pick<
  Project,
  "slug" | "title" | "tagline" | "summary" | "categories" | "stack" | "featured" | "kind" | "repo" | "demo" | "period"
>;

export function toSummary(p: Project): ProjectSummary {
  const { slug, title, tagline, summary, categories, stack, featured, kind, repo, demo, period } = p;
  return { slug, title, tagline, summary, categories, stack, featured, kind, repo, demo, period };
}
