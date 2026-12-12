import type { MetadataRoute } from "next";
import { getBlogPosts } from "./blog-content";
import { SITE_URL } from "./site";

/**
 * Served at /sitemap.xml. Includes the homepage and locally authored blog routes.
 *
 * lastModified resolves at build time, so redeploying refreshes it.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...getBlogPosts().map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
