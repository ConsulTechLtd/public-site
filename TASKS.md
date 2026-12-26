# Build tasks — Consul Tech Ltd public site

Decisions are recorded in [`docs/adr/`](docs/adr/). Status legend: `[ ]` todo ·
`[~]` in progress · `[x]` done.

## Task 0 — Decisions & project foundation

- [x] Ratify stack decisions with owner (content format, page set, contact
      method — 2026-12-17)
- [x] Record architecture decisions as ADRs 0001–0004
- [ ] Owner (optional): install GitHub CLI (`winget install GitHub.cli`) so
      tasks can be tracked as issues/PRs

## Task 1 — Test & tooling foundation ✅ (2026-12-17)

- [x] Add Vitest with config and scripts: `test`, `test:watch`, `typecheck`
- [x] Add aggregate `check` script (typecheck + lint + format:check + test)
- [x] Add Prettier; align with existing ESLint config
- [x] First tests green locally — 42 tests (content layer landed early, see
      Task 2)

**Acceptance:** `npm run check` passes; scripts are CI-ready.

## Task 2 — Content layer (functionality first) ✅ (2026-12-17)

- [x] Zod schemas + inferred types: `PortfolioProject`, `Testimonial`,
      `Profile`, `Service`, `Site`, `Brand`
- [x] Loader: `content/` → typed data (gray-matter parse, Zod validate,
      sort, tag filter); precise errors naming file + field
- [x] `marked` rendering for case-study bodies
- [x] Unit tests: valid/invalid fixtures, loader behaviour, helpers
- [x] Content validity suite: run real loaders against real `content/`
- [x] Placeholder content: 2 case studies, 2 testimonials, profile +
      site/brand/services templates (clearly marked until real data arrives)

**Acceptance:** build fails with a precise error on invalid content; all tests
green.

## Task 3 — Pages & routing ✅ (2026-12-17)

- [x] `next.config.ts`: `output: 'export'`; disable `cacheComponents` and
      `partialPrefetching` (unsupported with static export)
- [x] Root layout: header nav, footer, default metadata
- [x] Routes: `/`, `/portfolio`, `/portfolio/[slug]`
      (`generateStaticParams`), `/testimonials`, `/about`, `/services`,
      `/contact`, `/legal`, custom `not-found`
- [x] `public/CNAME` + `public/.nojekyll`
- [x] `app/sitemap.ts`, `app/robots.ts`, per-page metadata
- [x] Verify `next build` emits `out/` with every route prerendered — 14/14,
      plus `trailingSlash: true` so GitHub Pages serves clean extensionless
      URLs (`/about/` → `about/index.html`)

**Acceptance:** static export succeeds; all routes present in `out/`.

## Task 4 — CI & deployment

- [x] `ci.yml`: typecheck + lint + test + build on push/PR (Node 22)
- [x] `deploy.yml`: official Pages actions, `main` only, gated on CI green
- [x] Owner: repo Settings → Pages → Source → **GitHub Actions** (deploy
      workflow publishes; site live)
- [x] Owner: DNS records for `consultechltd.co.uk` applied 2026-12-18; zone
      verified clean (exactly 4 GitHub A records at `@`, `www` CNAME →
      `consultechltd.github.io`, no leftover redirect/parking records)
- [x] Live deploy verified 2026-12-18: org domain verification passed;
      HTTPS certificate issued (Let's Encrypt); apex 200 over TLS; http and
      www both 301 → `https://consultechltd.co.uk/` (Enforce HTTPS active);
      all routes + custom 404 + sitemap.xml + robots.txt verified over
      HTTPS; `github.io` preview still works

**Acceptance:** site live on the custom domain; `github.io` preview still works.

## Task 5 — UI & brand ✅ (2026-12-18)

- [x] Brand tokens (colours, fonts) → Tailwind theme; palette emitted from
      `content/brand.json` as CSS variables (owner-editable, no hardcoding)
- [x] Fonts self-hosted: Glacial Indifference (headings, OFL, vendored in
      `app/fonts/`) + Montserrat (body, `next/font/google`)
- [x] Logo integrated: header wordmark, navy footer, SVG favicon
      (`app/icon.svg`, traced mark; default favicon.ico removed)
- [x] Component polish: hero with gold accent rule, surface cards, quote
      wall with gold quote marks, navy footer, sticky header with mobile
      menu + `aria-current` active state
- [x] Shared `Prose` component for rendered Markdown typography
- [x] Responsive + accessibility pass: skip link, focus-visible rings
      (navy on light, gold on navy), semantic landmarks, contrast-checked
      palette (gold is decorative only, never small text on white)
- [x] Lighthouse: accessibility 100, best practices 100, SEO 100 on home
      and a case-study page, zero failures

**Acceptance:** brand applied; Lighthouse accessibility/best-practices clean.

## Task 6 — Content population & SEO polish

- [x] Real CV → drafted `/about` bio + all case studies from CV/LinkedIn
      (CV itself stays out of the repo; offered by email on request)
- [x] Real case studies: 8 drafted (ii ×2, Missguided, British Gas, Money
      Wellness, Chemist4U, CredAbility, Gousto); placeholders deleted.
      Metrics gaps marked `OWNER:` in-file for owner fill-in.
- [x] Real testimonial: Jonty Gibson (LinkedIn recommendation, owner
      approved); more pending from owner
- [x] IR35 positioning added (contact + services): Outside IR35 preferred,
      open to Inside where terms are right
- [x] Certifications surfaced subtly on `/about` (PSM I, Microsoft
      Management Excellence)
- [ ] Owner: review case-study drafts; add metrics where marked
- [ ] Owner: more testimonials as collected
- [x] OpenGraph image + final metadata sweep (brand-generated 1200×630 PNG
      from `logo.svg` at build time; `metadataBase` + OG/Twitter card
      metadata; 2026-12-18)
- [x] Lighthouse performance pass (mobile preset: score 100; FCP 0.8 s,
      LCP 0.8 s, TBT 20 ms, CLS 0, speed index 0.8 s — 2026-12-18)

**Acceptance:** no placeholder content remains; site is production-ready.

## Task 7 — Dark mode ✅ (2026-12-18)

- [x] Semantic palette split: `contrast` / `onContrast` tokens so buttons,
      footer and skip link invert together; `primary` stays the ink role
- [x] Dark palette owner-editable in `content/brand.json` (`darkColors`),
      schema-validated like the light one
- [x] System-preference auto theme (prefers-color-scheme CSS fallback,
      live) + saved-choice override; bootstrap script sets the attribute
      before first paint
- [x] Header toggle (sun/moon), accessible label, localStorage persistence
- [x] Visual verification: light + dark screenshots of home and a case study
      (2026-12-18; both themes on-brand, footers invert correctly, toggle
      persists across tabs)

**Acceptance:** both themes readable and on-brand; toggle persists; system
preference respected with no saved choice.

## Task 8 — Owner feedback round 1 (2026-12-23)

- [x] Desktop: gap between theme toggle and first nav link now matches the
      gap between nav links (owner: toggle sat too close to "Home")
- [x] Mobile: navbar menu replaced with a disclosure panel: compact Menu
      button on the single header row opens a full-width overlay panel
      below the header (48px tap rows, solid background, closes on link
      tap, outside tap and Escape; no navbar reflow). A native select was
      tried first but its hitbox only covered the label, and the two-row
      variant looked wrong (owner feedback). Desktop link row unchanged
- [x] Home page refocused on Consul Tech Ltd as a company: company-name hero
      with tagline, founder pull-quote band (consul/SAS positioning), "What we
      do" in company voice, company narrative from the new `content/company.md`
      (story, how we work, facts); selected work and testimonials kept
      (2026-12-23, owner-supplied copy)
- [x] `/about` relabelled "Meet the team" in the nav (URL unchanged per owner):
      personal first-person story from childhood to founding, off-the-clock
      interests with light British humour; certifications and CV-on-request
      kept (owner-supplied 2026-12-23)

## Task 9 — Owner feedback round 2: polish & growth features (2026-12-23)

- [x] JSON-LD structured data (`lib/seo.ts` + root layout): ProfessionalService
      (company), Person (founder, cross-linked via `@id`, personal links in
      `sameAs`) and WebSite entities; all facts from content files; unit tested
- [x] Availability badge in the home hero, driven by `site.availability` in
      `content/site.json` (owner-editable label and open/closed dot)
- [x] GoatCounter analytics integration (privacy-friendly: no cookies, no
      unique identifiers, no personal data, no consent banner needed): script
      and legal-page note emit only once `analytics.goatcounter` is set in
      `site.json`; owner supplied the code (`consul-tech-ltd`) 2026-12-23 and
      it is live
- [x] Headshot slot: team page renders `profile.headshot` as a circular
      portrait (`next/image`, unoptimized for static export); renders the
      moment the owner drops a file in `public/brand/` and sets the path
- [x] Email deliverability audit (DNS, 2026-12-23): SPF and DKIM (selector
      `google`) are present and resolving; DMARC is absent; the single MX
      points at `smtp.google.com` (Google's outbound submission server)
      instead of Google's inbound set (`aspmx.l.google.com` + alts), so
      inbound mail to `contact@` and `arminpudic@` bounces. MX replacement is
      the blocker; fix plan supplied to owner
- [x] Owner copy rules recorded: Oxford comma, semicolon before lists
      (`docs/owner-input.md`)
- [x] Repository cleanup and README (2026-12-23): removed unused Next.js
      boilerplate assets (`public/*.svg`), the unreferenced original logo
      JPEG (still in git history) and a stale `.gitkeep`; README rewritten
      (what/why, layout, dev commands, tests, AI usage, house style)

Backlog (owner, non-blocking): more testimonials; case-study `OWNER:` metrics;
VAT number when registered; headshot photo; intro video plan (owner to create
a Consul Tech Ltd YouTube channel, embed on the team page with transcript,
link the channel in the footer); blog tabled for now (owner 2026-12-23: too
much work); OG share image from the headshot once it exists.

## Task 10 — Digestibility pass: chapters, cards and imagery (2026-12-26)

Owner feedback: too much undigested text, especially on mobile; site needs
imagery. Agreed approach (owner 2026-12-26): break the wall of text into
chapters rather than cut copy; SVG/brand imagery over carousels (carousels
rejected as an accessibility and SEO hazard); dev-mode review before any
commit or push.

- [x] Home page restructured into chapters: gold-bar section headings,
      wider vertical rhythm, "How we work" as a 2×2 card grid and the
      company boilerplate as a facts strip (chips), both driven by new
      `principles` and `facts` frontmatter in `content/company.md`
      (schema-validated; owner-editable)
- [x] Company Markdown body split on `##` headings so each chapter renders
      separately instead of one long prose column
- [x] Hero imagery: the traced curule-chair logo mark enlarged inside a
      quiet gold medallion ring (owner: use the logo itself rather than
      new geometry); line-art service icons on the home and services
      cards (`components/illustrations.tsx`, currentColor, theme-native)
- [x] Home "More about how we work" link relabelled "Explore our services"
      now that "How we work" names a home-page section
- [x] Team page (/about) given the same chapter treatment: bio split on
      "##" headings into gold-bar chapters, credentials restyled as chips;
      section machinery shared with the home page (`components/sections.tsx`)
- [x] Owner tweak round 1 (2026-12-26): medallion ring removed (logo kept at
      size); facts chip "Manchester office address" -> "Manchester based"
- [x] Owner dev-mode review and tweak rounds (2026-12-26: logo kept at size,
      "Manchester based" chip, team-page chapters, name/role heading);
      committed and pushed after sign-off (eb8bab5), CI and Pages deploy green

## Awaiting owner input (not blocking Tasks 1–4)

Full format spec, examples and hand-over options:
[`docs/owner-input.md`](docs/owner-input.md). Placeholder files have been
replaced with real content (2026-12-17); remaining gaps are marked in-file
with `OWNER:` comments.

- [x] CV received (kept out of the repo — offered by email on request) +
      LinkedIn URL confirmed
- [x] Logo: JPEG supplied by owner; hand-checked SVG traced from it
      (`public/brand/logo.svg`, mark only, no pinstripes). Header/OG/favicon
      integration lands with Task 5.
- [x] Brand colours (navy/gold hex in `content/brand.json`) + font
      preference (Glacial Indifference / Montserrat, both OFL-licensed)
- [x] Company registration number + registered office (for `/legal`)
- [x] Contact email address: `contact@consultechltd.co.uk` Google group set
      up by owner (2026-12-17); confirm it receives mail before launch
- [x] DNS managed at Namecheap; owner applied the four GitHub records
      2026-12-18 (zone verified clean, org domain verified, cert issued)
- [x] Repo is public; Pages source is GitHub Actions (deploy workflow live)
- [x] NDA constraints: none (owner confirmed 2026-12-17); client and
      employer names may be published
