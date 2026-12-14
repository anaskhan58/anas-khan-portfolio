import { ArrowDown } from "lucide-react";

type Layer = { name: string; items: string[] };

/**
 * Layered architecture illustration rendered as semantic HTML, so it is
 * readable by screen readers, responsive and themeable. Clearly labelled as
 * an illustration rather than a screenshot.
 */
export function ArchitectureDiagram({ title, layers }: { title: string; layers: Layer[] }) {
  return (
    <figure className="border-border bg-surface-2/60 rounded-2xl border p-4 sm:p-6">
      <ol className="flex flex-col items-stretch" aria-label={title}>
        {layers.map((layer, i) => (
          <li key={layer.name} className="flex flex-col items-center">
            <div className="border-border bg-surface w-full rounded-xl border p-4">
              <p className="text-accent mb-3 font-mono text-[11px] tracking-[0.16em] uppercase">{layer.name}</p>
              <ul className="flex flex-wrap gap-2">
                {layer.items.map((item) => (
                  <li key={item} className="border-border bg-bg rounded-md border px-2.5 py-1.5 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {i < layers.length - 1 ? <ArrowDown className="text-subtle my-2 size-4" aria-hidden="true" /> : null}
          </li>
        ))}
      </ol>
      <figcaption className="text-muted mt-4 text-xs">Architecture illustration · {title}</figcaption>
    </figure>
  );
}
