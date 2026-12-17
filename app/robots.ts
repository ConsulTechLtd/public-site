import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Route handlers must opt into static rendering for `output: "export"`.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
