import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import {
  brandSchema,
  companyFrontmatterSchema,
  portfolioDocumentSchema,
  profileFrontmatterSchema,
  servicesSchema,
  siteSchema,
  slugSchema,
  testimonialDocumentSchema,
  type Brand,
  type Company,
  type PortfolioProject,
  type Profile,
  type Service,
  type Site,
  type Testimonial,
} from "./schemas";

/**
 * Raised when a content file is missing, unparsable, or fails schema
 * validation. The message names the file and every offending field, so a
 * broken content file fails the build (and CI) with an actionable error.
 */
export class ContentValidationError extends Error {
  readonly file: string;
  readonly issues: string[];

  constructor(file: string, issues: string[]) {
    super(
      `Invalid content in ${file}:\n` +
        issues.map((issue) => `  - ${issue}`).join("\n"),
    );
    this.name = "ContentValidationError";
    this.file = file;
    this.issues = issues;
  }
}

/** Absolute path of the content directory (project root at build/test time). */
function contentRoot(): string {
  return path.join(process.cwd(), "content");
}

function parseJson(file: string): unknown {
  let raw: string;
  try {
    raw = readFileSync(file, "utf8");
  } catch (error) {
    throw new ContentValidationError(file, [
      `could not be read: ${errorMessage(error)}`,
    ]);
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    throw new ContentValidationError(file, [
      `not valid JSON: ${errorMessage(error)}`,
    ]);
  }
}

function parseFrontmatter(file: string): {
  data: Record<string, unknown>;
  body: string;
} {
  let raw: string;
  try {
    raw = readFileSync(file, "utf8");
  } catch (error) {
    throw new ContentValidationError(file, [
      `could not be read: ${errorMessage(error)}`,
    ]);
  }
  try {
    // The empty options object deliberately bypasses gray-matter's content
    // cache: a *failed* parse is cached keyed by file content, so parsing the
    // same malformed file twice in one process would silently return empty
    // data the second time instead of throwing. Passing options makes
    // parsing deterministic — the "malformed YAML" tests cover this.
    const parsed = matter(raw, {});
    return { data: asRecord(parsed.data), body: parsed.content.trim() };
  } catch (error) {
    throw new ContentValidationError(file, [
      `invalid YAML frontmatter: ${errorMessage(error)}`,
    ]);
  }
}

/**
 * Coerce parsed frontmatter to a record. Non-mapping frontmatter (a bare
 * scalar or list) becomes `{}`, so schema validation reports the missing
 * fields instead of failing obscurely downstream.
 */
function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function validate<S extends z.ZodType>(
  schema: S,
  data: unknown,
  file: string,
): z.output<S> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new ContentValidationError(
      file,
      result.error.issues.map(
        (issue) =>
          `${issue.path.map(String).join(".") || "(root)"}: ${issue.message}`,
      ),
    );
  }
  return result.data;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/** Slug for a content file: its filename without the .md extension. */
export function slugFromFilename(filename: string): string {
  return filename.replace(/\.md$/, "");
}

function markdownFilesIn(dir: string): string[] {
  return readdirSync(dir)
    .filter((entry) => entry.endsWith(".md"))
    .sort();
}

function validateSlug(filename: string, file: string): string {
  const slug = slugFromFilename(filename);
  if (!slugSchema.safeParse(slug).success) {
    throw new ContentValidationError(file, [
      `filename "${filename}" must be a URL slug (lowercase letters, numbers and hyphens), e.g. "my-project.md"`,
    ]);
  }
  return slug;
}

// ---------------------------------------------------------------------------
// Loaders
// ---------------------------------------------------------------------------

/** Company facts, contact details and social profiles (site.json). */
export function loadSite(): Site {
  const file = path.join(contentRoot(), "site.json");
  return validate(siteSchema, parseJson(file), file);
}

/** Brand tokens (brand.json). */
export function loadBrand(): Brand {
  const file = path.join(contentRoot(), "brand.json");
  return validate(brandSchema, parseJson(file), file);
}

/** Consultancy offerings (services.json). */
export function loadServices(): Service[] {
  const file = path.join(contentRoot(), "services.json");
  const data = validate(servicesSchema, parseJson(file), file);
  return data.services;
}

/** Company narrative (company.md): tagline, founder quote, body. */
export function loadCompany(): Company {
  const file = path.join(contentRoot(), "company.md");
  const { data, body } = parseFrontmatter(file);
  const frontmatter = validate(companyFrontmatterSchema, data, file);
  return { ...frontmatter, body };
}

/** Personal details and biography (profile.md). */
export function loadProfile(): Profile {
  const file = path.join(contentRoot(), "profile.md");
  const { data, body } = parseFrontmatter(file);
  const frontmatter = validate(profileFrontmatterSchema, data, file);
  return { ...frontmatter, body };
}

/** All portfolio case studies, newest first (by start date, then title). */
export function loadPortfolio(
  dir = path.join(contentRoot(), "portfolio"),
): PortfolioProject[] {
  return markdownFilesIn(dir)
    .map((filename) => {
      const file = path.join(dir, filename);
      const { data, body } = parseFrontmatter(file);
      const slug = validateSlug(filename, file);
      const frontmatter = validate(
        portfolioDocumentSchema,
        { ...data, slug },
        file,
      );
      return { ...frontmatter, body };
    })
    .sort(
      (a, b) =>
        b.start.localeCompare(a.start) || a.title.localeCompare(b.title),
    );
}

/** All testimonials, most recent first (by date, then author). */
export function loadTestimonials(
  dir = path.join(contentRoot(), "testimonials"),
): Testimonial[] {
  return markdownFilesIn(dir)
    .map((filename) => {
      const file = path.join(dir, filename);
      const { data, body } = parseFrontmatter(file);
      const slug = validateSlug(filename, file);
      const frontmatter = validate(
        testimonialDocumentSchema,
        { ...data, slug },
        file,
      );
      return { ...frontmatter, body };
    })
    .sort(
      (a, b) =>
        b.date.localeCompare(a.date) || a.author.localeCompare(b.author),
    );
}

// ---------------------------------------------------------------------------
// Query helpers
// ---------------------------------------------------------------------------

/** Items flagged `featured: true`, in their existing order. */
export function getFeatured<T extends { featured: boolean }>(
  items: readonly T[],
): T[] {
  return items.filter((item) => item.featured);
}

/** Projects carrying the given tag. */
export function filterByTag(
  projects: readonly PortfolioProject[],
  tag: string,
): PortfolioProject[] {
  return projects.filter((project) => project.tags.includes(tag));
}

/** All distinct tags across projects, alphabetically. */
export function allTags(projects: readonly PortfolioProject[]): string[] {
  return [...new Set(projects.flatMap((project) => project.tags))].sort();
}
