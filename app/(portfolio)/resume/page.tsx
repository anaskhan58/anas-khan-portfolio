import { Download } from "lucide-react";
import Link from "next/link";
import { Container, PageHeader } from "@/components/shared/primitives";
import { siteConfig } from "@/config/site";
import { getSocialLinks } from "@/config/social";
import { skillGroups } from "@/content/skills";
import { getAllProjects } from "@/lib/content/projects";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Resume",
  description: "Resume of Anas Khan: education at IIT Hyderabad, engineering projects and technical skills.",
  path: "/resume",
});

/**
 * Web resume generated from the same verified content as the rest of the
 * site. The PDF download appears only when siteConfig.resume.pdfPath is set.
 */
export default function ResumePage() {
  const projects = getAllProjects().filter((p) => p.kind !== "Learning project" || p.featured);
  const links = getSocialLinks();
  return (
    <Container>
      <PageHeader eyebrow="Resume" title={siteConfig.name} description={siteConfig.positioning}>
        {siteConfig.resume.pdfPath ? (
          <a
            href={siteConfig.resume.pdfPath}
            download
            data-testid="resume-download"
            className="bg-fg text-bg hover:bg-fg/85 mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium"
          >
            <Download className="size-4" aria-hidden="true" /> Download PDF
          </a>
        ) : null}
      </PageHeader>

      <article className="max-w-3xl space-y-12 py-12">
        <section aria-labelledby="r-edu">
          <h2 id="r-edu" className="text-accent font-mono text-xs tracking-[0.18em] uppercase">
            Education
          </h2>
          <div className="mt-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <p className="font-semibold">{siteConfig.education.institution}</p>
            <p className="text-muted text-sm">Expected {siteConfig.education.graduationYear}</p>
          </div>
          <p className="text-muted">{siteConfig.education.degree}</p>
        </section>

        <section aria-labelledby="r-proj">
          <h2 id="r-proj" className="text-accent font-mono text-xs tracking-[0.18em] uppercase">
            Projects
          </h2>
          <ul className="mt-4 space-y-6">
            {projects.map((p) => (
              <li key={p.slug}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-semibold">
                    <Link href={`/projects/${p.slug}`} className="hover:underline">
                      {p.title}
                    </Link>
                    <span className="text-muted font-normal"> · {p.tagline}</span>
                  </h3>
                  <p className="text-muted shrink-0 text-sm">{p.period}</p>
                </div>
                <p className="text-muted mt-1 text-sm leading-relaxed">{p.summary}</p>
                {p.metrics.length > 0 ? (
                  <ul className="text-muted mt-2 list-disc space-y-1 pl-5 text-sm">
                    {p.metrics.slice(0, 2).map((m) => (
                      <li key={m.label}>
                        <span className="text-fg">{m.value}</span> {m.label}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <p className="text-subtle mt-2 text-xs">{p.stack.slice(0, 8).join(" · ")}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="r-skills">
          <h2 id="r-skills" className="text-accent font-mono text-xs tracking-[0.18em] uppercase">
            Technical skills
          </h2>
          <dl className="mt-4 space-y-2 text-sm">
            {skillGroups.map((g) => (
              <div key={g.title} className="grid gap-1 sm:grid-cols-[14rem_1fr]">
                <dt className="font-medium">{g.title}</dt>
                <dd className="text-muted">{g.skills.map((s) => s.name).join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        {links.length > 0 ? (
          <section aria-labelledby="r-links">
            <h2 id="r-links" className="text-accent font-mono text-xs tracking-[0.18em] uppercase">
              Links
            </h2>
            <ul className="mt-4 space-y-1 text-sm">
              {links.map((l) => (
                <li key={l.id}>
                  <span className="text-muted">{l.label}: </span>
                  <a href={l.href} className="text-fg underline underline-offset-4">
                    {l.display}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </Container>
  );
}
