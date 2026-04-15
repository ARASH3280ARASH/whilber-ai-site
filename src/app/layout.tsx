import type { Metadata, Viewport } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { getSiteUrl, isNoIndexSite, siteName, siteTaglineFa } from "@/lib/site";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${siteName} | ${siteTaglineFa}`,
    template: `%s | ${siteName}`,
  },
  description:
    "Whilber-AI: تیم تخصصی هوش مصنوعی، یادگیری ماشین و علوم داده — طراحی مدل، مهندسی داده، MLOps و استقرار در ایران.",
  keywords: [
    "هوش مصنوعی",
    "یادگیری ماشین",
    "علوم داده",
    "Whilber-AI",
    "LLM",
    "MLOps",
    "ایران",
  ],
  authors: [{ name: siteName, url: getSiteUrl() }],
  openGraph: {
    locale: "fa_IR",
    siteName,
    type: "website",
    url: getSiteUrl(),
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | ${siteTaglineFa}`,
    description:
      "Whilber-AI: تیم تخصصی هوش مصنوعی، یادگیری ماشین و علوم داده — طراحی مدل، مهندسی داده، MLOps و استقرار در ایران.",
  },
  robots: isNoIndexSite()
    ? { index: false, follow: false, nocache: true }
    : { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a2540",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">{children}</body>
    </html>
  );
}
