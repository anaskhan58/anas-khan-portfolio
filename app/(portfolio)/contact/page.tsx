import { Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/shared/brand-icons";
import { Container, PageHeader } from "@/components/shared/primitives";
import { siteConfig } from "@/config/site";
import { getSocialLinks, type SocialLink } from "@/config/social";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: "How to reach Anas Khan about 2027 AI, backend, data and software engineering roles.",
  path: "/contact",
});

const ICONS: Record<SocialLink["id"], ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  twitter: XIcon,
  email: Mail,
};

export default function ContactPage() {
  const links = getSocialLinks();
  return (
    <Container>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk"
        description={`${siteConfig.availability.label}. I am happy to walk through any project, its trade-offs and what I would do differently.`}
      />
      <ul className="grid max-w-3xl gap-4 py-12 sm:grid-cols-2">
        {links.map((l) => {
          const Icon = ICONS[l.id];
          const external = l.id !== "email";
          return (
            <li key={l.id}>
              <a
                href={l.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 hover:border-border-strong"
              >
                <span className="grid size-11 place-items-center rounded-xl border border-border bg-surface-2">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-medium">{l.label}</span>
                  <span className="block text-sm text-muted">{l.display}</span>
                </span>
                {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
              </a>
            </li>
          );
        })}
      </ul>
    </Container>
  );
}
