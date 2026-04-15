import { getSiteUrl, siteName } from "@/lib/site";
import { getAllBlogPosts } from "@/lib/blog-data";

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  if (process.env.NEXT_PUBLIC_NOINDEX === "true") {
    return new Response("Not available on staging.", { status: 404 });
  }

  const base = getSiteUrl();
  const posts = await getAllBlogPosts();

  const items = posts
    .map((p) => {
      const url = `${base}/blog/${p.slug}`;
      const pub = new Date(p.date).toUTCString();
      return `    <item>
      <title>${escapeXml(p.titleFa)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pub}</pubDate>
      <description>${escapeXml(p.excerptFa)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteName)} — وبلاگ</title>
    <link>${base}/blog</link>
    <description>${escapeXml("مقالات و یادداشت‌های فنی Whilber-AI در حوزه هوش مصنوعی و یادگیری ماشین.")}</description>
    <language>fa-IR</language>
    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
