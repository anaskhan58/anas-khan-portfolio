"use client";

import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ProjectSummary } from "@/lib/content/projects";
import { buildSearchString, categoryFromSlug, CATEGORY_SLUGS, filterProjects, normaliseQuery } from "@/lib/search/projects";
import { cn } from "@/lib/utils/cn";
import type { ProjectCategory } from "@/lib/validation/schemas";
import { ProjectCard } from "./project-card";

const DEBOUNCE_MS = 250;

/**
 * Client-side search and category filter. The URL (?q=&category=) is the
 * source of truth so filtered views can be shared and survive reloads.
 * The input updates instantly; the URL update is debounced.
 */
export function ProjectExplorer({ projects, categories }: { projects: ProjectSummary[]; categories: ProjectCategory[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlQuery = normaliseQuery(searchParams.get("q"));
  const category = categoryFromSlug(searchParams.get("category"));

  const [query, setQuery] = useState(urlQuery);
  const [lastUrlQuery, setLastUrlQuery] = useState(urlQuery);
  // Sync input when the URL changes externally (back/forward navigation).
  if (urlQuery !== lastUrlQuery) {
    setLastUrlQuery(urlQuery);
    setQuery(urlQuery);
  }

  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function navigate(q: string, c: ProjectCategory | null) {
    router.replace(`${pathname}${buildSearchString(q, c)}`, { scroll: false });
  }

  function onQueryChange(value: string) {
    setQuery(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => navigate(value, category), DEBOUNCE_MS);
  }

  function onCategory(c: ProjectCategory | null) {
    clearTimeout(timer.current);
    navigate(query, c);
  }

  function reset() {
    clearTimeout(timer.current);
    setQuery("");
    navigate("", null);
  }

  const results = useMemo(() => filterProjects(projects, query, category), [projects, query, category]);
  const hasFilters = query.trim() !== "" || category !== null;

  return (
    <div>
      <div className="flex flex-col gap-4">
        <div className="relative max-w-md">
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" aria-hidden="true" />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search by name, technology or topic"
            maxLength={80}
            autoComplete="off"
            className="h-11 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm placeholder:text-subtle focus:border-accent"
          />
        </div>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          <FilterChip active={category === null} onClick={() => onCategory(null)}>
            All
          </FilterChip>
          {categories.map((c) => (
            <FilterChip key={c} active={category === c} onClick={() => onCategory(c)} data-category={CATEGORY_SLUGS[c]}>
              {c}
            </FilterChip>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted" role="status" aria-live="polite" data-testid="result-count">
        {results.length === 1 ? "1 project" : `${results.length} projects`}
        {hasFilters ? " match your filters" : ""}
      </p>

      {results.length > 0 ? (
        <ul className="mt-4 grid gap-5 md:grid-cols-2">
          {results.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-border-strong p-10 text-center" data-testid="empty-state">
          <p className="font-medium">No projects match these filters.</p>
          <p className="mt-1 text-sm text-muted">Try a broader term such as “Python” or “PostgreSQL”, or clear the filters.</p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-border-strong px-4 text-sm font-medium hover:bg-surface-2"
          >
            <X className="size-4" aria-hidden="true" />
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

function FilterChip({ active, className, ...props }: React.ComponentProps<"button"> & { active: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "min-h-9 rounded-full border px-3.5 text-sm transition-colors",
        active ? "border-fg bg-fg text-bg" : "border-border bg-surface text-muted hover:border-border-strong hover:text-fg",
        className,
      )}
      {...props}
    />
  );
}
