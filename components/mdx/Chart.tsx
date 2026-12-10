// Bar chart drawn on the server as plain HTML and CSS: no chart library and no JavaScript on the page.

export interface ChartDatum {
  readonly label: string;
  readonly value: number;
}

export interface ChartSpec {
  readonly type: 'bar';
  readonly title: string;
  readonly unit?: string;
  readonly data: readonly ChartDatum[];
}

const PREFIX_UNITS = new Set(['₹', '$', '€', '£']);

export function formatValue(value: number, unit?: string): string {
  const number = value.toLocaleString('en-IN');
  if (!unit) return number;
  if (PREFIX_UNITS.has(unit)) return `${unit}${number}`;
  if (unit === '%') return `${number}%`;
  return `${number} ${unit}`;
}

export function Chart({ spec }: { readonly spec: ChartSpec }) {
  const max = Math.max(...spec.data.map((item) => Math.abs(item.value)), 0);
  return (
    <figure className="not-prose my-6 rounded-lg border bg-card p-4">
      <figcaption className="mb-3 text-sm font-semibold">{spec.title}</figcaption>
      <ul className="grid gap-2.5">
        {spec.data.map((item) => {
          const width = max === 0 ? 0 : Math.max(1, (Math.abs(item.value) / max) * 100);
          return (
            <li
              key={item.label}
              className="grid gap-1 text-sm sm:grid-cols-[minmax(0,14rem)_1fr] sm:items-center sm:gap-3"
            >
              <span className="text-muted-foreground">{item.label}</span>
              <span className="flex items-center gap-2">
                <span
                  className="h-3 rounded-sm bg-primary/80"
                  style={{ width: `${width}%` }}
                  aria-hidden="true"
                />
                <span className="shrink-0 font-medium tabular-nums">
                  {formatValue(item.value, spec.unit)}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
