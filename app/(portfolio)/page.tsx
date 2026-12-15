import { ArrowRight, Download, GraduationCap, Hammer, Target } from "lucide-react";
import Link from "next/link";
import { LowPolySea } from "@/components/home/lowpoly-sea";
import { Badge, ButtonLink, Card, Container, SectionHeading } from "@/components/shared/primitives";
import { ProjectCard } from "@/components/projects/project-card";
import { siteConfig } from "@/config/site";
import { social } from "@/config/social";
import { milestones } from "@/content/milestones";
import { skillGroups } from "@/content/skills";
import { getPublishedPosts } from "@/lib/content/blog";
import { getFeaturedProjects, getProjectBySlug, toSummary } from "@/lib/content/projects";
import { formatDate } from "@/lib/utils/format";

const HERO_BUTTON =
  "inline-flex min-h-11 items-center gap-2 rounded-md border border-white/80 bg-black/20 px-4 py-2 font-mono text-base text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black";
const VERTICAL_LINK = "font-display text-lg text-white/85 [writing-mode:vertical-rl] transition-colors hover:text-white";

/** Highlight metrics shown on the homepage; each links to its case study. */
const HIGHLIGHTS: { slug: string; metricIndex: number }[] = [
  { slug: "medops-ai", metricIndex: 0 },
  { slug: "medops-ai", metricIndex: 1 },
  { slug: "auditguard-ai", metricIndex: 0 },
];

export default function HomePage() {
  const featured = getFeaturedProjects();
  const posts = getPublishedPosts().slice(0, 3);
  const latestMilestone = milestones.at(-1);
  const highlights = HIGHLIGHTS.flatMap(({ slug, metricIndex }) => {
    const p = getProjectBySlug(slug);
    const m = p?.metrics[metricIndex];
    return p && m ? [{ project: p, metric: m }] : [];
  });

  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex h-[calc(100svh-4rem)] min-h-[34rem] flex-col items-center overflow-hidden bg-black text-white"
      >
        <LowPolySea className="absolute inset-0 -z-10 size-full" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_55%,rgba(0,0,0,0.35),transparent_45%),linear-gradient(to_bottom,transparent_70%,rgba(0,0,0,0.45))]"
        />

        <Link href="/about" className={`${VERTICAL_LINK} mt-5`}>
          About
        </Link>

        <div className="animate-fade-up flex flex-1 flex-col items-center justify-center px-5 text-center [text-shadow:0_2px_16px_rgba(0,0,0,0.55)]">
          {siteConfig.availability.open ? (
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-3 py-1 text-xs text-white/90 backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              {siteConfig.availability.label}
            </p>
          ) : null}
          <h1 id="hero-title" className="mt-6 max-w-4xl">
            <span className="block text-5xl font-light tracking-tight text-[#e3ebf3] sm:text-7xl">
              {siteConfig.name}
              <span className="sr-only">: </span>
            </span>
            <span className="mt-4 block font-sans text-base font-normal tracking-normal text-white/85 sm:text-lg">
              {siteConfig.headline}
            </span>
          </h1>
          <p className="mt-2 text-sm text-white/75">
            {siteConfig.education.degree} · {siteConfig.education.institutionShort} · {siteConfig.education.graduationYear}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/projects" className={HERO_BUTTON}>
              View projects
            </Link>
            {siteConfig.resume.pdfPath ? (
              <a href={siteConfig.resume.pdfPath} download className={HERO_BUTTON}>
                <Download className="size-4" aria-hidden="true" /> Resume
              </a>
            ) : (
              <Link href="/resume" className={HERO_BUTTON}>
                <Download className="size-4" aria-hidden="true" /> Resume
              </Link>
            )}
          </div>
        </div>

        <div className="grid w-full grid-cols-3 items-end px-5 pb-5 sm:px-8">
          <p className="flex items-center gap-2 text-sm text-white/90">
            {social.github ? (
              <a href={social.github} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
            {social.github && social.linkedin ? (
              <span aria-hidden="true" className="text-white/50">
                /
              </span>
            ) : null}
            {social.linkedin ? (
              <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </p>
          <Link href="/projects" className={`${VERTICAL_LINK} justify-self-center`}>
            Work
          </Link>
          <span />
        </div>
      </section>

      {/* At a glance */}
      <section aria-labelledby="glance-title" className="mt-20">
        <Container>
          <h2 id="glance-title" className="sr-only">
            At a glance
          </h2>
          <div className="grid gap-4 md:grid-cols-6">
            <Card className="md:col-span-2">
              <GraduationCap className="text-accent size-5" aria-hidden="true" />
              <p className="text-muted mt-4 text-sm">Education</p>
              <p className="mt-1 font-semibold">{siteConfig.education.institution}</p>
              <p className="text-muted mt-1 text-sm">
                {siteConfig.education.degree} · {siteConfig.education.graduationYear}
              </p>
            </Card>
            <Card className="md:col-span-4">
              <Target className="text-accent size-5" aria-hidden="true" />
              <p className="text-muted mt-4 text-sm">Roles I am applying for</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {siteConfig.targetRoles.map((r) => (
                  <li key={r}>
                    <Badge className="text-sm">{r}</Badge>
                  </li>
                ))}
              </ul>
            </Card>
            {highlights.map(({ project, metric }) => (
              <Link
                key={`${project.slug}-${metric.label}`}
                href={`/projects/${project.slug}`}
                className="group border-border bg-surface hover:border-border-strong rounded-2xl border p-6 transition-colors md:col-span-2"
              >
                <p className="font-mono text-3xl font-semibold tracking-tight">{metric.value}</p>
                <p className="text-muted mt-2 text-sm">{metric.label}</p>
                <p className="text-subtle group-hover:text-fg mt-4 text-xs font-medium">{project.title} →</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured projects */}
      <section aria-labelledby="featured-title" className="mt-24">
        <Container>
          <SectionHeading
            id="featured-title"
            eyebrow="Selected work"
            title="Featured projects"
            description="Each case study covers the problem, architecture, decisions, tests and known limitations, with every number linked to its source."
            action={
              <ButtonLink href="/projects" variant="secondary">
                All projects <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            }
          />
          <ul className="grid gap-5 md:grid-cols-2">
            {featured.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={toSummary(p)} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Technical expertise */}
      <section aria-labelledby="skills-title" className="mt-24">
        <Container>
          <SectionHeading
            id="skills-title"
            eyebrow="Technical expertise"
            title="What I work with"
            description="Every skill on this site links to a project that uses it."
            action={
              <ButtonLink href="/skills" variant="secondary">
                Skills and evidence <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.slice(0, 6).map((g) => (
              <Card key={g.title} className="p-5">
                <h3 className="text-sm font-semibold">{g.title}</h3>
                <p className="text-muted mt-2 text-sm">{g.skills.map((s) => s.name).join(" · ")}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Latest articles: only when published articles exist */}
      {posts.length > 0 ? (
        <section aria-labelledby="writing-title" className="mt-24">
          <Container>
            <SectionHeading id="writing-title" eyebrow="Writing" title="Latest articles" />
            <ul className="divide-border border-border bg-surface divide-y rounded-2xl border">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:bg-surface-2 flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <span className="font-medium">{post.title}</span>
                    <span className="text-subtle text-sm">
                      {formatDate(post.date)} · {post.readingMinutes} min read
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* Build in public */}
      {latestMilestone ? (
        <section aria-labelledby="bip-title" className="mt-24">
          <Container>
            <Card className="relative overflow-hidden p-8 sm:p-10">
              <div
                aria-hidden="true"
                className="bg-accent-2/10 pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl"
              />
              <Hammer className="text-accent size-5" aria-hidden="true" />
              <p className="text-accent mt-4 font-mono text-xs tracking-[0.18em] uppercase">Build in public</p>
              <h2 id="bip-title" className="mt-2 text-2xl font-semibold tracking-tight">
                This site is a project too
              </h2>
              <p className="text-muted mt-3 max-w-2xl">
                I am documenting how this portfolio is designed, tested and deployed. Latest milestone ({formatDate(latestMilestone.date)}):{" "}
                <span className="text-fg">{latestMilestone.title}.</span>
              </p>
              <div className="mt-6">
                <ButtonLink href="/build-in-public" variant="secondary">
                  Follow the build <ArrowRight className="size-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </Card>
          </Container>
        </section>
      ) : null}

      {/* Contact */}
      <section aria-labelledby="contact-title" className="mt-24">
        <Container className="text-center">
          <h2 id="contact-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Hiring for 2027?
          </h2>
          <p className="text-muted mx-auto mt-3 max-w-xl">
            I am looking for AI, backend, data and software engineering roles. I would be glad to walk you through any project in detail.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <ButtonLink href="/contact">Get in touch</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
