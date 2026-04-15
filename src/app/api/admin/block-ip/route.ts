import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/auth-admin";
import { z } from "zod";

const schema = z.object({
  ip: z.string().min(4).max(64),
  reason: z.string().max(500).optional(),
});

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const json = await req.json().catch(() => null);
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  await prisma.blockedIp.upsert({
    where: { ip: parsed.data.ip },
    create: { ip: parsed.data.ip, reason: parsed.data.reason },
    update: { reason: parsed.data.reason ?? undefined },
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const ip = searchParams.get("ip");
  if (!ip) return NextResponse.json({ ok: false }, { status: 400 });
  await prisma.blockedIp.deleteMany({ where: { ip } });
  return NextResponse.json({ ok: true });
}
