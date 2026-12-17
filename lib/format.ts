/**
 * Presentation helpers shared across pages.
 */

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

/**
 * Format a content "YYYY-MM" string (see schemas) as e.g. "March 2025".
 * Accepts nullish input for ongoing/endless periods.
 */
export function formatYearMonth(value: string | null | undefined): string {
  if (!value) return "Present";
  const [year, month] = value.split("-");
  const name = MONTHS[Number(month) - 1];
  return name ? `${name} ${year}` : value;
}

/**
 * Human-readable engagement period for case studies. Deliberately dash-free
 * (owner style rule: no em/en dashes in public copy).
 */
export function formatPeriod(
  start: string | null | undefined,
  end: string | null | undefined,
): string {
  if (!start) return "Present";
  if (!end) return `Since ${formatYearMonth(start)}`;
  return `${formatYearMonth(start)} to ${formatYearMonth(end)}`;
}
