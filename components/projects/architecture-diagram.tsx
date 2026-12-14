import { ArrowDown } from "lucide-react";

type Layer = { name: string; items: string[] };

/**
 * Layered architecture illustration rendered as semantic HTML, so it is
 * readable by screen readers, responsive and themeable. Clearly labelled as
 * an illustration rather than a screenshot.
 */
export function ArchitectureDiagram({ title, layers }: { title: string; layers: Layer[] }) {
  return (
    <figure className="rounded-2xl border border-border bg-surface-2/60 p-4 sm:p-6">
      <ol className="flex flex-col items-stretch" aria-label={title}>
        {layers.map((layer, i) => (
          <li key={layer.name} className="flex flex-col items-center">
            <div className="w-full rounded-xl border border-border bg-surface p-4">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{layer.name}</p>
              <ul className="flex flex-wrap gap-2">
                {layer.items.map((item) => (
                  <li key={item} className="rounded-md border border-border bg-bg px-2.5 py-1.5 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {i < layers.length - 1 ? <ArrowDown className="my-2 size-4 text-subtle" aria-hidden="true" /> : null}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-xs text-subtle">Architecture illustration · {title}</figcaption>
    </figure>
  );
}
