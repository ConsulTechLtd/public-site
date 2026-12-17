import { describe, expect, it } from "vitest";
import { formatPeriod, formatYearMonth } from "./format";

describe("formatYearMonth", () => {
  it("formats a valid month-year", () => {
    expect(formatYearMonth("2025-03")).toBe("March 2025");
    expect(formatYearMonth("2024-12")).toBe("December 2024");
    expect(formatYearMonth("2025-01")).toBe("January 2025");
  });

  it("renders nullish values as Present", () => {
    expect(formatYearMonth(null)).toBe("Present");
    expect(formatYearMonth(undefined)).toBe("Present");
  });

  it("passes through unrecognised values untouched", () => {
    expect(formatYearMonth("not-a-date")).toBe("not-a-date");
  });
});

describe("formatPeriod", () => {
  it("formats a completed range", () => {
    expect(formatPeriod("2025-01", "2025-06")).toBe(
      "January 2025 to June 2025",
    );
  });

  it("reads 'Since ...' for ongoing projects", () => {
    expect(formatPeriod("2025-01", null)).toBe("Since January 2025");
  });

  it("falls back to Present without a start", () => {
    expect(formatPeriod(null, null)).toBe("Present");
  });
});
