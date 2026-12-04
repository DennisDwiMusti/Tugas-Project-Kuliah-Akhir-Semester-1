"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export interface NavLinkProps {
  href: string;
  className?: string;
  /** Added only while this link points at the current route. */
  activeClassName?: string;
  children: ReactNode;
}

/**
 * Link that marks the current route with `aria-current="page"`.
 *
 * `usePathname` requires a client component, so only the link itself is client
 * rendered; the surrounding `nav` landmarks and their lists stay server
 * components and keep their static markup.
 */
export function NavLink({ href, className, activeClassName, children }: NavLinkProps) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(className, active && activeClassName)}
    >
      {children}
    </Link>
  );
}
