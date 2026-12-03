import Link from "next/link";

import { site } from "@/config/site";

/** Primary horizontal navigation, shown from the large breakpoint up. */
export function MainNav() {
  return (
    <nav aria-label="Navigasi utama" className="hidden lg:block">
      <ul className="flex items-center gap-0.5">
        {site.navigation.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="inline-flex rounded-xs px-2.5 py-2 text-body-sm text-ink-muted transition-colors duration-150 ease-out-soft hover:text-ink"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
