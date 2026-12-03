import { cn } from "@/lib/cn";

/** Keyboard-only shortcut to the main landmark. */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className={cn(
        "sr-only rounded-sm bg-ink px-4 py-2 text-body-sm font-medium text-page",
        "focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50",
      )}
    >
      Lewati ke konten utama
    </a>
  );
}
