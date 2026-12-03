import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export interface EyebrowProps {
  /** Optional monospace index, for example "01". */
  index?: string;
  className?: string;
  children: ReactNode;
}

/** Small monospace label that introduces a heading. */
export function Eyebrow({ index, className, children }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-eyebrow uppercase text-ink-subtle",
        className,
      )}
    >
      {index ? <span className="text-accent">{index}</span> : null}
      <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
      <span>{children}</span>
    </p>
  );
}
