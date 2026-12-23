"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export type NavLink = { href: string; label: string };

/**
 * Main navigation. Client component because the active link is marked with
 * aria-current and the mobile dropdown navigates on change. Works with
 * static export: usePathname reads the runtime path, no server needed.
 *
 * On small screens this is a single native <select>: one themed control with
 * generous tap targets and the OS picker, instead of a stack of links that
 * reflows the header while open. Desktop keeps the plain link row.
 */
export function NavMenu({ links }: { links: readonly NavLink[] }) {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const activeHref = links.find((link) => isActive(link.href))?.href ?? "";

  return (
    <>
      {/* Mobile dropdown. The wrapper carries the border (muted, like the
          theme toggle) and the select stays borderless inside it. */}
      <div className="relative flex w-full items-center rounded-md border text-muted-foreground sm:hidden">
        <label htmlFor="mobile-nav" className="sr-only">
          Menu
        </label>
        <select
          id="mobile-nav"
          value={activeHref}
          onChange={(event) => router.push(event.target.value)}
          className="appearance-none rounded-md bg-transparent py-2 pl-3 pr-9 text-sm font-medium text-foreground"
        >
          {/* Shown on pages outside the nav (e.g. /legal) where nothing is
              active, so the control never renders blank. */}
          <option value="" disabled hidden>
            Menu
          </option>
          {links.map((link) => (
            <option key={link.href} value={link.href}>
              {link.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 h-4 w-4"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </div>
      <nav aria-label="Main" className="hidden sm:block">
        <ul className="flex items-center gap-x-5">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-sm text-sm underline-offset-4 hover:underline ${
                    active
                      ? "font-semibold text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
