import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/auth-admin";
import { scheduleIndexNowForBlogPost } from "@/lib/indexnow-notify";
import { z } from "zod";

const upsertSchema = z.object({
  slug: z.string().min(2).max(120),
  titleFa: z.string().min(2).max(300),
  excerptFa: z.string().min(2).max(600),
  authorFa: z.string().min(1).max(120),
  coverImage: z.string().min(8).max(2000),
  coverAltFa: z.string().min(2).max(300),
  bodyMd: z.string().min(10).max(100000),
  published: z.boolean().optional(),
  date: z.string().optional(),
});

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  try {
    const posts = await prisma.blogPost.findMany({ orderBy: { date: "desc" } });
    return NextResponse.json({ posts });
  } catch {
    return NextResponse.json({ posts: [] });
  }
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const json = await req.json().catch(() => null);
  const parsed = upsertSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }
  const d = parsed.data;
  const date = d.date ? new Date(d.date) : new Date();
  const post = await prisma.blogPost.upsert({
    where: { slug: d.slug },
    create: {
      slug: d.slug,
      titleFa: d.titleFa,
      excerptFa: d.excerptFa,
      authorFa: d.authorFa,
      coverImage: d.coverImage,
      coverAltFa: d.coverAltFa,
      bodyMd: d.bodyMd,
      published: d.published ?? true,
      date,
    },
    update: {
      titleFa: d.titleFa,
      excerptFa: d.excerptFa,
      authorFa: d.authorFa,
      coverImage: d.coverImage,
      coverAltFa: d.coverAltFa,
      bodyMd: d.bodyMd,
      published: d.published ?? true,
      date,
    },
  });

  scheduleIndexNowForBlogPost(post);

  return NextResponse.json({ ok: true });
}
