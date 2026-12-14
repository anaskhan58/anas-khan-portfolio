/**
 * Category constants with no runtime dependencies, so client components can
 * import them without pulling Zod into the browser bundle.
 */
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
