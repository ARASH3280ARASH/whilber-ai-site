"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-client-fetch";

type Post = {
  id: string;
  slug: string;
  titleFa: string;
  excerptFa: string;
  authorFa: string;
  coverImage: string;
  coverAltFa: string;
  bodyMd: string;
  published: boolean;
  date: string;
};

const empty: Post = {
  id: "",
  slug: "",
  titleFa: "",
  excerptFa: "",
  authorFa: "تیم Whilber-AI",
  coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
  coverAltFa: "",
  bodyMd: "",
  published: true,
  date: new Date().toISOString().slice(0, 10),
};

export function AdminBlogManager() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [form, setForm] = useState<Post>(empty);
  const [msg, setMsg] = useState("");

  async function load() {
    const res = await fetch("/api/admin/blog", { cache: "no-store" });
    const data = await res.json();
    setPosts(data.posts ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  function edit(p: Post) {
    setForm({
      ...p,
      date: p.date?.slice?.(0, 10) ?? p.date,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    const res = await adminFetch("/api/admin/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: form.slug,
        titleFa: form.titleFa,
        excerptFa: form.excerptFa,
        authorFa: form.authorFa,
        coverImage: form.coverImage,
        coverAltFa: form.coverAltFa,
        bodyMd: form.bodyMd,
        published: form.published,
        date: form.date,
      }),
    });
    if (res.status === 401) return;
    if (!res.ok) {
      setMsg("ذخیره ناموفق — فیلدها را بررسی کنید.");
      return;
    }
    setMsg("ذخیره شد.");
    load();
  }

  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-bold text-white">مدیریت وبلاگ</h1>
      <p className="text-sm text-slate-500">
        ویرایشگر متنی: Markdown (همان فرمت نمایش در سایت). برای ویرایش بصری پیشرفته، ماژول
        WYSIWYG را می‌توان در فاز بعد اضافه کرد.
      </p>

      {msg ? <p className="text-sm text-teal-400">{msg}</p> : null}

      <form onSubmit={save} className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm text-slate-400">
            اسلاگ (انگلیسی، یکتا)
            <input
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              value={form.slug}
              onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
              required
            />
          </label>
          <label className="block text-sm text-slate-400">
            تاریخ
            <input
              type="date"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
            />
          </label>
        </div>
        <label className="block text-sm text-slate-400">
          عنوان
          <input
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            value={form.titleFa}
            onChange={(e) => setForm((f) => ({ ...f, titleFa: e.target.value }))}
            required
          />
        </label>
        <label className="block text-sm text-slate-400">
          خلاصه
          <textarea
            className="mt-1 min-h-[4rem] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            value={form.excerptFa}
            onChange={(e) => setForm((f) => ({ ...f, excerptFa: e.target.value }))}
            required
          />
        </label>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm text-slate-400">
            نویسنده
            <input
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              value={form.authorFa}
              onChange={(e) => setForm((f) => ({ ...f, authorFa: e.target.value }))}
            />
          </label>
          <label className="flex items-center gap-2 pt-6 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))}
            />
            منتشر شده
          </label>
        </div>
        <label className="block text-sm text-slate-400">
          آدرس تصویر کاور
          <input
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            value={form.coverImage}
            onChange={(e) => setForm((f) => ({ ...f, coverImage: e.target.value }))}
            required
          />
        </label>
        <label className="block text-sm text-slate-400">
          متن جایگزین تصویر
          <input
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            value={form.coverAltFa}
            onChange={(e) => setForm((f) => ({ ...f, coverAltFa: e.target.value }))}
            required
          />
        </label>
        <label className="block text-sm text-slate-400">
          بدنه (Markdown)
          <textarea
            className="mt-1 min-h-[16rem] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
            value={form.bodyMd}
            onChange={(e) => setForm((f) => ({ ...f, bodyMd: e.target.value }))}
            required
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="rounded-lg bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-500"
          >
            ذخیره
          </button>
          <button
            type="button"
            className="rounded-lg border border-slate-600 px-5 py-2 text-sm text-slate-300"
            onClick={() => setForm(empty)}
          >
            جدید
          </button>
        </div>
      </form>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <h2 className="text-lg font-semibold text-white">فهرست پست‌ها</h2>
        <ul className="mt-4 divide-y divide-slate-800 text-sm">
          {posts.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <div>
                <p className="font-medium text-white">{p.titleFa}</p>
                <p className="text-xs text-slate-500">{p.slug}</p>
              </div>
              <button
                type="button"
                className="text-teal-400 hover:underline"
                onClick={() => edit(p)}
              >
                ویرایش
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
