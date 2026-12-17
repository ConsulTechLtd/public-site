import { marked } from "marked";

/**
 * Render trusted, author-controlled Markdown to HTML at build time.
 *
 * Content ships in our own repository (ADR 0002), so sanitisation is not
 * required; if content ever becomes user-submitted, sanitise here first.
 */
export function renderMarkdown(source: string): string {
  return marked.parse(source) as string;
}
