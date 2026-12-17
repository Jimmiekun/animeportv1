import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Anchor Turbopack to this app folder even though a parent folder has its own lockfile.
    root: path.resolve(__dirname),
  },
  reactStrictMode: true,
  images: {
    // Source images are already optimized WebP; keep the on-demand optimizer light on modest machines.
    formats: ["image/webp"],
  },
};

export default nextConfig;
