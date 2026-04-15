import type { BlogPost } from "@/lib/types";
import { prisma } from "@/lib/prisma";
import { blogPosts as staticBlogPosts } from "@/content/blog-posts";

function dbToPost(row: {
  slug: string;
  titleFa: string;
  excerptFa: string;
  authorFa: string;
  coverImage: string;
  coverAltFa: string;
  bodyMd: string;
  date: Date;
}): BlogPost {
  return {
    slug: row.slug,
    titleFa: row.titleFa,
    excerptFa: row.excerptFa,
    authorFa: row.authorFa,
    coverImage: row.coverImage,
    coverAltFa: row.coverAltFa,
    bodyMd: row.bodyMd,
    date: row.date.toISOString().slice(0, 10),
  };
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const bySlug = new Map<string, BlogPost>();
  for (const p of staticBlogPosts) {
    bySlug.set(p.slug, p);
  }
  try {
    const rows = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { date: "desc" },
    });
    for (const row of rows) {
      bySlug.set(row.slug, dbToPost(row));
    }
  } catch {
    /* database optional until migrated */
  }
  return Array.from(bySlug.values()).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  try {
    const row = await prisma.blogPost.findFirst({
      where: { slug, published: true },
    });
    if (row) return dbToPost(row);
  } catch {
    /* fall through */
  }
  return staticBlogPosts.find((p) => p.slug === slug);
}
