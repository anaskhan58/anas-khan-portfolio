# Architecture

## Overview

A statically generated personal website. All content lives in the repository; there is no database, CMS, auth or backend service.

```
content/ (TS + MDX) ──► lib/content (load + Zod validation) ──► app/ routes (Server Components)
                                                                     │
                                            next build (Cache Components, prerender)
                                                                     │
                                       static HTML + RSC payloads + OG PNGs ──► Vercel CDN
                                                                     │
                                         proxy.ts (only /projects/:slug → real 404 for unknown slugs)
```

## Directory map

| Path                                                                                              | Purpose                                                                                     |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `app/layout.tsx`                                                                                  | Root layout: fonts, theme init script, header, footer, Person/WebSite JSON-LD               |
| `app/(portfolio)/`                                                                                | All pages (route group; no URL segment)                                                     |
| `app/(portfolio)/projects/[slug]/`                                                                | Case study page + per-project Open Graph image                                              |
| `app/(portfolio)/blog/`                                                                           | MDX blog; returns 404 while no reviewed article is published                                |
| `app/sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`, `icon.svg`, `apple-icon.tsx` | Metadata file conventions                                                                   |
| `app/not-found.tsx`                                                                               | Custom 404                                                                                  |
| `proxy.ts`                                                                                        | Returns HTTP 404 for unknown/draft project slugs before rendering starts                    |
| `config/`                                                                                         | `site.ts` (identity, availability, resume), `social.ts` (contact channels), `navigation.ts` |
| `content/projects/*.ts`                                                                           | One typed object per project                                                                |
| `content/blog/*.mdx`                                                                              | Articles with YAML frontmatter                                                              |
| `content/skills.ts`, `resources.ts`, `milestones.ts`                                              | Skills with evidence, learning links, Build in Public timeline                              |
| `lib/validation/`                                                                                 | Zod schemas (`schemas.ts`, server only) and dependency-free constants (`categories.ts`)     |
| `lib/content/`                                                                                    | Loaders: projects, blog (fs + gray-matter), draft policy                                    |
| `lib/search/projects.ts`                                                                          | Pure search/filter/URL helpers shared by client and tests                                   |
| `lib/seo/`                                                                                        | Metadata helper, JSON-LD builders, OG image renderer                                        |
| `components/`                                                                                     | `layout/`, `projects/`, `blog/`, `shared/`                                                  |
| `mdx-components.tsx`                                                                              | MDX element mapping (code blocks with copy button, safe links)                              |
| `tests/unit`, `tests/e2e`                                                                         | Vitest and Playwright                                                                       |
| `scripts/`                                                                                        | Link checker, Lighthouse runner, screenshot capture                                         |

## Rendering strategy

- **Cache Components + Partial Prefetching** are enabled (Next.js 16 defaults for new apps).
- Every page is prerendered at build time. Dynamic segments use `generateStaticParams`.
- Client components (JavaScript shipped to the browser) are limited to: `ThemeToggle`, `NavLinks` and `MobileMenu` (need `usePathname`), `ProjectExplorer` (search), `BlogList`, `CodeBlock` (copy button).
- `ProjectExplorer` reads the query string with `useSyncExternalStore` (server snapshot `""`) instead of `useSearchParams`, so no Suspense boundary is needed and the prerendered list hydrates in place. URL updates use `history.replaceState`.

## Content pipeline

1. Projects are TypeScript objects. `lib/content/projects.ts` validates each with `projectSchema` at module load, so invalid content fails the build.
2. Articles: `gray-matter` parses frontmatter for listings; `@next/mdx` compiles the body with `remark-frontmatter`, `remark-gfm`, `rehype-slug`, `rehype-pretty-code` (Shiki, build-time highlighting, dual light/dark themes).
3. Drafts (`status: "draft"`, `draft: true`) are included only when `NODE_ENV=development` or `SHOW_DRAFTS=1`.

## SEO

- `pageMetadata()` sets title, description, canonical, Open Graph and Twitter card per page.
- Canonical base URL: `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `https://anas-khan-portfolio.vercel.app`.
- OG images are generated at build time with `next/og` (root + one per project/article).
- JSON-LD: Person and WebSite (all pages), CreativeWork (projects), BlogPosting (articles). Serialised with `<` escaped.

## Security

See `SECURITY_REPORT.md`. Headers are set in `next.config.ts`.
