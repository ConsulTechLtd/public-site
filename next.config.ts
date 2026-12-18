import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages (ADR 0003). Note: cacheComponents and
  // partialPrefetching are unsupported with static export and must stay off.
  output: "export",
  // Emit /about/index.html instead of /about.html: GitHub Pages only serves
  // extensionless URLs from directories, so this keeps links clean (ADR 0001).
  trailingSlash: true,
  experimental: {
    agentFeedback: false,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
