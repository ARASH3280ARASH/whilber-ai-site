import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { CTABand } from "@/components/CTABand";
import { buildPageMetadata } from "@/lib/seo";
import { solutions } from "@/content/solutions";
import { allServices } from "@/content/services";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const sol = solutions.find((s) => s.slug === slug);
  if (!sol) return {};
  return buildPageMetadata({
    title: `راهکار ${sol.titleFa}`,
    description: sol.summaryFa,
    path: `/solutions/${slug}`,
  });
}

export default async function SolutionDetailPage({ params }: Props) {
  const { slug } = await params;
  const sol = solutions.find((s) => s.slug === slug);
  if (!sol) notFound();

  const relatedServices = sol.relatedServiceSlugs
    .map((slugItem) => allServices.find((s) => s.slug === slugItem))
    .filter(Boolean) as typeof allServices;

  return (
    <PageShell>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", path: "/" },
          { name: "راهکارها", path: "/solutions" },
          { name: sol.titleFa, path: `/solutions/${sol.slug}` },
        ]}
      />
      <nav className="text-sm text-slate-500" aria-label="مسیر صفحه">
        <Link href="/solutions" className="hover:text-teal-700">
          راهکارها
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-slate-800">{sol.titleFa}</span>
      </nav>

      <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
        <h1 className="text-3xl font-extrabold text-slate-900 md:text-4xl">{sol.titleFa}</h1>
        <p className="mt-4 text-lg text-slate-600">{sol.summaryFa}</p>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-slate-900">چالش‌های رایج</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{sol.challengesFa}</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-slate-900">آنچه اجرا می‌کنیم</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{sol.offeringsFa}</p>
        </section>

        <section className="mt-10 border-t border-slate-100 pt-8">
          <h2 className="text-xl font-bold text-slate-900">خدمات مرتبط</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {relatedServices.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="block rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-800 transition hover:border-teal-300"
                >
                  {s.titleFa}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-slate-600">
            <Link href="/services" className="font-semibold text-teal-700 hover:underline">
              فهرست کامل خدمات فنی Whilber-AI
            </Link>{" "}
            — همهٔ دسته‌ها و توضیحات اجرایی در یک صفحه.
          </p>
        </section>

        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-flex rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700"
          >
            هماهنگی جلسه کشف نیاز
          </Link>
        </div>
      </article>

      <div className="mt-12">
        <CTABand />
      </div>
    </PageShell>
  );
}
