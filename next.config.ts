import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages are still pre-rendered at build time. The quote form's API route (src/app/api/quote)
  // runs as a Vercel serverless function, so this is no longer a plain `output: "export"` site.
  // Images are pre-sized in /public, so the image optimizer is not used.
  images: { unoptimized: true },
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
