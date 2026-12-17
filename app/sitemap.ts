import type { MetadataRoute } from "next";
import { loadPortfolio } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

// Route handlers must opt into static rendering for `output: "export"`.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/portfolio",
    "/testimonials",
    "/about",
    "/contact",
    "/legal",
  ].map((route) => ({
    // trailingSlash: true — canonical URLs end in "/" (next.config.ts).
    url: `${SITE_URL}${route ? `${route}/` : ""}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const caseStudies = loadPortfolio().map((project) => ({
    url: `${SITE_URL}/portfolio/${project.slug}/`,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...caseStudies];
}
