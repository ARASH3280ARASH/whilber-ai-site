"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-client-fetch";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Overview = {
  ok: boolean;
  kpis?: {
    viewsToday: number;
    viewsWeek: number;
    viewsMonth: number;
    viewsTotal: number;
    leadsCount: number;
    postsCount: number;
    blockedCount: number;
    activeVisitorsToday: number;
  };
  chart?: { date: string; count: number }[];
  topPages?: { path: string; count: number }[];
  topReferrers?: { referrer: string; count: number }[];
  recent?: { path: string; ip: string | null; referrer: string | null; createdAt: string }[];
  notifications?: { id: string; title: string; body: string; level: string; createdAt: string }[];
  recentLeads?: {
    id: string;
    name: string;
    email: string;
    phone: string | null;
    createdAt: string;
  }[];
  blocked?: { ip: string; reason: string | null }[];
  message?: string;
};

export function AdminDashboard() {
  const [data, setData] = useState<Overview | null>(null);
  const [blockIp, setBlockIp] = useState("");
  const [blockReason, setBlockReason] = useState("");

  async function load() {
    const res = await fetch("/api/admin/overview", { cache: "no-store" });
    setData(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function addBlock(e: React.FormEvent) {
    e.preventDefault();
    if (!blockIp.trim()) return;
    const br = await adminFetch("/api/admin/block-ip", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ip: blockIp.trim(), reason: blockReason || undefined }),
    });
    if (br.status === 401) return;
    setBlockIp("");
    setBlockReason("");
    load();
  }

  async function removeBlock(ip: string) {
    const dr = await adminFetch(`/api/admin/block-ip?ip=${encodeURIComponent(ip)}`, {
      method: "DELETE",
    });
    if (dr.status === 401) return;
    load();
  }

  if (!data) {
    return <p className="text-slate-400">در حال بارگذاری…</p>;
  }

  if (!data.ok) {
    return (
      <div className="rounded-xl border border-amber-700/50 bg-amber-950/40 p-6 text-amber-200">
        <p className="font-bold">پایگاه داده در دسترس نیست</p>
        <p className="mt-2 text-sm text-amber-100/80">{data.message}</p>
        <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs text-slate-300">
          npx prisma db push{"\n"}
          npm run db:seed
        </pre>
      </div>
    );
  }

  const k = data.kpis!;

  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-bold text-white">داشبورد</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            ["بازدید امروز", k.viewsToday],
            ["بازدید ۷ روز", k.viewsWeek],
            ["بازدید ۳۰ روز", k.viewsMonth],
            ["IP فعال امروز", k.activeVisitorsToday],
            ["کل بازدیدها", k.viewsTotal],
            ["سرنخ‌ها (فرم)", k.leadsCount],
            ["پست وبلاگ", k.postsCount],
            ["IP مسدود", k.blockedCount],
          ] as const
        ).map(([label, val]) => (
          <div key={label} className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
            <p className="text-xs text-slate-500">{label}</p>
            <p className="mt-1 text-2xl font-bold text-white tabular-nums">{val}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <h2 className="text-lg font-semibold text-white">روند بازدید (۳۰ روز اخیر)</h2>
        <div className="mt-4 h-64 w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.chart ?? []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155" }}
              />
              <Line type="monotone" dataKey="count" stroke="#14b8a6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-lg font-semibold text-white">پربازدیدترین مسیرها</h2>
          <ul className="mt-3 max-h-64 space-y-2 overflow-y-auto text-sm">
            {(data.topPages ?? []).map((row) => (
              <li key={row.path} className="flex justify-between gap-2 text-slate-300">
                <span className="truncate font-mono text-xs">{row.path}</span>
                <span className="shrink-0 tabular-nums text-teal-400">{row.count}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-lg font-semibold text-white">ارجاع دهنده‌ها</h2>
          <ul className="mt-3 max-h-64 space-y-2 overflow-y-auto text-sm">
            {(data.topReferrers ?? []).map((row) => (
              <li key={row.referrer.slice(0, 80)} className="flex justify-between gap-2 text-slate-300">
                <span className="truncate text-xs">{row.referrer}</span>
                <span className="shrink-0 tabular-nums text-teal-400">{row.count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <h2 className="text-lg font-semibold text-white">آخرین فعالیت‌ها</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300" dir="ltr">
            <thead>
              <tr className="border-b border-slate-700 text-slate-500">
                <th className="py-2 pe-4">زمان</th>
                <th className="py-2 pe-4">مسیر</th>
                <th className="py-2 pe-4">IP</th>
              </tr>
            </thead>
            <tbody>
              {(data.recent ?? []).map((r, i) => (
                <tr key={i} className="border-b border-slate-800/80">
                  <td className="py-2 pe-4 whitespace-nowrap font-mono">
                    {new Date(r.createdAt).toLocaleString("fa-IR")}
                  </td>
                  <td className="max-w-xs truncate py-2 pe-4 font-mono">{r.path}</td>
                  <td className="py-2 pe-4 font-mono">{r.ip ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-lg font-semibold text-white">اعلان‌ها</h2>
          <ul className="mt-3 space-y-3 text-sm">
            {(data.notifications ?? []).map((n) => (
              <li key={n.id} className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
                <p className="font-medium text-white">{n.title}</p>
                <p className="mt-1 text-slate-400">{n.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-lg font-semibold text-white">آخرین سرنخ‌ها</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {(data.recentLeads ?? []).map((l) => (
              <li key={l.id} className="flex flex-col border-b border-slate-800 pb-2">
                <span className="font-medium text-white">{l.name}</span>
                <span className="text-xs text-slate-500">{l.email}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <h2 className="text-lg font-semibold text-white">مسدودسازی IP (فرم تماس و آنالیتیکس)</h2>
        <p className="mt-1 text-xs text-slate-500">
          مسدودسازی کامل در لایه وب‌سرور را در Plesk/IIS انجام دهید.
        </p>
        <form onSubmit={addBlock} className="mt-4 flex flex-wrap gap-2">
          <input
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            placeholder="IP"
            value={blockIp}
            onChange={(e) => setBlockIp(e.target.value)}
          />
          <input
            className="min-w-[12rem] flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            placeholder="دلیل (اختیاری)"
            value={blockReason}
            onChange={(e) => setBlockReason(e.target.value)}
          />
          <button
            type="submit"
            className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
          >
            مسدود کردن
          </button>
        </form>
        <ul className="mt-4 space-y-2 text-sm">
          {(data.blocked ?? []).map((b) => (
            <li key={b.ip} className="flex items-center justify-between gap-2 text-slate-300">
              <span className="font-mono">{b.ip}</span>
              <button
                type="button"
                className="text-xs text-teal-400 hover:underline"
                onClick={() => removeBlock(b.ip)}
              >
                حذف
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-slate-700 border-dashed bg-slate-900/40 p-6 text-sm text-slate-400">
        <p className="font-semibold text-slate-300">ماژول‌های در حال توسعه / یکپارچه‌سازی خارجی</p>
        <ul className="mt-3 list-disc space-y-1 ps-5">
          <li>ارسال انبوه SMS — اتصال به سرویس‌دهنده پیامک ایران</li>
          <li>مدیریت دامنه و SSL — از طریق Plesk و رجیسترار</li>
          <li>پشتیبان خودکار فایل و دیتابیس — زمان‌بندی در سرور</li>
          <li>گزارش فروش / سفارش — این سایت خدماتی است؛ فیلدها در صورت افزودن فروشگاه فعال می‌شوند</li>
        </ul>
      </div>
    </div>
  );
}
