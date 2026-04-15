import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";
import { allServices } from "@/content/services";
import { solutions } from "@/content/solutions";
import { getAllBlogPosts } from "@/lib/blog-data";
import { projects } from "@/content/projects";

/**
 * Sitemap signals: omit lastModified for URLs without a real editorial timestamp so
 * deploys do not mark every static/service/solution/project URL as "just changed".
 * Blog posts keep publication-date lastmod.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const blogPosts = await getAllBlogPosts();

  const staticConfigs: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"];
  }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.95, changeFrequency: "weekly" },
    { path: "/blog", priority: 0.88, changeFrequency: "weekly" },
    { path: "/solutions", priority: 0.82, changeFrequency: "monthly" },
    { path: "/about", priority: 0.78, changeFrequency: "monthly" },
    { path: "/projects", priority: 0.78, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.78, changeFrequency: "monthly" },
    { path: "/search", priority: 0.55, changeFrequency: "monthly" },
  ];

  const entries: MetadataRoute.Sitemap = staticConfigs.map(({ path, priority, changeFrequency }) => ({
    url: `${base}${path}`,
    changeFrequency,
    priority,
  }));

  allServices.forEach((s) => {
    entries.push({
      url: `${base}/services/${s.slug}`,
      changeFrequency: "monthly",
      priority: 0.78,
    });
  });

  solutions.forEach((sol) => {
    entries.push({
      url: `${base}/solutions/${sol.slug}`,
      changeFrequency: "monthly",
      priority: 0.72,
    });
  });

  blogPosts.forEach((p) => {
    entries.push({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(`${p.date}T12:00:00.000Z`),
      changeFrequency: "monthly",
      priority: 0.72,
    });
  });

  projects.forEach((p) => {
    entries.push({
      url: `${base}/projects/${p.slug}`,
      changeFrequency: "monthly",
      priority: 0.68,
    });
  });

  return entries;
}
