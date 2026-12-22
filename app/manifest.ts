import type { MetadataRoute } from "next";

import { siteDescription, siteName } from "@/lib/seo";

/**
 * Web app manifest with the AZ icons. Colours mirror DESIGN.md (petrol primary, warm white
 * background) as hex, because the manifest cannot read CSS variables.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: "AZ",
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#F5F5F0",
    theme_color: "#134E5E",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
