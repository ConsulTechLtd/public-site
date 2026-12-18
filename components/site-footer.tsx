import Link from "next/link";
import { loadSite } from "@/lib/content";

export function SiteFooter() {
  const site = loadSite();
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="text-sm">
          <p className="flex items-center gap-2.5">
            {/* Static SVG mark; gold on navy keeps strong contrast. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo.svg" alt="" className="h-6 w-auto" />
            <span className="font-heading text-base font-bold tracking-tight">
              {site.company.name}
            </span>
          </p>
          <p className="mt-3 text-white/70">
            {site.company.registrationNumber} · Registered in England ·{" "}
            <Link
              href="/legal"
              className="underline underline-offset-4 hover:text-white"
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
                className="text-white/80 underline underline-offset-4 hover:text-white"
                rel="me"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={site.socials.github}
                className="text-white/80 underline underline-offset-4 hover:text-white"
                rel="me"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                className="text-white/80 underline underline-offset-4 hover:text-white"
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
