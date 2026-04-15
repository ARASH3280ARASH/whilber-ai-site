import type { Metadata } from "next";
import { getSiteUrl, siteName } from "@/lib/site";

export function buildPageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}): Metadata {
  const base = getSiteUrl();
  const url = `${base}${opts.path.startsWith("/") ? opts.path : `/${opts.path}`}`;
  return {
    // Root layout sets `title.template` to `%s | ${siteName}` — only pass the page title here.
    title: opts.title,
    description: opts.description,
    metadataBase: new URL(base),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "fa_IR",
      url,
      siteName,
      title: opts.title,
      description: opts.description,
      ...(opts.ogImage ? { images: [{ url: opts.ogImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
    },
    robots: { index: true, follow: true },
  };
}
