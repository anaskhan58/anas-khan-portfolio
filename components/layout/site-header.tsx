import Link from "next/link";
import { getPrimaryNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { social } from "@/config/social";
import { GitHubIcon } from "@/components/shared/brand-icons";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const items = getPrimaryNav();
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/80 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5 font-semibold tracking-tight" aria-label={`${siteConfig.name}, home`}>
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 font-mono text-[13px] font-bold text-accent-fg"
          >
            AK
          </span>
          <span className="text-[15px]">{siteConfig.name}</span>
        </Link>
        <nav aria-label="Primary" className="flex items-center">
          <NavLinks items={items} />
        </nav>
        <div className="flex items-center gap-1">
          {social.github ? (
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="inline-flex size-10 items-center justify-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg"
            >
              <GitHubIcon className="size-[18px]" />
            </a>
          ) : null}
          <ThemeToggle />
          <MobileMenu items={items} />
        </div>
      </div>
    </header>
  );
}
