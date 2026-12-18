import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { loadBrand, loadSite } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Body face: Montserrat (OFL, self-hosted at build time by next/font).
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

// Heading face: Glacial Indifference (OFL). Files vendored from
// @fontsource/glacial-indifference; license in app/fonts/glacial-indifference/.
const glacialIndifference = localFont({
  src: [
    {
      path: "./fonts/glacial-indifference/glacial-indifference-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/glacial-indifference/glacial-indifference-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-glacial",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const site = loadSite();
const brand = loadBrand();

const DESCRIPTION =
  "Independent technical consultancy: software development, technical " +
  "leadership and technical management, based in Manchester, UK.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.company.name}, ${site.location}`,
    template: `%s | ${site.company.name}`,
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: site.company.name,
    locale: "en_GB",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Palette comes from content/brand.json (owner-editable) and is consumed
  // by the Tailwind theme in globals.css.
  const brandVariables = {
    "--brand-primary": brand.colors.primary,
    "--brand-accent": brand.colors.accent,
    "--brand-background": brand.colors.background,
    "--brand-surface": brand.colors.surface,
    "--brand-text": brand.colors.text,
    "--brand-text-muted": brand.colors.textMuted,
  } as CSSProperties;

  return (
    <html
      lang="en-GB"
      className={`${montserrat.variable} ${glacialIndifference.variable} h-full antialiased`}
      style={brandVariables}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main
          id="main"
          tabIndex={-1}
          className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14"
        >
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
