import type { NextConfig } from "next";
import { indexingAllowed } from "./src/lib/indexing";

const nextConfig: NextConfig = {
  // Hide the dev-only "N" badge; errors still show when they happen.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  // Until ALLOW_INDEXING is on, every response (pages, images, files) tells crawlers not to index it.
  async headers() {
    if (indexingAllowed()) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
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
