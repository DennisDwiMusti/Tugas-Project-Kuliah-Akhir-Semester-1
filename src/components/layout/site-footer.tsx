import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ExternalLink } from "@/components/ui/external-link";
import { site } from "@/config/site";

import { NavLink } from "./nav-link";

// `py-1` lifts the hit area of each 13px link to 28px, above the 24px minimum
// target size (WCAG 2.2, 2.5.8).
const linkClass =
  "inline-flex rounded-xs py-1 text-caption text-ink-muted transition-colors duration-150 ease-out-soft hover:text-ink aria-[current=page]:text-ink";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16">
        <div className="max-w-measure">
          <p className="text-body-sm font-medium text-ink">{site.name}</p>
          <p className="mt-2 font-mono text-caption text-ink-subtle">
            {site.role} · {site.location}
          </p>
          <p className="mt-4 text-caption text-ink-subtle">
            Situs ini dibangun dengan Next.js, React, dan Tailwind CSS.
          </p>
        </div>

        <nav aria-label="Navigasi sekunder">
          <Eyebrow>Navigasi</Eyebrow>
          <ul className="mt-4 space-y-2">
            {site.navigation.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className={linkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <Eyebrow>Profil</Eyebrow>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </li>
            {site.profiles.map((profile) => (
              <li key={profile.href}>
                <ExternalLink href={profile.href} className={linkClass}>
                  {profile.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-caption text-ink-subtle">© {site.name}</p>
        <p className="font-mono text-caption text-ink-subtle">Dibangun dengan Next.js</p>
      </Container>
    </footer>
  );
}
