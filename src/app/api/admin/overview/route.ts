import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/auth-admin";

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function startOfDaysAgo(n: number) {
  const x = new Date();
  x.setDate(x.getDate() - n);
  return startOfDay(x);
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  try {
    const now = new Date();
    const today = startOfDay(now);
    const weekAgo = startOfDaysAgo(7);
    const monthAgo = startOfDaysAgo(30);

    const [viewsToday, viewsWeek, viewsMonth, viewsTotal, leadsCount, postsCount, blockedCount] =
      await Promise.all([
        prisma.pageView.count({ where: { createdAt: { gte: today } } }),
        prisma.pageView.count({ where: { createdAt: { gte: weekAgo } } }),
        prisma.pageView.count({ where: { createdAt: { gte: monthAgo } } }),
        prisma.pageView.count(),
        prisma.lead.count(),
        prisma.blogPost.count(),
        prisma.blockedIp.count(),
      ]);

    const rawViews = await prisma.pageView.findMany({
      where: { createdAt: { gte: monthAgo } },
      select: { path: true, referrer: true, createdAt: true, ip: true },
      orderBy: { createdAt: "desc" },
      take: 5000,
    });

    const byDay: Record<string, number> = {};
    for (const v of rawViews) {
      const key = v.createdAt.toISOString().slice(0, 10);
      byDay[key] = (byDay[key] ?? 0) + 1;
    }
    const chart = Object.entries(byDay)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, count]) => ({ date, count }));

    const pathCounts: Record<string, number> = {};
    const refCounts: Record<string, number> = {};
    for (const v of rawViews) {
      pathCounts[v.path] = (pathCounts[v.path] ?? 0) + 1;
      const ref = v.referrer && v.referrer.length > 0 ? v.referrer : "(مستقیم / بدون ارجاع)";
      refCounts[ref] = (refCounts[ref] ?? 0) + 1;
    }
    const topPages = Object.entries(pathCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15)
      .map(([path, count]) => ({ path, count }));
    const topReferrers = Object.entries(refCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15)
      .map(([referrer, count]) => ({ referrer, count }));

    const todayIpGroups = await prisma.pageView.groupBy({
      by: ["ip"],
      where: { createdAt: { gte: today }, ip: { not: null } },
    });
    const uniqueIpsToday = todayIpGroups.length;

    const recent = await prisma.pageView.findMany({
      orderBy: { createdAt: "desc" },
      take: 40,
      select: { path: true, ip: true, referrer: true, createdAt: true },
    });

    const notifications = await prisma.adminNotification.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    const recentLeads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
      take: 15,
    });

    const blocked = await prisma.blockedIp.findMany({ orderBy: { createdAt: "desc" } });

    return NextResponse.json({
      ok: true,
      kpis: {
        viewsToday,
        viewsWeek,
        viewsMonth,
        viewsTotal,
        leadsCount,
        postsCount,
        blockedCount,
        activeVisitorsToday: uniqueIpsToday,
      },
      chart,
      topPages,
      topReferrers,
      recent,
      notifications,
      recentLeads,
      blocked,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      {
        ok: false,
        error: "database_unavailable",
        message: "پایگاه داده در دسترس نیست. متغیر DATABASE_URL و prisma db push را بررسی کنید.",
      },
      { status: 503 },
    );
  }
}
