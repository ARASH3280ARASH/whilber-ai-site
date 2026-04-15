import type { SolutionIndustry } from "@/lib/types";

export const solutions: SolutionIndustry[] = [
  {
    slug: "marketing-advertising",
    titleFa: "بازاریابی و تبلیغات",
    summaryFa:
      "بهینه‌سازی کمپین، شخصی‌سازی پیام و تحلیل رفتار مخاطب با مدل‌های پیش‌بینی و توصیه‌گر.",
    challengesFa:
      "پراکندگی داده کانال‌ها، هزینه بالای آزمایش و دشواری اندازه‌گیری اثر واقعی کمپین از موانع رایج است.",
    offeringsFa:
      "مدل‌سازی آپلیفت و سگمنت‌بندی مشتری، رتبه‌بندی محتوا، تحلیل احساس و قصد روی بازخوردها، و اتوماسیون پیش‌نویس خلاقانه تحت سیاست برند. همچنین داشبوردهای همگرا برای ROAS و نگهداشت.",
    relatedServiceSlugs: [
      "uplift-modeling",
      "recommender-systems",
      "sentiment-intent-analysis",
      "semantic-search-internal",
      "llm-fine-tuning",
    ],
  },
  {
    slug: "retail-ecommerce",
    titleFa: "خرده‌فروشی و تجارت دیجیتال",
    summaryFa:
      "مدیریت موجودی، قیمت‌گذاری پویا، جستجوی معنایی محصول و پیشگیری از تقلب.",
    challengesFa:
      "فصلی بودن تقاضا، موجودی پراکنده و تجربه جستجوی ضعیف باعث افت تبدیل می‌شود.",
    offeringsFa:
      "پیش‌بینی تقاضا، توصیه‌گر چندکاناله، جستجوی برداری روی کاتالوگ، تشخیص ناهنجاری تراکنش و تحلیل ویدئویی حضور در فروشگاه با رعایت حریم.",
    relatedServiceSlugs: [
      "time-series-forecasting",
      "recommender-systems",
      "semantic-search-internal",
      "anomaly-detection",
      "video-analytics-occupancy",
    ],
  },
  {
    slug: "banking-fintech",
    titleFa: "بانکداری و فین‌تک",
    summaryFa:
      "اعتبارسنجی، تشخیص تقلب، پایش تراکنش و دستیارهای مبتنی بر دانش داخلی.",
    challengesFa:
      "حجم بالای تراکنش، الزام انطباق و حساسیت به مثبت کاذب از چالش‌های اصلی است.",
    offeringsFa:
      "مدل‌های گرادیان بوستینگ و سری زمانی برای ریسک، سیستم‌های هشدار بلادرنگ، تحلیل متن شکایات و قراردادها با RAG کنترل‌شده، و خط لوله MLOps با ممیزی.",
    relatedServiceSlugs: [
      "gradient-boosting-tabular",
      "anomaly-detection",
      "real-time-streaming-pipelines",
      "rag-enterprise",
      "ml-ci-cd-pipelines",
    ],
  },
  {
    slug: "insurance",
    titleFa: "بیمه",
    summaryFa:
      "قیمت‌گذاری هوشمند، ارزیابی خسارت از تصویر و خودکارسازی پردازش خسارت.",
    challengesFa:
      "تنوع پرونده‌ها، مدارک ناقص و نیاز به شفافیت تصمیم برای مشتری و نهاد ناظر.",
    offeringsFa:
      "OCR و طبقه‌بندی اسناد، مدل‌های ریسک با تفسیرپذیری، تحلیل تصویر آسیب، و گردش کار عامل‌محور با تأیید انسانی.",
    relatedServiceSlugs: [
      "ocr-document-ai",
      "document-classification-routing",
      "image-segmentation",
      "supervised-learning",
      "ai-agents-workflows",
    ],
  },
  {
    slug: "healthcare-providers",
    titleFa: "ارائه‌دهندگان خدمات درمانی",
    summaryFa:
      "کمک به تصمیم بالینی با ابزار پشتیبان، نه جایگزین پزشک؛ بهبود عملیات و مستندسازی.",
    challengesFa:
      "حساسیت داده سلامت، نیاز به دقت بالا و انطباق با فرایند بالینی از محدودیت‌هاست.",
    offeringsFa:
      "پردازش تصویر برای کمک به بررسی (با نظارت نهادی)، رونویسی جلسات با دیاریزاسیون، جستجوی معنایی در راهنماها، و خط لوله حریم‌محور برای آموزش مدل.",
    relatedServiceSlugs: [
      "image-segmentation",
      "speech-to-text-farsi",
      "semantic-search-internal",
      "privacy-preserving-ml",
      "llm-guardrails",
    ],
  },
  {
    slug: "pharma-life-science",
    titleFa: "داروسازی و علوم زیستی",
    summaryFa:
      "مدیریت دانش تحقیقاتی، استخراج اطلاعات از ادبیات و خودکارسازی گزارش‌دهی.",
    challengesFa:
      "حجم متون تخصصی، نیاز به ردیابی منبع و کنترل نسخه مدل.",
    offeringsFa:
      "RAG روی مقالات و داده‌های داخلی مجاز، NER و گراف دانش، طبقه‌بندی اسناد تنظیمگری، و ارزیابی رگرسیون برای هر به‌روزرسانی مدل.",
    relatedServiceSlugs: [
      "rag-enterprise",
      "entity-linking-resolution",
      "knowledge-graph-text",
      "document-classification-routing",
      "llm-evaluation-harness",
    ],
  },
  {
    slug: "manufacturing",
    titleFa: "تولید و کارخانه",
    summaryFa:
      "بازرسی کیفیت بصری، نگهداری پیش‌بینانه و بهینه‌سازی مصرف انرژی.",
    challengesFa:
      "توقف خط پرهزینه، داده سنسور نویزدار و تنوع SKU.",
    offeringsFa:
      "بینایی ماشین برای QC، پیش‌بینی خرابی، استنتاج لبه روی دوربین صنعتی، و داشبورد عملیاتی برای مدیران کارخانه.",
    relatedServiceSlugs: [
      "visual-quality-inspection",
      "predictive-maintenance",
      "edge-inference-iot",
      "object-detection-tracking",
      "bi-dashboards-embedded",
    ],
  },
  {
    slug: "automotive-mobility",
    titleFa: "خودرو و تحرک شهری",
    summaryFa:
      "تحلیل ویدئو ایمنی، بهینه‌سازی مسیر و ناوگان، و داده‌کاوی رفتار سفر.",
    challengesFa:
      "تأخیر پایین، ایمنی و حریم راننده و عابر.",
    offeringsFa:
      "تحلیل ویدئویی کنترل‌شده، مدل‌های سری زمانی برای تقاضا، شبیه‌سازی سبک برای سناریوهای عملیاتی، و اتصال به جریان رویداد بلادرنگ.",
    relatedServiceSlugs: [
      "video-analytics-occupancy",
      "time-series-forecasting",
      "digital-twin-simulation-lite",
      "real-time-streaming-pipelines",
    ],
  },
  {
    slug: "logistics-supply-chain",
    titleFa: "لجستیک و زنجیره تأمین",
    summaryFa:
      "پیش‌بینی تقاضا، مسیریابی هوشمند و پایش ناهنجاری در حمل.",
    challengesFa:
      "نوسان برون‌مرزی، شکست همزمانی داده انبارها و مراکز توزیع.",
    offeringsFa:
      "پیش‌بینی چندافقی، تشخیص ناهنجاری در زمان تحویل، بهینه‌سازی موجودی با مدل‌های جدولی، و داشبورد یکپارچه برای تصمیم روزانه.",
    relatedServiceSlugs: [
      "time-series-forecasting",
      "anomaly-detection",
      "gradient-boosting-tabular",
      "data-warehouse-lakehouse",
    ],
  },
  {
    slug: "energy-utilities",
    titleFa: "انرژی و تأسیسات",
    summaryFa:
      "پیش‌بینی بار، نگهداری تجهیزات و کاهش پرت انرژی با مدل و شبیه‌سازی.",
    challengesFa:
      "داده سنسور پرحجم، نیاز به قابلیت اطمینان و ایمنی.",
    offeringsFa:
      "سری زمانی برای بار، دوقلوی دیجیتال سبک برای سناریو مصرف، نگهداری پیش‌بینانه، و پایش مدل روی جریان بلادرنگ.",
    relatedServiceSlugs: [
      "time-series-forecasting",
      "digital-twin-simulation-lite",
      "predictive-maintenance",
      "model-monitoring-drift",
    ],
  },
  {
    slug: "agriculture-food",
    titleFa: "کشاورزی و صنایع غذایی",
    summaryFa:
      "ارزیابی کیفیت محصول با تصویر، پیش‌بینی برداشت و بهینه‌سازی فرآیند بسته‌بندی.",
    challengesFa:
      "تغییرپذیری فصل، نور طبیعی و نویز دوربین میدانی.",
    offeringsFa:
      "قطعه‌بندی و طبقه‌بندی بصری، مدل‌های پیش‌بینی برای تقاضا و ضایعات، استنتاج لبه در مزرعه یا سورتینگ، و اتصال به داشبورد مدیریتی.",
    relatedServiceSlugs: [
      "image-segmentation",
      "visual-quality-inspection",
      "time-series-forecasting",
      "edge-inference-iot",
    ],
  },
  {
    slug: "construction-real-estate",
    titleFa: "ساخت‌وساز و املاک",
    summaryFa:
      "پایش ایمنی کارگاه، طبقه‌بندی اسناد پروژه و پیش‌بینی هزینه و زمان.",
    challengesFa:
      "پراکندگی پیمانکاران، اسناد PDF متنوع و ریسک تأخیر.",
    offeringsFa:
      "تحلیل ویدئویی ایمنی با حریم، OCR قراردادها و الحاقیه‌ها، مدل ریسک زمان‌بندی، و جستجوی معنایی در بسته‌های مناقصه.",
    relatedServiceSlugs: [
      "video-analytics-occupancy",
      "ocr-document-ai",
      "supervised-learning",
      "semantic-search-internal",
    ],
  },
  {
    slug: "telecom-media",
    titleFa: "مخابرات، رسانه و سرگرمی",
    summaryFa:
      "پایش کیفیت تجربه، پیش‌بینی ترافیک شبکه و توصیه محتوا.",
    challengesFa:
      "حجم ترافیک داده، نیاز به SLA و تحلیل رضایت کاربر.",
    offeringsFa:
      "سری زمانی و ناهنجاری روی KPI شبکه، توصیه‌گر محتوا، تحلیل احساس روی بازخورد، و خط لوله استریم برای هشدار بلادرنگ.",
    relatedServiceSlugs: [
      "time-series-forecasting",
      "anomaly-detection",
      "recommender-systems",
      "sentiment-intent-analysis",
      "real-time-streaming-pipelines",
    ],
  },
  {
    slug: "education-edtech",
    titleFa: "آموزش و ادو تک",
    summaryFa:
      "شخصی‌سازی مسیر یادگیری، ارزیابی خودکار و پشتیبانی هوشمند از محتوا.",
    challengesFa:
      "تنوع سطح یادگیرنده و نیاز به انصاف در توصیه محتوا.",
    offeringsFa:
      "سیستم توصیه درس و تمرین، دستیار پاسخگو با RAG روی منابع تأییدشده، تحلیل تعامل برای خروج زودهنگام، و ارزیابی رگرسیون برای به‌روزرسانی مدل.",
    relatedServiceSlugs: [
      "recommender-systems",
      "rag-enterprise",
      "supervised-learning",
      "ab-testing-experimentation",
    ],
  },
  {
    slug: "government-public-sector",
    titleFa: "دولت و بخش عمومی",
    summaryFa:
      "مسیریابی درخواست شهروندی، شفافیت داده و ابزارهای پشتیبان تصمیم.",
    challengesFa:
      "الزام امنیت اطلاعات، ممیزی و دسترسی سلسله‌مراتبی.",
    offeringsFa:
      "طبقه‌بندی و مسیریابی نامه‌ها، جستجوی معنایی در بخشنامه‌ها، خط مشی حریم برای مدل، و داشبورد شاخص‌های عملکردی.",
    relatedServiceSlugs: [
      "document-classification-routing",
      "semantic-search-internal",
      "privacy-preserving-ml",
      "bi-dashboards-embedded",
    ],
  },
  {
    slug: "legal-services",
    titleFa: "حقوقی و مشاوره",
    summaryFa:
      "کشف سند مرتبط، خلاصه‌سازی کنترل‌شده و استخراج بندهای کلیدی.",
    challengesFa:
      "مسئولیت حرفه‌ای و نیاز به ردیابی منبع هر جمله.",
    offeringsFa:
      "RAG با استناد اجباری، NER برای طرف‌ها و تاریخ‌ها، طبقه‌بندی پرونده، و گردش کار تأیید انسانی قبل از هر اقدام خارجی.",
    relatedServiceSlugs: [
      "rag-enterprise",
      "entity-linking-resolution",
      "document-classification-routing",
      "llm-guardrails",
    ],
  },
  {
    slug: "hr-recruitment",
    titleFa: "منابع انسانی و استخدام",
    summaryFa:
      "غربال‌گری اولیه رزومه، هم‌ترازی مهارت و تحلیل رضایت کارکنان.",
    challengesFa:
      "انصاف استخدام، حریم داوطلب و جلوگیری از سوگیری مدل.",
    offeringsFa:
      "جستجوی معنایی روی رزومه با ماسک اطلاعات حساس، مدل‌های توصیفی با ممیزی سوگیری، تحلیل احساس نظرسنجی‌ها، و سیاست نگه‌داری داده.",
    relatedServiceSlugs: [
      "semantic-search-internal",
      "sentiment-intent-analysis",
      "privacy-preserving-ml",
      "supervised-learning",
    ],
  },
  {
    slug: "travel-hospitality",
    titleFa: "گردشگری و مهمان‌نوازی",
    summaryFa:
      "پیش‌بینی اشغال، قیمت‌گذاری پویا و پیشنهاد تجربه شخصی‌شده.",
    challengesFa:
      "فصلی بودن شدید و وابستگی به رویدادهای غیرمنتظره.",
    offeringsFa:
      "پیش‌بینی تقاضا، توصیه‌گر بسته سفر، تحلیل بازخورد مهمان، و داشبورد عملیاتی برای شعبه‌ها.",
    relatedServiceSlugs: [
      "time-series-forecasting",
      "recommender-systems",
      "sentiment-intent-analysis",
      "bi-dashboards-embedded",
    ],
  },
  {
    slug: "aviation-transport",
    titleFa: "هوانوردی و حمل‌ونقل سنگین",
    summaryFa:
      "پایش عملیات، پیش‌بینی تأخیر و نگهداری ناوگان.",
    challengesFa:
      "ایمنی حیاتی، داده حجیم سنسور و الزام مستندسازی.",
    offeringsFa:
      "سری زمانی و ناهنجاری برای KPI عملیاتی، نگهداری پیش‌بینانه، داشبورد مدیریتی، و اتصال به جریان رویداد برای هشدار.",
    relatedServiceSlugs: [
      "time-series-forecasting",
      "anomaly-detection",
      "predictive-maintenance",
      "real-time-streaming-pipelines",
    ],
  },
  {
    slug: "mining-heavy-industry",
    titleFa: "معدن و صنایع سنگین",
    summaryFa:
      "ایمنی میدانی، پیش‌بینی خرابی ماشین‌آلات و بهینه‌سازی مصرف سوخت.",
    challengesFa:
      "محیط خشن، اتصال ناپایدار و ریسک ایمنی.",
    offeringsFa:
      "بینایی برای هشدار ایمنی، نگهداری پیش‌بینانه، استنتاج لبه با به‌روزرسانی کنترل‌شده، و داشبورد برای سرپرست شیفت.",
    relatedServiceSlugs: [
      "object-detection-tracking",
      "predictive-maintenance",
      "edge-inference-iot",
      "noise-robust-audio-ml",
    ],
  },
  {
    slug: "cybersecurity-soc",
    titleFa: "امنیت سایبری و مرکز عملیات امنیت",
    summaryFa:
      "اولویت‌بندی هشدار، تشخیص ناهنجاری ترافیک و خلاصه رویداد برای تحلیل‌گر.",
    challengesFa:
      "حجم هشدار و خستگی تحلیل‌گر؛ نیاز به توضیح قابل اعتماد.",
    offeringsFa:
      "مدل‌های رتبه‌بندی هشدار، سری زمانی روی متریک‌های شبکه، دستیار خلاصه لاگ با RAG داخلی، و پایش انحراف مدل.",
    relatedServiceSlugs: [
      "learning-to-rank",
      "anomaly-detection",
      "rag-enterprise",
      "model-monitoring-drift",
    ],
  },
  {
    slug: "gaming",
    titleFa: "بازی و سرگرمی تعاملی",
    summaryFa:
      "تشخیص تقلب، matchmaking متعادل و تحلیل رفتار بازیکن.",
    challengesFa:
      "نیاز به تأخیر بسیار پایین و تعادل انصاف.",
    offeringsFa:
      "ناهنجاری رفتار، مدل‌های رتبه‌بندی، آزمایش A/B برای ویژگی‌ها، و داشبورد محصول برای تصمیم‌های روزانه.",
    relatedServiceSlugs: [
      "anomaly-detection",
      "learning-to-rank",
      "ab-testing-experimentation",
      "reinforcement-simulated-control",
    ],
  },
  {
    slug: "professional-services",
    titleFa: "خدمات حرفه‌ای و مشاوره",
    summaryFa:
      "خودکارسازی تهیه گزارش، جستجوی دانش داخلی و پایش کیفیت تحویل.",
    challengesFa:
      "دانش پراکنده در ایمیل و فایل و فشار زمانی تحویل.",
    offeringsFa:
      "RAG سازمانی، طبقه‌بندی اسناد، عامل‌های کاری با تأیید انسانی، و داشبورد بهره‌وری تیم.",
    relatedServiceSlugs: [
      "rag-enterprise",
      "document-classification-routing",
      "ai-agents-workflows",
      "semantic-search-internal",
    ],
  },
  {
    slug: "software-saas",
    titleFa: "نرم‌افزار و SaaS",
    summaryFa:
      "جستجوی درون‌محصول، دستیار پشتیبانی و آزمایش مداوم ویژگی‌ها.",
    challengesFa:
      "چرخه انتشار سریع و نیاز به ارزیابی رگرسیون.",
    offeringsFa:
      "جستجوی معنایی داخل مستندات، RAG برای پاسخ به تیکت، خط لوله MLOps و آزمایش A/B برای مدل‌های رتبه‌بندی.",
    relatedServiceSlugs: [
      "semantic-search-internal",
      "rag-enterprise",
      "ml-ci-cd-pipelines",
      "ab-testing-experimentation",
    ],
  },
  {
    slug: "smart-cities-civic",
    titleFa: "شهر هوشمند و خدمات شهری",
    summaryFa:
      "تحلیل ترافیک، ایمنی عمومی و بهینه‌سازی مصرف منابع شهری.",
    challengesFa:
      "حریم شهروند و شفافیت استفاده از داده.",
    offeringsFa:
      "تحلیل ویدئویی با حریم، سری زمانی برای سنسور شهری، داشبورد شهرداری، و سیاست نگه‌داری داده شفاف.",
    relatedServiceSlugs: [
      "video-analytics-occupancy",
      "time-series-forecasting",
      "data-governance-catalog",
      "privacy-preserving-ml",
    ],
  },
];
