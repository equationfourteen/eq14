import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: "export" removed - using default "server" output mode
  // which is required for Next.js app router error pages (not-found.tsx, error.tsx)
  poweredByHeader: false,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
