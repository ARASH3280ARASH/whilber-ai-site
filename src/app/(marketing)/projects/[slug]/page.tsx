import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { CTABand } from "@/components/CTABand";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return buildPageMetadata({
    title: p.titleFa,
    description: p.summaryFa,
    path: `/projects/${slug}`,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <PageShell>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", path: "/" },
          { name: "پروژه‌های پیشین", path: "/projects" },
          { name: p.titleFa, path: `/projects/${p.slug}` },
        ]}
      />
      <nav className="text-sm text-slate-500" aria-label="مسیر صفحه">
        <Link href="/projects" className="hover:text-teal-700">
          پروژه‌های پیشین
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-slate-800 line-clamp-1">{p.titleFa}</span>
      </nav>

      <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
        <div className="flex flex-wrap gap-2 text-xs font-semibold text-teal-800">
          <span className="rounded-full bg-teal-50 px-3 py-1">{p.regionFa}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{p.sectorFa}</span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-4xl">{p.titleFa}</h1>
        <p className="mt-4 rounded-lg border border-amber-100 bg-amber-50/80 px-4 py-3 text-sm leading-relaxed text-slate-700">
          این صفحه نوع مسئله، رویکرد فنی و شکل همکاری را نشان می‌دهد؛ روایت می‌تواند ترکیبی از
          چند منبع یا ناشناس‌شده باشد و معرفی یک قرارداد واحد الزامی نیست.
        </p>
        <p className="mt-4 text-lg text-slate-600">{p.summaryFa}</p>

        {p.tags.length ? (
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li
                key={t}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
              >
                {t}
              </li>
            ))}
          </ul>
        ) : null}

        <section className="mt-10">
          <h2 className="text-xl font-bold text-slate-900">مسئله و بافت</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{p.problemFa}</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-slate-900">رویکرد فنی</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{p.approachFa}</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-slate-900">نتیجه و بهره‌برداری</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{p.outcomeFa}</p>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700"
          >
            پروژه مشابه برای سازمان شما
          </Link>
          <Link
            href="/projects"
            className="inline-flex rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-slate-400"
          >
            بازگشت به فهرست
          </Link>
        </div>
      </article>

      <div className="mt-12">
        <CTABand />
      </div>
    </PageShell>
  );
}
