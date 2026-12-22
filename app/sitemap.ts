import type { MetadataRoute } from "next";

import { navLinks } from "@/data/navigation";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectPages = projects.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...navLinks.map((link) => ({
      url: `${siteUrl}${link.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...projectPages,
  ];
}
