import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export interface ExternalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

/**
 * Link that leaves the site. The arrow is decorative; the "(membuka tab baru)"
 * note is announced by assistive technology instead.
 */
export function ExternalLink({ href, className, children }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-1 rounded-xs transition-colors duration-150 ease-out-soft",
        className,
      )}
    >
      {children}
      <span aria-hidden="true">↗</span>
      <span className="sr-only"> (membuka tab baru)</span>
    </a>
  );
}
