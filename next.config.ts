import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One static page, no server features: export plain HTML/CSS/JS to `out/`.
  output: "export",
  // The default image optimizer needs a server. Images are pre-sized in /public instead.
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
