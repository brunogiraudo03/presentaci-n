import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [],
    unoptimized: false,
  },
  // Optimizaciones para producción
  compress: true,
};

export default nextConfig;
