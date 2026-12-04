"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { site } from "@/config/site";

import { NavLink } from "./nav-link";

/** Disclosure navigation for small viewports. */
export function MobileNav() {
  const pathname = usePathname();
  // The route the panel was opened on. Comparing it with the current route
  // closes the panel after any navigation, including the brand link and browser
  // back/forward, without a state-syncing effect.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const open = openedOn === pathname;

  // Past the large breakpoint the toggle disappears, so an open panel would be
  // left behind without a visible control to close it.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (query.matches) setOpenedOn(null);
    };

    query.addEventListener("change", closeOnDesktop);
    return () => query.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenedOn(null);
      buttonRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
        onClick={() => setOpenedOn(open ? null : pathname)}
        className="grid size-10 place-items-center rounded-sm border border-line text-ink transition-colors duration-150 ease-out-soft hover:bg-sunken"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="size-4.5"
        >
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {/*
        Always rendered, hidden while closed: `aria-controls` must reference an
        element that exists, and `hidden` keeps the links out of the tab order.
      */}
      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--spacing-header))] overflow-y-auto border-b border-line bg-page"
      >
        <nav
          aria-label="Navigasi seluler"
          className="mx-auto w-full max-w-page px-5 py-4 sm:px-8 lg:px-10"
        >
          <ul className="divide-y divide-line">
            {site.navigation.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="relative flex flex-col gap-0.5 rounded-xs py-3 pl-3.5 pr-1 transition-colors duration-150 ease-out-soft hover:bg-sunken"
                  activeClassName="before:absolute before:left-0 before:top-1/2 before:h-6 before:w-0.5 before:-translate-y-1/2 before:rounded-full before:bg-accent before:content-['']"
                >
                  <span className="block text-body-sm font-medium text-ink">{item.label}</span>
                  <span className="block text-caption text-ink-subtle">{item.summary}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
