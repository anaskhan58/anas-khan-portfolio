import { getPublishedPosts } from "@/lib/content/blog";

export type NavItem = { href: string; label: string };

/**
 * Primary navigation. Optional sections (Blog) appear only when they have
 * published content, so visitors never land on an empty section.
 */
export function getPrimaryNav(): NavItem[] {
  const items: NavItem[] = [
    { href: "/projects", label: "Projects" },
    { href: "/about", label: "About" },
    { href: "/skills", label: "Skills" },
  ];
  if (getPublishedPosts().length > 0) items.push({ href: "/blog", label: "Blog" });
  items.push(
    { href: "/build-in-public", label: "Build in Public" },
    { href: "/resume", label: "Resume" },
    { href: "/contact", label: "Contact" },
  );
  return items;
}

export function getFooterNav(): NavItem[] {
  return [...getPrimaryNav(), { href: "/resources", label: "Resources" }];
}
