import { z } from "zod";

export const PROJECT_CATEGORIES = [
  "Artificial Intelligence",
  "Agentic AI",
  "Backend Engineering",
  "Data Engineering",
  "Full Stack",
  "DevOps and Infrastructure",
  "Analytics",
  "Engineering Assessments",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be kebab-case");
const httpsUrl = z.url({ protocol: /^https$/ });
const nonEmpty = z.string().trim().min(1);

export const metricSchema = z.object({
  value: nonEmpty,
  label: nonEmpty,
  /** Where the number comes from (file in the source repo). Required: no unsourced numbers. */
  source: nonEmpty,
  caveat: z.string().optional(),
});

export const decisionSchema = z.object({
  title: nonEmpty,
  why: nonEmpty,
  alternatives: z.string().optional(),
});

export const architectureLayerSchema = z.object({
  name: nonEmpty,
  items: z.array(nonEmpty).min(1),
});

export const caseStudySchema = z.object({
  overview: nonEmpty,
  problem: nonEmpty.optional(),
  solution: nonEmpty.optional(),
  architecture: z
    .object({
      summary: nonEmpty,
      layers: z.array(architectureLayerSchema).min(2),
    })
    .optional(),
  dataFlow: z.array(nonEmpty).optional(),
  decisions: z.array(decisionSchema).optional(),
  challenges: z.array(nonEmpty).optional(),
  lessons: z.array(nonEmpty).optional(),
  security: z.array(nonEmpty).optional(),
  testing: z.array(nonEmpty).optional(),
  limitations: z.array(nonEmpty).optional(),
  future: z.array(nonEmpty).optional(),
});

export const projectSchema = z.object({
  slug,
  title: nonEmpty,
  tagline: nonEmpty,
  summary: nonEmpty.max(260),
  /** Drafts are never rendered in production builds. */
  status: z.enum(["published", "draft"]),
  featured: z.boolean(),
  order: z.number().int(),
  kind: z.enum(["Personal project", "Engineering assessment", "Learning project"]),
  period: nonEmpty,
  categories: z.array(z.enum(PROJECT_CATEGORIES)).min(1),
  stack: z.array(nonEmpty).min(1),
  repo: httpsUrl.nullable(),
  demo: httpsUrl.nullable(),
  dataNotice: z.string().optional(),
  metrics: z.array(metricSchema),
  caseStudy: caseStudySchema,
});

export type Project = z.infer<typeof projectSchema>;
export type ProjectMetric = z.infer<typeof metricSchema>;

export const BLOG_CATEGORIES = ["Engineering", "AI Engineering", "Backend", "Web", "Career"] as const;

export const postFrontmatterSchema = z.object({
  title: nonEmpty,
  description: nonEmpty.max(200),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  category: z.enum(BLOG_CATEGORIES),
  tags: z.array(nonEmpty).default([]),
  /** Only reviewed articles may set draft: false. */
  draft: z.boolean(),
});

export type PostFrontmatter = z.infer<typeof postFrontmatterSchema>;

export const RESOURCE_CATEGORIES = [
  "Python",
  "AI Engineering",
  "Agentic AI",
  "RAG",
  "Backend Engineering",
  "Data Engineering",
  "System Design",
  "DevOps",
  "Interview Preparation",
] as const;

export const resourceSchema = z.object({
  title: nonEmpty,
  url: httpsUrl,
  category: z.enum(RESOURCE_CATEGORIES),
  note: nonEmpty,
  kind: z.enum(["Official docs", "Guide", "Course", "Reference"]),
});

export type Resource = z.infer<typeof resourceSchema>;

export const milestoneSchema = z.object({
  id: nonEmpty,
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  title: nonEmpty,
  summary: nonEmpty,
  highlights: z.array(nonEmpty),
  /** Public screenshot paths under /public. */
  screenshots: z.array(z.object({ src: nonEmpty, alt: nonEmpty, width: z.number(), height: z.number() })).default([]),
  status: z.enum(["done", "in-progress"]),
});

export type Milestone = z.infer<typeof milestoneSchema>;
