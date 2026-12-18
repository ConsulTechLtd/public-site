/**
 * Theme resolution, shared by the header toggle. The no-JS path is handled
 * in CSS: the emitted prefers-color-scheme block in app/layout.tsx follows
 * the system preference whenever no explicit choice is stored.
 */

export type Theme = "light" | "dark";

/** localStorage key holding the visitor's explicit choice. */
export const THEME_STORAGE_KEY = "ct-theme";

/**
 * An explicit saved choice always wins; otherwise follow the system
 * preference. Unknown stored values are treated as "no choice".
 */
export function resolveTheme(
  saved: string | null,
  systemPrefersDark: boolean,
): Theme {
  if (saved === "light" || saved === "dark") return saved;
  return systemPrefersDark ? "dark" : "light";
}
