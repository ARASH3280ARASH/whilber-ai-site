import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { buildPageMetadata } from "@/lib/seo";
import { contactPlaceholders, telHref } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "تماس با ما",
  description:
    "فرم تماس، ایمیل، تلفن، تلگرام و واتساپ؛ برای شروع همکاری در پروژه‌های هوش مصنوعی و داده.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="ارتباط"
        title="تماس با ما"
        subtitle="برای همکاری، درخواست پیش‌فاکتور فنی یا پرسش عمومی از فرم زیر یا کانال‌های مستقیم استفاده کنید. پاسخ معمولاً در یک تا دو روز کاری ارسال می‌شود."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">فرم پیام</h2>
          <p className="mt-2 text-sm text-slate-600">
            فیلدها را تکمیل کنید؛ اطلاعات صرفاً برای پاسخ‌گویی استفاده می‌شود.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <h2 className="text-lg font-bold text-slate-900">اطلاعات تماس</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              تیم پشتیبانی Whilber-AI از طریق کانال‌های زیر در دسترس است.
            </p>
            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <span className="font-semibold text-slate-800">ایمیل: </span>
                <a className="text-[#0077cc] hover:underline" href={`mailto:${contactPlaceholders.email}`}>
                  {contactPlaceholders.email}
                </a>
              </li>
              <li>
                <span className="font-semibold text-slate-800">تلفن: </span>
                <a className="text-[#0077cc] hover:underline" href={telHref(contactPlaceholders.phone)}>
                  {contactPlaceholders.phone}
                </a>
              </li>
              <li>
                <span className="font-semibold text-slate-800">تلگرام: </span>
                <a
                  className="text-[#0077cc] hover:underline"
                  href={contactPlaceholders.telegram}
                  rel="noopener noreferrer"
                >
                  کانال یا آیدی پشتیبانی
                </a>
              </li>
              <li>
                <span className="font-semibold text-slate-800">واتساپ: </span>
                <a
                  className="text-[#0077cc] hover:underline"
                  href={contactPlaceholders.whatsapp}
                  rel="noopener noreferrer"
                >
                  گفت‌وگوی سریع
                </a>
              </li>
              <li>
                <span className="font-semibold text-slate-800">آدرس: </span>
                <span className="text-slate-600">{contactPlaceholders.addressFa}</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">
            <p>
              به{" "}
              <Link href="/services" className="font-semibold text-teal-700 hover:underline">
                فهرست کامل خدمات فنی
              </Link>{" "}
              و{" "}
              <Link href="/projects" className="font-semibold text-teal-700 hover:underline">
                پروژه‌های پیشین
              </Link>{" "}
              سر بزنید تا پیش از تماس، دامنه کار ما شفاف‌تر شود.
            </p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
