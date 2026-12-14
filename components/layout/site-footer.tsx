import Link from "next/link";
import { getFooterNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getSocialLinks } from "@/config/social";
import { Container } from "@/components/shared/primitives";

export function SiteFooter() {
  const links = getSocialLinks();
  return (
    <footer className="border-border mt-24 border-t">
      <Container className="grid gap-10 py-12 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-semibold">{siteConfig.name}</p>
          <p className="text-muted mt-2 max-w-sm text-sm">
            {siteConfig.education.degree}, {siteConfig.education.institutionShort} ({siteConfig.education.graduationYear}).{" "}
            {siteConfig.availability.open ? siteConfig.availability.label + "." : null}
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="mb-3 text-sm font-medium">Site</p>
          <ul className="text-muted grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {getFooterNav().map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-3 text-sm font-medium">Elsewhere</p>
          <ul className="text-muted space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.id}>
                <a href={l.href} className="hover:text-fg" {...(l.id !== "email" ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <Container className="border-border text-subtle flex flex-col gap-2 border-t py-6 text-xs sm:flex-row sm:justify-between">
        <p>
          © {process.env.NEXT_PUBLIC_BUILD_YEAR} {siteConfig.name}
        </p>
        <p>Built with Next.js and Claude Code assistance.</p>
      </Container>
    </footer>
  );
}
