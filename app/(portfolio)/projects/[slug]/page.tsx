import { ArrowLeft, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { MetricGrid } from "@/components/projects/metric-grid";
import { GitHubIcon } from "@/components/shared/brand-icons";
import { JsonLd } from "@/components/shared/json-ld";
import { Badge, Container, ExternalButton } from "@/components/shared/primitives";
import { getAllProjects, getProjectBySlug } from "@/lib/content/projects";
import { projectJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title}: ${project.tagline}`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    defaultImage: false,
  });
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-24">
      <h2 id={id} className="text-xl font-semibold tracking-tight">
        {title}
      </h2>
      <div className="text-muted mt-4 text-[15px] leading-relaxed">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="bg-accent/70 mt-2.5 size-1.5 shrink-0 rounded-full" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const cs = project.caseStudy;

  // Build the table of contents from the sections that exist.
  const sections: { id: string; title: string; content: ReactNode }[] = [];
  const add = (id: string, title: string, content: ReactNode | undefined | false) => {
    if (content) sections.push({ id, title, content });
  };
  add("overview", "Overview", <p>{cs.overview}</p>);
  add("problem", "The problem", cs.problem && <p>{cs.problem}</p>);
  add("solution", "The solution", cs.solution && <p>{cs.solution}</p>);
  add(
    "architecture",
    "System architecture",
    cs.architecture && (
      <div className="space-y-5">
        <p>{cs.architecture.summary}</p>
        <ArchitectureDiagram title={`${project.title} system architecture`} layers={cs.architecture.layers} />
      </div>
    ),
  );
  add(
    "data-flow",
    "Data flow",
    cs.dataFlow && (
      <ol className="space-y-3">
        {cs.dataFlow.map((step, i) => (
          <li key={step} className="flex gap-3">
            <span className="border-border text-fg grid size-6 shrink-0 place-items-center rounded-full border font-mono text-xs">
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    ),
  );
  add(
    "stack",
    "Technology stack",
    <ul className="flex flex-wrap gap-2">
      {project.stack.map((t) => (
        <li key={t}>
          <Badge className="text-sm">{t}</Badge>
        </li>
      ))}
    </ul>,
  );
  add(
    "decisions",
    "Engineering decisions",
    cs.decisions && (
      <div className="space-y-5">
        {cs.decisions.map((d) => (
          <div key={d.title} className="border-border bg-surface rounded-xl border p-5">
            <h3 className="text-fg font-medium">{d.title}</h3>
            <p className="mt-2">{d.why}</p>
            {d.alternatives ? (
              <p className="mt-2 text-sm">
                <span className="text-fg font-medium">Alternatives considered: </span>
                {d.alternatives}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    ),
  );
  add("challenges", "Implementation challenges", cs.challenges && <BulletList items={cs.challenges} />);
  add("lessons", "Mistakes and lessons learned", cs.lessons && <BulletList items={cs.lessons} />);
  add("security", "Security considerations", cs.security && <BulletList items={cs.security} />);
  add("testing", "Testing strategy", cs.testing && <BulletList items={cs.testing} />);
  add("limitations", "Known limitations", cs.limitations && <BulletList items={cs.limitations} />);
  add("future", "Future improvements", cs.future && <BulletList items={cs.future} />);

  return (
    <Container>
      <JsonLd data={projectJsonLd(project)} />
      <div className="pt-10">
        <Link href="/projects" className="text-muted hover:text-fg inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft className="size-4" aria-hidden="true" /> All projects
        </Link>
      </div>
      <header className="border-border border-b pt-8 pb-10">
        <p className="text-accent font-mono text-xs tracking-[0.18em] uppercase">
          {project.kind} · {project.period}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{project.title}</h1>
        <p className="text-muted mt-3 text-lg sm:text-xl">{project.tagline}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Categories">
          {project.categories.map((c) => (
            <li key={c}>
              <Badge>{c}</Badge>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.repo ? (
            <ExternalButton href={project.repo}>
              <GitHubIcon className="size-4" /> Source code
            </ExternalButton>
          ) : null}
          {project.demo ? (
            <ExternalButton href={project.demo} variant="primary">
              Live demo
            </ExternalButton>
          ) : null}
        </div>
        {project.dataNotice ? (
          <p className="border-border bg-surface-2 text-muted mt-6 flex max-w-3xl gap-2.5 rounded-xl border p-4 text-sm">
            <ShieldAlert className="text-accent mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{project.dataNotice}</span>
          </p>
        ) : null}
      </header>

      {project.metrics.length > 0 ? (
        <section aria-labelledby="results" className="pt-10">
          <h2 id="results" className="mb-4 text-xl font-semibold tracking-tight">
            Verified results
          </h2>
          <MetricGrid metrics={project.metrics} />
        </section>
      ) : null}

      <div className="grid gap-12 pt-12 lg:grid-cols-[13rem_1fr]">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-24">
            <p className="text-subtle mb-3 text-xs font-medium tracking-wider uppercase">On this page</p>
            <ul className="space-y-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted hover:text-fg">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="max-w-3xl min-w-0 space-y-12">
          {sections.map((s) => (
            <Section key={s.id} id={s.id} title={s.title}>
              {s.content}
            </Section>
          ))}
        </div>
      </div>
    </Container>
  );
}
