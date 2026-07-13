import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Food & people photography is served from Unsplash's CDN.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
    // Pass the CDN URLs straight through — no server-side optimization step,
    // which keeps the demo resilient when the image optimizer can't reach out.
    unoptimized: true,
  },
};

export default nextConfig;
