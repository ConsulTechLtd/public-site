import Link from "next/link";
import { loadSite } from "@/lib/content";
import { NavMenu, type NavLink } from "./nav-menu";
import { ThemeToggle } from "./theme-toggle";

const NAV_LINKS: readonly NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/about", label: "Meet the team" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const site = loadSite();
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-x-3">
        <Link href="/" className="flex items-center gap-2.5 rounded-sm">
          {/* Static SVG mark; next/image adds nothing for vector logos. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.svg" alt="" className="h-8 w-auto" />
          <span className="font-heading text-lg font-bold tracking-tight text-primary">
            {site.company.name}
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <NavMenu links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
