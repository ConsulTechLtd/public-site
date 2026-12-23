import type { Metadata } from "next";
import { formatYearMonth } from "@/lib/format";
import { loadTestimonials, renderMarkdown } from "@/lib/content";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Recommendations from clients and managers.",
};

export default function TestimonialsPage() {
  const testimonials = loadTestimonials();
  return (
    <div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
        Testimonials
      </h1>
      <p className="mt-3 max-w-prose text-muted-foreground">
        Recommendations from clients and managers We&apos;ve worked with,
        published with their permission.
      </p>
      <ul
        className={`mt-8 grid gap-5 ${
          testimonials.length > 1 ? "sm:grid-cols-2" : ""
        }`}
      >
        {testimonials.map((testimonial) => (
          <li
            key={testimonial.slug}
            className="rounded-lg bg-surface p-6 sm:p-7"
          >
            <span
              aria-hidden="true"
              className="font-heading text-5xl leading-none text-accent"
            >
              {"\u201C"}
            </span>
            <blockquote className="mt-2 text-sm leading-7 [&_p]:mt-3">
              <div
                dangerouslySetInnerHTML={{
                  __html: renderMarkdown(testimonial.body),
                }}
              />
            </blockquote>
            <footer className="mt-5 text-sm text-muted-foreground">
              <p className="font-medium text-foreground">
                {testimonial.author}
              </p>
              <p>
                {testimonial.role}
                {testimonial.companyUrl ? (
                  <>
                    {" · "}
                    <a
                      href={testimonial.companyUrl}
                      className="underline underline-offset-4 hover:text-primary"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {testimonial.company}
                    </a>
                  </>
                ) : (
                  ` · ${testimonial.company}`
                )}
                {testimonial.date
                  ? ` · ${formatYearMonth(testimonial.date)}`
                  : ""}
              </p>
            </footer>
          </li>
        ))}
      </ul>
    </div>
  );
}
