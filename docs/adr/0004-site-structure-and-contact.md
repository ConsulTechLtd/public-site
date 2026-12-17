# 4. Site structure, information architecture, and contact

- **Date:** 2026-12-17
- **Status:** Accepted

## Context

The site's primary conversion goal: convince a prospective client that hiring
the owner for a software development, technical leadership, or management
contract is a good idea. Secondary goals: rank/search well, and demonstrate
engineering quality through the codebase itself. The site is fully static.

## Decision

Pages:

| Route               | Purpose                                                                      |
| ------------------- | ---------------------------------------------------------------------------- |
| `/`                 | Hero: owner + company summary, featured work, testimonial teaser, CTA        |
| `/portfolio`        | Index of case studies (tagged, sortable)                                     |
| `/portfolio/[slug]` | Case study: context → approach → outcome, stack, links                       |
| `/testimonials`     | Quote wall; entries added manually as files                                  |
| `/about`            | Deeper bio, skills, career timeline; CV available on request (not published) |
| `/services`         | What the consultancy offers (dev contracts, tech leadership, management)     |
| `/contact`          | Email + LinkedIn + GitHub                                                    |
| `/legal`            | Company registration number, registered office, copyright                    |
| `404`               | Custom not-found (GitHub Pages serves `404.html` automatically)              |

- The CV is **not published** (owner decision, 2026-12-17: security/personal
  data). `/about` invites prospective clients and recruiters to email for a
  copy. The CV itself lives outside the repo.
- **Contact mechanism: `mailto:` links plus social profiles.** No third-party
  form service: zero dependencies, no data processor, full control. Can be
  revisited if form UX proves important.
- SEO via Next.js file conventions: `app/sitemap.ts`, `app/robots.ts`,
  per-page `metadata`, OpenGraph. An OG image is generated once branding lands.
- Case-study routes use `generateStaticParams` so every project is prerendered
  at build time.

## Consequences

- `/legal` requires the company registration number and registered office from
  the owner (pending).
- Contact email address must exist (MX/DNS) before launch (pending).
- Portfolio case studies may need anonymisation if NDAs restrict client names
  (pending owner confirmation).
