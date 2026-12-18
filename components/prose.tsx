/**
 * Shared wrapper for author-controlled Markdown rendered at build time
 * (case studies, About bio, testimonial quotes). Keeps typography
 * consistent everywhere prose appears.
 */

const PROSE_CLASSES = [
  "max-w-prose",
  "[&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-primary",
  "[&_h3]:mt-6 [&_h3]:text-base [&_h3]:font-semibold",
  "[&_p]:mt-4 [&_p]:leading-7",
  "[&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:marker:text-accent",
  "[&_li]:mt-1.5 [&_li]:leading-7",
  "[&_strong]:font-semibold",
  "[&_a]:underline [&_a]:underline-offset-4",
].join(" ");

export function Prose({
  html,
  className = "",
}: {
  html: string;
  className?: string;
}) {
  return (
    <div
      className={`${PROSE_CLASSES} ${className}`}
      // Trusted, author-controlled Markdown rendered at build time (ADR 0002).
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
