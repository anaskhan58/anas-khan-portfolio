/**
 * Drafts (unreviewed projects and articles) are visible in `next dev` only.
 * Production builds exclude them unless SHOW_DRAFTS=1 is set deliberately,
 * which must never be done for the public deployment.
 */
export function shouldIncludeDrafts(env: NodeJS.ProcessEnv = process.env): boolean {
  if (env.SHOW_DRAFTS === "1") return true;
  return env.NODE_ENV === "development";
}
