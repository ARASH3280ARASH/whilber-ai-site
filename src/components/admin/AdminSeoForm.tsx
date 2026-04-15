"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-client-fetch";

export function AdminSeoForm() {
  const [suffix, setSuffix] = useState("");
  const [desc, setDesc] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    adminFetch("/api/admin/seo")
      .then((r) => {
        if (r.status === 401) return null;
        return r.json();
      })
      .then((d) => {
        if (!d) return;
        setSuffix(d.defaultTitleSuffix ?? "");
        setDesc(d.globalMetaDescription ?? "");
      });
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const res = await adminFetch("/api/admin/seo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        defaultTitleSuffix: suffix,
        globalMetaDescription: desc,
      }),
    });
    if (res.status === 401) return;
    setMsg(res.ok ? "ذخیره شد (برای اعمال کامل ممکن است نیاز به به‌روزرسانی قالب متا باشد)." : "خطا");
  }

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-white">تنظیمات SEO</h1>
      <p className="text-sm text-slate-500">
        این مقادیر در دیتابیس ذخیره می‌شوند. اتصال کامل به layout سراسری در فاز بعدی قابل
        اتصال است؛ فعلاً برای مستندسازی و API داخلی استفاده می‌شود.
      </p>
      <form onSubmit={save} className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <label className="block text-sm text-slate-400">
          پسوند پیش‌فرض عنوان
          <input
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            value={suffix}
            onChange={(e) => setSuffix(e.target.value)}
            placeholder="| Whilber-AI"
          />
        </label>
        <label className="block text-sm text-slate-400">
          توضیحات متا سراسری (پیشنهادی)
          <textarea
            className="mt-1 min-h-[6rem] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </label>
        <button
          type="submit"
          className="rounded-lg bg-teal-600 px-5 py-2 text-sm font-semibold text-white"
        >
          ذخیره
        </button>
        {msg ? <p className="text-sm text-teal-400">{msg}</p> : null}
      </form>
    </div>
  );
}
