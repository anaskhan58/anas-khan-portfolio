import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, CircleDot } from "lucide-react";
import { Card, Container, PageHeader } from "@/components/shared/primitives";
import { milestones } from "@/content/milestones";
import { pageMetadata } from "@/lib/seo/metadata";
import { formatDate } from "@/lib/utils/format";

export const metadata = pageMetadata({
  title: "Build in Public",
  description: "The development timeline of Anas Khan's engineering portfolio: milestones, decisions, challenges and measured results.",
  path: "/build-in-public",
});

export default function BuildInPublicPage() {
  return (
    <Container>
      <PageHeader
        eyebrow="Build in public"
        title="How this portfolio is being built"
        description={
          <>
            I am documenting this site as part of my job search as a 2027 graduate: what was built, why, what went wrong and what was
            measured. It is developed with Claude Code as an assistant; the full write-up is in the{" "}
            <Link href="/projects/engineering-portfolio" className="text-accent underline underline-offset-4">
              case study
            </Link>
            .
          </>
        }
      />
      <ol className="border-border relative max-w-3xl space-y-10 border-l py-12 pl-8" aria-label="Development timeline">
        {milestones.map((m) => (
          <li key={m.id} className="relative">
            <span className="bg-bg absolute top-0.5 -left-[2.6rem] grid size-5 place-items-center rounded-full">
              {m.status === "done" ? (
                <CheckCircle2 className="text-success size-5" aria-label="Completed" />
              ) : (
                <CircleDot className="text-accent size-5" aria-label="In progress" />
              )}
            </span>
            <time dateTime={m.date} className="text-subtle font-mono text-xs">
              {formatDate(m.date)}
            </time>
            <h2 className="mt-1 text-lg font-semibold tracking-tight">{m.title}</h2>
            <p className="text-muted mt-2">{m.summary}</p>
            {m.highlights.length > 0 ? (
              <ul className="text-muted mt-3 list-disc space-y-1 pl-5 text-sm">
                {m.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            ) : null}
            {m.screenshots.length > 0 ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {m.screenshots.map((s) => (
                  <Card key={s.src} className="overflow-hidden p-0">
                    <Image
                      src={s.src}
                      alt={s.alt}
                      width={s.width}
                      height={s.height}
                      sizes="(min-width: 640px) 360px, 100vw"
                      className="h-auto w-full"
                    />
                  </Card>
                ))}
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </Container>
  );
}
