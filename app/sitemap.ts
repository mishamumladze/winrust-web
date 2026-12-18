import type { MetadataRoute } from "next";
import { features } from "@/content/features";
import { getGitHubSnapshot } from "@/lib/github";
import { site } from "@/lib/site";

export const revalidate = 1800;

function url(path: string) {
  return new URL(path, site.url).toString();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const snapshot = await getGitHubSnapshot();
  const now = new Date();
  const latestDate = snapshot.latestRelease ? new Date(snapshot.latestRelease.publishedAt) : now;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: url("/"), lastModified: latestDate, changeFrequency: "daily", priority: 1 },
    { url: url("/features"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...features.map((feature) => ({
      url: url(`/features/${feature.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: url("/performance"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/download"), lastModified: latestDate, changeFrequency: "daily", priority: 0.9 },
    { url: url("/changelog"), lastModified: latestDate, changeFrequency: "daily", priority: 0.8 },
    { url: url("/contributors"), lastModified: now, changeFrequency: "weekly", priority: 0.6 },
  ];

  const releaseRoutes: MetadataRoute.Sitemap = snapshot.releases.map((release) => ({
    url: url(`/changelog/${release.tag}`),
    lastModified: new Date(release.publishedAt),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...releaseRoutes];
}
