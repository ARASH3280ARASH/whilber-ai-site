import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { CTABand } from "@/components/CTABand";
import { ServiceBody } from "@/components/ServiceBody";
import { buildPageMetadata } from "@/lib/seo";
import { allServices, getServiceBySlug, getServicesByCategory } from "@/content/services";
import { getCategoryTitleFa } from "@/content/service-categories";
import { solutions } from "@/content/solutions";
import { getRelatedBlogSlugsForService } from "@/content/blog-related";
import { getAllBlogPosts } from "@/lib/blog-data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return allServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) return {};
  return buildPageMetadata({
    title: s.titleFa,
    description: s.summaryFa,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) notFound();

  const relatedSolutions = solutions
    .filter((sol) => sol.relatedServiceSlugs.includes(s.slug))
    .slice(0, 6);

  const relatedServices = getServicesByCategory(s.categoryKey)
    .filter((svc) => svc.slug !== s.slug)
    .slice(0, 6);

  const blogSlugSet = new Set(getRelatedBlogSlugsForService(s.slug));
  const allPosts = await getAllBlogPosts();
  const relatedBlogPosts = allPosts
    .filter((p) => blogSlugSet.has(p.slug))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, 3);

  return (
    <PageShell>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", path: "/" },
          { name: "خدمات هوش مصنوعی", path: "/services" },
          { name: s.titleFa, path: `/services/${s.slug}` },
        ]}
      />
      <nav className="text-sm text-slate-500" aria-label="مسیر صفحه">
        <Link href="/services" className="hover:text-teal-700">
          خدمات هوش مصنوعی
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-slate-800">{s.titleFa}</span>
      </nav>

      <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
        <p className="text-sm font-semibold text-teal-700">{getCategoryTitleFa(s.categoryKey)}</p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">{s.titleFa}</h1>
        <p className="mt-4 text-lg text-slate-600">{s.summaryFa}</p>

        {s.tags.length ? (
          <ul className="mt-6 flex flex-wrap gap-2">
            {s.tags.map((t) => (
              <li
                key={t}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
              >
                {t}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-10 border-t border-slate-100 pt-8">
          <h2 className="text-xl font-bold text-slate-900">
            جزئیات «{s.titleFa}» و مسیر همکاری
          </h2>
          <div className="mt-4">
            <ServiceBody text={s.bodyFa} />
          </div>
        </div>

        {relatedServices.length ? (
          <div className="mt-10 border-t border-slate-100 pt-8">
            <h2 className="text-xl font-bold text-slate-900">خدمات مرتبط در همین حوزه</h2>
            <p className="mt-2 text-sm text-slate-600">
              برای تکمیل زنجیره ارزش، این خدمات در همان دسته با «{s.titleFa}» قابل ترکیب‌اند.
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {relatedServices.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="block rounded-lg border border-slate-200 px-4 py-3 transition hover:border-teal-300"
                  >
                    <span className="block text-sm font-semibold text-slate-900">{svc.titleFa}</span>
                    <span className="mt-1 block text-xs leading-snug text-slate-500">
                      شرح فنی، خروجی‌های تحویل و مسیر پیش‌فاکتور
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {relatedBlogPosts.length ? (
          <div className="mt-10 border-t border-slate-100 pt-8">
            <h2 className="text-xl font-bold text-slate-900">مقالات مرتبط در وبلاگ</h2>
            <p className="mt-2 text-sm text-slate-600">
              یادداشت‌هایی که مستقیماً با «{s.titleFa}» در یک خوشه موضوعی قرار می‌گیرند.
            </p>
            <ul className="mt-4 space-y-3">
              {relatedBlogPosts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="font-semibold text-teal-700 hover:underline">
                    {p.titleFa}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {relatedSolutions.length ? (
          <div className="mt-10 border-t border-slate-100 pt-8">
            <h2 className="text-xl font-bold text-slate-900">صنایع مرتبط</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {relatedSolutions.map((sol) => (
                <li key={sol.slug}>
                  <Link
                    href={`/solutions/${sol.slug}`}
                    className="block rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-800 transition hover:border-teal-300"
                  >
                    {sol.titleFa}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700"
          >
            درخواست پیش‌فاکتور فنی
          </Link>
          <Link
            href="/services"
            className="inline-flex rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-slate-400"
          >
            فهرست کامل خدمات هوش مصنوعی و داده
          </Link>
        </div>
      </article>

      <div className="mt-12">
        <CTABand />
      </div>
    </PageShell>
  );
}
