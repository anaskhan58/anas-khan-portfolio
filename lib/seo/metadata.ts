import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { social } from "@/config/social";

const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}: Engineering Portfolio, AI and Software Engineering`,
};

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
  /**
   * Use the site-wide social image. Set false on routes that have their own
   * opengraph-image file, because explicit images override file conventions.
   */
  defaultImage?: boolean;
};

/**
 * Page metadata with canonical URL, Open Graph and Twitter cards.
 * Next.js merges metadata shallowly: a page that sets `openGraph` replaces the
 * layout's, including inherited images, so the default image is re-added here.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  noIndex,
  defaultImage = true,
}: PageMetaInput): Metadata {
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
      ...(defaultImage ? { images: [DEFAULT_OG_IMAGE] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(defaultImage ? { images: [DEFAULT_OG_IMAGE] } : {}),
      ...(social.twitterHandle ? { creator: `@${social.twitterHandle}` } : {}),
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
