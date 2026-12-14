import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { social } from "@/config/social";

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteConfig.url).toString();
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
};

/**
 * Page metadata with canonical URL, Open Graph and Twitter cards.
 * OG images come from the nearest opengraph-image file convention, so they
 * are not set here.
 */
export function pageMetadata({ title, description, path, type = "website", publishedTime, noIndex }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type,
      siteName: siteConfig.title,
      locale: siteConfig.locale,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(social.twitterHandle ? { creator: `@${social.twitterHandle}` } : {}),
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
