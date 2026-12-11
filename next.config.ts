import type { NextConfig } from "next";

const isVercel = process.env.VERCEL === "1";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  ...(isVercel
    ? {}
    : {
        experimental: {
          turbopackPluginRuntimeStrategy: "workerThreads",
        },
      }),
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
