import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { CTABand } from "@/components/CTABand";
import { MarkdownBody } from "@/components/MarkdownBody";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { getSiteUrl, siteName } from "@/lib/site";
import { getAllBlogPosts, getPostBySlug } from "@/lib/blog-data";
import { blogPostRelatedServiceSlugs } from "@/content/blog-related";
import { getServiceBySlug } from "@/content/services";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 120;

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return buildPageMetadata({
    title: post.titleFa,
    description: post.excerptFa,
    path: `/blog/${slug}`,
    ogImage: post.coverImage,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const base = getSiteUrl();
  const url = `${base}/blog/${post.slug}`;

  const allPosts = await getAllBlogPosts();
  const relatedPosts = allPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, 2);

  const relatedServiceSlugs = blogPostRelatedServiceSlugs[post.slug] ?? [];
  const relatedServices = relatedServiceSlugs
    .map((svcSlug) => getServiceBySlug(svcSlug))
    .filter((svc): svc is NonNullable<typeof svc> => Boolean(svc));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.titleFa,
    datePublished: post.date,
    author: { "@type": "Person", name: post.authorFa },
    publisher: {
      "@type": "Organization",
      name: siteName,
      url: base,
    },
    image: [post.coverImage],
    description: post.excerptFa,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", path: "/" },
          { name: "وبلاگ", path: "/blog" },
          { name: post.titleFa, path: `/blog/${post.slug}` },
        ]}
      />
      <nav className="text-sm text-slate-500" aria-label="مسیر صفحه">
        <Link href="/blog" className="hover:text-teal-700">
          وبلاگ
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-slate-800 line-clamp-1">{post.titleFa}</span>
      </nav>

      <article className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="relative aspect-[21/9] w-full max-h-72 md:max-h-96">
          <Image
            src={post.coverImage}
            alt={post.coverAltFa}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>
        <div className="p-8 md:p-10">
          <time className="text-sm text-slate-500" dateTime={post.date}>
            {post.date}
          </time>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">{post.titleFa}</h1>
          <p className="mt-2 text-sm text-slate-500">{post.authorFa}</p>
          <p className="mt-6 text-lg text-slate-600">{post.excerptFa}</p>
          <div className="prose-wrap mt-10 max-w-none">
            <MarkdownBody content={post.bodyMd} />
          </div>
          {relatedPosts.length ? (
            <div className="mt-12 border-t border-slate-100 pt-8">
              <h2 className="text-xl font-bold text-slate-900">مقالات مرتبط</h2>
              <ul className="mt-4 space-y-3">
                {relatedPosts.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="font-semibold text-teal-700 hover:underline">
                      {p.titleFa}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {relatedServices.length ? (
            <div className="mt-10 border-t border-slate-100 pt-8">
              <h2 className="text-xl font-bold text-slate-900">خدمات مرتبط</h2>
              <p className="mt-2 text-sm text-slate-600">
                برای ادامه مسیر فنی، این صفحات خدمات با موضوع این مقاله هم‌راستا هستند.
              </p>
              <ul className="mt-4 space-y-2">
                {relatedServices.map((svc) => (
                  <li key={svc.slug}>
                    <Link href={`/services/${svc.slug}`} className="font-medium text-teal-700 hover:underline">
                      {svc.titleFa}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-10 border-t border-slate-100 pt-8">
            <p className="text-slate-700">
              <Link href="/services" className="font-semibold text-teal-700 hover:underline">
                فهرست کامل خدمات هوش مصنوعی و داده
              </Link>
              {" · "}
              <Link href="/contact" className="font-semibold text-teal-700 hover:underline">
                تماس برای ارزیابی اولیه
              </Link>
            </p>
          </div>
        </div>
      </article>

      <div className="mt-12">
        <CTABand />
      </div>
    </PageShell>
  );
}
