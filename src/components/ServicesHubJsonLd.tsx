import type { Service } from "@/lib/types";
import { getSiteUrl, siteName } from "@/lib/site";

/** Visible FAQ + FAQPage JSON-LD — keep in sync with page content. */
const faqPairs: { q: string; a: string }[] = [
  {
    q: "خدمات هوش مصنوعی شامل چه مواردی می‌شود؟",
    a: "در ویلبِر طیف گسترده‌ای از خدمات از جمله طراحی و مشاوره، پیاده‌سازی چت‌بات و دستیار هوشمند، اتوماسیون فرایندها، تحلیل داده، مدل‌های یادگیری ماشین و راهکارهای سفارشی AI ارائه می‌شود. جزئیات فنی هر مورد در صفحهٔ اختصاصی همان خدمت در همین وب‌سایت آمده است.",
  },
  {
    q: "کدام خدمت برای کسب‌وکار من مناسب‌تر است؟",
    a: "بستگی به هدف شما دارد: برای پاسخ خودکار به مشتریان، پشتیبانی یا تولید سرنخ، چت‌بات و اتوماسیون معمولاً مناسب‌تر است؛ برای تصمیم‌گیری مبتنی بر داده، پیش‌بینی یا استخراج بینش، خدمات تحلیل داده و پیاده‌سازی مدل‌های AI گزینهٔ بهتری است. پس از مرور فهرست زیر می‌توانید از فرم تماس برای جلسهٔ کشف نیاز استفاده کنید.",
  },
  {
    q: "آیا خدمات هوش مصنوعی فقط برای شرکت‌های بزرگ مناسب است؟",
    a: "خیر؛ بسیاری از خدمات با مقیاس‌پذیری مناسب برای تیم‌های کوچک و استارتاپ‌ها هم قابل اجراست. مهم شفاف‌بودن نیاز، دادهٔ در دسترس و انتظار واقع‌بینانه از خروجی و زمان‌بندی است.",
  },
];

const COLLECTION_DESCRIPTION =
  "خدمات هوش مصنوعی ویلبِر برای طراحی، پیاده‌سازی و بهینه‌سازی چت‌بات، اتوماسیون، تحلیل داده و راهکارهای AI متناسب با نیاز کسب‌وکارها.";

export function ServicesHubJsonLd({ services }: { services: Service[] }) {
  const base = getSiteUrl();
  const pageUrl = `${base}/services`;
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `خدمات هوش مصنوعی | ${siteName}`,
    description: COLLECTION_DESCRIPTION,
    url: pageUrl,
    inLanguage: "fa-IR",
    isPartOf: {
      "@type": "WebSite",
      name: siteName,
      url: base,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: services.length,
      itemListElement: services.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.titleFa,
        url: `${base}/services/${s.slug}`,
      })),
    },
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqPairs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </>
  );
}

export const servicesHubFaqItems = faqPairs;
