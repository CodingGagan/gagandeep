import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Run Turbopack loaders (PostCSS / Tailwind) in worker threads instead of
    // child processes. Hostinger's build sandbox blocks the loopback TCP
    // connections child processes need (ECONNREFUSED 127.0.0.1).
    // Note: Next.js ignores this on Node >= 24.13.1 and falls back to child
    // processes, so keep the Hostinger build on Node 22.x.
    turbopackPluginRuntimeStrategy: "workerThreads",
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
