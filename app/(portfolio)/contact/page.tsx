import { Mail, Phone } from "lucide-react";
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
  phone: Phone,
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
          const external = l.external;
          return (
            <li key={l.id}>
              <a
                href={l.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="border-border bg-surface hover:border-border-strong flex items-center gap-4 rounded-2xl border p-5"
              >
                <span className="border-border bg-surface-2 grid size-11 place-items-center rounded-xl border">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-medium">{l.label}</span>
                  <span className="text-muted block text-sm">{l.display}</span>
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
