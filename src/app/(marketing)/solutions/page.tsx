import Link from "next/link";
import { Building2 } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { buildPageMetadata } from "@/lib/seo";
import { solutions } from "@/content/solutions";

export const metadata = buildPageMetadata({
  title: "راهکارها و صنایع",
  description:
    "Whilber-AI: راهکارهای هوش مصنوعی و داده برای بازاریابی، مالی، کشاورزی، سلامت، لجستیک و ده‌ها صنعت دیگر.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="صنایع و عمودها"
        title="راهکار برای هر صنعت، با اتصال به خدمات مشخص"
        subtitle="برای هر صنعت، چالش‌ها، پیشنهادهای اجرایی و پیوندهایی به خدمات مرتبط آماده شده است تا مسیر از کنجکاوی تا اقدام کوتاه بماند."
      />

      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {solutions.map((sol) => (
          <li key={sol.slug}>
            <Link
              href={`/solutions/${sol.slug}`}
              className="block h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#0077cc]/40 hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0a2540]/5 text-[#0077cc]">
                  <Building2 className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
              <h2 className="text-lg font-bold text-slate-900">{sol.titleFa}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{sol.summaryFa}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-[#0077cc]">
                مشاهده جزئیات
              </span>
                </div>
              </div>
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
