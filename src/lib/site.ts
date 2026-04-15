/** Brand — English identifier for SEO and legal lines */
export const siteName = "Whilber-AI";
export const siteNameFa = "ویلبر AI";
export const siteTaglineFa =
  "هوش مصنوعی، یادگیری ماشین و علوم داده — مشاوره و اجرای پروژه در ایران";

export const siteNameEnKey = "whilber-ai";

export const defaultLocale = "fa" as const;

export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  if (url) return url.replace(/\/$/, "");
  return "http://localhost:3000";
}

/** Staging / preview: set NEXT_PUBLIC_NOINDEX=true to noindex + robots disallow all. */
export function isNoIndexSite(): boolean {
  return process.env.NEXT_PUBLIC_NOINDEX === "true";
}

export const navItems = [
  { href: "/", labelFa: "خانه" },
  { href: "/services", labelFa: "خدمات" },
  { href: "/solutions", labelFa: "راهکارها" },
  { href: "/blog", labelFa: "وبلاگ" },
  { href: "/about", labelFa: "درباره ما" },
  { href: "/projects", labelFa: "پروژه‌های پیشین" },
  { href: "/contact", labelFa: "تماس با ما" },
] as const;

export const contactPlaceholders = {
  email: "whilber.ai@gmail.com",
  phone: "09128949978",
  telegram: "https://t.me/whilber_ai",
  whatsapp: "https://wa.me/989128949978",
  addressFa: "تهران، اقدسیه",
};

export function telHref(phone: string) {
  let d = phone.replace(/\D/g, "");
  if (!d) return "tel:";
  if (d.startsWith("98")) return `tel:+${d}`;
  if (d.startsWith("0")) d = `98${d.slice(1)}`;
  else if (!d.startsWith("98")) d = `98${d}`;
  return `tel:+${d}`;
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    alternateName: siteNameFa,
    url: getSiteUrl(),
    email: contactPlaceholders.email,
    telephone: contactPlaceholders.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "تهران",
      neighborhood: "اقدسیه",
      addressCountry: "IR",
    },
    sameAs: [contactPlaceholders.telegram, contactPlaceholders.whatsapp],
    description:
      "Whilber-AI ارائه‌دهنده خدمات تخصصی هوش مصنوعی، یادگیری ماشین و علوم داده برای سازمان‌ها و استارتاپ‌ها در ایران.",
  };
}
