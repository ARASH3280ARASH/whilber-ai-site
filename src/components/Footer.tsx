import Link from "next/link";
import { contactPlaceholders, navItems, siteName, telHref } from "@/lib/site";
import { WhilberLogo } from "@/components/WhilberLogo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0a2540] text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <WhilberLogo className="h-10 w-auto max-w-[11rem]" variant="full" tone="light" />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
            {siteName}: طراحی و اجرای پروژه‌های{" "}
            <strong className="font-semibold text-slate-200">هوش مصنوعی، یادگیری ماشین</strong> و
            زیرساخت داده برای سازمان‌ها و استارتاپ‌ها در ایران؛ از ایده تا استقرار و پایش.
          </p>
          <p className="mt-4 text-xs text-slate-500">
            وب‌سایت خدماتی است و فروشگاه آنلاین ندارد.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">ناوبری</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-slate-400 transition hover:text-white">
                  {item.labelFa}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/search" className="text-slate-400 transition hover:text-white">
                جستجو
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">ارتباط و پشتیبانی</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-slate-400">
            <li>
              <a className="hover:text-white" href={`mailto:${contactPlaceholders.email}`}>
                {contactPlaceholders.email}
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={telHref(contactPlaceholders.phone)}>
                {contactPlaceholders.phone}
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={contactPlaceholders.telegram} rel="noopener noreferrer">
                تلگرام — @whilber_ai
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={contactPlaceholders.whatsapp} rel="noopener noreferrer">
                واتساپ پشتیبانی
              </a>
            </li>
            <li className="pt-1 text-xs leading-relaxed text-slate-500">{contactPlaceholders.addressFa}</li>
          </ul>
          <Link
            href="/contact"
            className="mt-5 inline-flex rounded-lg bg-[#0077cc] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0066b3]"
          >
            فرم تماس
          </Link>
        </div>
      </div>
      <div className="border-t border-slate-700/80">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <p className="text-xs font-semibold text-slate-400">منابع و استانداردها (خارجی)</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
            <li>
              <a
                className="hover:text-teal-300"
                href="https://developers.google.com/search/docs"
                rel="noopener noreferrer"
                target="_blank"
              >
                راهنمای جستجوی گوگل
              </a>
            </li>
            <li>
              <a
                className="hover:text-teal-300"
                href="https://www.w3.org/WAI/WCAG21/quickref/"
                rel="noopener noreferrer"
                target="_blank"
              >
                WCAG — دسترس‌پذیری وب
              </a>
            </li>
            <li>
              <a
                className="hover:text-teal-300"
                href="https://pytorch.org"
                rel="noopener noreferrer"
                target="_blank"
              >
                PyTorch
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-slate-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {siteName}. کلیه حقوق محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
}
