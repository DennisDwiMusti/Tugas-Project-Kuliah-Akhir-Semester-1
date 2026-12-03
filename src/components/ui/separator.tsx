import { cn } from "@/lib/cn";

export interface SeparatorProps {
  /** Purely visual rules are hidden from assistive technology. */
  decorative?: boolean;
  className?: string;
}

/** Hairline horizontal rule. */
export function Separator({ decorative = true, className }: SeparatorProps) {
  return (
    <hr
      aria-hidden={decorative || undefined}
      className={cn("h-px w-full border-0 bg-line", className)}
    />
  );
}
