import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { getBlogPosts } from "@/lib/server/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/services/consulting`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/products/facilit8`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/products/assetpro`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/products/genie`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/solar`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/products/smeter`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/blog`, lastModified, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE.url}/careers`, lastModified, changeFrequency: "weekly", priority: 0.5 },
    { url: `${SITE.url}/contact`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/terms`, lastModified, changeFrequency: "yearly", priority: 0.2 },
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
