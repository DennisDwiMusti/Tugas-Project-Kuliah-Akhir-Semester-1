import type { ProfileFact } from "@/content/profile";
import { cn } from "@/lib/cn";

export interface FactListProps {
  facts: readonly ProfileFact[];
  className?: string;
}

/** Label/value rows of verified profile facts. */
export function FactList({ facts, className }: FactListProps) {
  return (
    <dl className={cn("border-t border-line", className)}>
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-3"
        >
          <dt className="font-mono text-eyebrow uppercase text-ink-subtle">{fact.label}</dt>
          <dd className="text-body-sm text-ink">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
