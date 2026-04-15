import Link from "next/link";

export function CTABand() {
  return (
    <section className="rounded-2xl bg-[#0a2540] px-6 py-10 text-center text-white md:px-12">
      <h2 className="text-2xl font-bold md:text-3xl">پروژه بعدی شما از کجا شروع می‌شود؟</h2>
      <p className="mx-auto mt-3 max-w-2xl text-slate-300">
        جلسه کوتاه کشف نیاز، مرور داده و پیشنهاد مسیر فنی — بدون تعهد اولیه.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/contact"
          className="inline-flex rounded-lg bg-[#0077cc] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0066b3]"
        >
          رزرو مشاوره
        </Link>
        <Link
          href="/services"
          className="inline-flex rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-400"
        >
          فهرست خدمات فنی و هوش مصنوعی
        </Link>
      </div>
    </section>
  );
}
