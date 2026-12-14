import { NextResponse, type NextRequest } from "next/server";
import { getAllProjects } from "@/lib/content/projects";

/**
 * With Cache Components, a page that calls notFound() after its static shell
 * has streamed still returns HTTP 200 (with a noindex tag). To return a real
 * 404 for unknown or draft project slugs, check the slug here, before
 * rendering starts, and rewrite to a path that matches no route.
 * The check is an in-memory set lookup; no content is fetched.
 */
const PROJECT_SLUGS = new Set(getAllProjects().map((p) => p.slug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !PROJECT_SLUGS.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/projects/:slug",
};
