import type { ReactNode } from "react";

/**
 * Hand-drawn line-art service icons, drawn in the codebase itself (owner
 * decision 2026-12-26: SVG line art over generated raster art, so the
 * illustrations stay kilobytes, crisp on every display and native to both
 * themes). Everything strokes with currentColor, so wrapping the element in
 * a text-* class themes it.
 */

const ICON_PROPS = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function CodeIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...ICON_PROPS} className={className}>
      <path d="m8 6-5 6 5 6" />
      <path d="m16 6 5 6-5 6" />
      <path d="m13.5 4-3 16" />
    </svg>
  );
}

function FlagIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...ICON_PROPS} className={className}>
      <path d="M5 21V3" />
      <path d="M5 4h11l-2.5 4L16 12H5" />
    </svg>
  );
}

function ClipboardIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...ICON_PROPS} className={className}>
      <rect x="5" y="4.5" width="14" height="17" rx="2" />
      <path d="M9 2.5h6v4H9z" />
      <path d="m9 14 2 2 4-4.5" />
    </svg>
  );
}

/** Fallback for services whose slug has no bespoke icon. */
function CompassIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...ICON_PROPS} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </svg>
  );
}

type IconComponent = (props: { className?: string }) => ReactNode;

const SERVICE_ICONS: Record<string, IconComponent> = {
  "software-development": CodeIcon,
  "technical-leadership": FlagIcon,
  "technical-management": ClipboardIcon,
};

/**
 * Service icon by slug, with a compass fallback so a renamed or newly added
 * service still gets a mark rather than a gap.
 */
export function ServiceIcon({
  slug,
  className = "h-6 w-6",
}: {
  slug: string;
  className?: string;
}) {
  const Icon = SERVICE_ICONS[slug] ?? CompassIcon;
  return <Icon className={className} />;
}
