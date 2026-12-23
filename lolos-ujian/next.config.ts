import type { NextConfig } from "next";

const isExport = process.env.NEXT_EXPORT === 'true' || process.env.CAPACITOR === 'true';

const nextConfig: NextConfig = {
  ...(isExport
    ? {
        output: 'export',
        images: { unoptimized: true },
      }
    : {}),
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
