"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { site } from "@/config/site";

/** Disclosure navigation for small viewports. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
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
        onClick={() => setOpen((value) => !value)}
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

      {open ? (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--spacing-header))] overflow-y-auto border-b border-line bg-page"
        >
          <nav
            aria-label="Navigasi seluler"
            className="mx-auto w-full max-w-page px-5 py-4 sm:px-8 lg:px-10"
          >
            <ul className="divide-y divide-line">
              {site.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xs px-1 py-3 transition-colors duration-150 ease-out-soft hover:bg-sunken"
                  >
                    <span className="block text-body-sm font-medium text-ink">{item.label}</span>
                    <span className="mt-0.5 block text-caption text-ink-subtle">
                      {item.summary}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
