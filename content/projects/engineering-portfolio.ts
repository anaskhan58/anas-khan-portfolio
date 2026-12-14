import type { Project } from "@/lib/validation/schemas";

/**
 * This website. Numbers here must come from docs/TEST_REPORT.md and
 * docs/PERFORMANCE_REPORT.md. Update after each measured run.
 */
export const engineeringPortfolio: Project = {
  slug: "engineering-portfolio",
  title: "Engineering Portfolio",
  tagline: "This website: a statically generated Next.js 16 site, built in public",
  summary:
    "A server-first Next.js 16 portfolio with typed, schema-validated content, MDX articles, URL-driven project search, generated social images, automated tests and CI. Built with Claude Code assistance and documented as it was built.",
  status: "published",
  featured: true,
  order: 5,
  kind: "Personal project",
  period: "2026",
  categories: ["Full Stack", "DevOps and Infrastructure"],
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "MDX",
    "Zod",
    "Vitest",
    "Playwright",
    "axe-core",
    "GitHub Actions",
    "Vercel",
  ],
  repo: "https://github.com/anaskhan58/anas-khan-portfolio",
  demo: null,
  metrics: [],
  caseStudy: {
    overview:
      "My portfolio is also a project: a fast, accessible site that presents verified evidence about my work. It was developed with Claude Code as a pair programmer, and every engineering decision is recorded in the repository so I can study and defend it.",
    problem:
      "Student portfolios often list technologies and inflated numbers without evidence. Recruiters skim in seconds, so the site has to show real work quickly, load fast on mobile and never claim more than the source repositories support.",
    solution:
      "Every project is a typed object validated by a Zod schema at build time; each metric must name the file it came from. Pages are prerendered, the only client JavaScript is the theme toggle, mobile menu, project search and copy-code buttons, and unfinished sections stay hidden until they have real content.",
    architecture: {
      summary:
        "Content lives in the repository. The build validates it and prerenders every route; Vercel serves the static output from its CDN.",
      layers: [
        { name: "Content", items: ["Typed project files (Zod)", "MDX articles", "Milestones and resources"] },
        { name: "Build — Next.js 16", items: ["Server Components", "Static generation", "Generated OG images", "Sitemap and robots"] },
        { name: "Delivery", items: ["GitHub Actions CI", "Vercel CDN", "Security headers"] },
      ],
    },
    decisions: [
      {
        title: "Content as typed code, not a CMS",
        why: "One author, a few updates a month: files in Git give review history, schema validation and zero running cost.",
        alternatives: "A headless CMS adds tokens, an external service and a network dependency at build time for no current benefit.",
      },
      {
        title: "Search state in the URL",
        why: "Filtered views are shareable and survive reloads; the search input is debounced so typing does not flood the browser history.",
      },
      {
        title: "Hand-written UI primitives instead of a component library",
        why: "The site needs a handful of components; writing them keeps the bundle small and the markup accessible by design.",
      },
    ],
    testing: [
      "Vitest unit tests for content validation, search, filtering and blog utilities.",
      "Playwright end-to-end tests for navigation, search, theme, mobile menu, keyboard access, internal links and accessibility (axe-core).",
    ],
    limitations: ["The Content-Security-Policy allows inline scripts because prerendered pages cannot carry per-request nonces."],
  },
};
