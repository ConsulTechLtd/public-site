import { z } from "zod";

/**
 * Zod schemas for all site content (ADR 0002).
 *
 * Every content file is validated against these schemas at build time and in
 * the test suite, so malformed content fails loudly with the offending file
 * and field instead of rendering subtly wrong pages. Types are inferred from
 * the schemas — one source of truth.
 */

/** "YYYY-MM", e.g. "2025-03". Must be quoted in YAML to stay a string. */
const yearMonth = z
  .string()
  .regex(
    /^\d{4}-(0[1-9]|1[0-2])$/,
    'expected "YYYY-MM" as a quoted string, e.g. "2025-03"',
  );

/** Hex colour: "#RGB" or "#RRGGBB". */
const hexColour = z
  .string()
  .regex(
    /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/,
    'expected a hex colour, e.g. "#0F172A"',
  );

/** URL-safe slug: lowercase words separated by single hyphens. */
export const slugSchema = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    'expected a URL slug, e.g. "technical-leadership"',
  );

/** JSON has no comments, so templates carry an optional note. */
const comment = z.string().optional();

// ---------------------------------------------------------------------------
// content/site.json — company facts, contact details, social profiles
// ---------------------------------------------------------------------------

export const siteSchema = z.object({
  _comment: comment,
  company: z.object({
    name: z.string().min(1),
    registrationNumber: z
      .string()
      .regex(
        /^[A-Za-z0-9]{6,10}$/,
        'expected a Companies House number, e.g. "12345678"',
      ),
    registeredOffice: z.string().min(1),
    vatNumber: z.string().min(1).nullish(),
  }),
  location: z.string().min(1),
  contact: z.object({
    email: z.email(),
    phone: z.string().min(1).nullish(),
  }),
  socials: z.object({
    linkedin: z.url(),
    github: z.url(),
    extra: z
      .array(z.object({ label: z.string().min(1), url: z.url() }))
      .optional(),
  }),
  /** Privacy-friendly analytics. `goatcounter` is the site code from the
   * GoatCounter dashboard; while null (the default) no tracking script is
   * emitted and the legal page stays silent about analytics. */
  analytics: z
    .object({
      goatcounter: z.string().min(1).nullish(),
    })
    .optional(),
  /** Home-page availability badge. Set `open` false or remove the object
   * to change or hide it. */
  availability: z
    .object({
      open: z.boolean(),
      label: z.string().min(1),
    })
    .nullish(),
});

export type Site = z.infer<typeof siteSchema>;

// ---------------------------------------------------------------------------
// content/brand.json — brand tokens consumed by the Tailwind theme (Task 5,
// extended with the dark palette in Task 7)
// ---------------------------------------------------------------------------

/**
 * Shared semantic palette, emitted twice by the root layout: once for the
 * light theme and once for the dark theme. `contrast` is the surface role
 * (buttons, footer, skip link); `onContrast` is the text drawn on it, so
 * the pair inverts together in dark mode while `primary` stays the ink role.
 */
const paletteSchema = z.object({
  primary: hexColour,
  accent: hexColour,
  background: hexColour,
  surface: hexColour,
  text: hexColour,
  textMuted: hexColour,
  contrast: hexColour,
  onContrast: hexColour,
});

export const brandSchema = z.object({
  _comment: comment,
  colors: paletteSchema,
  darkColors: paletteSchema,
  fonts: z.object({
    /** Font family names, or null to use the engineer's choice. */
    heading: z.string().min(1).nullable(),
    body: z.string().min(1).nullable(),
  }),
});

export type Brand = z.infer<typeof brandSchema>;

// ---------------------------------------------------------------------------
// content/profile.md — personal details (frontmatter) + bio (Markdown body)
// ---------------------------------------------------------------------------

export const certificationSchema = z.object({
  name: z.string().min(1),
  issuer: z.string().min(1),
  /** Year awarded, e.g. 2018. */
  year: z.number().int().min(1950).max(2100),
});

export const profileLinkSchema = z.object({
  label: z.string().min(1),
  /** Absolute URL, e.g. a personal social profile. */
  url: z.url(),
});

export const profileFrontmatterSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  location: z.string().min(1),
  tagline: z.string().min(1),
  /** Path to a headshot image in /public, e.g. "/brand/headshot.jpg". */
  headshot: z.string().min(1).nullish(),
  /** Optional; rendered muted on /about. Owner guidance: keep this list short. */
  certifications: z.array(certificationSchema).optional(),
  /** Personal links (e.g. private socials), shown muted on /about. The
   * company-wide socials live in site.json; these are personal to the
   * profile owner and rendered at the end of the story. */
  links: z.array(profileLinkSchema).optional(),
});

export type ProfileFrontmatter = z.infer<typeof profileFrontmatterSchema>;

export type Profile = ProfileFrontmatter & {
  /** Markdown body of the file, rendered on the About page. */
  body: string;
};

// ---------------------------------------------------------------------------
// content/company.md — the company narrative (frontmatter + Markdown body)
// ---------------------------------------------------------------------------

export const companyFrontmatterSchema = z.object({
  _comment: comment,
  /** Promise line under the company name on the home page hero. */
  tagline: z.string().min(1),
  /** Founder pull quote, shown in the quote band on the home page. */
  quote: z.string().min(1),
  /** "How we work" cards on the home page: a bold lead-in and a sentence. */
  principles: z
    .array(
      z.object({
        title: z.string().min(1),
        text: z.string().min(1),
      }),
    )
    .min(1, "add at least one principle")
    .optional(),
  /** Short facts for the strip above the company section on the home page,
   * e.g. "UK registered limited company". Keep each to a few words. */
  facts: z.array(z.string().min(1)).optional(),
});

export type CompanyFrontmatter = z.infer<typeof companyFrontmatterSchema>;

export type Company = CompanyFrontmatter & {
  /** Markdown body: the story and company prose. Rendered on home; the
   * principles and facts render as cards and a strip from frontmatter. */
  body: string;
};

// ---------------------------------------------------------------------------
// content/services.json — consultancy offerings
// ---------------------------------------------------------------------------

export const serviceSchema = z.object({
  slug: slugSchema,
  title: z.string().min(1),
  summary: z.string().min(1),
});

export const servicesSchema = z.object({
  _comment: comment,
  services: z.array(serviceSchema).min(1, "add at least one service"),
});

export type Service = z.infer<typeof serviceSchema>;

// ---------------------------------------------------------------------------
// content/portfolio/<slug>.md — case studies
// ---------------------------------------------------------------------------

export const portfolioLinkSchema = z.object({
  label: z.string().min(1),
  url: z.url(),
});

export const portfolioFrontmatterSchema = z.object({
  title: z.string().min(1),
  /** One or two sentences shown on the portfolio index. */
  summary: z.string().min(1),
  /** Client name, or "Confidential" where an NDA applies. */
  client: z.string().min(1),
  clientUrl: z.url().nullish(),
  /** Your role on the project. */
  role: z.string().min(1),
  start: yearMonth,
  /** "YYYY-MM", or null while the project is ongoing. */
  end: yearMonth.nullish(),
  /** Show on the home page. */
  featured: z.boolean().default(false),
  tags: z.array(z.string().min(1)).min(1, "add at least one tag"),
  stack: z.array(z.string().min(1)).optional(),
  links: z.array(portfolioLinkSchema).optional(),
});

/** Frontmatter plus the slug derived from the filename (single source). */
export const portfolioDocumentSchema = portfolioFrontmatterSchema.extend({
  slug: slugSchema,
});

export type PortfolioProject = z.infer<typeof portfolioDocumentSchema> & {
  /** Markdown body: context → approach → outcome. */
  body: string;
};

// ---------------------------------------------------------------------------
// content/testimonials/<slug>.md — client/manager quotes
// ---------------------------------------------------------------------------

export const testimonialFrontmatterSchema = z.object({
  author: z.string().min(1),
  role: z.string().min(1),
  company: z.string().min(1),
  companyUrl: z.url().nullish(),
  featured: z.boolean().default(false),
});

export const testimonialDocumentSchema = testimonialFrontmatterSchema.extend({
  slug: slugSchema,
});

export type Testimonial = z.infer<typeof testimonialDocumentSchema> & {
  /** The quote itself (Markdown body). */
  body: string;
};
