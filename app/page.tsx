import Link from "next/link";
import { Prose } from "@/components/prose";
import { formatPeriod } from "@/lib/format";
import {
  getFeatured,
  loadCompany,
  loadPortfolio,
  loadProfile,
  loadServices,
  loadSite,
  loadTestimonials,
  renderMarkdown,
} from "@/lib/content";

export default function HomePage() {
  const site = loadSite();
  const company = loadCompany();
  const profile = loadProfile();
  const services = loadServices();
  const featured = getFeatured(loadPortfolio()).slice(0, 3);
  const quotes = getFeatured(loadTestimonials()).slice(0, 2);

  return (
    <div className="flex flex-col gap-16">
      <section aria-labelledby="intro" className="pt-4 sm:pt-8">
        <div aria-hidden="true" className="h-1 w-14 rounded-full bg-accent" />
        <h1
          id="intro"
          className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-primary text-balance"
        >
          {site.company.name}
        </h1>
        <p className="mt-4 max-w-prose text-lg leading-8">{company.tagline}</p>
        {site.availability && (
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${
                site.availability.open ? "bg-accent" : "bg-muted-foreground/60"
              }`}
            />
            {site.availability.label}
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="rounded-md bg-contrast px-5 py-2.5 text-sm font-medium text-on-contrast transition-colors hover:bg-contrast/90"
          >
            Get in touch
          </Link>
          <Link
            href="/portfolio"
            className="rounded-md border px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
          >
            See the work
          </Link>
        </div>
      </section>

      {/* Founder's pull quote: the company voice with a human signature. */}
      <section aria-label="From our founder">
        <figure className="rounded-lg bg-surface p-5 sm:p-6">
          <span
            aria-hidden="true"
            className="font-heading text-4xl leading-none text-accent"
          >
            {"“"}
          </span>
          <blockquote className="mt-1 max-w-prose text-lg leading-8">
            {company.quote}
          </blockquote>
          <figcaption className="mt-4 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{profile.name}</span>,{" "}
            {profile.role}
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="services">
        <h2
          id="services"
          className="text-2xl font-bold tracking-tight text-primary"
        >
          What we do
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug} className="rounded-lg bg-surface p-5">
              <h3 className="font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {service.summary}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">
          <Link
            href="/services"
            className="underline underline-offset-4 hover:text-primary"
          >
            More about how we work →
          </Link>
        </p>
      </section>

      {/* Company narrative (content/company.md): story, how we work, facts. */}
      <section aria-label="Company story">
        <Prose
          className="[&_h2:first-of-type]:mt-0"
          html={renderMarkdown(company.body)}
        />
      </section>

      <section aria-labelledby="featured">
        <h2
          id="featured"
          className="text-2xl font-bold tracking-tight text-primary"
        >
          Selected work
        </h2>
        <ul className="mt-5 grid gap-4">
          {featured.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/portfolio/${project.slug}`}
                className="group block rounded-lg border p-5 transition-colors hover:border-primary"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold tracking-tight text-primary group-hover:underline underline-offset-4">
                    {project.title}
                  </h3>
                  <span className="text-sm text-muted-foreground">
                    {formatPeriod(project.start, project.end)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {project.client}
                </p>
                <p className="mt-2 text-sm leading-6">{project.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">
          <Link
            href="/portfolio"
            className="underline underline-offset-4 hover:text-primary"
          >
            All case studies →
          </Link>
        </p>
      </section>

      {quotes.length > 0 && (
        <section aria-labelledby="quotes">
          <h2
            id="quotes"
            className="text-2xl font-bold tracking-tight text-primary"
          >
            What clients say
          </h2>
          <ul
            className={`mt-5 grid gap-4 ${
              quotes.length > 1 ? "sm:grid-cols-2" : ""
            }`}
          >
            {quotes.map((testimonial) => (
              <li
                key={testimonial.slug}
                className="rounded-lg bg-surface p-5 sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="font-heading text-4xl leading-none text-accent"
                >
                  {"“"}
                </span>
                <Prose
                  className="[&_p:first-of-type]:mt-1"
                  html={renderMarkdown(testimonial.body)}
                />
                <p className="mt-4 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {testimonial.author}
                  </span>
                  , {testimonial.role}, {testimonial.company}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
