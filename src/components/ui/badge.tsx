import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

const variants = {
  outline: "border border-line-strong text-ink-muted",
  accent: "border border-accent bg-accent-soft text-accent",
} as const;

export interface BadgeProps {
  variant?: keyof typeof variants;
  className?: string;
  children: ReactNode;
}

/** Compact monospace status label. */
export function Badge({ variant = "outline", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 font-mono text-eyebrow uppercase",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
