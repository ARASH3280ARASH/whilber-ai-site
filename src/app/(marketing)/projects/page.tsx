import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { buildPageMetadata } from "@/lib/seo";
import { projects } from "@/content/projects";

export const metadata = buildPageMetadata({
  title: "پروژه‌های پیشین",
  description:
    "نمونه‌های ترکیبی از الگوهای پروژه در حوزه هوش مصنوعی و داده — شرح مسئله، رویکرد فنی و نتیجه؛ برای روشن‌سازی نوع همکاری.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="کارنامه اجرایی"
        title="پروژه‌های پیشین"
        subtitle="این فهرست الگوهایی از نوع مسائل و روش همکاری ماست؛ هر مورد ممکن است از چند تجربه واقعی الهام گرفته یا برای آموزش و ناشناس‌سازی ترکیب شده باشد. جزئیات فنی در صفحه همان نمونه آمده است."
      />

      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/projects/${p.slug}`}
              className="block h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-300 hover:shadow-md"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-teal-800">
                <span>{p.regionFa}</span>
                <span className="text-slate-300" aria-hidden>
                  |
                </span>
                <span>{p.sectorFa}</span>
              </div>
              <h2 className="mt-2 text-lg font-bold text-slate-900">{p.titleFa}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.summaryFa}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-teal-700">
                جزئیات پروژه
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-16">
        <CTABand />
      </div>
    </PageShell>
  );
}
