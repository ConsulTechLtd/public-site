# 1. Static export to GitHub Pages

- **Date:** 2026-12-17
- **Status:** Accepted

## Context

The site is a public-facing marketing and portfolio site for a one-person
technical consultancy. It is fully content-driven: no authenticated users, no
server-side logic, no dynamic data at request time. It will be hosted on GitHub
Pages (the repository is already public at `ConsulTechLtd/public-site`) with
the custom domain `consultechltd.co.uk`. Hosting should be free, simple, and
reliable, and the deployment pipeline itself is part of what we showcase.

## Decision

Build with Next.js 16 (App Router) in **static export** mode
(`output: 'export'`), producing a fully static `out/` directory.

Deploy via **GitHub Actions** using the official Pages actions, modelled on the
`nextjs/deploy-github-pages` template:

- `actions/configure-pages` (its `base_path` output is passed to the build so
  the `github.io` preview URL also works)
- `actions/upload-pages-artifact` on `./out`
- `actions/deploy-pages`, triggered from `main` only, after CI is green

Supporting details:

- `public/CNAME` contains `consultechltd.co.uk`; GitHub Pages reads it from the
  deployed artifact.
- `public/.nojekyll` is included as cheap insurance (not strictly required for
  Actions-based deploys, but required if we ever switch to branch-based
  deploys, where Jekyll would skip the `_next/` asset directory).
- `cacheComponents` and `partialPrefetching` are **disabled**: the Next.js docs
  state they are not supported with static exports.
- Custom domain DNS: four `A` records (apex) plus a `CNAME` for `www`,
  pointing at GitHub Pages. Exact records documented in the deploy task.
- Next.js emits `404.html`, which GitHub Pages serves automatically as the
  site's error page.

## Consequences

- No server features are available (no API routes, ISR, server actions,
  middleware, image optimisation API). This is acceptable: nothing on the site
  needs them. `next/image` will use unoptimized mode or static assets.
- URL behaviour of extensionless routes on GitHub Pages will be verified
  empirically on first deploy; the fallback if needed is `trailingSlash: true`
  (directory-based output, which GitHub Pages definitely serves).
- CI must gate every build: typecheck, lint, tests, and `next build` run on
  every push and pull request; deployment consumes only green `main` builds.
- CI pins Node 22 LTS (matching the official template) even though local
  development runs a newer Node.
