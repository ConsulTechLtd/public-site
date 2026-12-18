import { describe, expect, it } from "vitest";
import {
  brandSchema,
  portfolioDocumentSchema,
  profileFrontmatterSchema,
  servicesSchema,
  siteSchema,
  testimonialDocumentSchema,
} from "./schemas";

const validSite = {
  company: {
    name: "Example Ltd",
    registrationNumber: "12345678",
    registeredOffice: "1 Example Street, Manchester, M1 1AA",
  },
  location: "Manchester, United Kingdom",
  contact: { email: "hello@example.com" },
  socials: {
    linkedin: "https://www.linkedin.com/in/example",
    github: "https://github.com/example",
  },
};

const validPortfolio = {
  slug: "example-project",
  title: "Example project",
  summary: "A short summary.",
  client: "Example Client Ltd",
  role: "Lead Software Engineer",
  start: "2025-01",
  tags: ["typescript"],
};

const validTestimonial = {
  slug: "example-quote",
  author: "Jane Doe",
  role: "CTO",
  company: "Example Client Ltd",
  date: "2025-07",
};

function issuePaths(result: {
  success: boolean;
  error?: { issues: { path: PropertyKey[] }[] };
}) {
  return (result.error?.issues ?? []).map((issue) => issue.path.join("."));
}

describe("siteSchema", () => {
  it("accepts a valid site file", () => {
    expect(siteSchema.safeParse(validSite).success).toBe(true);
  });

  it("rejects an invalid email, naming the field", () => {
    const result = siteSchema.safeParse({
      ...validSite,
      contact: { email: "not-an-email" },
    });
    expect(result.success).toBe(false);
    expect(issuePaths(result)).toContain("contact.email");
  });

  it("rejects a malformed company registration number", () => {
    const result = siteSchema.safeParse({
      ...validSite,
      company: { ...validSite.company, registrationNumber: "12" },
    });
    expect(result.success).toBe(false);
    expect(issuePaths(result)).toContain("company.registrationNumber");
  });

  it("rejects a missing linkedin url", () => {
    const result = siteSchema.safeParse({
      ...validSite,
      socials: { github: "https://github.com/example" },
    });
    expect(result.success).toBe(false);
  });
});

describe("brandSchema", () => {
  const validBrand = {
    colors: {
      primary: "#0F172A",
      accent: "#2563EB",
      background: "#FFFFFF",
      surface: "#F1F5F9",
      text: "#0F172A",
      textMuted: "#64748B",
      contrast: "#0F172A",
      onContrast: "#FFFFFF",
    },
    darkColors: {
      primary: "#D8DEF2",
      accent: "#AF904D",
      background: "#0B1026",
      surface: "#151B3D",
      text: "#E7EAF6",
      textMuted: "#A6ADCC",
      contrast: "#E7EAF6",
      onContrast: "#050D3E",
    },
    fonts: { heading: null, body: null },
  };

  it("accepts a valid brand file", () => {
    expect(brandSchema.safeParse(validBrand).success).toBe(true);
  });

  it("requires the dark palette", () => {
    const rest = { ...validBrand };
    delete (rest as { darkColors?: unknown }).darkColors;
    expect(brandSchema.safeParse(rest).success).toBe(false);
  });

  it("accepts 3-digit hex colours", () => {
    const result = brandSchema.safeParse({
      ...validBrand,
      colors: { ...validBrand.colors, accent: "#fff" },
    });
    expect(result.success).toBe(true);
  });

  it("rejects non-hex colours, naming the field", () => {
    const result = brandSchema.safeParse({
      ...validBrand,
      colors: { ...validBrand.colors, accent: "blue" },
    });
    expect(result.success).toBe(false);
    expect(issuePaths(result)).toContain("colors.accent");
  });

  it("rejects hex without the hash", () => {
    const result = brandSchema.safeParse({
      ...validBrand,
      colors: { ...validBrand.colors, primary: "0F172A" },
    });
    expect(result.success).toBe(false);
  });
});

describe("portfolioDocumentSchema", () => {
  it("accepts a valid document and defaults featured to false", () => {
    const result = portfolioDocumentSchema.safeParse(validPortfolio);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.featured).toBe(false);
    }
  });

  it("rejects a missing title, naming the field", () => {
    const result = portfolioDocumentSchema.safeParse({
      ...validPortfolio,
      title: undefined,
    });
    expect(result.success).toBe(false);
    expect(issuePaths(result)).toContain("title");
  });

  it("rejects months outside 01-12 and single-digit months", () => {
    for (const start of ["2025-13", "2025-3", "2025", "March"]) {
      const result = portfolioDocumentSchema.safeParse({
        ...validPortfolio,
        start,
      });
      expect(result.success).toBe(false);
      expect(issuePaths(result)).toContain("start");
    }
  });

  it("rejects a Date object for start (unquoted YAML date)", () => {
    const result = portfolioDocumentSchema.safeParse({
      ...validPortfolio,
      start: new Date("2025-01-15"),
    });
    expect(result.success).toBe(false);
  });

  it("rejects an empty tag list", () => {
    const result = portfolioDocumentSchema.safeParse({
      ...validPortfolio,
      tags: [],
    });
    expect(result.success).toBe(false);
    expect(issuePaths(result)).toContain("tags");
  });

  it("rejects a malformed link url", () => {
    const result = portfolioDocumentSchema.safeParse({
      ...validPortfolio,
      links: [{ label: "Repo", url: "not-a-url" }],
    });
    expect(result.success).toBe(false);
    expect(issuePaths(result)).toContain("links.0.url");
  });

  it("accepts null for an ongoing project's end date", () => {
    const result = portfolioDocumentSchema.safeParse({
      ...validPortfolio,
      end: null,
    });
    expect(result.success).toBe(true);
  });
});

describe("testimonialDocumentSchema", () => {
  it("accepts a valid document", () => {
    expect(testimonialDocumentSchema.safeParse(validTestimonial).success).toBe(
      true,
    );
  });

  it("rejects a missing author, naming the field", () => {
    const result = testimonialDocumentSchema.safeParse({
      ...validTestimonial,
      author: undefined,
    });
    expect(result.success).toBe(false);
    expect(issuePaths(result)).toContain("author");
  });

  it("rejects an invalid date", () => {
    const result = testimonialDocumentSchema.safeParse({
      ...validTestimonial,
      date: "July 2025",
    });
    expect(result.success).toBe(false);
    expect(issuePaths(result)).toContain("date");
  });
});

describe("profileFrontmatterSchema", () => {
  const validProfile = {
    name: "First Last",
    role: "Engineer",
    location: "Manchester, UK",
    tagline: "Doing the thing.",
  };

  it("accepts a valid profile", () => {
    expect(profileFrontmatterSchema.safeParse(validProfile).success).toBe(true);
  });

  it("accepts a null headshot", () => {
    const result = profileFrontmatterSchema.safeParse({
      ...validProfile,
      headshot: null,
    });
    expect(result.success).toBe(true);
  });

  it("accepts an optional certifications list", () => {
    const result = profileFrontmatterSchema.safeParse({
      ...validProfile,
      certifications: [
        {
          name: "Professional Scrum Master I",
          issuer: "Scrum.org",
          year: 2018,
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("rejects a certification missing its issuer", () => {
    const result = profileFrontmatterSchema.safeParse({
      ...validProfile,
      certifications: [{ name: "PSM I", year: 2018 }],
    });
    expect(result.success).toBe(false);
    expect(issuePaths(result)).toContain("certifications.0.issuer");
  });

  it("rejects a missing tagline", () => {
    const result = profileFrontmatterSchema.safeParse({
      ...validProfile,
      tagline: undefined,
    });
    expect(result.success).toBe(false);
    expect(issuePaths(result)).toContain("tagline");
  });
});

describe("servicesSchema", () => {
  it("accepts a valid services file", () => {
    const result = servicesSchema.safeParse({
      services: [{ slug: "technical-leadership", title: "T", summary: "S" }],
    });
    expect(result.success).toBe(true);
  });

  it("rejects an empty services list", () => {
    const result = servicesSchema.safeParse({ services: [] });
    expect(result.success).toBe(false);
  });

  it("rejects non-slug slugs", () => {
    const result = servicesSchema.safeParse({
      services: [{ slug: "My Service!", title: "T", summary: "S" }],
    });
    expect(result.success).toBe(false);
    expect(issuePaths(result)).toContain("services.0.slug");
  });
});
