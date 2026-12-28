import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // These case studies were taken down. Old links go to the Work page.
  async redirects() {
    return ["parqos", "mimar-tech", "this-site"].map((slug) => ({
      source: `/work/${slug}`,
      destination: "/work",
      permanent: false,
    }));
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
