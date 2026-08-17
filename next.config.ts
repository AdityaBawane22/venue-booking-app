import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    minimumCacheTTL: 86400,
    deviceSizes: [640, 828, 1080],
    imageSizes: [96, 256],
  },
};

export default nextConfig;
