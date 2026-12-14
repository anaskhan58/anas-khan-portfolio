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
  {
    id: "m5-m7",
    date: "2026-12-14",
    title: "Testing, accessibility and performance",
    summary:
      "Added unit and end-to-end tests, automated accessibility checks in both themes, and Lighthouse runs against the production build. The tests caught real problems before launch.",
    highlights: [
      "A schema validation library had leaked into the browser bundle and tripped the Content-Security-Policy; moving shared constants into a dependency-free module fixed both.",
      "The projects page Largest Contentful Paint dropped from 2.6 s to 0.8 s (local lab run, mobile emulation) after removing a Suspense fallback swap.",
      "Unknown project URLs returned HTTP 200 under Cache Components; a proxy check now returns a real 404.",
    ],
    screenshots: [
      {
        src: "/images/build-in-public/home-desktop.png",
        alt: "Homepage of the portfolio on a desktop screen, dark theme",
        width: 2880,
        height: 1800,
      },
      {
        src: "/images/build-in-public/home-mobile.png",
        alt: "Homepage of the portfolio on a mobile screen, dark theme",
        width: 750,
        height: 1624,
      },
    ],
    status: "done",
  },
];
