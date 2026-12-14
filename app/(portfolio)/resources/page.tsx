import { ExternalLink } from "lucide-react";
import { Badge, Container, PageHeader } from "@/components/shared/primitives";
import { resources } from "@/content/resources";
import { pageMetadata } from "@/lib/seo/metadata";
import { RESOURCE_CATEGORIES } from "@/lib/validation/schemas";

export const metadata = pageMetadata({
  title: "Resources",
  description:
    "Learning resources Anas Khan uses for Python, AI engineering, agents, RAG, backend, data engineering, system design and DevOps.",
  path: "/resources",
});

export default function ResourcesPage() {
  const groups = RESOURCE_CATEGORIES.map((c) => ({ category: c, items: resources.filter((r) => r.category === c) })).filter(
    (g) => g.items.length > 0,
  );
  return (
    <Container>
      <PageHeader
        eyebrow="Resources"
        title="Learning resources"
        description="Mostly official documentation: the references I go back to while building. Links are checked automatically before each release."
      />
      <nav aria-label="Resource categories" className="pt-8">
        <ul className="flex flex-wrap gap-2">
          {groups.map((g) => (
            <li key={g.category}>
              <a
                href={`#${g.category.toLowerCase().replace(/\s+/g, "-")}`}
                className="border-border text-muted hover:text-fg inline-flex min-h-9 items-center rounded-full border px-3.5 text-sm"
              >
                {g.category}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="space-y-12 py-10">
        {groups.map((g) => (
          <section
            key={g.category}
            id={g.category.toLowerCase().replace(/\s+/g, "-")}
            aria-labelledby={`h-${g.category}`}
            className="scroll-mt-24"
          >
            <h2 id={`h-${g.category}`} className="text-lg font-semibold tracking-tight">
              {g.category}
            </h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {g.items.map((r) => (
                <li key={r.url}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group border-border bg-surface hover:border-border-strong flex h-full flex-col rounded-xl border p-4"
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="font-medium">{r.title}</span>
                      <ExternalLink className="text-subtle group-hover:text-fg mt-1 size-3.5 shrink-0" aria-hidden="true" />
                    </span>
                    <span className="text-muted mt-1.5 text-sm">{r.note}</span>
                    <span className="mt-3">
                      <Badge>{r.kind}</Badge>
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Container>
  );
}
