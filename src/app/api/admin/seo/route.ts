import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/auth-admin";
import { z } from "zod";

const schema = z.object({
  defaultTitleSuffix: z.string().max(200).optional(),
  globalMetaDescription: z.string().max(500).optional(),
});

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const keys = ["seo_default_title_suffix", "seo_global_meta_description"];
  const rows = await prisma.siteSetting.findMany({ where: { key: { in: keys } } });
  const map = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  return NextResponse.json({
    defaultTitleSuffix: map.seo_default_title_suffix ?? "",
    globalMetaDescription: map.seo_global_meta_description ?? "",
  });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const json = await req.json().catch(() => null);
  const parsed = schema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  const d = parsed.data;
  if (d.defaultTitleSuffix !== undefined) {
    await prisma.siteSetting.upsert({
      where: { key: "seo_default_title_suffix" },
      create: { key: "seo_default_title_suffix", value: d.defaultTitleSuffix },
      update: { value: d.defaultTitleSuffix },
    });
  }
  if (d.globalMetaDescription !== undefined) {
    await prisma.siteSetting.upsert({
      where: { key: "seo_global_meta_description" },
      create: { key: "seo_global_meta_description", value: d.globalMetaDescription },
      update: { value: d.globalMetaDescription },
    });
  }
  return NextResponse.json({ ok: true });
}
