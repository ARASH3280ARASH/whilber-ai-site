import type { MetadataRoute } from "next";
import { siteName, siteNameFa } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: siteNameFa,
    description:
      "هوش مصنوعی، یادگیری ماشین و علوم داده — مشاوره و اجرای پروژه برای سازمان‌ها در ایران.",
    start_url: "/",
    display: "browser",
    background_color: "#f8fafc",
    theme_color: "#0a2540",
    lang: "fa",
    dir: "rtl",
    icons: [
      {
        src: "/icon.png",
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
