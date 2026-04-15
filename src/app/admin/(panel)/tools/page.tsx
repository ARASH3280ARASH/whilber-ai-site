import { AdminIndexNowPanel } from "@/components/admin/AdminIndexNowPanel";

export default function AdminToolsPage() {
  return (
    <div className="max-w-3xl space-y-8 text-slate-300">
      <h1 className="text-2xl font-bold text-white">ابزارها و یکپارچه‌سازی</h1>
      <AdminIndexNowPanel />
      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="font-semibold text-white">ایمیل و پیامک</h2>
        <p className="mt-2 text-sm text-slate-400">
          ارسال انبوه و قالب‌های کمپین را از طریق سرویس‌دهنده معتبر (ملی‌پیامک، کاوه‌نگار و
          …) و کلید API در سرور پیکربندی کنید. فرم تماس سایت از SMTP Plesk یا سرویس تراکنشی
          استفاده می‌کند.
        </p>
      </section>
      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="font-semibold text-white">پشتیبان و فشرده‌سازی</h2>
        <p className="mt-2 text-sm text-slate-400">
          برای پشتیبان SQLite از اسکریپت‌های{" "}
          <code className="rounded bg-slate-950 px-1">scripts/backup-sqlite.ps1</code> یا{" "}
          <code className="rounded bg-slate-950 px-1">scripts/backup-sqlite.sh</code> و زمان‌بندی
          (Task Scheduler / cron) استفاده کنید؛ جزئیات در{" "}
          <code className="rounded bg-slate-950 px-1">DEPLOYMENT.md</code>.
        </p>
      </section>
      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="font-semibold text-white">دامنه و SSL</h2>
        <p className="mt-2 text-sm text-slate-400">
          در Plesk: دامنه را به اشتراک اضافه کنید، Let&apos;s Encrypt را فعال کنید و هدایت
          HTTPS را روشن نگه دارید. متغیر{" "}
          <code className="rounded bg-slate-950 px-1">NEXT_PUBLIC_SITE_URL</code> را با آدرس
          کانونیکال به‌روز کنید.
        </p>
      </section>
      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="font-semibold text-white">لاگ خطا و نسخه</h2>
        <p className="mt-2 text-sm text-slate-400">
          خروجی <code className="rounded bg-slate-950 px-1">npm run start</code> را در PM2 یا
          سرویس ویندوز لاگ کنید. نسخه Next و Node را در هر استقرار در برچسب گیت ثبت کنید.
        </p>
      </section>
    </div>
  );
}
