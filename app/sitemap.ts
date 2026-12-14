import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/content/blog";
import { getAllProjects } from "@/lib/content/projects";
import { absoluteUrl } from "@/lib/seo/metadata";

const STATIC_ROUTES = ["/", "/projects", "/about", "/skills", "/resources", "/resume", "/contact", "/build-in-public"];

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedPosts();
  return [
    ...STATIC_ROUTES.map((path) => ({ url: absoluteUrl(path), changeFrequency: "weekly" as const, priority: path === "/" ? 1 : 0.7 })),
    ...getAllProjects(false).map((p) => ({ url: absoluteUrl(`/projects/${p.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...(posts.length > 0 ? [{ url: absoluteUrl("/blog"), changeFrequency: "weekly" as const, priority: 0.6 }] : []),
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
