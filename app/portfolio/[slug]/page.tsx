import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPeriod, formatYearMonth } from "@/lib/format";
import { loadPortfolio, renderMarkdown } from "@/lib/content";

type CaseStudyParams = { slug: string };

export function generateStaticParams(): CaseStudyParams[] {
  return loadPortfolio().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = loadPortfolio().find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const project = loadPortfolio().find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article>
      <header>
        <p className="text-sm text-muted-foreground">
          <Link href="/portfolio" className="underline underline-offset-4">
            ← Portfolio
          </Link>
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          {project.title}
        </h1>
        <dl className="mt-4 grid gap-1 text-sm text-muted-foreground sm:grid-cols-2">
          <div className="flex gap-1">
            <dt className="font-medium text-foreground">Client:</dt>
            <dd>
              {project.clientUrl ? (
                <a
                  href={project.clientUrl}
                  className="underline underline-offset-4"
                >
                  {project.client}
                </a>
              ) : (
                project.client
              )}
            </dd>
          </div>
          <div className="flex gap-1">
            <dt className="font-medium text-foreground">Role:</dt>
            <dd>{project.role}</dd>
          </div>
          <div className="flex gap-1">
            <dt className="font-medium text-foreground">Period:</dt>
            <dd>
              {formatPeriod(project.start, project.end)}
              {project.end ? "" : ` (since ${formatYearMonth(project.start)})`}
            </dd>
          </div>
        </dl>
        {project.stack && project.stack.length > 0 && (
          <p className="mt-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Stack:</span>{" "}
            {project.stack.join(", ")}
          </p>
        )}
      </header>

      <div
        className="mt-8 max-w-prose [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-medium [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-1"
        // Trusted, author-controlled Markdown rendered at build time (ADR 0002).
        dangerouslySetInnerHTML={{ __html: renderMarkdown(project.body) }}
      />

      {project.links && project.links.length > 0 && (
        <footer className="mt-8">
          <h2 className="text-sm font-medium">Links</h2>
          <ul className="mt-2 flex flex-col gap-1 text-sm">
            {project.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  className="underline underline-offset-4"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      )}
    </article>
  );
}
