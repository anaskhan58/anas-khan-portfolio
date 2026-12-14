import type { ProjectMetric } from "@/lib/validation/schemas";
import { cn } from "@/lib/utils/cn";

/** Verified metrics; each shows its source and caveat. */
export function MetricGrid({ metrics, compact = false }: { metrics: ProjectMetric[]; compact?: boolean }) {
  if (metrics.length === 0) return null;
  return (
    <dl className={cn("border-border bg-border grid gap-px overflow-hidden rounded-2xl border", metrics.length > 1 && "sm:grid-cols-2")}>
      {metrics.map((m) => (
        <div key={m.label} className="bg-surface flex flex-col p-5">
          <dt className="text-muted order-2 mt-1 text-sm">{m.label}</dt>
          <dd className="order-1 font-mono text-2xl font-semibold tracking-tight">{m.value}</dd>
          {!compact && m.caveat ? <dd className="text-subtle order-3 mt-3 text-xs leading-relaxed">{m.caveat}</dd> : null}
          {!compact ? (
            <dd className="text-subtle order-4 mt-2 font-mono text-[11px]">
              Source: <span className="break-all">{m.source}</span>
            </dd>
          ) : null}
        </div>
      ))}
    </dl>
  );
}
