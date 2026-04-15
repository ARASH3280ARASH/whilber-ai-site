"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems, siteName, siteTaglineFa } from "@/lib/site";
import { WhilberLogo } from "@/components/WhilberLogo";
import { SiteSearch } from "@/components/SiteSearch";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#0a2540] focus:px-3 focus:py-2 focus:text-white"
      >
        پرش به محتوا
      </a>

      {isHome ? (
        <div className="border-b border-slate-100 bg-gradient-to-l from-[#0a2540]/[0.06] to-transparent">
          <div className="mx-auto max-w-6xl px-4 py-2 text-center text-xs font-semibold text-[#0a2540] md:text-sm">
            {siteTaglineFa}
          </div>
        </div>
      ) : (
        <div className="border-b border-slate-100 bg-slate-50/80">
          <div className="mx-auto max-w-6xl px-4 py-1.5 text-center text-[11px] text-slate-600 md:text-xs">
            هوش مصنوعی، یادگیری ماشین و علوم داده —{" "}
            <span className="font-semibold text-[#0a2540]">{siteName}</span>
          </div>
        </div>
      )}

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:gap-4 md:py-4">
        <Link
          href="/"
          className="flex min-w-0 shrink items-center gap-2 md:gap-3"
          onClick={() => setOpen(false)}
        >
          <WhilberLogo className="h-9 w-auto max-w-[10rem] shrink-0 sm:h-10 sm:max-w-[11rem]" variant="full" />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="اصلی">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-2.5 py-2 text-sm font-medium transition-colors xl:px-3 ${
                  active
                    ? "bg-[#0a2540] text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {item.labelFa}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden md:block">
            <SiteSearch />
          </div>
          <Link
            href="/contact"
            className="hidden rounded-lg bg-[#0077cc] px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#0066b3] sm:inline-flex md:px-4 md:text-sm"
          >
            مشاوره رایگان
          </Link>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-800 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">باز و بسته کردن منو</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div className="border-t border-slate-100 px-4 py-2 md:hidden">
        <SiteSearch />
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-slate-200 bg-white px-4 pb-4 lg:hidden">
          <nav className="flex flex-col gap-1 pt-2" aria-label="موبایل">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-base font-medium text-slate-800 hover:bg-slate-50"
                onClick={() => setOpen(false)}
              >
                {item.labelFa}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 rounded-lg bg-[#0077cc] px-3 py-3 text-center text-base font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              مشاوره رایگان
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
