"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";

type Hit = { title: string; href: string; excerpt: string; type: string };

export function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const runSearch = useCallback(async (query: string) => {
    if (query.trim().length < 2) {
      setHits([]);
      return;
    }
    setLoading(true);
    const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
    const data = await res.json();
    setHits(data.hits ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => runSearch(q), 220);
    return () => clearTimeout(t);
  }, [q, open, runSearch]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm transition hover:border-[#0077cc] hover:text-[#0a2540]"
        aria-label="جستجو"
      >
        <Search className="h-4 w-4" aria-hidden />
        <span className="hidden sm:inline">جستجو</span>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[200] flex items-start justify-center bg-slate-900/50 p-4 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="جستجوی سایت"
        >
          <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2">
              <Search className="h-5 w-5 shrink-0 text-slate-400" aria-hidden />
              <input
                ref={inputRef}
                className="min-w-0 flex-1 border-0 bg-transparent py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                placeholder="جستجو در خدمات، راهکارها، پروژه‌ها و وبلاگ…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
              <button
                type="button"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                onClick={() => setOpen(false)}
                aria-label="بستن"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
              {loading ? (
                <p className="px-3 py-6 text-center text-sm text-slate-500">در حال جستجو…</p>
              ) : hits.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-slate-500">
                  حداقل دو نویسه وارد کنید.
                </p>
              ) : (
                <ul className="space-y-1">
                  {hits.map((h) => (
                    <li key={h.href}>
                      <Link
                        href={h.href}
                        className="block rounded-xl px-3 py-2.5 text-start hover:bg-slate-50"
                        onClick={() => setOpen(false)}
                      >
                        <span className="text-xs font-medium text-[#0077cc]">{h.type}</span>
                        <p className="font-semibold text-slate-900">{h.title}</p>
                        <p className="line-clamp-2 text-xs text-slate-600">{h.excerpt}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <p className="border-t border-slate-100 px-3 py-2 text-center text-[10px] text-slate-400">
              میانبر: Ctrl+K
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
