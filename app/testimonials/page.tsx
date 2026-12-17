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
      <h1 className="text-3xl font-semibold tracking-tight">Testimonials</h1>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {testimonials.map((testimonial) => (
          <li key={testimonial.slug} className="rounded-lg border p-5">
            <blockquote className="text-sm [&_p]:mt-2">
              <div
                dangerouslySetInnerHTML={{
                  __html: renderMarkdown(testimonial.body),
                }}
              />
            </blockquote>
            <footer className="mt-4 text-sm text-muted-foreground">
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
                      className="underline underline-offset-4"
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
