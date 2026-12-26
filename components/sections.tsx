import type { ReactNode } from "react";
import { renderMarkdown } from "@/lib/content";

/**
 * Shared chapter machinery for long-form pages (home, about). The owner
 * feedback of 2026-12-26 was that undigested walls of text are hard to
 * scan; the answer is to split a Markdown body on "##" headings and render
 * each chapter separately, opened by the same gold-bar heading.
 */

/** Split a Markdown body on "##" headings into chapters. Text before the
 * first heading comes back with an empty heading and renders as a
 * chapter-less intro. */
export function splitSections(body: string) {
  const parts = body.split(/^## /m);
  const sections: { heading: string; html: string }[] = [];
  parts.forEach((part, index) => {
    if (index === 0) {
      // Everything before the first heading: intro prose, no heading.
      if (part.trim().length > 0) {
        sections.push({ heading: "", html: renderMarkdown(part) });
      }
      return;
    }
    if (part.trim().length === 0) return;
    const newline = part.indexOf("\n");
    sections.push({
      heading: (newline === -1 ? part : part.slice(0, newline)).trim(),
      html: renderMarkdown(newline === -1 ? "" : part.slice(newline + 1)),
    });
  });
  return sections;
}

/** Anchor id for a chapter heading, e.g. "Off the clock". */
export function sectionId(heading: string) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

/** Section heading with the small gold bar, so every chapter of a page
 * opens with the same visual cue. */
export function SectionHeading({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <>
      <div aria-hidden="true" className="h-1 w-10 rounded-full bg-accent" />
      <h2
        id={id}
        className="mt-4 text-2xl font-bold tracking-tight text-primary"
      >
        {children}
      </h2>
    </>
  );
}
