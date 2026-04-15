"use client";

import { useState } from "react";
import { adminFetch } from "@/lib/admin-client-fetch";

type Scope = "key-pages" | "services-all" | "blog-all" | "full";

export function AdminIndexNowPanel() {
  const [scope, setScope] = useState<Scope>("key-pages");
  const [force, setForce] = useState(false);
  const [customPaths, setCustomPaths] = useState("/services\n/blog");
  const [mode, setMode] = useState<"preset" | "custom">("preset");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    setMsg("");
    try {
      const body =
        mode === "custom"
          ? {
              scope: "custom" as const,
              force,
              paths: customPaths
                .split(/[\n,]+/)
                .map((s) => s.trim())
                .filter(Boolean),
            }
          : { scope, force };

      const res = await adminFetch("/api/admin/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setMsg("نشست نامعتبر — دوباره وارد شوید.");
        return;
      }
      if (!res.ok) {
        setMsg(data.error ? String(data.error) : `خطا (${res.status})`);
        return;
      }
      setMsg(
        `انجام شد — ارسال‌شده: ${data.submitted ?? 0}، رد شده (بدون تغییر): ${data.skipped ?? 0}، مجموع: ${data.total ?? 0}`,
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
      <h2 className="font-semibold text-white">IndexNow</h2>
      <p className="mt-2 text-sm text-slate-400">
        اعلام به‌روزرسانی URLها به موتورهای پشتیبان IndexNow. کلید API در سرور (
        <code className="rounded bg-slate-950 px-1">INDEXNOW_KEY</code>) و فایل تأیید در ریشهٔ سایت
        باید پیکربندی شده باشد. جزئیات فقط در لاگ سرور ثبت می‌شود — کلید در پاسخ API نیست.
      </p>
      <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-300">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="radio"
            name="inmode"
            checked={mode === "preset"}
            onChange={() => setMode("preset")}
          />
          حالت از پیش تعریف‌شده
        </label>
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="radio"
            name="inmode"
            checked={mode === "custom"}
            onChange={() => setMode("custom")}
          />
          مسیرهای سفارشی
        </label>
      </div>
      {mode === "preset" ? (
        <label className="mt-4 block text-sm text-slate-400">
          محدوده
          <select
            className="mt-1 w-full max-w-md rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            value={scope}
            onChange={(e) => setScope(e.target.value as Scope)}
          >
            <option value="key-pages">خانه، /services، /blog</option>
            <option value="services-all">همهٔ صفحات خدمات</option>
            <option value="blog-all">فهرست وبلاگ + همهٔ مقالات منتشرشده</option>
            <option value="full">همهٔ URLهای کلیدی (خدمات + وبلاگ + صفحات اصلی)</option>
          </select>
        </label>
      ) : (
        <label className="mt-4 block text-sm text-slate-400">
          مسیرها (هر خط یا ویرگول)
          <textarea
            className="mt-1 min-h-[5rem] w-full max-w-lg rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            value={customPaths}
            onChange={(e) => setCustomPaths(e.target.value)}
            placeholder={"/services\n/blog/my-post"}
          />
        </label>
      )}
      <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-slate-400">
        <input type="checkbox" checked={force} onChange={(e) => setForce(e.target.checked)} />
        اجبار ارسال مجدد (نادیده گرفتن تشخیص «بدون تغییر»)
      </label>
      <button
        type="button"
        disabled={loading}
        onClick={() => void submit()}
        className="mt-4 rounded-lg bg-teal-600 px-5 py-2 text-sm font-semibold text-white disabled:opacity-50"
      >
        {loading ? "در حال ارسال…" : "ارسال به IndexNow"}
      </button>
      {msg ? <p className="mt-3 text-sm text-teal-400">{msg}</p> : null}
    </section>
  );
}
