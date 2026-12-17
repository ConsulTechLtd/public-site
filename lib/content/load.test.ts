import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import {
  ContentValidationError,
  loadPortfolio,
  loadTestimonials,
  slugFromFilename,
} from "./load";

const tempDirs: string[] = [];

/** Create a throwaway directory populated with fixture content files. */
function fixtureDir(files: Record<string, string>): string {
  const dir = mkdtempSync(path.join(tmpdir(), "content-test-"));
  tempDirs.push(dir);
  for (const [name, content] of Object.entries(files)) {
    writeFileSync(path.join(dir, name), content);
  }
  return dir;
}

afterAll(() => {
  for (const dir of tempDirs) {
    rmSync(dir, { recursive: true, force: true });
  }
});

const validProject = `---
title: "Valid project"
summary: "A summary."
client: "Example Client"
role: "Engineer"
start: "2025-01"
tags: ["typescript"]
---

Context body.
`;

describe("slugFromFilename", () => {
  it("strips the .md extension", () => {
    expect(slugFromFilename("my-project.md")).toBe("my-project");
  });
});

describe("loadPortfolio", () => {
  it("loads projects, newest first, with slug and body", () => {
    const dir = fixtureDir({
      "older-project.md": validProject.replace("2025-01", "2024-01"),
      "newer-project.md": validProject,
    });

    const projects = loadPortfolio(dir);

    expect(projects.map((p) => p.slug)).toEqual([
      "newer-project",
      "older-project",
    ]);
    expect(projects[0].body).toBe("Context body.");
    expect(projects[0].featured).toBe(false);
  });

  it("throws a ContentValidationError naming the file and field", () => {
    const dir = fixtureDir({
      "broken-project.md": validProject.replace('title: "Valid project"', ""),
    });

    expect(() => loadPortfolio(dir)).toThrow(ContentValidationError);
    expect(() => loadPortfolio(dir)).toThrow(/broken-project\.md/);
    expect(() => loadPortfolio(dir)).toThrow(/title/);
  });

  it("rejects filenames that are not URL slugs", () => {
    const dir = fixtureDir({ "My Project.md": validProject });

    expect(() => loadPortfolio(dir)).toThrow(/filename/i);
  });

  it("rejects malformed YAML frontmatter", () => {
    const dir = fixtureDir({
      "malformed.md": "---\nfoo: [unclosed\n---\nBody.\n",
    });

    expect(() => loadPortfolio(dir)).toThrow(ContentValidationError);
    expect(() => loadPortfolio(dir)).toThrow(/frontmatter/i);
  });

  it("reports every issue in a file, not just the first", () => {
    const dir = fixtureDir({
      "several-issues.md": `---
summary: ""
client: ""
start: "nope"
---
`,
    });

    try {
      loadPortfolio(dir);
      expect.unreachable("expected loadPortfolio to throw");
    } catch (error) {
      expect(error).toBeInstanceOf(ContentValidationError);
      const issues = (error as ContentValidationError).issues;
      const fields = issues.map((issue) => issue.split(":")[0]);
      expect(fields).toEqual(
        expect.arrayContaining([
          "title",
          "summary",
          "client",
          "role",
          "start",
          "tags",
        ]),
      );
    }
  });
});

describe("loadTestimonials", () => {
  it("loads testimonials, most recent first", () => {
    const dir = fixtureDir({
      "older-quote.md": `---
author: "Older Person"
role: "Manager"
company: "Example Ltd"
date: "2024-05"
---

Quote.
`,
      "newer-quote.md": `---
author: "Newer Person"
role: "CTO"
company: "Example Ltd"
date: "2025-09"
---

Quote.
`,
    });

    const testimonials = loadTestimonials(dir);

    expect(testimonials.map((t) => t.slug)).toEqual([
      "newer-quote",
      "older-quote",
    ]);
    expect(testimonials[0].body).toBe("Quote.");
  });
});
