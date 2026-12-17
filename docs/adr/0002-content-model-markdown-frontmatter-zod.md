# 2. Content model: Markdown + frontmatter, validated with Zod

- **Date:** 2026-12-17
- **Status:** Accepted

## Context

The site's content — portfolio case studies, testimonials, bio/company copy,
services — must not be CMS-managed (overkill for a solo site) but also must not
live inline inside components (hard to edit, hard to review, mixes content with
code). The owner adds content manually: a new case study or testimonial should
be "drop in a file", with no code changes.

The public repository is itself a showcase of engineering quality, so the
content pipeline should be typed, validated, and tested like any other code.

## Alternatives considered

- **Pure JSON** — fully typed and simple to parse, but unpleasant for long-form
  case-study prose (escaping, no formatting).
- **Native MDX (`@next/mdx`)** — first-party and renders to React, but has no
  frontmatter support; metadata lives in JS `export const` blocks, which makes
  generating index pages (list + sort + filter all projects) awkward without a
  manually maintained registry.
- **Headless CMS** — unnecessary infrastructure and a third party for content
  that changes a few times a year.

## Decision

All content lives in `content/` as **Markdown files with YAML frontmatter**:

```
content/
  portfolio/<slug>.md      # case studies: metadata in frontmatter, prose in body
  testimonials/<slug>.md   # quote in body, attribution in frontmatter
  profile.md               # bio / company summary
```

- Frontmatter is parsed with **gray-matter** and validated against **Zod
  schemas** in `lib/content/schemas.ts`. Types are inferred from the schemas —
  one source of truth.
- A loader in `lib/content/` reads the directory, parses, validates, and
  returns sorted/filtered typed data. Loaders are pure functions over injected
  file contents where practical, so they are trivially unit-testable.
- Case-study bodies are rendered to HTML at build time with **marked**. The
  content is author-controlled and trusted (it ships in our own repository), so
  `dangerouslySetInnerHTML` is acceptable; if content ever becomes
  user-submitted, sanitisation becomes mandatory.
- **Invalid content fails the build**, with an error naming the offending file
  and field. The same validation runs in the test suite (see ADR 0003), so
  content errors surface as test failures too.

## Consequences

- Adding content is a single new file; no code or registry edits.
- New runtime dependencies: `gray-matter`, `marked`, `zod` (all small and
  stable).
- Schema changes are compile-time checked everywhere content is consumed.
- Content files are reviewable in pull requests like any other change.
