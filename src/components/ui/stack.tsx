import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

const gaps = {
  xs: "gap-1.5",
  sm: "gap-3",
  md: "gap-5",
  lg: "gap-8",
  xl: "gap-12",
} as const;

export interface StackProps {
  gap?: keyof typeof gaps;
  className?: string;
  children: ReactNode;
}

/** Vertical flow with a spacing value from the shared scale. */
export function Stack({ gap = "md", className, children }: StackProps) {
  return <div className={cn("flex flex-col", gaps[gap], className)}>{children}</div>;
}
