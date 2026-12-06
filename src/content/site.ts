import type { BiDict } from "./dictionary";

// Shared chrome copy: header nav, footer contact form, book-a-call modal.
// Extracted verbatim from the original site's i18n dictionaries (identical
// across all 38 pages), with two small fixes:
//  - footer_title was kept in English on both locales early on as a
//    deliberate brand tagline; flagged later as a real dissonance (an
//    English CTA on an otherwise fully-Ukrainian page) and translated for
//    uk accordingly — see the uk block below.
//  - form_source / footer_who_* were dead keys with no matching form field
//    in the live markup; dropped except footer_who_* which the blog
//    author byline genuinely uses.
export const siteDict: BiDict = {
  en: {
    nav_about: "About",
    nav_services: "Services",
    nav_industries: "Industries",
    // Kept as the English brand term in both locales on purpose — same
    // precedent as the "SaaS" industry name never being translated. Naming
    // rules for this direction require "AI Video" to appear as-is
    // everywhere in the UI, never localized or renamed.
    nav_ai_video: "AI VIDEO",
    nav_cases: "Portfolio",
    nav_blog: "Blog",
    nav_contact_link: "Contact",
    nav_book_call: "Book a Call",
    nav_cta: "Get in Touch",
    bc_home: "Home",

    footer_title: "Let's build something<br/>that can't be ignored",
    footer_who_name: "Agency founder",
    footer_who_role: "16+ years in performance marketing",

    form_name: "Name",
    form_name_ph: "Your name",
    form_email: "Email",
    form_email_ph: "example@gmail.com",
    form_phone: "Phone Number",
    form_phone_ph: "+380 50 123 4567",
    form_telegram: "Telegram",
    form_telegram_ph: "@username",
    form_msg: "Describe your idea",
    form_msg_ph: "How can we help you?",
    form_budget: "What's your budget?",
    form_budget_choose: "Choose an option here",
    form_budget_unsure: "Not sure yet",
    form_source: "How did you hear about us?",
    form_source_ph: "Select an option (optional)",
    form_source_google_ads: "Google Ads",
    form_source_meta_ads: "Meta Ads",
    form_source_referral: "Referrals",
    form_source_media: "Media",
    form_files: "Files (optional)",
    form_files_main: "Drag & drop your files or",
    form_files_browse: "Browse",
    form_files_sub: "You can upload ZIP, PDF, PAGES, DOC, etc. Up to 5 MB each.",
    form_file_too_large: "is larger than 5 MB and was not added.",
    form_submit: "Send request",
    form_submitting: "Sending…",
    form_sent: "Request sent ✓",
    form_error: "Something went wrong. Please try again or email us directly.",
    form_note: "We reply within one business day.",
    form_required: "This field is required.",
    form_invalid_email: "Enter a valid email address.",

    footer_calculator: "Calculator",
    footer_utm: "UTM Generator",
    footer_google_ads: "Google Ads Generator",
    footer_policies: "Policies",
    footer_rights: "yan-si.io · © 2026 · All rights reserved",

    modal_title: "Book a call",
    modal_subtitle: "Choose a time that works for you",
    modal_name: "Name",
    modal_phone: "Phone",
    modal_day: "Choose day",
    modal_time: "Choose time",
    modal_submit: "Send booking",
    modal_telegram: "Telegram",
    modal_success: "Thanks! We'll confirm your slot shortly.",
    modal_book_error: "Please fill in your name, phone, a day and a time.",

    blog_read_more: "Read article",
    toc_title: "In this article",
    related_posts: "Keep reading",
    article_cta: "Talk about your project",
  },
  uk: {
    nav_about: "Про мене",
    nav_services: "Послуги",
    nav_industries: "Галузі",
    nav_ai_video: "AI VIDEO",
    nav_cases: "Портфоліо",
    nav_blog: "Блог",
    nav_contact_link: "Контакти",
    nav_book_call: "Забронювати дзвінок",
    nav_cta: "Зв'язатися",
    bc_home: "Головна",

    footer_title: "Створімо щось,<br/>що неможливо ігнорувати",
    footer_who_name: "Засновник агентства",
    footer_who_role: "16+ років у перформанс-маркетингу",

    form_name: "Ім'я",
    form_name_ph: "Ваше ім'я",
    form_email: "Email",
    form_email_ph: "example@gmail.com",
    form_phone: "Номер телефону",
    form_phone_ph: "+380 50 123 4567",
    form_telegram: "Telegram",
    form_telegram_ph: "@username",
    form_msg: "Опишіть вашу ідею",
    form_msg_ph: "Як ми можемо вам допомогти?",
    form_budget: "Який ваш бюджет?",
    form_budget_choose: "Оберіть варіант",
    form_budget_unsure: "Ще не знаю",
    form_source: "Як ви про нас дізнались?",
    form_source_ph: "Оберіть варіант (необов'язково)",
    form_source_google_ads: "Google Ads",
    form_source_meta_ads: "Meta Ads",
    form_source_referral: "Рекомендації",
    form_source_media: "Медіа",
    form_files: "Файли (необов'язково)",
    form_files_main: "Перетягніть файли або",
    form_files_browse: "Виберіть",
    form_files_sub: "ZIP, PDF, PAGES, DOC та інші — до 5 МБ кожен.",
    form_file_too_large: "більше 5 МБ і не був доданий.",
    form_submit: "Залишити заявку",
    form_submitting: "Надсилаємо…",
    form_sent: "Заявку надіслано ✓",
    form_error: "Щось пішло не так. Спробуйте ще раз або напишіть нам напряму.",
    form_note: "Відповідаємо протягом робочого дня.",
    form_required: "Обов'язкове поле.",
    form_invalid_email: "Введіть коректний email.",

    footer_calculator: "Калькулятор",
    footer_utm: "UTM Генератор",
    footer_google_ads: "Google Ads Генератор",
    footer_policies: "Політика",
    footer_rights: "yan-si.io · © 2026 · Усі права захищені",

    modal_title: "Забронювати дзвінок",
    modal_subtitle: "Виберіть зручний час",
    modal_name: "Ім'я",
    modal_phone: "Телефон",
    modal_day: "Виберіть день",
    modal_time: "Виберіть час",
    modal_submit: "Надіслати бронювання",
    modal_telegram: "Telegram",
    modal_success: "Дякуємо! Скоро підтвердимо час дзвінка.",
    modal_book_error: "Заповніть ім'я, телефон, день і час.",

    blog_read_more: "Читати статтю",
    toc_title: "У цій статті",
    related_posts: "Читайте далі",
    article_cta: "Обговорити ваш проєкт",
  },
};

export const days = {
  en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  uk: ["Понеділок", "Вівторок", "Середа", "Четвер", "П'ятниця", "Субота"],
};

export const times = [
  "09:00-10:00",
  "11:00-12:00",
  "13:00-14:00",
  "15:00-16:00",
  "17:00-18:00",
  "18:00-19:00",
];

// Mega-menu / mobile-menu navigation structure. Paths are locale-neutral;
// the Header component resolves them through next-intl's <Link>.
export const marketingServices = [
  { slug: "google-ads", en: "Google Ads", uk: "Google Ads" },
  { slug: "bing-ads", en: "Bing Ads", uk: "Bing Ads" },
  { slug: "meta-ads", en: "Meta Ads", uk: "Meta Ads" },
  { slug: "tiktok-ads", en: "TikTok Ads", uk: "TikTok Ads" },
  { slug: "x-ads", en: "X Ads", uk: "X Ads" },
  { slug: "youtube-ads", en: "YouTube Ads", uk: "YouTube Ads" },
  { slug: "seo", en: "SEO Promotion", uk: "SEO-просування" },
  { slug: "email-marketing", en: "Email Marketing", uk: "Email-маркетинг" },
  { slug: "content-marketing", en: "Content Marketing", uk: "Контент-маркетинг" },
].map((s) => ({ ...s, href: `/services/${s.slug}` }));

export const developmentServices = [
  { slug: "blockchain-development", en: "Blockchain Development", uk: "Розробка на блокчейні" },
  {
    slug: "nft-marketplace-development-services",
    en: "NFT Marketplace Development",
    uk: "Розробка NFT-маркетплейсів",
  },
  { slug: "web-development-services", en: "Web Development", uk: "Веброзробка" },
  { slug: "ai-development-services", en: "AI Development", uk: "AI-розробка" },
  { slug: "custom-ai-agents", en: "Custom AI Agents", uk: "Кастомні AI-агенти" },
].map((s) => ({ ...s, href: `/${s.slug}` }));

export const websitePlatforms = [
  { slug: "wordpress", en: "WordPress", uk: "WordPress" },
  { slug: "opencart", en: "OpenCart", uk: "OpenCart" },
  { slug: "shopify", en: "Shopify", uk: "Shopify" },
  { slug: "magento", en: "Magento", uk: "Magento" },
].map((s) => ({ ...s, href: `/web-development-services/${s.slug}` }));

export const industries = [
  { slug: "fintech-blockchain", en: "FinTech & Blockchain", uk: "Фінтех і блокчейн" },
  { slug: "healthtech-medtech", en: "HealthTech & MedTech", uk: "HealthTech і MedTech" },
  { slug: "supply-chain-logistics", en: "Supply Chain & Logistics", uk: "Логістика і supply chain" },
  { slug: "retail-ecommerce", en: "Retail & E-commerce", uk: "Ритейл і e-commerce" },
  { slug: "travel-education", en: "Travel & Education", uk: "Подорожі й освіта" },
  { slug: "specialized-industries", en: "Specialized Industries", uk: "Спеціалізовані галузі" },
  { slug: "saas", en: "SaaS", uk: "SaaS" },
].map((s) => ({ ...s, href: `/industries/${s.slug}` }));
