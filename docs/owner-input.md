# Owner input guide

## Copy & style rules (owner, 2026-12-17)

These apply to all public-facing copy (content files, page text, metadata):

- **British English** throughout (optimise, organisation, behaviour...).
- **No em dashes (—) or en dashes (–) in public copy.** The owner considers
  them an AI-writing tell. Use commas, colons, full stops, parentheses, or
  restructure the sentence. (Code comments and internal docs are exempt;
  the rule is about what the public reads.)
- Sentence-case headings and taglines; avoid Title Case "shouting".
- **Oxford comma in all lists** (owner, 2026-12-23).
- **Prefer a semicolon over a colon** when a list follows the clause
  (owner, 2026-12-23). A colon is still fine where it introduces a single
  idea rather than a list.

## Everything you need to provide for the site lives in a fixed set of files,

documented here. Principles:

- **Nothing owner-specific is hardcoded in components.** All facts, copy and
  assets live in the files below.
- **Everything is validated.** Each file is schema-checked at build time and in
  CI (`npm run check`), so a malformed value fails loudly, naming the file and
  the field — never renders as a subtly wrong page.
- **Placeholders are gone.** All placeholder files were replaced with real
  content on 2026-12-17. Where a draft still needs owner input (e.g. metrics),
  the gap is marked with an `OWNER:` comment or TODO so it is easy to find.
- **Nothing here blocks Tasks 1–4** (test infrastructure, content layer,
  pages, CI/deploy). Only the branding and content-population tasks need it.

## File map

```
content/
  site.json          company facts, contact, socials, legal   -> you fill in
  brand.json         brand colours + font tokens              -> you fill in
  profile.md         your name/role/tagline + biography       -> you (or I draft from your CV)
  company.md         company narrative: tagline, quote, story  -> owner-supplied; principles + facts added 2026-12-26
  services.json      service descriptions                     -> drafted, you review
  portfolio/         one .md per case study                   -> 8 real; add more anytime
  testimonials/      one .md per testimonial                  -> 1 real; more coming
public/
  brand/
    logo.svg         primary logo (traced from owner JPEG)    -> done
    logo-dark.svg    optional variant for dark backgrounds
    headshot.jpg     optional professional headshot
docs/
  brand-guidelines.pdf   optional: full brand doc, if you have one
  owner-input.md         this file
```

## File specs

### `content/site.json`

Company facts and contact details. Fields:

| Field                        | Notes                                                                                                      |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `company.name`               | Legal trading name — confirm exact wording                                                                 |
| `company.registrationNumber` | Companies House number (e.g. `12345678`)                                                                   |
| `company.registeredOffice`   | Full registered office address                                                                             |
| `company.vatNumber`          | Optional; `null` if not VAT registered                                                                     |
| `location`                   | Company location, e.g. `"Manchester, United Kingdom"`                                                      |
| `contact.email`              | Enquiries address — must be a real, receiving mailbox                                                      |
| `contact.phone`              | Optional; `null` recommended (spam magnet on public sites)                                                 |
| `socials.linkedin`           | Your LinkedIn profile URL                                                                                  |
| `socials.github`             | GitHub profile or org URL                                                                                  |
| `socials.extra`              | Optional list of `{ "label", "url" }` — e.g. X/Twitter, blog                                               |
| `analytics.goatcounter`      | GoatCounter site code once the account exists; `null` (default) emits no tracking script and no legal note |
| `availability`               | Optional `{ "open": true, "label": "..." }` badge in the home hero; delete or set `null` to hide it        |

JSON has no comments — the `_comment` key at the top of each JSON file is for
notes to the reader and is ignored by the site.

### `content/brand.json`

Brand tokens, consumed by the Tailwind theme in Task 5.

- **Colours**: hex, 6-digit (`#RRGGBB`) or 3-digit (`#RGB`). Keys: `primary`
  (headings, dark UI), `accent` (links, CTAs), `background` (page), `surface`
  (cards/sections), `text`, `textMuted`.
- **Fonts**: set a family name, or `null` = the engineer chooses (self-hosted
  via `next/font`, zero extra network requests). If you have licensed font
  files, drop them in `public/fonts/` and mention it.
- Have a brand guidelines document? Drop the PDF at `docs/brand-guidelines.pdf`
  and the tokens will be extracted and applied from it.

### `content/profile.md`

Frontmatter holds your identity; the Markdown body is your biography, rendered
on the Meet the team page (`/about`). Rewritten 2026-12-23 as a personal,
first-person story from owner-supplied material. Since 2026-12-26 the body is
split on `##` headings into chapters, each opened with the same gold-bar
heading as the home page, so start a new chapter with `## Your heading`.

| Frontmatter field | Notes                                                                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`            | How you want to be displayed                                                                                                                                                                            |
| `role`            | e.g. `"Senior Software Engineer & Technical Leader"`                                                                                                                                                    |
| `location`        | e.g. `"Manchester, UK"`                                                                                                                                                                                 |
| `tagline`         | One sentence: what you do, and for whom                                                                                                                                                                 |
| `headshot`        | Optional path, e.g. `"/brand/headshot.jpg"`: drop the file in `public/brand/` and set the path here; the team page then renders it as a circular portrait. `null` for now (shoot pending)               |
| `certifications`  | Optional list of `{ name, issuer, year }`; rendered as chips on `/about`. Keep it short.                                                                                                                |
| `links`           | Optional list of `{ label, url }`: personal profiles (e.g. your own LinkedIn and GitHub), rendered muted under "Find me on" on `/about`. The company's socials live in `site.json`; these are personal. |

Send me the CV and I will draft the body from it; you approve and edit.

### `content/company.md`

The company narrative rendered on the home page. Frontmatter: `tagline` (the
hero promise line under the company name), `quote` (the founder pull quote),
`principles` (a list of `{ title, text }` cards under "How we work") and
`facts` (short chips above the company section, e.g. "UK registered limited
company"). The Markdown body carries the story (Roman consuls, curule chair,
founding) and the company prose; each `##` heading becomes a chapter on the
home page. Owner-supplied 2026-12-23, reshaped 2026-12-26 for scannability;
edit freely, both the build and CI schema-check it.

### `content/portfolio/<slug>.md`

One file per case study. **The filename is the URL**: `my-project.md` is
served at `/portfolio/my-project`, so use lowercase slug filenames
(`a-z`, `0-9`, hyphens only).

Frontmatter:

| Field       | Notes                                                   |
| ----------- | ------------------------------------------------------- |
| `title`     | Project title                                           |
| `summary`   | 1–2 sentences for the portfolio index                   |
| `client`    | Client name — or `"Confidential"` where an NDA applies  |
| `clientUrl` | Optional                                                |
| `role`      | Your role on the project                                |
| `start`     | `"YYYY-MM"` — **always quote dates in YAML**            |
| `end`       | `"YYYY-MM"`, or `null` while ongoing                    |
| `featured`  | `true` = also shown on the home page                    |
| `tags`      | At least one, e.g. `["typescript", "aws"]`              |
| `stack`     | Optional list of technologies                           |
| `links`     | Optional `{ label, url }` list — public repos, articles |

Body: Markdown. Suggested structure — `## Context`, `## Approach`,
`## Outcome` — with outcomes quantified wherever possible (latency, cost,
delivery time, revenue). Copy an existing case study as a starting template;
where metrics are missing, an `OWNER:` comment marks the spot.

### `content/testimonials/<slug>.md`

One file per testimonial. Frontmatter: `author`, `role`, `company`, optional
`companyUrl`, `date` (`"YYYY-MM"`, quoted), `featured`. **The body is the quote
itself** (Markdown allowed).

Only publish quotes with the author's permission, and check whether they want
their company name/logo shown. Filename convention: the person's name as a
slug, e.g. `jane-doe.md`.

### CV — not published

The CV is **not** committed to the repo (owner decision 2026-12-17: personal
data / security). `/about` invites clients and recruiters to email for a copy.
If you'd like the About-page bio reviewed against the CV, send the PDF in
chat and I'll transcribe from it — the file itself never enters the repo.

### `public/brand/`

- `logo.svg` — vector preferred (scales, tiny, crisp). PNG-only? Drop
  `logo.png` and say so; the site adapts.
- `logo-dark.svg` — optional, only if the logo differs on dark backgrounds.
- `headshot.jpg` — optional; roughly square crops best.

## Full checklist

### Needed before launch (Tasks 5–6)

- [x] CV: **not published** — kept out of the repo; `/about` offers it by
      email on request (decided 2026-12-17)
- [x] LinkedIn URL → `content/site.json`
- [x] GitHub URL (org: `github.com/ConsulTechLtd`) → `content/site.json`
- [x] Company registration number → `content/site.json`
- [x] Registered office address → `content/site.json`
- [x] Confirm legal company name wording → `content/site.json`
- [x] Contact email address → `content/site.json` (`contact@consultechltd.co.uk`;
      confirm the group receives mail before launch)
- [x] Logo → `public/brand/logo.svg` (traced from owner JPEG)
- [x] Brand colours (hex) → `content/brand.json`
- [x] Dark-theme palette → `content/brand.json` (`darkColors`, Task 7); both
      themes emit from this one file, so tuning is a single edit
- [x] Font preference → `content/brand.json` (Glacial Indifference / Montserrat)
- [ ] VAT registration: supply the number when the company VAT-registers ->
      `content/site.json` (`vatNumber`). Until then `/legal` renders
      "Not VAT registered", which is the correct public statement (owner
      2026-12-18: registration pending, accountant ready)
- [ ] Headshot (optional) → `public/brand/headshot.jpg` (new shoot pending;
      the team-page slot is built and renders the moment the path is set)
- [ ] Review services copy → `content/services.json`
- [x] Company narrative → `content/company.md` (owner-supplied 2026-12-23:
      consul origin story, SAS-vs-standing-armies positioning, values,
      registration/insurance facts, growth plans)
- [x] Personal story for the team page → `content/profile.md` (owner-supplied
      2026-12-23). Nav label is "Meet the team", URL stays `/about`
      (owner decision 2026-12-23)
- [x] Real case studies (8 drafted from CV/LinkedIn; metrics gaps marked) →
      `content/portfolio/`
- [x] Testimonials so far → `content/testimonials/` (owner consolidating more)
- [x] Analytics decision (owner, 2026-12-23): GoatCounter, privacy-friendly.
      Integration landed; owner created the account and supplied the code
      (`consul-tech-ltd`) the same day; script and legal note are live
- [ ] Email deliverability: DNS check 2026-12-23 found no SPF, no DKIM, no
      DMARC and a single MX pointing at `smtp.google.com` (Google's outbound
      server), so `contact@consultechltd.co.uk` cannot receive mail today.
      Fix steps supplied to owner; needs a Google Workspace (or other mail
      host) decision before the records can be written
- [ ] Brand guidelines PDF, if one exists → `docs/brand-guidelines.pdf`

### Needed at deploy time (Task 4)

- [x] GitHub repo **Settings → Pages → Source → GitHub Actions** (done
      2026-12-18)
- [x] DNS access for `consultechltd.co.uk` — records applied and verified
      2026-12-18 (4 GitHub A records, www CNAME, org TXT challenge)
- [x] Confirm the repo is public (it doubles as an engineering showcase)

### Explicitly deferred / optional

- Blog or articles — not in scope; the content model accommodates it later
- Multiple CV variants (e.g. leadership-focused vs development-focused)
- Phone number on the site (not recommended)
- OpenGraph image source — generated from the logo in Task 6
- Favicon — derived from the logo in Task 6

## Handing things over

Two options, both fine:

1. **Edit the files directly** — the GitHub web UI handles JSON and Markdown;
   drag-and-drop works for the CV and logo.
2. **Send raw material** — drop the CV/logo/colours anywhere (or paste them in
   chat) and I will commit them into the right files for you.

Either way, `npm run check` validates everything locally, and CI re-validates
on every push.
