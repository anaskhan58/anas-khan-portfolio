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
    <header className="border-border/70 bg-bg/80 supports-[backdrop-filter]:bg-bg/70 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5 font-semibold tracking-tight">
          <span
            aria-hidden="true"
            className="border-accent-2 text-fg font-display grid size-9 place-items-center rounded-md border text-[13px] font-medium tracking-[0.12em]"
          >
            AK
          </span>
          <span className="font-display text-[15px] font-normal">{siteConfig.name}</span>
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
              className="text-muted hover:bg-surface-2 hover:text-fg inline-flex size-10 items-center justify-center rounded-lg"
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
