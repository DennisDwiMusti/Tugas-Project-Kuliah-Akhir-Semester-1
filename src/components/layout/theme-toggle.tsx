"use client";

import { useEffect, useSyncExternalStore } from "react";

import { cn } from "@/lib/cn";
import { DEFAULT_THEME, isTheme, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

interface ThemeOption {
  readonly value: Theme;
  readonly label: string;
  readonly paths: readonly string[];
}

const OPTIONS: readonly ThemeOption[] = [
  {
    value: "light",
    label: "Tema terang",
    paths: [
      "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
      "M12 2.5v2M12 19.5v2M4.7 4.7l1.4 1.4M17.9 17.9l1.4 1.4M2.5 12h2M19.5 12h2M4.7 19.3l1.4-1.4M17.9 6.1l1.4-1.4",
    ],
  },
  {
    value: "system",
    label: "Ikuti tema sistem",
    paths: [
      "M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5V16a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16Z",
      "M9 21h6M12 17.5V21",
    ],
  },
  {
    value: "dark",
    label: "Tema gelap",
    paths: ["M20.5 14.8A8.6 8.6 0 0 1 9.2 3.5a8.6 8.6 0 1 0 11.3 11.3Z"],
  },
];

/** Dispatched after a same-tab preference change (the `storage` event only fires cross-tab). */
const THEME_EVENT = "themechange";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(THEME_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(THEME_EVENT, onStoreChange);
  };
}

function getSnapshot(): Theme {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

/** The preference is unknown during server rendering, so "system" is assumed. */
function getServerSnapshot(): Theme {
  return DEFAULT_THEME;
}

/** The theme actually applied to the document for a stored preference. */
function resolveTheme(preference: Theme): "light" | "dark" {
  if (preference !== "system") return preference;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function ThemeIcon({ paths }: { paths: readonly string[] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      {paths.map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}

/**
 * Light / system / dark control.
 *
 * The theme itself is applied by the inline script in the root layout, so this
 * component only mirrors the stored preference and writes changes.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Re-apply the resolved theme whenever the preference changes. Besides the
  // initial mount this covers changes made in another tab, which only reach this
  // one through the `storage` event, and OS changes while following the system.
  useEffect(() => {
    const root = document.documentElement;

    const sync = () => {
      root.dataset.theme = resolveTheme(theme);
      root.dataset.themeSource = theme;
    };

    sync();
    if (theme !== "system") return;

    const query = window.matchMedia("(prefers-color-scheme: dark)");
    query.addEventListener("change", sync);

    return () => query.removeEventListener("change", sync);
  }, [theme]);

  const select = (next: Theme) => {
    applyTheme(next);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <div
      role="group"
      aria-label="Tema tampilan"
      className={cn("flex items-center gap-0.5 rounded-sm border border-line p-0.5", className)}
    >
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          title={option.label}
          aria-pressed={theme === option.value}
          onClick={() => select(option.value)}
          className="grid size-7 place-items-center rounded-xs text-ink-subtle transition-colors duration-150 ease-out-soft hover:bg-sunken hover:text-ink aria-pressed:bg-ink aria-pressed:text-page"
        >
          <ThemeIcon paths={option.paths} />
          <span className="sr-only">{option.label}</span>
        </button>
      ))}
    </div>
  );
}

function applyTheme(next: Theme) {
  const root = document.documentElement;

  root.dataset.theme = resolveTheme(next);
  root.dataset.themeSource = next;

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Storage can be blocked (private mode, restrictive settings). The theme
    // still applies to the current page.
  }
}
