import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // output: "export" removed - using default "server" output mode
  // which is required for Next.js app router error pages (not-found.tsx, error.tsx)
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    // Dependencies are installed in the workspace root (../node_modules).
    root: path.resolve(process.cwd(), ".."),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
