import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import { Container } from "./container";

export interface SectionProps {
  /** Anchor target so navigation and in-page links can deep link. */
  id?: string;
  /** Hairline top rule that separates stacked sections. */
  bordered?: boolean;
  className?: string;
  children: ReactNode;
}

/** Vertical rhythm and horizontal bounds for a page section. */
export function Section({ id, bordered = true, className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-16 sm:py-20 lg:py-24", bordered && "border-t border-line", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
