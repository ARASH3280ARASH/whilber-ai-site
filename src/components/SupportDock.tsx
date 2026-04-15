"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { contactPlaceholders, telHref } from "@/lib/site";

export function SupportDock() {
  return (
    <div
      className="pointer-events-none fixed bottom-0 left-0 right-0 z-40 flex justify-center p-3 md:p-4 print:hidden"
      aria-label="میانبر پشتیبانی"
    >
      <div className="pointer-events-auto flex max-w-md flex-wrap items-center justify-center gap-2 rounded-2xl border border-slate-200/90 bg-white/95 px-3 py-2.5 shadow-lg shadow-slate-900/10 backdrop-blur-md md:gap-3 md:px-4">
        <a
          href={telHref(contactPlaceholders.phone)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0a2540] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#0d3256] md:text-sm"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden />
          <span className="tabular-nums">{contactPlaceholders.phone}</span>
        </a>
        <a
          href={contactPlaceholders.whatsapp}
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-700 md:text-sm"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
          واتساپ
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-[#0077cc] hover:text-[#0077cc] md:text-sm"
        >
          فرم تماس
        </Link>
      </div>
    </div>
  );
}
