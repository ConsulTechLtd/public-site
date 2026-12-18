import type { Metadata } from "next";
import { loadProfile, loadSite, renderMarkdown } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Background, experience and approach.",
};

export default function AboutPage() {
  const profile = loadProfile();
  const site = loadSite();
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
      <p className="mt-1 text-muted-foreground">
        {profile.role} · {profile.location}
      </p>

      <div
        className="mt-8 max-w-prose [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-medium [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-1"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(profile.body) }}
      />

      {profile.certifications && profile.certifications.length > 0 && (
        <section className="mt-10 max-w-prose">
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

      <div className="mt-10 rounded-lg border p-5">
        <h2 className="font-medium">Curriculum Vitae</h2>
        <p className="mt-1 max-w-prose text-sm text-muted-foreground">
          I&apos;m happy to share a copy of my CV, including the full project
          history and references, with prospective clients and recruiters. Just
          ask:
        </p>
        <a
          href={`mailto:${site.contact.email}?subject=${encodeURIComponent("CV request")}`}
          className="mt-3 inline-block rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium"
        >
          Email me for my CV
        </a>
      </div>
    </div>
  );
}
