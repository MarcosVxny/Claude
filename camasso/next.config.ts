import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site estático (hospedagem simples, sem servidor Node)
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
