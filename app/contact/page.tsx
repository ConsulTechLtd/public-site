import type { Metadata } from "next";
import { loadSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about contract roles or consultancy work.",
};

export default function ContactPage() {
  const site = loadSite();
  const extra = site.socials.extra ?? [];
  return (
    <div className="max-w-prose">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
        Contact
      </h1>
      <p className="mt-4">
        Available for contract roles and short engagements in software
        development, technical leadership, and technical management. Outside
        IR35 is our preference but we&apos;re also open to Inside IR35 contracts
        where the terms are right. The fastest way to reach us:
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        <li>
          <a
            href={`mailto:${site.contact.email}`}
            className="inline-block rounded-md bg-contrast px-4 py-2 text-sm font-medium text-on-contrast transition-colors hover:bg-contrast/90"
          >
            {site.contact.email}
          </a>
        </li>
        <li>
          <a
            href={site.socials.linkedin}
            className="underline underline-offset-4 hover:text-primary"
            rel="me"
          >
            Company LinkedIn profile
          </a>
        </li>
        <li>
          <a
            href={site.socials.github}
            className="underline underline-offset-4 hover:text-primary"
            rel="me"
          >
            Company GitHub
          </a>
        </li>
        {extra.map((link) => (
          <li key={link.url}>
            <a
              href={link.url}
              className="underline underline-offset-4 hover:text-primary"
              rel="me"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted-foreground">
        Based in {site.location}. Typical response time: within two working
        days.
      </p>
    </div>
  );
}
