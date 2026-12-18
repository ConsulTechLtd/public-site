"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export type NavLink = { href: string; label: string };

/**
 * Main navigation. Client component so the mobile menu can toggle and the
 * active link can be marked with aria-current. Works with static export:
 * usePathname reads the runtime path, no server needed.
 */
export function NavMenu({ links }: { links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <button
        type="button"
        className="sm:hidden inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-medium hover:border-primary"
        aria-expanded={open}
        aria-controls="main-nav"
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
        {open ? "Close" : "Menu"}
      </button>
      <nav
        id="main-nav"
        aria-label="Main"
        className={`w-full sm:w-auto ${open ? "" : "hidden"} sm:block`}
      >
        <ul className="flex flex-col gap-1 pb-2 pt-3 sm:flex-row sm:items-center sm:gap-x-5 sm:pb-0 sm:pt-0">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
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
