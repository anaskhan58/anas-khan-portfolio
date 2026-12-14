import { siteConfig } from "@/config/site";
import { social } from "@/config/social";
import { absoluteUrl } from "./metadata";

type JsonLd = Record<string, unknown>;

export function personJsonLd(): JsonLd {
  const sameAs = [social.github, social.linkedin, social.twitter].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absoluteUrl("/#person"),
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.positioning,
    jobTitle: "B.Tech student, Biomedical Engineering",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: siteConfig.education.institution,
    },
    knowsAbout: ["Artificial intelligence", "Backend engineering", "Data engineering", "Python", "TypeScript"],
    sameAs,
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: siteConfig.title,
    url: siteConfig.url,
    inLanguage: "en-IN",
    author: { "@id": absoluteUrl("/#person") },
  };
}

export function articleJsonLd(post: { title: string; description: string; date: string; slug: string }): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    url: absoluteUrl(`/blog/${post.slug}`),
    author: { "@id": absoluteUrl("/#person"), name: siteConfig.name },
  };
}

export function projectJsonLd(p: { title: string; summary: string; slug: string; repo: string | null }): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    url: absoluteUrl(`/projects/${p.slug}`),
    author: { "@id": absoluteUrl("/#person"), name: siteConfig.name },
    ...(p.repo ? { codeRepository: p.repo } : {}),
  };
}

/**
 * Serialises JSON-LD for a <script> tag. Escapes "<" so content can never
 * close the script element (prevents HTML injection through content strings).
 */
export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
