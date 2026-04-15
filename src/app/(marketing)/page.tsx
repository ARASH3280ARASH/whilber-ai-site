import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { CTABand } from "@/components/CTABand";
import { buildPageMetadata } from "@/lib/seo";
import { allServices } from "@/content/services";
import { solutions } from "@/content/solutions";
import { getAllBlogPosts } from "@/lib/blog-data";
import { projects } from "@/content/projects";
import { serviceCategories } from "@/content/service-categories";

export const metadata = buildPageMetadata({
  title: "خانه",
  description:
    "Whilber-AI: هوش مصنوعی، یادگیری ماشین و علوم داده برای سازمان‌های ایرانی — از استراتژی تا استقرار و پایش.",
  path: "/",
});

export const revalidate = 120;

export default async function HomePage() {
  const featuredServices = allServices.slice(0, 6);
  const featuredSolutions = solutions.slice(0, 6);
  const featuredProjects = projects.slice(0, 4);
  const blogPosts = await getAllBlogPosts();
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <PageShell className="py-14 md:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-[#0077cc]">
                هوش مصنوعی · یادگیری ماشین · علوم داده
              </p>
              <p className="mt-2 text-lg font-semibold text-[#0a2540]">Whilber-AI</p>
              <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">
                شریک فنی شما از ایده تا مدل و استقرار پایدار
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                طراحی و اجرای پروژه‌های{" "}
                <Link href="/services" className="font-semibold text-[#0a2540] underline-offset-2 hover:underline">
                  هوش مصنوعی و یادگیری ماشین
                </Link>{" "}
                برای سازمان‌ها و تیم‌های محصول در ایران؛ شامل LLM، بینایی ماشین، پردازش گفتار،
                مهندسی داده و MLOps با تمرکز بر نتیجه قابل اندازه‌گیری.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex rounded-lg bg-[#0077cc] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0066b3]"
                >
                  مشاوره و پیش‌فاکتور
                </Link>
                <Link
                  href="/services"
                  className="inline-flex rounded-lg border-2 border-[#0a2540] bg-white px-6 py-3 text-sm font-semibold text-[#0a2540] transition hover:bg-slate-50"
                >
                  فهرست خدمات
                </Link>
              </div>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-8 text-center sm:text-start">
                <div>
                  <dt className="text-xs font-medium text-slate-500">تمرکز اجرایی</dt>
                  <dd className="text-lg font-bold leading-snug text-slate-900 md:text-xl">خروجی سنجش‌پذیر</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">حوزه خدمت</dt>
                  <dd className="text-2xl font-bold text-slate-900">{allServices.length}+</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">راهکار صنعتی</dt>
                  <dd className="text-2xl font-bold text-slate-900">{solutions.length}+</dd>
                </div>
              </dl>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80"
                alt="تصویر نمادین: جلسه کاری تیم فنی (عکس استوک)"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </PageShell>
      </section>

      <PageShell>
        <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold text-slate-900">دامنه خدمات</h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            از مدل‌های زبانی و RAG تا بینایی ماشین، مهندسی داده و MLOps؛ هر بخش با دسته‌بندی
            شفاف و صفحه توضیحی مستقل.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceCategories.slice(0, 4).map((c) => (
              <div
                key={c.key}
                className="rounded-xl border border-slate-100 bg-slate-50/80 p-5 transition hover:border-[#0077cc]/30"
              >
                <h3 className="font-bold text-slate-900">{c.titleFa}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.descriptionFa}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/services" className="font-semibold text-[#0077cc] hover:underline">
              مشاهده همه خدمات و جزئیات فنی
            </Link>
          </div>
        </section>

        <section className="mt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">خدمات منتخب</h2>
              <p className="mt-2 text-slate-600">ورود سریع به موضوعات پرتقاضا.</p>
            </div>
            <Link href="/services" className="text-sm font-semibold text-[#0077cc] hover:underline">
              فهرست کامل خدمات فنی
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="block h-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#0077cc]/40 hover:shadow-md"
                >
                  <h3 className="font-bold text-slate-900">{s.titleFa}</h3>
                  <p className="mt-2 text-sm text-slate-600">{s.summaryFa}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-slate-200 shadow-md">
            <Image
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80"
              alt="تصویر نمادین: همکاری تیمی در فضای کار (عکس استوک)"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">راهکارهای صنعتی</h2>
            <p className="mt-3 text-slate-600">
              برای هر صنعت، ترکیب متفاوتی از داده، مدل و زیرساخت لازم است. نمونه‌ها را در صفحات
              عمودی ببینید و به خدمات مرتبط لینک شوید.
            </p>
            <ul className="mt-6 space-y-3">
              {featuredSolutions.map((sol) => (
                <li key={sol.slug}>
                  <Link
                    href={`/solutions/${sol.slug}`}
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 transition hover:border-[#0077cc]/40"
                  >
                    <span>{sol.titleFa}</span>
                    <span className="text-slate-400" aria-hidden>
                      ←
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/solutions" className="mt-6 inline-block font-semibold text-[#0077cc] hover:underline">
              همه صنایع
            </Link>
          </div>
        </section>

        <section className="mt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">پروژه‌های پیشین</h2>
              <p className="mt-2 text-slate-600">
                نمونه‌های ترکیبی از الگوهای پروژه برای روشن‌سازی نوع همکاری؛ جزئیات ممکن است برای آموزش یا
                ناشناس‌سازی ترکیب شده باشد.
              </p>
            </div>
            <Link href="/projects" className="text-sm font-semibold text-[#0077cc] hover:underline">
              فهرست کامل
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {featuredProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#0077cc]/40"
              >
                <p className="text-xs font-medium text-[#0077cc]">{p.regionFa}</p>
                <h3 className="mt-1 text-lg font-bold text-slate-900">{p.titleFa}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.summaryFa}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">وبلاگ</h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                یادداشت‌های فنی و تجربی برای تیم‌های محصول و داده؛ هر مطلب را می‌توان کنار{" "}
                <Link href="/services" className="font-semibold text-[#0077cc] underline-offset-2 hover:underline">
                  خدمات هوش مصنوعی و داده
                </Link>{" "}
                خواند تا مسیر از مقاله به صفحهٔ خدمت مشخص شود.
              </p>
            </div>
            <Link href="/blog" className="text-sm font-semibold text-[#0077cc] hover:underline">
              همه مطالب
            </Link>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <li key={post.slug} className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={post.coverImage}
                    alt={post.coverAltFa}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <time className="text-xs text-slate-500" dateTime={post.date}>
                    {post.date}
                  </time>
                  <h3 className="mt-2 text-base font-bold text-slate-900">
                    <Link href={`/blog/${post.slug}`} className="hover:text-[#0077cc]">
                      {post.titleFa}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-slate-600">{post.excerptFa}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-4 text-sm font-semibold text-[#0077cc] hover:underline"
                  >
                    ادامه مطلب
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">مسیرهای پرکاربرد</h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            دسترسی سریع به بخش‌هایی که معمولاً بیشترین پرسش را دارند.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3 text-sm">
            <li>
              <Link href="/services/llm-fine-tuning" className="font-medium text-[#0077cc] hover:underline">
                تنظیم دقیق LLM
              </Link>
            </li>
            <li>
              <Link href="/services/rag-enterprise" className="font-medium text-[#0077cc] hover:underline">
                RAG سازمانی
              </Link>
            </li>
            <li>
              <Link href="/solutions/banking-fintech" className="font-medium text-[#0077cc] hover:underline">
                راهکار فین‌تک
              </Link>
            </li>
            <li>
              <Link href="/projects" className="font-medium text-[#0077cc] hover:underline">
                نمونه پروژه‌ها
              </Link>
            </li>
            <li>
              <a
                href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
                className="font-medium text-slate-500 hover:text-[#0077cc]"
                rel="noopener noreferrer"
                target="_blank"
              >
                راهنمای مقدماتی SEO (خارجی)
              </a>
            </li>
          </ul>
        </section>

        <section className="mt-16">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 md:flex md:items-center md:justify-between md:gap-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900">درباره تیم ما</h2>
              <p className="mt-3 max-w-xl text-slate-600">
                تیمی با پس‌زمینه آکادمیک و تجربه اجرای پروژه‌های مدل، داده و محصول برای سازمان‌ها؛ جزئیات
                بیشتر در صفحه درباره ما.
              </p>
              <Link href="/about" className="mt-4 inline-block font-semibold text-[#0077cc] hover:underline">
                بیشتر بخوانید
              </Link>
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-flex shrink-0 rounded-lg bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-800 md:mt-0"
            >
              تماس با ما
            </Link>
          </div>
        </section>

        <div className="mt-16">
          <CTABand />
        </div>
      </PageShell>
    </>
  );
}
