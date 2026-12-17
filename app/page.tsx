import Link from "next/link";
import {
  getFeatured,
  loadPortfolio,
  loadProfile,
  loadServices,
  loadTestimonials,
} from "@/lib/content";

export default function HomePage() {
  const profile = loadProfile();
  const services = loadServices();
  const featured = getFeatured(loadPortfolio()).slice(0, 3);
  const quotes = getFeatured(loadTestimonials()).slice(0, 2);

  return (
    <div className="flex flex-col gap-14">
      <section aria-labelledby="intro">
        <h1
          id="intro"
          className="text-3xl sm:text-4xl font-semibold tracking-tight"
        >
          {profile.name}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">{profile.role}</p>
        <p className="mt-4 max-w-prose">{profile.tagline}</p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/contact"
            className="rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium"
          >
            Get in touch
          </Link>
          <Link
            href="/portfolio"
            className="rounded-md border px-4 py-2 text-sm font-medium"
          >
            See the work
          </Link>
        </div>
      </section>

      <section aria-labelledby="services">
        <h2 id="services" className="text-xl font-semibold tracking-tight">
          What I do
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug} className="rounded-lg border p-4">
              <h3 className="font-medium">{service.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {service.summary}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm">
          <Link href="/services" className="underline underline-offset-4">
            More about how I work →
          </Link>
        </p>
      </section>

      <section aria-labelledby="featured">
        <h2 id="featured" className="text-xl font-semibold tracking-tight">
          Selected work
        </h2>
        <ul className="mt-4 grid gap-4">
          {featured.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/portfolio/${project.slug}`}
                className="block rounded-lg border p-4 hover:border-foreground transition-colors"
              >
                <h3 className="font-medium">{project.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {project.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {quotes.length > 0 && (
        <section aria-labelledby="quotes">
          <h2 id="quotes" className="text-xl font-semibold tracking-tight">
            What clients say
          </h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {quotes.map((testimonial) => (
              <li key={testimonial.slug} className="rounded-lg border p-4">
                <blockquote className="text-sm">
                  “{testimonial.body.trim()}”
                </blockquote>
                <p className="mt-3 text-sm text-muted-foreground">
                  {testimonial.author}, {testimonial.role},{" "}
                  {testimonial.company}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
