import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { loadBrand, loadProfile, loadSite } from "@/lib/content";
import { buildStructuredData } from "@/lib/seo";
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
const profile = loadProfile();

// Entity graph for search engines: company + founder + site, cross-linked.
const STRUCTURED_DATA = JSON.stringify(buildStructuredData(site, profile));

const DESCRIPTION =
  "Independent technical consultancy: software development, technical " +
  "leadership, and technical management, based in Manchester, UK.";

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

// Palette comes from content/brand.json (owner-editable) and is consumed by
// the Tailwind theme in globals.css. It is emitted as a <style> block rather
// than an inline style on <html> so the dark-theme rules outspecify the light
// ones by selector: `html:root…` (0,1,1) beats the bare `:root…` fallbacks in
// globals.css, and `html:root[data-theme="dark"]` / the prefers-color-scheme
// block (0,2,1) beat the light one. No !important, no cascade-order roulette.
function themeVariables(
  colors: ReturnType<typeof loadBrand>["colors"],
  ringContrast: string,
): string {
  return (
    `--brand-primary:${colors.primary};` +
    `--brand-accent:${colors.accent};` +
    `--brand-background:${colors.background};` +
    `--brand-surface:${colors.surface};` +
    `--brand-text:${colors.text};` +
    `--brand-text-muted:${colors.textMuted};` +
    `--brand-contrast:${colors.contrast};` +
    `--brand-on-contrast:${colors.onContrast};` +
    `--brand-ring-contrast:${ringContrast};`
  );
}

const darkVariables = themeVariables(
  brand.darkColors,
  brand.darkColors.onContrast,
);

const THEME_CSS =
  `html:root{${themeVariables(brand.colors, brand.colors.accent)}}` +
  `html:root[data-theme="dark"]{${darkVariables}}` +
  // No saved choice: follow the system preference, live. The attribute is
  // left unset in that case, which is also what the no-JS path relies on.
  `@media (prefers-color-scheme: dark){html:root:not([data-theme]){${darkVariables}}}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${montserrat.variable} ${glacialIndifference.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* Applies a saved theme choice before first paint. Mirrors
            resolveTheme in lib/theme.ts; kept inline so it runs during parse. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{var t=localStorage.getItem("ct-theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();',
          }}
        />
        <style dangerouslySetInnerHTML={{ __html: THEME_CSS }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-contrast focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-on-contrast"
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
        {/* Privacy-friendly analytics (GoatCounter: no cookies, no unique
            identifiers, no personal data). Emitted only once the owner has
            created the account and set the site code in site.json. */}
        {site.analytics?.goatcounter && (
          <script
            async
            src="https://gc.zgo.at/count.js"
            data-goatcounter={`https://${site.analytics.goatcounter}.goatcounter.com/count`}
          />
        )}
      </body>
    </html>
  );
}
