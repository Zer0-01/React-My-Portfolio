import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Animates route changes through React's <ViewTransition>; browsers without support just navigate.
  experimental: { viewTransition: true },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "en.wikipedia.org",
      },
    ],
  },
};

export default nextConfig;
