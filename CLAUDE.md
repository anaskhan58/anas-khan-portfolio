@AGENTS.md

# Anas Khan — Engineering Portfolio: project instructions

Personal portfolio and Build in Public project for Anas Khan (B.Tech Biomedical Engineering, IIT Hyderabad, 2027).
Stack: Next.js 16 (App Router, Cache Components), React 19, TypeScript strict, Tailwind CSS 4, local MDX, Zod, Vitest, Playwright, Vercel.

## Non-negotiable content rules

- Never fabricate experience, employment, certifications, CGPA, achievements or numbers.
- Every project metric needs a `source` (file in the source repo). Add a `caveat` when context changes the meaning.
- Synthetic data must be labelled as synthetic. Never present synthetic results as client outcomes.
- Unreviewed projects use `status: "draft"`; unreviewed articles use `draft: true`. Drafts never ship to production.
- Use `null` in `config/site.ts` / `config/social.ts` for missing data; never placeholder strings. Track gaps in `docs/CONTENT_CHECKLIST.md`.
- Do not publish private contact details, phone numbers, CGPA, the target employer's name, or third-party assessment material.
- The proofline-sandbox case study stays a draft until the owner confirms disclosure is allowed.

## Engineering rules

- Read `node_modules/next/dist/docs/` before using a Next.js API; this version differs from older training data.
- Server Components by default. Client components only for interactivity (theme, mobile menu, search, copy button).
- Client components must not import `zod` or `lib/validation/schemas.ts` (use `lib/validation/categories.ts`).
- No `dynamicParams`; `generateStaticParams` must return at least one entry (Cache Components).
- Unknown project slugs return 404 via `proxy.ts`.
- Do not add dependencies, paid APIs, databases, auth or a CMS without a written reason in `docs/DECISIONS.md`.

## Commands

- `npm run dev` — development (drafts visible)
- `npm run check` — typecheck, lint, unit tests, build, e2e (run before every commit)
- `npm run check:links` — verify external links in content
- `node scripts/lighthouse.mjs <url> <label>` — Lighthouse summary to `build-in-public/PERFORMANCE/`
- `node scripts/screenshots.mjs <url> <label>` — real screenshots to `build-in-public/SCREENSHOTS/`

## Git

- Repo-local identity uses the GitHub no-reply email. Do not add Claude co-author lines to commits.
- Never commit `.env*` (except `.env.example`). Review staged files before every push.

## Documentation

Keep `docs/PROGRESS.md`, `docs/DECISIONS.md`, `docs/MISTAKES.md` and `build-in-public/DEVELOPMENT_LOG.md` current after each milestone.
