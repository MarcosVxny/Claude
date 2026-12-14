import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export â†’ Netlify (fully static site, no server runtime needed)
  output: "export",
  images: {
    // We use plain <img> tags, so the Image Optimizer is not required.
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;

