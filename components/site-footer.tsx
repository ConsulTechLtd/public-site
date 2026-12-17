import Link from "next/link";
import { loadSite } from "@/lib/content";

export function SiteFooter() {
  const site = loadSite();
  return (
    <footer className="border-t text-sm">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium">{site.company.name}</p>
          <p>
            {site.company.registrationNumber} · Registered in England ·{" "}
            <Link href="/legal" className="underline underline-offset-4">
              Legal
            </Link>
          </p>
        </div>
        <ul className="flex gap-4">
          <li>
            <a
              href={site.socials.linkedin}
              className="underline underline-offset-4"
              rel="me"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={site.socials.github}
              className="underline underline-offset-4"
              rel="me"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href={`mailto:${site.contact.email}`}
              className="underline underline-offset-4"
            >
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
