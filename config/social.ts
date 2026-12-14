/**
 * Public contact channels. `null` hides a channel everywhere on the site.
 * Only add values the owner has confirmed for public display.
 */
export const social = {
  github: "https://github.com/anaskhan58" as string | null,
  githubHandle: "anaskhan58",
  linkedin: null as string | null,
  twitter: null as string | null,
  /** X/Twitter handle without "@", used for twitter:creator metadata. */
  twitterHandle: null as string | null,
  email: null as string | null,
} as const;

export type SocialLink = {
  id: "github" | "linkedin" | "twitter" | "email";
  label: string;
  href: string;
  display: string;
};

/** Returns only the channels that are configured, in display order. */
export function getSocialLinks(s: typeof social = social): SocialLink[] {
  const links: SocialLink[] = [];
  if (s.github)
    links.push({ id: "github", label: "GitHub", href: s.github, display: `github.com/${s.githubHandle}` });
  if (s.linkedin)
    links.push({ id: "linkedin", label: "LinkedIn", href: s.linkedin, display: s.linkedin.replace(/^https?:\/\/(www\.)?/, "") });
  if (s.twitter)
    links.push({ id: "twitter", label: "X (Twitter)", href: s.twitter, display: s.twitterHandle ? `@${s.twitterHandle}` : s.twitter });
  if (s.email) links.push({ id: "email", label: "Email", href: `mailto:${s.email}`, display: s.email });
  return links;
}
