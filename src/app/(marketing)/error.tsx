"use client";

import { useEffect } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";

export default function MarketingError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageShell>
      <div className="rounded-2xl border border-red-200 bg-red-50/80 p-8 text-center shadow-sm md:p-10">
        <h1 className="text-xl font-bold text-slate-900">خطایی رخ داد</h1>
        <p className="mt-3 text-slate-600">
          بارگذاری این بخش کامل نشد. اتصال اینترنت یا سرور را بررسی کنید و دوباره تلاش کنید.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-lg bg-[#0077cc] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0066b3]"
          >
            تلاش دوباره
          </button>
          <Link
            href="/"
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-slate-400"
          >
            خانه
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
