import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { PageHero } from "@/components/PageHero";
import { buildPageMetadata } from "@/lib/seo";
import { searchSite } from "@/lib/search-index";

export const metadata = buildPageMetadata({
  title: "جستجو",
  description: "جستجو در خدمات، راهکارها، پروژه‌ها و وبلاگ Whilber-AI.",
  path: "/search",
});

type Props = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q ?? "";
  const hits = await searchSite(query, 50);

  return (
    <PageShell>
      <PageHero
        eyebrow="جستجوی سایت"
        title="نتایج جستجو"
        subtitle={
          query
            ? `عبارت «${query}» — ${hits.length} نتیجه`
            : "عبارت جستجو را در نوار بالا وارد کنید یا از میانبر Ctrl+K استفاده کنید."
        }
      />

      {hits.length === 0 ? (
        <p className="mt-10 text-center text-slate-600">
          {query ? "نتیجه‌ای یافت نشد. عبارت دیگری امتحان کنید." : null}
        </p>
      ) : (
        <ul className="mt-10 space-y-3">
          {hits.map((h) => (
            <li key={h.href}>
              <Link
                href={h.href}
                className="block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#0077cc]"
              >
                <span className="text-xs font-semibold text-[#0077cc]">{h.type}</span>
                <h2 className="mt-1 text-lg font-bold text-slate-900">{h.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{h.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
