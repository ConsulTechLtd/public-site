import type { Metadata } from "next";
import Link from "next/link";
import { formatPeriod } from "@/lib/format";
import { loadPortfolio } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Case studies: software delivery, technical leadership and " +
    "management engagements.",
};

export default function PortfolioPage() {
  const projects = loadPortfolio();
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Portfolio</h1>
      <ul className="mt-8 grid gap-4">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/portfolio/${project.slug}`}
              className="block rounded-lg border p-5 hover:border-foreground transition-colors"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-medium">{project.title}</h2>
                <span className="text-sm text-muted-foreground">
                  {formatPeriod(project.start, project.end)}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {project.role} · {project.client}
              </p>
              <p className="mt-2 text-sm">{project.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border px-2 py-0.5 text-xs text-muted-foreground"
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
