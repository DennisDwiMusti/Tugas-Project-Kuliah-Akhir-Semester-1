/** Values persisted in `localStorage` under `THEME_STORAGE_KEY`. */
export const THEME_VALUES = ["light", "dark", "system"] as const;

export type Theme = (typeof THEME_VALUES)[number];

export const THEME_STORAGE_KEY = "theme";

/**
 * Resolved value written to `data-theme` on `<html>`: "light" or "dark".
 * The user's choice (including "system") is mirrored to `data-theme-source`.
 */
export const DEFAULT_THEME: Theme = "system";

export function isTheme(value: unknown): value is Theme {
  return typeof value === "string" && (THEME_VALUES as readonly string[]).includes(value);
}

/**
 * Runs from the document head, before the first paint, so `<html>` already
 * carries the resolved theme when anything is rendered: no flash of the wrong
 * theme, and no client JavaScript beyond these few hundred bytes.
 *
 * It only sets attributes. Colors are resolved by CSS through `light-dark()`,
 * which is driven by `color-scheme`; see `globals.css`.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var stored=localStorage.getItem("${THEME_STORAGE_KEY}");var source=stored==="light"||stored==="dark"?stored:"system";var dark=source==="system"?window.matchMedia("(prefers-color-scheme: dark)").matches:source==="dark";var root=document.documentElement;root.dataset.theme=dark?"dark":"light";root.dataset.themeSource=source;}catch(e){}})();`;
