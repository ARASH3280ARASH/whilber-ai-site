import type { ServiceCategory } from "@/lib/types";

export const serviceCategories: ServiceCategory[] = [
  {
    key: "generative-ai",
    titleFa: "هوش مصنوعی مولد و مدل‌های زبانی",
    descriptionFa:
      "طراحی، آموزش، استقرار و بهره‌برداری از مدل‌های زبانی بزرگ، دستیارهای سازمانی و سیستم‌های تولید محتوا.",
  },
  {
    key: "machine-learning-core",
    titleFa: "یادگیری ماشین و مدل‌سازی پیش‌بینی",
    descriptionFa:
      "ساخت مدل‌های دقیق برای طبقه‌بندی، رگرسیون، رتبه‌بندی و تصمیم‌یارهای مبتنی بر داده.",
  },
  {
    key: "computer-vision",
    titleFa: "بینایی ماشین و پردازش تصویر",
    descriptionFa:
      "بازشناسی، قطعه‌بندی، کنترل کیفیت بصری و تحلیل ویدئو در خط تولید و محیط‌های واقعی.",
  },
  {
    key: "speech-audio",
    titleFa: "گفتار و صوت",
    descriptionFa:
      "تبدیل گفتار به متن، سنتز گفتار، تشخیص هویت صوتی و تحلیل سیگنال در تماس‌ها و دستگاه‌ها.",
  },
  {
    key: "nlp-text",
    titleFa: "پردازش زبان طبیعی و متن سازمانی",
    descriptionFa:
      "استخراج اطلاعات، جستجوی معنایی، خلاصه‌سازی و تحلیل احساس روی اسناد و مکالمات.",
  },
  {
    key: "data-platform",
    titleFa: "داده، مهندسی داده و پلتفرم",
    descriptionFa:
      "خطوط ETL/ELT، انبار داده، دریاچه داده و حکمرانی داده برای تصمیم‌سازی قابل اعتماد.",
  },
  {
    key: "mlops-reliability",
    titleFa: "MLOps، پایش و امنیت مدل",
    descriptionFa:
      "استقرار مداوم، آزمایش، پایش انحراف، خط‌مشی حریم خصوصی و تاب‌آوری سرویس‌های یادگیری ماشین.",
  },
  {
    key: "industrial-edge",
    titleFa: "لبه، اینترنت اشیاء و بلادرنگ",
    descriptionFa:
      "بهینه‌سازی تأخیر، استنتاج روی دستگاه و یکپارچه‌سازی با سنسورها و PLCها.",
  },
];

export function getCategoryTitleFa(key: string): string {
  return serviceCategories.find((c) => c.key === key)?.titleFa ?? key;
}
