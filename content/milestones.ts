import type { Milestone } from "@/lib/validation/schemas";

/**
 * Public Build in Public timeline. Add a new entry for each completed
 * milestone (newest last). Keep internal detail in build-in-public/DEVELOPMENT_LOG.md.
 */
export const milestones: Milestone[] = [
  {
    id: "m0",
    date: "2026-12-14",
    title: "Planning and evidence gathering",
    summary:
      "Inspected the toolchain and read every source repository before writing copy, so each project claim on the site traces back to a file.",
    highlights: [
      "Chose Next.js 16 with Cache Components, Tailwind CSS 4 and local MDX.",
      "Found that one resume figure combined three test suites; the site now reports each suite separately.",
    ],
    screenshots: [],
    status: "done",
  },
  {
    id: "m1-m4",
    date: "2026-12-14",
    title: "Design system, pages and case studies",
    summary:
      "Built the dark-first design system, eleven routes, schema-validated project case studies, URL-driven project search and an MDX article pipeline with build-time syntax highlighting.",
    highlights: [
      "Every metric must name its source file or the build fails.",
      "Unreviewed projects and articles stay as drafts and never reach production.",
    ],
    screenshots: [],
    status: "done",
  },
];
