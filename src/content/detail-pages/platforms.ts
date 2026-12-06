import type { DetailPageContent } from "../detail-types";
import { bi, qf } from "./bi";

const webDevelopment = bi("Web Development", "Веброзробка");

export const platformPages: DetailPageContent[] = [
  {
    slug: "wordpress",
    category: "platform",
    svcTitle: bi("WordPress", "WordPress"),
    bcSection: webDevelopment,
    heroHl1: bi("WordPress.", "WordPress."),
    heroHl2: bi("Launch Fast. Rank Faster.", "Запускай швидко. Ранжуйся ще швидше."),
    heroLead: bi(
      "Custom WordPress sites built for speed, SEO and easy content management — not bloated theme clones. From corporate sites to WooCommerce stores.",
      "Кастомні сайти на WordPress, побудовані заради швидкості, SEO та зручного керування контентом — а не роздуті клони шаблонів. Від корпоративних сайтів до магазинів на WooCommerce.",
    ),
    whatBody: bi(
      "A WordPress site engineered like a product: lightweight custom theme, clean architecture, Core Web Vitals in the green and an admin panel your team actually understands. No page-builder spaghetti unless you want it.",
      "Сайт на WordPress, спроєктований як продукт: легка кастомна тема, чиста архітектура, Core Web Vitals у зеленій зоні та адмінка, яку ваша команда справді розуміє. Без спагеті з page-builder'ів, якщо ви цього не хочете.",
    ),
    checklist: [
      bi("Custom theme development (no bloated templates)", "Розробка кастомної теми (без роздутих шаблонів)"),
      bi("WooCommerce setup and payment integration", "Налаштування WooCommerce та інтеграція оплати"),
      bi("Speed optimization (90+ PageSpeed target)", "Оптимізація швидкості (ціль 90+ PageSpeed)"),
      bi("On-page SEO structure and schema markup", "On-page SEO-структура та розмітка schema"),
      bi("Security hardening and backups", "Посилення безпеки та резервні копії"),
      bi("Multilingual setup (EN/UA and more)", "Багатомовне налаштування (EN/UA та інші)"),
      bi("Admin training and documentation", "Навчання команди та документація"),
    ],
    quickFacts: [
      qf("Typical budget", "Типовий бюджет", "from $1,200 per project", "від $1 200 за проєкт"),
      qf("Timeline", "Терміни", "2–6 weeks", "2–6 тижнів"),
      qf("Best for", "Підходить для", "Corporate sites, blogs, WooCommerce", "Корпоративних сайтів, блогів, WooCommerce"),
      qf("Handover", "Передача проєкту", "Full ownership, docs included", "Повне право власності, документація включена"),
    ],
    decisionTitle: bi(
      "Why clients pick WordPress with us: speed, SEO and a site they can edit themselves",
      "Чому клієнти обирають WordPress саме з нами: швидкість, SEO і сайт, який можна редагувати самостійно",
    ),
    decisionLead: bi(
      "Clients choose our WordPress builds when they see real PageSpeed scores, clean SEO structure and an admin panel that doesn't require a developer for every text change.",
      "Клієнти обирають наші сайти на WordPress, коли бачать реальні показники PageSpeed, чисту SEO-структуру та адмінку, де не потрібен розробник для кожної зміни тексту.",
    ),
    decisionTags: [
      bi("90+ PageSpeed target", "Ціль 90+ PageSpeed"),
      bi("SEO-ready architecture", "SEO-готова архітектура"),
      bi("Editable without a developer", "Редагування без розробника"),
    ],
    decisionCardTexts: [
      bi(
        "Your content structure, competitors' sites, hosting setup and what you need to edit yourself.",
        "Структуру вашого контенту, сайти конкурентів, налаштування хостингу та що вам потрібно редагувати самостійно.",
      ),
      bi(
        "Sitemap proposal, design direction, fixed quote and a realistic launch date.",
        "Пропозицію структури сайту, напрям дизайну, фіксовану вартість і реалістичну дату запуску.",
      ),
      bi(
        "Within 2 business days with a detailed project proposal.",
        "Протягом 2 робочих днів із детальною пропозицією проєкту.",
      ),
    ],
    tools: ["WordPress", "WooCommerce", "Elementor", "ACF", "PHP", "MySQL"],
  },
  {
    slug: "opencart",
    category: "platform",
    svcTitle: bi("OpenCart", "OpenCart"),
    bcSection: webDevelopment,
    heroHl1: bi("OpenCart.", "OpenCart."),
    heroHl2: bi("Lean Store. Full Control.", "Легкий магазин. Повний контроль."),
    heroLead: bi(
      "OpenCart stores without licence fees and monthly platform costs — full control over code, hosting and checkout. Built and optimized for conversion.",
      "Магазини на OpenCart без ліцензійних платежів і щомісячної плати за платформу — повний контроль над кодом, хостингом і оформленням замовлення. Побудовані та оптимізовані під конверсію.",
    ),
    whatBody: bi(
      "An OpenCart store that stays fast at thousands of SKUs: custom design on Journal or a fully custom theme, payment and delivery integrations for your market, and a catalog structure built for SEO from day one.",
      "Магазин на OpenCart, який залишається швидким навіть при тисячах SKU: кастомний дизайн на Journal або повністю кастомна тема, інтеграції оплати й доставки під ваш ринок і структура каталогу, побудована під SEO з першого дня.",
    ),
    checklist: [
      bi("Store setup and custom theme", "Налаштування магазину та кастомна тема"),
      bi("Payment gateways (Stripe, LiqPay, cards)", "Платіжні шлюзи (Stripe, LiqPay, картки)"),
      bi("Delivery integrations (Nova Poshta and others)", "Інтеграції доставки (Нова Пошта та інші)"),
      bi("Catalog structure and product import", "Структура каталогу та імпорт товарів"),
      bi("Speed optimization and caching", "Оптимізація швидкості та кешування"),
      bi("SEO-friendly URLs and meta templates", "SEO-дружні URL та шаблони метаданих"),
      bi("Admin training and documentation", "Навчання команди та документація"),
    ],
    quickFacts: [
      qf("Typical budget", "Типовий бюджет", "from $1,500 per store", "від $1 500 за магазин"),
      qf("Timeline", "Терміни", "3–8 weeks", "3–8 тижнів"),
      qf("Best for", "Підходить для", "Mid-size catalogs, local e-commerce", "Каталогів середнього розміру, локального e-commerce"),
      qf("Platform fees", "Платежі за платформу", "None — open source", "Відсутні — open source"),
    ],
    decisionTitle: bi(
      "Why clients pick OpenCart with us: no platform fees and full ownership of the store",
      "Чому клієнти обирають OpenCart саме з нами: без платежів за платформу та повне володіння магазином",
    ),
    decisionLead: bi(
      "Clients choose OpenCart when they want e-commerce without monthly platform costs, with local payments and delivery working out of the box.",
      "Клієнти обирають OpenCart, коли хочуть e-commerce без щомісячної плати за платформу, з локальними платежами й доставкою, які працюють одразу з коробки.",
    ),
    decisionTags: [
      bi("No monthly platform fees", "Без щомісячної плати за платформу"),
      bi("Local payments & delivery", "Локальні платежі й доставка"),
      bi("Fast at large catalogs", "Швидкість при великих каталогах"),
    ],
    decisionCardTexts: [
      bi(
        "Your catalog size, payment and delivery requirements and current store performance if migrating.",
        "Розмір вашого каталогу, вимоги до оплати й доставки та поточну продуктивність магазину, якщо це міграція.",
      ),
      bi(
        "Store architecture plan, integration list, fixed quote and migration roadmap if needed.",
        "План архітектури магазину, список інтеграцій, фіксовану вартість і план міграції за потреби.",
      ),
      bi(
        "Within 2 business days with a detailed store proposal.",
        "Протягом 2 робочих днів із детальною пропозицією магазину.",
      ),
    ],
    tools: ["OpenCart", "PHP", "MySQL", "Journal", "Stripe", "LiqPay"],
  },
  {
    slug: "shopify",
    category: "platform",
    svcTitle: bi("Shopify", "Shopify"),
    bcSection: webDevelopment,
    heroHl1: bi("Shopify.", "Shopify."),
    heroHl2: bi("Sell Everywhere. Scale Easy.", "Продавай всюди. Масштабуйся легко."),
    heroLead: bi(
      "Shopify and Shopify Plus stores built for conversion — custom themes, app integrations and checkout optimization backed by performance marketing experience.",
      "Магазини на Shopify та Shopify Plus, побудовані під конверсію — кастомні теми, інтеграції застосунків і оптимізація оформлення замовлення, підкріплені досвідом у performance-маркетингу.",
    ),
    whatBody: bi(
      "A Shopify store designed by people who also run ads into stores every day: conversion-first theme, tracking that actually works (GA4, pixels, server-side), and email flows in Klaviyo ready from launch.",
      "Магазин на Shopify, спроєктований людьми, які щодня самі ведуть рекламу в магазини: тема з фокусом на конверсію, трекінг, який справді працює (GA4, пікселі, серверний трекінг), і email-ланцюжки в Klaviyo, готові з моменту запуску.",
    ),
    checklist: [
      bi("Custom Liquid theme or premium theme setup", "Кастомна тема на Liquid або налаштування преміум-теми"),
      bi("Conversion-focused product and cart pages", "Сторінки товару та кошика з фокусом на конверсію"),
      bi("GA4, Meta Pixel and server-side tracking", "GA4, Meta Pixel і серверний трекінг"),
      bi("Klaviyo email flows (welcome, cart, post-purchase)", "Email-ланцюжки в Klaviyo (привітальний, кошик, після покупки)"),
      bi("App stack selection and configuration", "Підбір і налаштування стеку застосунків"),
      bi("Migration from other platforms", "Міграція з інших платформ"),
      bi("Launch checklist and training", "Чек-лист запуску та навчання"),
    ],
    quickFacts: [
      qf("Typical budget", "Типовий бюджет", "from $1,800 per store", "від $1 800 за магазин"),
      qf("Timeline", "Терміни", "3–6 weeks", "3–6 тижнів"),
      qf("Best for", "Підходить для", "D2C brands, international sales", "D2C-брендів, міжнародних продажів"),
      qf("Marketing-ready", "Готовність до маркетингу", "Tracking + email from day one", "Трекінг та email з першого дня"),
    ],
    decisionTitle: bi(
      "Why clients pick Shopify with us: stores built by marketers, not just developers",
      "Чому клієнти обирають Shopify саме з нами: магазини, побудовані маркетологами, а не лише розробниками",
    ),
    decisionLead: bi(
      "Clients choose our Shopify builds when they see conversion-first design, correct tracking setup and email flows working from launch day.",
      "Клієнти обирають наші магазини на Shopify, коли бачать дизайн з фокусом на конверсію, правильне налаштування трекінгу та email-ланцюжки, які працюють з дня запуску.",
    ),
    decisionTags: [
      bi("Conversion-first design", "Дизайн з фокусом на конверсію"),
      bi("Tracking done right", "Правильно налаштований трекінг"),
      bi("Email flows from day one", "Email-ланцюжки з першого дня"),
    ],
    decisionCardTexts: [
      bi(
        "Your product range, target markets, current conversion data and app requirements.",
        "Ваш асортимент товарів, цільові ринки, поточні дані конверсії та вимоги до застосунків.",
      ),
      bi(
        "Theme direction, app stack proposal, tracking plan and fixed quote.",
        "Напрям теми, пропозицію стеку застосунків, план трекінгу та фіксовану вартість.",
      ),
      bi(
        "Within 2 business days with a detailed store proposal.",
        "Протягом 2 робочих днів із детальною пропозицією магазину.",
      ),
    ],
    tools: ["Shopify", "Liquid", "Hydrogen", "Klaviyo", "Meta Ads", "GA4"],
  },
  {
    slug: "magento",
    category: "platform",
    svcTitle: bi("Magento", "Magento"),
    bcSection: webDevelopment,
    heroHl1: bi("Magento.", "Magento."),
    heroHl2: bi("Enterprise Power. Your Rules.", "Потужність enterprise. Ваші правила."),
    heroLead: bi(
      "Magento 2 / Adobe Commerce development for complex catalogs, B2B pricing and multi-store setups — where template platforms hit their limits.",
      "Розробка на Magento 2 / Adobe Commerce для складних каталогів, B2B-ціноутворення та мультимагазинних конфігурацій — там, де шаблонні платформи вичерпують свої можливості.",
    ),
    whatBody: bi(
      "Magento built for scale: multi-store and multi-currency architecture, B2B price lists and customer groups, ERP/CRM integrations and the caching stack (Redis, Varnish, ElasticSearch) that keeps big catalogs fast.",
      "Magento, побудований для масштабу: архітектура для кількох магазинів і валют, B2B-прайс-листи та групи клієнтів, інтеграції з ERP/CRM та стек кешування (Redis, Varnish, ElasticSearch), який тримає великі каталоги швидкими.",
    ),
    checklist: [
      bi("Magento 2 store development or upgrade", "Розробка магазину на Magento 2 або оновлення"),
      bi("Multi-store and multi-currency setup", "Налаштування кількох магазинів і валют"),
      bi("B2B features: price lists, customer groups, quotes", "B2B-функції: прайс-листи, групи клієнтів, комерційні пропозиції"),
      bi("ERP, CRM and warehouse integrations", "Інтеграції з ERP, CRM і складським обліком"),
      bi("Performance stack: Redis, Varnish, ElasticSearch", "Стек продуктивності: Redis, Varnish, ElasticSearch"),
      bi("Custom module development", "Розробка кастомних модулів"),
      bi("Ongoing support and maintenance", "Постійна підтримка та супровід"),
    ],
    quickFacts: [
      qf("Typical budget", "Типовий бюджет", "from $5,000 per project", "від $5 000 за проєкт"),
      qf("Timeline", "Терміни", "8–16 weeks", "8–16 тижнів"),
      qf("Best for", "Підходить для", "Large catalogs, B2B, multi-store", "Великих каталогів, B2B, мультимагазинів"),
      qf("Integrations", "Інтеграції", "ERP, CRM, warehouses", "ERP, CRM, складський облік"),
    ],
    decisionTitle: bi(
      "Why clients pick Magento with us: enterprise features without enterprise chaos",
      "Чому клієнти обирають Magento саме з нами: enterprise-функції без enterprise-хаосу",
    ),
    decisionLead: bi(
      "Clients choose Magento when their catalog, pricing logic or B2B requirements outgrow simpler platforms — and pick us for predictable delivery and performance.",
      "Клієнти обирають Magento, коли каталог, логіка ціноутворення чи B2B-вимоги переростають простіші платформи, — і обирають нас за передбачувані терміни та продуктивність.",
    ),
    decisionTags: [
      bi("B2B & multi-store ready", "Готовність до B2B і мультимагазинів"),
      bi("ERP/CRM integrations", "Інтеграції з ERP/CRM"),
      bi("Performance at scale", "Продуктивність при масштабуванні"),
    ],
    decisionCardTexts: [
      bi(
        "Catalog complexity, pricing logic, required integrations and current infrastructure.",
        "Складність каталогу, логіку ціноутворення, необхідні інтеграції та поточну інфраструктуру.",
      ),
      bi(
        "Technical architecture, integration map, phased delivery plan and budget estimate.",
        "Технічну архітектуру, карту інтеграцій, поетапний план впровадження та оцінку бюджету.",
      ),
      bi(
        "Within 3–5 business days with a detailed technical specification.",
        "Протягом 3–5 робочих днів із детальною технічною специфікацією.",
      ),
    ],
    tools: ["Magento 2", "PHP", "ElasticSearch", "Redis", "Varnish", "MySQL"],
  },
];
