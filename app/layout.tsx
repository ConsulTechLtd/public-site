import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { loadSite } from "@/lib/content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const site = loadSite();

export const metadata: Metadata = {
  title: {
    default: `${site.company.name} — ${site.location}`,
    template: `%s | ${site.company.name}`,
  },
  description:
    "Independent technical consultancy: software development, technical " +
    "leadership and technical management, based in Manchester, UK.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SiteHeader />
        <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-10">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
