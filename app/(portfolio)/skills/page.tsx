import Link from "next/link";
import { Container, PageHeader } from "@/components/shared/primitives";
import { skillGroups } from "@/content/skills";
import { getAllProjects } from "@/lib/content/projects";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Skills",
  description: "Technical skills of Anas Khan grouped by area, each linked to the projects where it was used.",
  path: "/skills",
});

export default function SkillsPage() {
  const projects = new Map(getAllProjects().map((p) => [p.slug, p.title]));
  return (
    <Container>
      <PageHeader
        eyebrow="Skills"
        title="Skills, with evidence"
        description="No percentages or star ratings. Each skill links to the projects where I have used it, so you can judge the depth yourself."
      />
      <div className="grid gap-x-10 gap-y-12 py-12 md:grid-cols-2">
        {skillGroups.map((group) => (
          <section key={group.title} aria-labelledby={`g-${group.title}`}>
            <h2 id={`g-${group.title}`} className="text-lg font-semibold tracking-tight">
              {group.title}
            </h2>
            <p className="text-muted mt-1 text-sm">{group.description}</p>
            <ul className="divide-border border-border bg-surface mt-4 divide-y rounded-2xl border">
              {group.skills.map((skill) => {
                const evidence = skill.evidence.filter((slug) => projects.has(slug));
                return (
                  <li
                    key={skill.name}
                    className="flex flex-col gap-1.5 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <span className="text-sm font-medium">{skill.name}</span>
                    <span className="text-subtle text-xs sm:text-right">
                      {evidence.map((slug, i) => (
                        <span key={slug}>
                          {i > 0 ? ", " : ""}
                          <Link href={`/projects/${slug}`} className="hover:text-fg hover:underline">
                            {projects.get(slug)}
                          </Link>
                        </span>
                      ))}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </Container>
  );
}
