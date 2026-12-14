/**
 * Public contact channels. `null` hides a channel everywhere on the site.
 * Only add values the owner has confirmed for public display.
 */
export const social = {
  github: "https://github.com/anaskhan58" as string | null,
  githubHandle: "anaskhan58",
  /** Confirmed by the owner on 2026-12-14. */
  linkedin: "https://www.linkedin.com/in/anaskhan58" as string | null,
  twitter: null as string | null,
  /** X/Twitter handle without "@", used for twitter:creator metadata. */
  twitterHandle: null as string | null,
  /** Confirmed by the owner for public display on 2026-12-14. */
  email: "anaskhancareer58@gmail.com" as string | null,
  /** Phone in E.164 format; shown on Contact, Resume and footer. Confirmed by the owner on 2026-12-14. */
  phone: "+919398957720" as string | null,
  phoneDisplay: "+91 93989 57720",
} as const;

export type SocialLink = {
  id: "github" | "linkedin" | "twitter" | "email" | "phone";
  label: string;
  href: string;
  display: string;
  /** External profiles open in a new tab; mailto/tel links do not. */
  external: boolean;
};

/** Returns only the channels that are configured, in display order. */
export function getSocialLinks(s: typeof social = social): SocialLink[] {
  const links: SocialLink[] = [];
  if (s.email) links.push({ id: "email", label: "Email", href: `mailto:${s.email}`, display: s.email, external: false });
  if (s.phone) links.push({ id: "phone", label: "Phone", href: `tel:${s.phone}`, display: s.phoneDisplay, external: false });
  if (s.github) links.push({ id: "github", label: "GitHub", href: s.github, display: `github.com/${s.githubHandle}`, external: true });
  if (s.linkedin)
    links.push({
      id: "linkedin",
      label: "LinkedIn",
      href: s.linkedin,
      display: s.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
      external: true,
    });
  if (s.twitter)
    links.push({
      id: "twitter",
      label: "X (Twitter)",
      href: s.twitter,
      display: s.twitterHandle ? `@${s.twitterHandle}` : s.twitter,
      external: true,
    });
  return links;
}
