import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { getClientIp, rateLimitAnalytics } from "@/lib/rate-limit";

const bodySchema = z.object({
  path: z.string().min(1).max(500),
  referrer: z.string().max(2000).nullable().optional(),
});

export async function POST(req: Request) {
  const ip = getClientIp(req.headers);
  if (!rateLimitAnalytics(ip)) {
    return NextResponse.json({ ok: true });
  }

  try {
    const json = await req.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    if (ip && ip !== "unknown") {
      const blocked = await prisma.blockedIp.findUnique({ where: { ip } }).catch(() => null);
      if (blocked) return NextResponse.json({ ok: true, skipped: true });
    }
    await prisma.pageView.create({
      data: {
        path: parsed.data.path.slice(0, 500),
        referrer: parsed.data.referrer?.slice(0, 2000) ?? null,
        userAgent: req.headers.get("user-agent")?.slice(0, 500) ?? null,
        ip: ip?.slice(0, 64) ?? null,
      },
    });
  } catch {
    /* ignore if DB offline */
  }
  return NextResponse.json({ ok: true });
}
