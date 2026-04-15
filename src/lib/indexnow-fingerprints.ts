import { createHash } from "crypto";
import { allServices } from "@/content/services";
import { projects } from "@/content/projects";
import { solutions } from "@/content/solutions";
import { getAllBlogPosts } from "@/lib/blog-data";
import type { BlogPost } from "@/lib/types";

function fp(data: unknown): string {
  return createHash("sha256").update(JSON.stringify(data)).digest("hex");
}

export function fingerprintServicesHub(): string {
  return fp(
    allServices.map((s) => [s.slug, s.titleFa, s.summaryFa, s.categoryKey, s.bodyFa.length]),
  );
}

export function fingerprintServiceDetail(slug: string): string | null {
  const s = allServices.find((x) => x.slug === slug);
  if (!s) return null;
  return fp([s.slug, s.titleFa, s.summaryFa, s.bodyFa, s.tags]);
}

export function fingerprintHomePage(): string {
  return fp({
    services: allServices.map((s) => s.slug),
    solutions: solutions.map((s) => s.slug),
    projects: projects.map((p) => p.slug),
  });
}

export async function fingerprintBlogIndex(): Promise<string> {
  const posts = await getAllBlogPosts();
  return fp(posts.map((p) => [p.slug, p.date, p.titleFa]));
}

export function fingerprintBlogPostFromRow(row: {
  slug: string;
  titleFa: string;
  excerptFa: string;
  bodyMd: string;
  published: boolean;
}): string {
  return fp({
    slug: row.slug,
    titleFa: row.titleFa,
    excerptFa: row.excerptFa,
    bodyMd: row.bodyMd,
    published: row.published,
  });
}

export function fingerprintBlogPostFromPublic(post: BlogPost): string {
  return fp({
    slug: post.slug,
    titleFa: post.titleFa,
    excerptFa: post.excerptFa,
    bodyMd: post.bodyMd,
    date: post.date,
  });
}
