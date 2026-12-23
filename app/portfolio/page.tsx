import type { Metadata } from "next";
import Link from "next/link";
import { formatPeriod } from "@/lib/format";
import { loadPortfolio } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Case studies: software delivery, technical leadership, and " +
    "management engagements.",
};

export default function PortfolioPage() {
  const projects = loadPortfolio();
  return (
    <div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
        Portfolio
      </h1>
      <p className="mt-3 max-w-prose text-muted-foreground">
        Engagements across fintech, e-commerce, energy, healthtech, and
        logistics: delivery turnarounds, modernisation, and technical
        leadership.
      </p>
      <ul className="mt-8 grid gap-4">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/portfolio/${project.slug}`}
              className="group block rounded-lg border p-5 transition-colors hover:border-primary"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-lg font-bold tracking-tight text-primary group-hover:underline underline-offset-4">
                  {project.title}
                </h2>
                <span className="text-sm text-muted-foreground">
                  {formatPeriod(project.start, project.end)}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {project.role} · {project.client}
              </p>
              <p className="mt-2 text-sm leading-6">{project.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-surface px-2.5 py-0.5 text-xs text-muted-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
