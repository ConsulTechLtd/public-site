"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export type NavLink = { href: string; label: string };

/**
 * Main navigation. Client component so the mobile menu can toggle and the
 * active link can be marked with aria-current. Works with static export:
 * usePathname reads the runtime path, no server needed.
 *
 * Mobile gets a disclosure menu: a compact button on the single header row
 * plus an overlay panel below the header. The panel is absolutely
 * positioned, so opening it never reflows the navbar, and the rows are
 * full-width with generous tap targets. Desktop keeps the plain link row.
 */
export function NavMenu({ links }: { links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const wrapRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Close on outside tap or Escape while open.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      {/* display:contents at every breakpoint: the wrapper never becomes a
          box, so it adds no flex gap on desktop and its children lay out
          directly in the header row on mobile. The ref still works for the
          outside-tap containment check. */}
      <div ref={wrapRef} className="contents">
        <button
          type="button"
          className="sm:hidden inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-medium hover:border-primary"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M3 3l10 10M13 3L3 13" />
            ) : (
              <path d="M2 4h12M2 8h12M2 12h12" />
            )}
          </svg>
          {/* Stacked labels: both words sit invisibly in the same grid
              cell, so the cell always reserves the wider of the two and
              the button (and the navbar) never shifts width when toggling.
              visibility:hidden + aria-hidden keep them out of the a11y
              tree, so the accessible name stays the visible label. */}
          <span className="inline-grid">
            <span
              className="invisible col-start-1 row-start-1"
              aria-hidden="true"
            >
              Menu
            </span>
            <span
              className="invisible col-start-1 row-start-1"
              aria-hidden="true"
            >
              Close
            </span>
            <span className="col-start-1 row-start-1">
              {open ? "Close" : "Menu"}
            </span>
          </span>
        </button>
        {/* Overlay panel. Absolute against the sticky header, so it drops
            below the bar without pushing anything; bg + blur keep it
            readable over content. */}
        <nav
          id="mobile-nav"
          aria-label="Main"
          className={`absolute inset-x-0 top-full sm:hidden border-b bg-background ${
            open ? "" : "hidden"
          }`}
        >
          <ul className="py-2">
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block px-6 py-3 text-base underline-offset-4 hover:underline ${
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
