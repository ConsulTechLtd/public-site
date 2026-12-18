import Link from "next/link";
import { loadSite } from "@/lib/content";

export function SiteFooter() {
  const site = loadSite();
  return (
    // contrast/on-contrast invert together in dark mode, so the footer stays
    // a solid block against the page in both themes.
    <footer className="bg-contrast text-on-contrast">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="text-sm">
          <p className="flex items-center gap-2.5">
            {/* Static SVG mark; decorative, so it carries no contrast duty. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo.svg" alt="" className="h-6 w-auto" />
            <span className="font-heading text-base font-bold tracking-tight">
              {site.company.name}
            </span>
          </p>
          <p className="mt-3 text-on-contrast/70">
            {site.company.registrationNumber} · Registered in England ·{" "}
            <Link
              href="/legal"
              className="underline underline-offset-4 hover:text-on-contrast"
            >
              Legal
            </Link>
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex gap-5 text-sm">
            <li>
              <a
                href={site.socials.linkedin}
                className="text-on-contrast/80 underline underline-offset-4 hover:text-on-contrast"
                rel="me"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={site.socials.github}
                className="text-on-contrast/80 underline underline-offset-4 hover:text-on-contrast"
                rel="me"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                className="text-on-contrast/80 underline underline-offset-4 hover:text-on-contrast"
              >
                Email
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
