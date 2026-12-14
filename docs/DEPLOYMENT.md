# Deployment

- **Production URL:** https://anas-khan-portfolio-ten.vercel.app (the preferred `anas-khan-portfolio.vercel.app` was already taken)
- **Platform:** Vercel Hobby (free), project `anas-khan-portfolio`, Vercel account `anaskhan11004-3180`
- **Repository:** https://github.com/anaskhan58/anas-khan-portfolio (public), branch `main`
- **First production deploy:** 2026-12-14, via `npx vercel deploy --prod --yes`
- **Canonical URL:** resolved automatically from `VERCEL_PROJECT_PRODUCTION_URL`; no environment variables are set.

## Verified on 2026-12-14 (fresh browser, no cookies)

- All 14 published pages return 200 without authentication; drafts, `/blog` and unknown URLs return 404.
- Full Playwright suite against production: 39/39 passed (`E2E_BASE_URL=<url> npm run test:e2e`).
- Lighthouse: see `build-in-public/PERFORMANCE/SUMMARY-production.md`.
- Canonical, Open Graph image, sitemap and security headers use the production URL.
- Link previews on LinkedIn, X and WhatsApp were **not** tested in those apps.

## Continuous deployment (one-time step for the owner)

Pushes to GitHub do not deploy yet. Vercel needs a GitHub login connection on the account:

1. Open https://vercel.com/account/settings/authentication and connect GitHub.
2. Then run `npx vercel git connect` in this folder (or connect the repo in the project's Settings → Git).

Until then, redeploy manually: `npx vercel deploy --prod --yes`.

## Update workflow

Edit content → `npm run check` → commit → push → (Vercel deploys) → open the live URL.
