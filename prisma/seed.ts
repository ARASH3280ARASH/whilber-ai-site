import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { blogPosts } from "../src/content/blog-posts";

const prisma = new PrismaClient();

async function main() {
  const user = process.env.ADMIN_USERNAME ?? "admin";
  const pass = process.env.ADMIN_PASSWORD ?? "change-me-on-first-login";
  const hash = await bcrypt.hash(pass, 12);
  await prisma.siteSetting.upsert({
    where: { key: "admin_password_hash" },
    create: { key: "admin_password_hash", value: hash },
    update: { value: hash },
  });
  await prisma.siteSetting.upsert({
    where: { key: "admin_username" },
    create: { key: "admin_username", value: user },
    update: { value: user },
  });

  for (const p of blogPosts) {
    await prisma.blogPost.upsert({
      where: { slug: p.slug },
      create: {
        slug: p.slug,
        titleFa: p.titleFa,
        excerptFa: p.excerptFa,
        authorFa: p.authorFa,
        coverImage: p.coverImage,
        coverAltFa: p.coverAltFa,
        bodyMd: p.bodyMd,
        published: true,
        date: new Date(p.date),
      },
      update: {
        titleFa: p.titleFa,
        excerptFa: p.excerptFa,
        authorFa: p.authorFa,
        coverImage: p.coverImage,
        coverAltFa: p.coverAltFa,
        bodyMd: p.bodyMd,
      },
    });
  }

  const notifCount = await prisma.adminNotification.count();
  if (notifCount === 0) {
    await prisma.adminNotification.create({
      data: {
        title: "پنل مدیریت آماده است",
        body: "رمز عبور را از طریق متغیرهای محیطی ADMIN_USERNAME و ADMIN_PASSWORD در سرور تنظیم کنید و سپس db:seed را دوباره اجرا کنید.",
        level: "warning",
      },
    });
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
