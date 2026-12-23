import type { Metadata } from "next";
import Image from "next/image";
import { Prose } from "@/components/prose";
import { loadProfile, loadSite, renderMarkdown } from "@/lib/content";

export const metadata: Metadata = {
  title: "Meet the team",
  description:
    "The person behind Consul Tech Ltd: the story so far, and who I am outside the code.",
};

export default function AboutPage() {
  const profile = loadProfile();
  const site = loadSite();
  return (
    <div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
        Meet the team
      </h1>
      <p className="mt-1 text-muted-foreground">
        {profile.name} · {profile.role} · {profile.location}
      </p>
      <p className="mt-4 max-w-prose text-lg leading-8">{profile.tagline}</p>

      {/* Headshot slot: renders once the owner drops a photo into
          /public/brand and sets `headshot` in content/profile.md. */}
      {profile.headshot && (
        <div className="relative mt-8 h-28 w-28 sm:h-32 sm:w-32">
          <Image
            src={profile.headshot}
            alt={`Portrait of ${profile.name}`}
            fill
            sizes="(min-width: 640px) 8rem, 7rem"
            className="rounded-full object-cover"
          />
        </div>
      )}

      <Prose className="mt-8" html={renderMarkdown(profile.body)} />

      {profile.links && profile.links.length > 0 && (
        <section className="mt-12 max-w-prose">
          <h2 className="text-sm font-medium text-muted-foreground">
            Find me on
          </h2>
          <ul className="mt-2 flex flex-col gap-1 text-sm">
            {profile.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  rel="me"
                  className="underline underline-offset-4 hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {profile.certifications && profile.certifications.length > 0 && (
        <section className="mt-12 max-w-prose">
          <h2 className="text-sm font-medium text-muted-foreground">
            Certifications
          </h2>
          <ul className="mt-2 flex flex-col gap-1 text-sm text-muted-foreground">
            {profile.certifications.map((certification) => (
              <li key={`${certification.name}-${certification.year}`}>
                {certification.name}, {certification.issuer},{" "}
                {certification.year}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-12 max-w-prose rounded-lg border p-5">
        <h2 className="font-semibold">Curriculum Vitae</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          I&apos;m happy to share a copy of my CV, including the full project
          history and references, with prospective clients and recruiters. Just
          ask:
        </p>
        <a
          href={`mailto:${site.contact.email}?subject=${encodeURIComponent("CV request")}`}
          className="mt-4 inline-block rounded-md bg-contrast px-4 py-2 text-sm font-medium text-on-contrast transition-colors hover:bg-contrast/90"
        >
          Email me for my CV
        </a>
      </div>
    </div>
  );
}
