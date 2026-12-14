"use client";

import { Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { ProjectSummary } from "@/lib/content/projects";
import { buildSearchString, categoryFromSlug, CATEGORY_SLUGS, filterProjects, normaliseQuery } from "@/lib/search/projects";
import { cn } from "@/lib/utils/cn";
import type { ProjectCategory } from "@/lib/validation/categories";
import { ProjectCard } from "./project-card";

const DEBOUNCE_MS = 250;
const URL_CHANGE_EVENT = "project-filters-change";

/*
 * The URL query string is read with useSyncExternalStore instead of
 * useSearchParams. The server snapshot is "" (no filters), so the
 * prerendered list hydrates in place without a Suspense fallback being
 * swapped out, which keeps the Largest Contentful Paint element stable.
 */
function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(URL_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(URL_CHANGE_EVENT, onChange);
  };
}
const getSnapshot = () => window.location.search;
const getServerSnapshot = () => "";

function writeUrl(q: string, c: ProjectCategory | null) {
  const next = `${window.location.pathname}${buildSearchString(q, c)}`;
  // Native history updates are supported by the App Router and keep scroll position.
  window.history.replaceState(window.history.state, "", next);
  window.dispatchEvent(new Event(URL_CHANGE_EVENT));
}

/**
 * Client-side search and category filter. The URL (?q=&category=) is the
 * source of truth so filtered views can be shared and survive reloads.
 * The input and results update instantly; the URL update is debounced.
 */
export function ProjectExplorer({ projects, categories }: { projects: ProjectSummary[]; categories: ProjectCategory[] }) {
  const search = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const params = new URLSearchParams(search);
  const urlQuery = normaliseQuery(params.get("q"));
  const category = categoryFromSlug(params.get("category"));

  const [query, setQuery] = useState(urlQuery);
  const [lastUrlQuery, setLastUrlQuery] = useState(urlQuery);
  // Sync the input when the URL changes from outside (first load, back/forward).
  if (urlQuery !== lastUrlQuery) {
    setLastUrlQuery(urlQuery);
    setQuery(urlQuery);
  }

  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function onQueryChange(value: string) {
    setQuery(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setLastUrlQuery(normaliseQuery(value));
      writeUrl(value, category);
    }, DEBOUNCE_MS);
  }

  function onCategory(c: ProjectCategory | null) {
    clearTimeout(timer.current);
    setLastUrlQuery(normaliseQuery(query));
    writeUrl(query, c);
  }

  function reset() {
    clearTimeout(timer.current);
    setQuery("");
    setLastUrlQuery("");
    writeUrl("", null);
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
          <Search className="text-subtle pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" aria-hidden="true" />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search by name, technology or topic"
            maxLength={80}
            autoComplete="off"
            className="border-border bg-surface placeholder:text-subtle focus:border-accent h-11 w-full rounded-lg border pr-3 pl-9 text-sm"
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

      <p className="text-muted mt-6 text-sm" role="status" aria-live="polite" data-testid="result-count">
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
        <div className="border-border-strong mt-4 rounded-2xl border border-dashed p-10 text-center" data-testid="empty-state">
          <p className="font-medium">No projects match these filters.</p>
          <p className="text-muted mt-1 text-sm">Try a broader term such as “Python” or “PostgreSQL”, or clear the filters.</p>
          <button
            type="button"
            onClick={reset}
            className="border-border-strong hover:bg-surface-2 mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 text-sm font-medium"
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
