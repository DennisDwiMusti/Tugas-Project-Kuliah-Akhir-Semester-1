import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export interface ArrowLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

/** In-site "read more" link with a decorative arrow. */
export function ArrowLink({ href, className, children }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 rounded-xs text-body-sm font-medium text-ink transition-colors duration-150 ease-out-soft hover:text-accent",
        className,
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="transition-transform duration-150 ease-out-soft group-hover:translate-x-0.5"
      >
        →
      </span>
    </Link>
  );
}
