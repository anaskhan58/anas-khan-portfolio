import type { APIRequestContext } from "@playwright/test";

/** Reads page paths from the live sitemap so tests follow the published content. */
export async function getSitemapPaths(request: APIRequestContext): Promise<string[]> {
  const res = await request.get("/sitemap.xml");
  const xml = await res.text();
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}
