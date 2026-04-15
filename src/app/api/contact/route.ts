import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { getClientIp, rateLimitContact } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(200),
  phone: z.string().max(40).optional(),
  company: z.string().max(200).optional(),
  message: z.string().min(10).max(8000),
  website: z.string().max(200).optional(),
});

export async function POST(req: Request) {
  const ip = getClientIp(req.headers);
  if (!rateLimitContact(ip)) {
    return NextResponse.json(
      { ok: false, error: "تعداد درخواست بیش از حد مجاز است. لطفاً کمی بعد دوباره تلاش کنید." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "بدنه درخواست نامعتبر است." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "فیلدها را به‌درستی تکمیل کنید." }, { status: 400 });
  }

  const data = parsed.data;
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  try {
    if (ip && ip !== "unknown") {
      const blocked = await prisma.blockedIp.findUnique({ where: { ip } });
      if (blocked) {
        return NextResponse.json({ ok: true });
      }
    }
    await prisma.lead.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        message: data.message,
        source: "contact_form",
      },
    });
  } catch {
    /* DB optional */
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM;
  const to = process.env.SMTP_TO;

  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone ?? ""}`,
    `Company: ${data.company ?? ""}`,
    `IP: ${ip}`,
    "",
    data.message,
  ].join("\n");

  if (!host || !from || !to) {
    console.info("[contact] SMTP not configured. Submission:", text);
    return NextResponse.json({
      ok: true,
      notice: "پیام ثبت شد. در محیط تولید، SMTP را در فایل محیطی پیکربندی کنید.",
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: user && pass ? { user, pass } : undefined,
    });

    await transporter.sendMail({
      from,
      to,
      replyTo: data.email,
      subject: `Website contact — ${data.name}`,
      text,
    });
  } catch (err) {
    console.error("[contact] send failed", err);
    return NextResponse.json(
      { ok: false, error: "ارسال ایمیل انجام نشد. بعداً تلاش کنید یا مستقیم تماس بگیرید." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
