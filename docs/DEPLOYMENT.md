# Deployment

- **Production URL:** https://anas-khan-portfolio-green.vercel.app (the preferred `anas-khan-portfolio.vercel.app` was already taken)
- **Platform:** Vercel Hobby (free), project `anas-khan-portfolio`, Vercel scope `anaskhan` ("Anas khan's projects"), which is the account linked to GitHub
- **Repository:** https://github.com/anaskhan58/anas-khan-portfolio (public), branch `main`
- **Continuous deployment:** every push to `main` deploys to production; other branches get preview URLs.
- **Canonical URL:** resolved automatically from `VERCEL_PROJECT_PRODUCTION_URL`; no environment variables are set.

## History

- 2026-12-14: first deployed by CLI to a separate Vercel account at `anas-khan-portfolio-ten.vercel.app`. That account had no GitHub login connection, so the repo was re-imported the same day into the GitHub-linked account. The old project is no longer updated. The Lighthouse numbers in `build-in-public/PERFORMANCE/SUMMARY-production.md` were measured on the old URL with the same code.

## Verified on 2026-12-14 (fresh browser, no cookies)

- All published pages return 200 without authentication; drafts, `/blog` and unknown URLs return 404.
- Full Playwright suite against production: `E2E_BASE_URL=<url> npm run test:e2e`.
- Canonical, Open Graph image, sitemap and security headers use the production URL.
- Link previews on LinkedIn, X and WhatsApp were **not** tested in those apps.

## Update workflow

Edit content → `npm run check` → commit → push → Vercel deploys → open the live URL.
