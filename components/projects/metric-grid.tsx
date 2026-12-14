import type { ProjectMetric } from "@/lib/validation/schemas";
import { cn } from "@/lib/utils/cn";

/** Verified metrics; each shows its source and caveat. */
export function MetricGrid({ metrics, compact = false }: { metrics: ProjectMetric[]; compact?: boolean }) {
  if (metrics.length === 0) return null;
  return (
    <dl className={cn("grid gap-px overflow-hidden rounded-2xl border border-border bg-border", metrics.length > 1 && "sm:grid-cols-2")}>
      {metrics.map((m) => (
        <div key={m.label} className="flex flex-col bg-surface p-5">
          <dt className="order-2 mt-1 text-sm text-muted">{m.label}</dt>
          <dd className="order-1 font-mono text-2xl font-semibold tracking-tight">{m.value}</dd>
          {!compact && m.caveat ? <dd className="order-3 mt-3 text-xs leading-relaxed text-subtle">{m.caveat}</dd> : null}
          {!compact ? (
            <dd className="order-4 mt-2 font-mono text-[11px] text-subtle">
              Source: <span className="break-all">{m.source}</span>
            </dd>
          ) : null}
        </div>
      ))}
    </dl>
  );
}
