import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
    // Pass CDN URLs through untouched — resilient when the optimizer can't reach out.
    unoptimized: true,
  },
};

export default nextConfig;
