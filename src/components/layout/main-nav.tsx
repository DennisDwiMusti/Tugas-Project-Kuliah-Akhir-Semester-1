import { site } from "@/config/site";

import { NavLink } from "./nav-link";

/**
 * The active item is styled through the `aria-[current=page]` variant rather
 * than a second `text-*` utility: both would be single-class `color`
 * declarations and the winner would depend on stylesheet order.
 */
const linkClass = [
  "relative inline-flex rounded-xs px-2.5 py-2 text-body-sm text-ink-muted",
  "transition-colors duration-150 ease-out-soft hover:text-ink",
  "aria-[current=page]:text-ink",
  "aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-2.5",
  "aria-[current=page]:after:bottom-1 aria-[current=page]:after:h-px",
  "aria-[current=page]:after:bg-accent aria-[current=page]:after:content-['']",
].join(" ");

/** Primary horizontal navigation, shown from the large breakpoint up. */
export function MainNav() {
  return (
    <nav aria-label="Navigasi utama" className="hidden lg:block">
      <ul className="flex items-center gap-0.5">
        {site.navigation.map((item) => (
          <li key={item.href}>
            <NavLink href={item.href} className={linkClass}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
