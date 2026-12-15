import Link from "next/link";
import { Card, Container, PageHeader } from "@/components/shared/primitives";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Anas Khan is a Biomedical Engineering student at IIT Hyderabad (2027) moving into AI, backend and data engineering through hands-on projects.",
  path: "/about",
});

const principles = [
  {
    title: "Enforce rules where they cannot be bypassed",
    body: "If two requests must never book the same slot, the database should make it impossible, not just unlikely.",
  },
  {
    title: "Measure, then say exactly what was measured",
    body: "A score on a small set I wrote myself is a regression check. I write that next to the number instead of rounding it up into a benchmark.",
  },
  {
    title: "Keep a human in the loop for consequential actions",
    body: "Agents in my projects propose; people confirm. Clinical questions are refused before a model is ever called.",
  },
  {
    title: "Write down limitations",
    body: "Every case study on this site ends with what does not work yet. That list is usually where the next real engineering work is.",
  },
];

export default function AboutPage() {
  return (
    <Container>
      <PageHeader eyebrow="About" title="From biomedical engineering to building software systems" />
      <div className="grid gap-12 py-12 lg:grid-cols-[1fr_20rem]">
        <div className="text-muted max-w-2xl space-y-6 text-[17px] leading-relaxed">
          <p>
            I am <span className="text-fg">{siteConfig.name}</span>, a {siteConfig.education.degree} student at{" "}
            <span className="hl-chip">{siteConfig.education.institution}</span>, graduating in {siteConfig.education.graduationYear}.
          </p>
          <p>
            My degree is in biomedical engineering, but the work I enjoy most is building{" "}
            <span className="hl">software that holds up in real use</span>. Through 2025 and 2026 I have moved deliberately in that
            direction by building complete systems rather than isolated exercises: a{" "}
            <span className="hl">healthcare operations platform</span> with an agent and a retrieval assistant,{" "}
            <span className="hl">audit and finance analytics</span> on full transaction populations, and a scheduled{" "}
            <span className="hl">news pipeline</span> that has run every day on free infrastructure.
          </p>
          <p>
            The biomedical background still shapes how I work. It made me careful about data that represents people, which is why my
            healthcare project uses synthetic records only, refuses clinical questions and keeps a human in charge of every action an agent
            proposes.
          </p>
          <p>
            I build with AI coding assistants, including Claude Code, and I treat their output the way I would treat a teammate&apos;s pull
            request: read it, test it and be ready to defend it. Each project records its decisions and mistakes so that I can explain the
            code, not just show it.
          </p>
          <h2 className="text-fg pt-6 text-2xl font-semibold tracking-tight">How I approach engineering</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((p) => (
              <Card key={p.title} className="p-5">
                <h3 className="text-fg text-base font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{p.body}</p>
              </Card>
            ))}
          </div>
          <h2 className="text-fg pt-6 text-2xl font-semibold tracking-tight">What I am looking for</h2>
          <p>
            I am open to {siteConfig.education.graduationYear} graduate roles in{" "}
            <span className="hl-chip">AI engineering, backend and data engineering, and software development</span>, especially on teams
            that ship AI features into real products and care about reliability. The fastest way to see how I work is the{" "}
            <Link href="/projects" className="text-accent underline underline-offset-4">
              project case studies
            </Link>
            .
          </p>
        </div>
        <aside aria-label="Quick facts">
          <Card className="sticky top-24 p-6">
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-subtle">Education</dt>
                <dd className="text-fg mt-1">{siteConfig.education.degree}</dd>
                <dd className="text-muted">{siteConfig.education.institution}</dd>
              </div>
              <div>
                <dt className="text-subtle">Graduation</dt>
                <dd className="text-fg mt-1">{siteConfig.education.graduationYear}</dd>
              </div>
              <div>
                <dt className="text-subtle">Focus</dt>
                <dd className="text-fg mt-1">AI systems, backend engineering, data engineering</dd>
              </div>
              <div>
                <dt className="text-subtle">Status</dt>
                <dd className="text-fg mt-1">{siteConfig.availability.label}</dd>
              </div>
            </dl>
          </Card>
        </aside>
      </div>
    </Container>
  );
}
