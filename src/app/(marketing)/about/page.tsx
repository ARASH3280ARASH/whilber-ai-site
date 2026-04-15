import Link from "next/link";
import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "درباره ما",
  description:
    "Whilber-AI: تیم تخصصی با پس‌زمینه آکادمیک و تجربه پروژه‌های مدل، داده و محصول برای سازمان‌ها در ایران و همکاری‌های برون‌مرزی.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="معرفی کوتاه"
        title="درباره Whilber-AI"
        subtitle="تیم چندرشته‌ای که پروژه‌های مدل، داده و محصول را از کشف نیاز تا استقرار و پایش همراهی می‌کند."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 shadow-md">
          <Image
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80"
            alt="تصویر نمادین: فضای کار مشترک با نور طبیعی (عکس استوک)"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p>
            برند <strong className="text-slate-900">Whilber-AI</strong> با هدف ارائه خدمات متمرکز
            بر <strong className="text-slate-900">هوش مصنوعی، یادگیری ماشین و علوم داده</strong> شکل
            گرفته است. هسته تیم از فارغ‌التحصیلان و پژوهشگران با پس‌زمینه آکادمیک در ایران تشکیل شده؛
            افرادی که در کنار هم پروژه‌های صنعتی، مالی، سلامت و زیرساخت را از مرحله نمونه اولیه تا
            بهره‌برداری پایدار جلو برده‌اند. ترکیب تجربه آکادمیک و اجرای میدانی باعث می‌شود تصمیم‌ها هم
            بر پایه شواهد فنی باشد و هم با محدودیت‌های واقعی سازمان‌ها سازگار بماند.
          </p>
          <p>
            در کارنامه ما انواع پروژه‌های داخلی و برون‌مرزی در حوزه تحلیل داده، مدل‌های پیش‌بینی،
            بینایی ماشین در خط تولید، پردازش گفتار در دستگاه‌های تعاملی و معماری RAG روی اسناد
            سازمانی دیده می‌شود. در هر پروژه، خط مشی حریم خصوصی، مالکیت داده و قرارداد تحویل شفاف
            تعریف می‌شود تا مسیر همکاری قابل اتکا بماند.
          </p>
          <p>
            ما فروشگاه آنلاین نیستیم و محصول عمومی برای فروش مستقیم نداریم؛ مسیر ورود مشتری از
            گفت‌وگو، تعریف دقیق مسئله و تولید پیشنهاد فنی آغاز می‌شود. اگر تیم داخلی شما در بخشی
            از مسیر حضور دارد، نقش ما می‌تواند مشاوره معماری، آموزش تیم، یا تحویل End-to-End باشد.
          </p>
          <ul className="list-disc space-y-2 pe-5 text-slate-800">
            <li>تمرکز بر خروجی قابل اندازه‌گیری و مستندسازی فنی</li>
            <li>هم‌راستایی با استانداردهای SEO، امنیت پایه و دسترس‌پذیری در محصولات وب</li>
            <li>پشتیبانی فارسی در ارتباطات و قراردادها همراه با مستند انگلیسی در صورت نیاز</li>
          </ul>
          <Link
            href="/contact"
            className="inline-flex rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700"
          >
            درخواست جلسه معرفی
          </Link>
        </div>
      </div>

      <div className="mt-16">
        <CTABand />
      </div>
    </PageShell>
  );
}
