export interface TimelineEntry {
  readonly id: string;
  readonly period: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly description?: string;
  readonly note?: string;
  readonly badge?: string;
}

export interface TimelineProps {
  entries: readonly TimelineEntry[];
  /** Entry headings sit under the page heading (2) or a section heading (3). */
  titleLevel?: 2 | 3;
}

/**
 * Reverse-chronological list of experience or education entries: period in a
 * left column, entry details on the right, hairlines between rows.
 */
export function Timeline({ entries, titleLevel = 2 }: TimelineProps) {
  const Heading = (titleLevel === 2 ? "h2" : "h3") as "h2" | "h3";

  return (
    <ol className="border-t border-line">
      {entries.map((entry) => (
        <li
          key={entry.id}
          className="grid gap-3 border-b border-line py-7 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-10 sm:py-9"
        >
          <p className="font-mono text-caption text-ink-subtle sm:pt-1">{entry.period}</p>

          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <Heading className="text-h3 text-balance">{entry.title}</Heading>
              {entry.badge ? (
                <span className="rounded-full border border-line-strong px-2.5 py-1 font-mono text-eyebrow uppercase text-ink-muted">
                  {entry.badge}
                </span>
              ) : null}
            </div>

            {entry.subtitle ? (
              <p className="mt-1 text-body-sm text-ink-muted">{entry.subtitle}</p>
            ) : null}

            {entry.description ? (
              <p className="mt-3 max-w-measure text-body text-ink-muted text-pretty">
                {entry.description}
              </p>
            ) : null}

            {entry.note ? (
              <p className="mt-2 max-w-measure text-caption text-ink-subtle">{entry.note}</p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
