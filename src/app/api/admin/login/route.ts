import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { signAdminJwt, ADMIN_COOKIE_NAME } from "@/lib/auth-admin";

const schema = z.object({
  username: z.string().min(1).max(64),
  password: z.string().min(1).max(200),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid credentials" }, { status: 400 });
  }

  const username = parsed.data.username.trim();
  const password = parsed.data.password.trim();
  const envUser = (process.env.ADMIN_USERNAME ?? "admin").trim();
  const envPass = process.env.ADMIN_PASSWORD?.trim();

  let ok = false;
  try {
    const [userRow, hashRow] = await Promise.all([
      prisma.siteSetting.findUnique({ where: { key: "admin_username" } }),
      prisma.siteSetting.findUnique({ where: { key: "admin_password_hash" } }),
    ]);
    const expectedUser = (userRow?.value ?? envUser).trim();
    const hash = hashRow?.value ?? process.env.ADMIN_PASSWORD_HASH;
    if (username === expectedUser && hash) {
      ok = await bcrypt.compare(password, hash);
    }
    if (!ok && envPass && username === expectedUser) {
      ok = password === envPass;
    }
  } catch {
    if (envUser && envPass) {
      ok = username === envUser && password === envPass;
    }
  }

  if (!ok) {
    return NextResponse.json({ ok: false, error: "نام کاربری یا رمز نادرست است." }, { status: 401 });
  }

  const token = await signAdminJwt();
  const store = await cookies();
  store.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return NextResponse.json({ ok: true });
}
