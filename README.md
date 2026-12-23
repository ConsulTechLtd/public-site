# Consul Tech Ltd public website

The public website for [Consul Tech Ltd](https://consultechltd.co.uk), a Manchester-based technical consultancy. The codebase is part of the showcase: clients and recruiters are invited to read it, so it is written to be read.

## What this is

A static marketing site: company narrative, services, case studies, testimonials, a team page and a contact route. No CMS and no server. Every fact and every sentence lives in `content/` as Markdown or JSON, is schema-validated with Zod, and is rendered at build time into plain HTML.

## Stack and why

- **Next.js (App Router) with static export** (`output: "export"`): the whole site prerenders to `out/` at build time. GitHub Pages then serves it with zero server to patch, run or pay for, and a static page is about as fast and as secure as a website gets.
- **TypeScript throughout**, with a strict typecheck in CI.
- **Tailwind CSS v4** for styling, driven by brand tokens in `content/brand.json` (light and dark palettes) and emitted as CSS variables, so the owner can tune the brand without touching components.
- **Content as validated files**: `content/` holds site facts, brand tokens, services, the company narrative, the founder profile, case studies and testimonials. A typo in any frontmatter field fails the build, naming the file and the field, rather than shipping a silently wrong page. `docs/owner-input.md` is the plain-English guide to every file.
- **Self-hosted fonts** (Glacial Indifference for headings, Montserrat for body, both OFL) via `next/font`, with zero third-party font requests.
- **Dark mode** as a system-preference default with a saved-choice toggle and no flash of the wrong theme.
- **Privacy-friendly analytics** (GoatCounter: no cookies, no unique identifiers) and JSON-LD structured data describing the company and its founder.
- **Deployed to GitHub Pages** through the official GitHub Actions, gated on CI, on a custom domain over HTTPS.

## Repository layout

| Path                  | What lives there                                                         |
| --------------------- | ------------------------------------------------------------------------ |
| `app/`                | Routes, root layout, generated share images, sitemap and robots          |
| `components/`         | Header, footer, mobile nav, theme toggle, prose wrapper                  |
| `content/`            | All owner-facing content: Markdown and JSON, schema-validated            |
| `lib/`                | Content loaders, Zod schemas, markdown rendering, SEO graph, theme logic |
| `docs/adr/`           | Architecture decision records: the why behind the stack                  |
| `docs/owner-input.md` | Owner-facing guide to every content file                                 |
| `.github/workflows/`  | CI gate and Pages deploy workflow                                        |

## Development

Requires Node 22.

```sh
npm install         # install dependencies
npm run dev         # local dev server with hot reload
npm run build       # static export into out/
npx serve out       # serve the exported site locally
npm run check       # typecheck + lint + format check + tests (the CI gate)
npm run test        # Vitest suite only
npm run test:watch  # Vitest in watch mode
```

## Tests

Vitest. The important one is the content validity suite: it runs the real loaders against the real `content/` directory, so every committed content file is schema-checked in CI before it can deploy. Unit tests cover the content loaders, theme resolution, formatting helpers and the SEO entity graph. CI runs `npm run check` on every push and pull request, and the Pages deploy workflow waits for CI to pass on the same commit before publishing.

## AI usage

This site was built with AI assistance (an OpenCode coding agent, configured in `opencode.jsonc`). The division of labour: the owner supplies every fact, every strategic decision and the copy he wants to stand behind; the agent writes the code, drafts and validates, and records the reasoning in `docs/adr/`. All public copy is owner-approved. The repository is deliberately public because the build itself is part of the service proposition.

## House style

British English, sentence-case headings, Oxford commas, and no em or en dashes in public copy. The gold accent is decorative only and never carries small text on light backgrounds.
