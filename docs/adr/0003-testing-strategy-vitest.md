# 3. Testing strategy: Vitest, three layers

- **Date:** 2026-12-17
- **Status:** Accepted

## Context

Unit testing is a project priority, and the repository is public — the test
suite is part of the engineering signal we send to prospective clients. The
site is static, so most risk is not runtime behaviour but **data and content
errors** (a malformed case study, a broken link, an invalid date) and rendering
regressions.

## Decision

**Vitest** is the test runner, with three layers:

1. **Unit tests for pure logic** — Zod schemas (valid and invalid fixtures),
   content loaders (parsing, sorting, tag filtering, error messages), and
   helpers (slugs, date formatting). Fast, no DOM, the bulk of the suite.
2. **Content validity suite** — runs the real loaders against the real
   `content/` directory. Every committed content file is schema-checked in CI,
   so a typo'd frontmatter field fails the build before it can deploy.
3. **Component smoke tests** — React Testing Library + jsdom, applied
   selectively where components have behaviour (navigation, filtering), not to
   static markup.

Explicitly **out of scope for now**: end-to-end testing (Playwright). For a
static site the cost/benefit is poor; a post-deploy manual check plus the
content suite covers the realistic failure modes. This can be revisited.

CI runs, on every push and pull request: `tsc --noEmit`, ESLint, Vitest, and
`next build`. An aggregate `npm run check` script runs the first three locally
with one command.

## Consequences

- Content errors are caught mechanically, not by proofreading.
- The suite stays fast (seconds), so it is run often.
- Coverage measurement (v8 provider) is available if we want a metric, but no
  arbitrary coverage threshold is enforced — meaningful tests over percentages.
