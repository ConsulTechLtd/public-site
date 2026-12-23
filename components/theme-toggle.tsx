"use client";

import { THEME_STORAGE_KEY, resolveTheme, type Theme } from "@/lib/theme";

function currentTheme(): Theme {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    /* Storage blocked (private mode): fall back to the system preference. */
  }
  return resolveTheme(
    saved,
    window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
}

/**
 * Light/dark switch for the header. The visible icon follows CSS (the
 * data-theme attribute plus the prefers-color-scheme fallback in
 * globals.css), so this component keeps no theme state and cannot mismatch
 * hydration; the bootstrap script in app/layout.tsx applies any saved choice
 * before first paint.
 */
export function ThemeToggle() {
  const toggle = () => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* Storage blocked: the toggle still works for this page view. */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="inline-flex items-center justify-center rounded-md border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-foreground sm:mr-3"
    >
      <svg
        aria-hidden="true"
        className="theme-icon-sun h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      <svg
        aria-hidden="true"
        className="theme-icon-moon h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>
  );
}
