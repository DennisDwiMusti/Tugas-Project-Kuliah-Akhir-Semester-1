export type ClassValue = string | number | boolean | null | undefined;

/**
 * Joins conditional class names.
 *
 * Conflicts are avoided by construction: each variant returns a complete class
 * string, so a merge library is not needed.
 */
export function cn(...values: ClassValue[]): string {
  const classes: string[] = [];

  for (const value of values) {
    if (typeof value === "string" && value.trim() !== "") {
      classes.push(value.trim());
    }
  }

  return classes.join(" ");
}
