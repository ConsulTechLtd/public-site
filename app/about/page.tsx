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

      <div className="mt-10 rounded-lg border p-5">
        <h2 className="font-medium">Curriculum Vitae</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Full employment history and achievements.
        </p>
        <a
          href="/cv.pdf"
          className="mt-3 inline-block rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium"
          download
        >
          Download CV (PDF)
        </a>
        <p className="mt-3 text-xs text-muted-foreground">
          Company: {site.company.name} · {site.location}
        </p>
      </div>
    </div>
  );
}
