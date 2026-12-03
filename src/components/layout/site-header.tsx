import Link from "next/link";

import { Container } from "@/components/ui/container";
import { site } from "@/config/site";

import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page">
      <Container className="flex h-header items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-xs transition-opacity duration-150 ease-out-soft hover:opacity-80"
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          <span className="text-body-sm font-medium tracking-tight text-ink">{site.name}</span>
        </Link>

        <div className="flex items-center gap-3">
          <MainNav />
          <ThemeToggle />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
