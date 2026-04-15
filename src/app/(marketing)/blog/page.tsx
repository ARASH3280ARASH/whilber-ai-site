import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { PageHero } from "@/components/PageHero";
import { buildPageMetadata } from "@/lib/seo";
import { getAllBlogPosts } from "@/lib/blog-data";
import { isNoIndexSite } from "@/lib/site";

const baseMeta = buildPageMetadata({
  title: "وبلاگ",
  description:
    "مقالات فنی درباره استقرار یادگیری ماشین، RAG سازمانی، بینایی ماشین در تولید و مسیرهای عملیاتی.",
  path: "/blog",
});

export const metadata: Metadata = {
  ...baseMeta,
  alternates: {
    ...baseMeta.alternates,
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
};

export const revalidate = 120;

export default async function BlogIndexPage() {
  const blogPosts = await getAllBlogPosts();
  return (
    <PageShell>
      <PageHero
        eyebrow="یادداشت‌های فنی"
        title="وبلاگ Whilber-AI"
        subtitle="مطالب ترکیبی از تجربه پروژه و چارچوب‌های استاندارد؛ برای تیم‌های محصول، داده و فناوری اطلاعات."
      />

      <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-600">
        هر یادداشت را می‌توان در کنار{" "}
        <Link href="/services" className="font-semibold text-teal-700 hover:underline">
          خدمات هوش مصنوعی و داده
        </Link>{" "}
        ما خواند: از استقرار مدل و MLOps تا RAG سازمانی و بینایی ماشین در خط تولید. برای سناریوی خود، ابتدا بسته مناسب را در فهرست خدمات ببینید و سپس از صفحه تماس جلسه ارزیابی هماهنگ کنید.
      </p>

      {!isNoIndexSite() ? (
        <p className="mt-4 text-sm text-slate-500">
          <a
            href="/rss.xml"
            className="font-medium text-[#0077cc] hover:underline"
            rel="alternate"
            type="application/rss+xml"
          >
            فید RSS
          </a>
        </p>
      ) : null}

      <ul className="mt-12 grid gap-8 md:grid-cols-3">
        {blogPosts.map((post) => (
          <li
            key={post.slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={post.coverImage}
                alt={post.coverAltFa}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <time className="text-xs text-slate-500" dateTime={post.date}>
                {post.date}
              </time>
              <h2 className="mt-2 text-lg font-bold text-slate-900">
                <Link href={`/blog/${post.slug}`} className="hover:text-teal-700">
                  {post.titleFa}
                </Link>
              </h2>
              <p className="mt-2 flex-1 text-sm text-slate-600">{post.excerptFa}</p>
              <p className="mt-4 text-xs text-slate-500">{post.authorFa}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-3 text-sm font-semibold text-teal-700 hover:underline"
              >
                مطالعه
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
