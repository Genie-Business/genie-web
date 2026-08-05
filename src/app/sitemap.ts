import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { getBlogPosts } from "@/lib/server/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/services/consulting`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/products/facilit8`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/products/assetpro`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/products/genie`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/solar`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/blog`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE.url}/careers`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${SITE.url}/contact`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const posts = await getBlogPosts();
  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...blogRoutes];
}
