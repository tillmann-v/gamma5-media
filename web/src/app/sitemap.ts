import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";
import { client } from "@/sanity/client";
import { SITEMAP_POSTS_QUERY, SITEMAP_QUERY } from "@/sanity/queries";

// Built on every request. Cached for an hour, the sitemap kept listing cases that Sanity no longer
// had and missed every case published after the last deployment; crawlers read it too rarely to cache.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // useCdn: false, so a freshly published case is in the sitemap right away.
  const cases = await client.fetch(SITEMAP_QUERY, {}, { perspective: "published", useCdn: false });
  const posts = await client.fetch(SITEMAP_POSTS_QUERY, {}, { perspective: "published", useCdn: false });
  const published = cases.filter((item) => item.slug);
  const newest = published.map((item) => item._updatedAt).sort().at(-1);

  return [
    { url: siteUrl, lastModified: newest, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/work`, lastModified: newest, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/ai-visualisation`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
    ...published.map((item) => ({
      url: `${siteUrl}/work/${item.slug}`,
      lastModified: item._updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...posts
      .filter((item) => item.slug)
      .map((item) => ({
        url: `${siteUrl}/blog/${item.slug}`,
        lastModified: item._updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
  ];
}
