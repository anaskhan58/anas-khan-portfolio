import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/shared/primitives";
import type { ProjectSummary } from "@/lib/content/projects";
import { cn } from "@/lib/utils/cn";

export function ProjectCard({
  project,
  headingLevel = "h3",
  className,
}: {
  project: ProjectSummary;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const Heading = headingLevel;
  return (
    <article
      data-testid="project-card"
      className={cn(
        "group card-glow border-border bg-surface hover:border-accent/60 relative flex h-full flex-col rounded-2xl border p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5",
        className,
      )}
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-subtle font-mono text-xs">{project.kind}</span>
        {project.featured ? <Badge className="border-accent/30 bg-accent/10 text-accent">Featured</Badge> : null}
      </div>
      <Heading className="text-lg font-medium">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
          {project.title}
        </Link>
      </Heading>
      <p className="text-muted mt-1 text-sm font-medium">{project.tagline}</p>
      <p className="text-muted mt-3 text-sm leading-relaxed">{project.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
        {project.stack.slice(0, 6).map((t) => (
          <li key={t}>
            <Badge>{t}</Badge>
          </li>
        ))}
        {project.stack.length > 6 ? (
          <li>
            <Badge>+{project.stack.length - 6}</Badge>
          </li>
        ) : null}
      </ul>
      <div className="text-fg mt-auto flex items-center gap-1 pt-6 text-sm font-medium">
        Read case study
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </div>
    </article>
  );
}
