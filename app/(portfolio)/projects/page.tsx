import { Suspense } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectExplorer } from "@/components/projects/project-explorer";
import { Container, PageHeader } from "@/components/shared/primitives";
import { getAllProjects, toSummary } from "@/lib/content/projects";
import { pageMetadata } from "@/lib/seo/metadata";
import { PROJECT_CATEGORIES } from "@/lib/validation/schemas";

export const metadata = pageMetadata({
  title: "Projects",
  description: "Engineering case studies by Anas Khan across AI, agentic systems, backend, data engineering and analytics, with verified results.",
  path: "/projects",
});

export default function ProjectsPage() {
  const projects = getAllProjects().map(toSummary);
  // Only offer categories that have at least one project.
  const categories = PROJECT_CATEGORIES.filter((c) => projects.some((p) => p.categories.includes(c)));

  return (
    <Container>
      <PageHeader
        eyebrow="Projects"
        title="Engineering projects"
        description="Search by technology or filter by area. Filtered views have their own URL, so you can share them."
      />
      <div className="pt-10">
        {/* The static shell shows every project; search hydrates on the client. */}
        <Suspense
          fallback={
            <ul className="grid gap-5 md:grid-cols-2">
              {projects.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} headingLevel="h2" />
                </li>
              ))}
            </ul>
          }
        >
          <ProjectExplorer projects={projects} categories={categories} />
        </Suspense>
      </div>
    </Container>
  );
}
