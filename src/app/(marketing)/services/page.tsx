import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { ServicesHubJsonLd, servicesHubFaqItems } from "@/components/ServicesHubJsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { allServices } from "@/content/services";
import { serviceCategories, getCategoryTitleFa } from "@/content/service-categories";
import { getCategoryIcon } from "@/lib/category-icons";
import { getAllBlogPosts } from "@/lib/blog-data";

const META_DESCRIPTION =
  "خدمات هوش مصنوعی ویلبِر برای طراحی، پیاده‌سازی و بهینه‌سازی چت‌بات، اتوماسیون، تحلیل داده و راهکارهای AI متناسب با نیاز کسب‌وکارها.";

export const metadata = buildPageMetadata({
  title: "خدمات هوش مصنوعی",
  description: META_DESCRIPTION,
  path: "/services",
});

/** Periodically refresh static HTML so crawlers see hub updates after deploy. */
export const revalidate = 86400;

export default async function ServicesPage() {
  const latestBlogPosts = (await getAllBlogPosts()).slice(0, 3);
  const byCategory = serviceCategories.map((cat) => ({
    ...cat,
    services: allServices.filter((s) => s.categoryKey === cat.key),
  }));

  return (
    <PageShell>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", path: "/" },
          { name: "خدمات هوش مصنوعی", path: "/services" },
        ]}
      />
      <ServicesHubJsonLd services={allServices} />

      <nav className="text-sm text-slate-500" aria-label="مسیر صفحه">
        <Link href="/" className="hover:text-teal-700">
          خانه
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-slate-800">خدمات هوش مصنوعی</span>
      </nav>

      <div className="mt-6">
        <PageHero
          eyebrow="Whilber-AI"
          title="خدمات هوش مصنوعی"
          subtitle="فهرست فنی خدمات و راهکارهای AI برای کسب‌وکارها — هر مورد لینک به صفحهٔ توضیحی مستقل دارد."
        />
      </div>

      <section
        className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"
        aria-labelledby="services-intro-heading"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
          <figure className="mx-auto shrink-0 md:mx-0">
            <Image
              src="/brand/logo.png"
              alt="خدمات هوش مصنوعی ویلبِر برای کسب‌وکارها"
              width={140}
              height={140}
              className="h-auto w-28 object-contain md:w-36"
            />
            <figcaption className="sr-only">
              پیاده‌سازی چت‌بات، اتوماسیون و تحلیل داده با هوش مصنوعی
            </figcaption>
          </figure>
          <div className="min-w-0 flex-1 space-y-4 text-slate-700 leading-relaxed">
            <h2 id="services-intro-heading" className="text-lg font-bold text-slate-900 md:text-xl">
              معرفی خدمات
            </h2>
            <p>
              در ویلبِر، خدمات هوش مصنوعی با تمرکز بر نیاز واقعی کسب‌وکارها ارائه می‌شود. از طراحی و مشاوره تا
              پیاده‌سازی چت‌بات، اتوماسیون فرایندها، تحلیل داده و توسعه راهکارهای سفارشی، هدف ما این است که
              استفاده از AI را برای سازمان‌ها و تیم‌ها کاربردی، قابل‌اندازه‌گیری و نتیجه‌محور کنیم.
            </p>
            <p>
              در این صفحه می‌توانید با مهم‌ترین خدمات هوش مصنوعی ما آشنا شوید، کاربرد هر خدمت را بررسی کنید و
              مناسب‌ترین مسیر را برای توسعه، بهینه‌سازی و هوشمندسازی فرایندهای کسب‌وکار خود انتخاب کنید.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10" aria-labelledby="hub-guide-heading">
        <h2 id="hub-guide-heading" className="text-xl font-bold text-slate-900 md:text-2xl">
          راهنمای استفاده
        </h2>
        <div className="mt-4 max-w-3xl space-y-4 text-slate-700 leading-relaxed">
          <p>
            انتخاب خدمت مناسب به نوع نیاز، حجم داده، فرایندهای داخلی و هدف کسب‌وکار شما بستگی دارد. اگر به دنبال
            پاسخ‌گویی خودکار، پشتیبانی هوشمند یا تولید سرنخ فروش هستید، راهکارهای چت‌بات و اتوماسیون می‌توانند
            مناسب باشند. اگر تمرکز شما روی تصمیم‌گیری بهتر، تحلیل رفتار کاربران یا استخراج بینش از داده‌هاست،
            خدمات تحلیل داده و پیاده‌سازی مدل‌های AI گزینه بهتری خواهند بود.
          </p>
          <p>
            هر کارت زیر به صفحهٔ مستقل همان خدمت لینک می‌دهد؛ در آنجا کاربرد، روش اجرا و خروجی‌های قابل تحویل
            شفاف‌تر است. برای جلسهٔ کشف نیاز از{" "}
            <Link href="/contact" className="font-semibold text-[#0077cc] underline-offset-2 hover:underline">
              فرم تماس
            </Link>{" "}
            استفاده کنید. صفحات{" "}
            <Link href="/solutions" className="font-semibold text-[#0077cc] underline-offset-2 hover:underline">
              راهکارهای صنعتی
            </Link>{" "}
            دید متفاوتی بر اساس حوزهٔ کسب‌وکار ارائه می‌کنند.
          </p>
        </div>
      </section>

      {latestBlogPosts.length ? (
        <section
          className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"
          aria-labelledby="hub-blog-heading"
        >
          <h2 id="hub-blog-heading" className="text-xl font-bold text-slate-900 md:text-2xl">
            آخرین مطالب وبلاگ
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            برای دیدن ارتباط عملیاتی بین استقرار مدل، داده و خدمات، این یادداشت‌ها را در کنار فهرست زیر بخوانید.
          </p>
          <ul className="mt-6 space-y-4">
            {latestBlogPosts.map((post) => (
              <li key={post.slug} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                <time className="text-xs text-slate-500" dateTime={post.date}>
                  {post.date}
                </time>
                <h3 className="mt-1 text-base font-bold text-slate-900">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#0077cc]">
                    {post.titleFa}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">{post.excerptFa}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/blog" className="text-sm font-semibold text-[#0077cc] hover:underline">
              مشاهده همه مطالب وبلاگ
            </Link>
          </p>
        </section>
      ) : null}

      <div className="mt-12 space-y-16">
        {byCategory.map((block) => {
          const CatIcon = getCategoryIcon(block.key);
          return (
            <section key={block.key} aria-labelledby={`cat-${block.key}`}>
              <h2 id={`cat-${block.key}`} className="flex items-center gap-2 text-xl font-bold text-slate-900">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0a2540]/5 text-[#0077cc]">
                  <CatIcon className="h-5 w-5" aria-hidden />
                </span>
                {block.titleFa}
              </h2>
              <p className="mt-2 max-w-3xl text-slate-600">{block.descriptionFa}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {block.services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-[#0077cc]/50 hover:shadow-md"
                      title={`جزئیات خدمت: ${s.titleFa}`}
                    >
                      <div className="flex items-start gap-2">
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#0077cc]" aria-hidden />
                        <div className="min-w-0">
                          <span className="text-xs font-medium text-[#0a2540]">
                            {getCategoryTitleFa(s.categoryKey)}
                          </span>
                          <h3 className="mt-1 font-bold text-slate-900">{s.titleFa}</h3>
                          <p className="mt-2 text-sm text-slate-600 line-clamp-3">{s.summaryFa}</p>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <section className="mt-16 rounded-2xl border border-slate-200 bg-slate-50/80 p-6 md:p-10" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-xl font-bold text-slate-900 md:text-2xl">
          پرسش‌های پرتکرار
        </h2>
        <dl className="mt-8 space-y-6">
          {servicesHubFaqItems.map((item) => (
            <div key={item.q} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <dt className="font-bold text-slate-900">{item.q}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-slate-700">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-16">
        <CTABand />
      </div>
    </PageShell>
  );
}
