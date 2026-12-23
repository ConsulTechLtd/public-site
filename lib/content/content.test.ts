import { describe, expect, it } from "vitest";
import {
  loadBrand,
  loadCompany,
  loadPortfolio,
  loadProfile,
  loadServices,
  loadSite,
  loadTestimonials,
} from "./load";

/**
 * Content validity suite (ADR 0003): runs the real loaders against the real
 * content directory, so every committed content file is schema-checked in
 * CI. A typo in any frontmatter field fails here before it can deploy.
 */
describe("committed content", () => {
  it("loads a valid site.json", () => {
    const site = loadSite();
    expect(site.company.name).not.toHaveLength(0);
    expect(site.contact.email).toContain("@");
    expect(site.socials.linkedin).toMatch(/^https:\/\//);
  });

  it("loads a valid brand.json", () => {
    const brand = loadBrand();
    expect(brand.colors.accent).toMatch(/^#/);
  });

  it("loads a valid services.json", () => {
    const services = loadServices();
    expect(services.length).toBeGreaterThanOrEqual(1);
    for (const service of services) {
      expect(service.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it("loads a valid profile.md", () => {
    const profile = loadProfile();
    expect(profile.name).not.toHaveLength(0);
    expect(profile.body.length).toBeGreaterThan(0);
    for (const link of profile.links ?? []) {
      expect(link.url).toMatch(/^https:\/\//);
    }
  });

  it("loads a valid company.md", () => {
    const company = loadCompany();
    expect(company.tagline.length).toBeGreaterThan(0);
    expect(company.quote.length).toBeGreaterThan(0);
    expect(company.body.length).toBeGreaterThan(0);
  });

  it("loads every portfolio case study, newest first", () => {
    const projects = loadPortfolio();
    expect(projects.length).toBeGreaterThanOrEqual(2);

    const starts = projects.map((project) => project.start);
    for (let i = 1; i < starts.length; i += 1) {
      expect(starts[i - 1] >= starts[i]).toBe(true);
    }

    for (const project of projects) {
      expect(project.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(project.title.length).toBeGreaterThan(0);
      expect(project.tags.length).toBeGreaterThanOrEqual(1);
      expect(project.body.length).toBeGreaterThan(0);
    }
  });

  it("loads every testimonial, most recent first", () => {
    const testimonials = loadTestimonials();
    // One real testimonial so far (owner is consolidating more). Raise this
    // back to 2+ as real quotes land.
    expect(testimonials.length).toBeGreaterThanOrEqual(1);

    const dates = testimonials.map((testimonial) => testimonial.date);
    for (let i = 1; i < dates.length; i += 1) {
      expect(dates[i - 1] >= dates[i]).toBe(true);
    }

    for (const testimonial of testimonials) {
      expect(testimonial.author.length).toBeGreaterThan(0);
      expect(testimonial.body.length).toBeGreaterThan(0);
    }
  });
});
