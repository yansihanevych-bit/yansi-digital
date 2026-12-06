import type { DetailPageContent } from "../detail-types";
import { bi, qf } from "./bi";

// Content ported from the original site's marketing-service pages
// (google-ads.html, bing-ads.html, ...). English text is taken verbatim
// from each page's rendered markup (not the embedded i18n dict, which for
// several fields — see project notes — silently never applied). Ukrainian
// is a genuine new translation, since the original never actually
// delivered working Ukrainian copy for this content either.
export const marketingPages: DetailPageContent[] = [
  {
    slug: "google-ads",
    category: "marketing",
    svcTitle: bi("Google Ads", "Google Ads"),
    heroHl1: bi("Google Ads.", "Google Ads."),
    heroHl2: bi("Drive Revenue.", "Генеруйте дохід."),
    heroLead: bi(
      "Search and Shopping campaigns optimized around your unit economics. Every impression, click, and conversion tracked back to revenue.",
      "Кампанії в Пошуку та Shopping, оптимізовані під вашу unit-економіку. Кожен показ, клік і конверсія відстежуються аж до доходу.",
    ),
    whatBody: bi(
      "Google Ads is the core of performance marketing for most businesses. We build campaigns that prioritize ROAS and CPA over vanity metrics — focusing on what matters: revenue per dollar spent.",
      "Google Ads — основа performance-маркетингу для більшості бізнесів. Ми будуємо кампанії, де пріоритет — ROAS і CPA, а не показникові метрики: фокус на тому, що справді важливо — доході на кожен витрачений долар.",
    ),
    checklist: [
      bi("Account structure audit and rebuild", "Аудит і перебудова структури акаунта"),
      bi("Search and Shopping campaign setup", "Налаштування кампаній у Пошуку та Shopping"),
      bi("Keyword research and negative keyword lists", "Дослідження ключових слів і списки мінус-слів"),
      bi("Bid strategy configuration (Target CPA, ROAS)", "Налаштування стратегії ставок (Target CPA, ROAS)"),
      bi("Ad copy testing and optimization", "Тестування та оптимізація рекламних текстів"),
      bi("Weekly performance reviews and adjustments", "Щотижневий аналіз ефективності та коригування"),
      bi("Conversion tracking and GA4 integration", "Налаштування трекінгу конверсій та інтеграція з GA4"),
      bi("Landing page recommendations", "Рекомендації щодо посадкових сторінок"),
    ],
    quickFacts: [
      qf("Min. ad spend", "Мін. рекламний бюджет", "$1,000/mo", "$1 000/міс"),
      qf("Setup time", "Час на запуск", "1–2 weeks", "1–2 тижні"),
      qf("Core metrics", "Ключові метрики", "ROAS, CPA, CTR", "ROAS, CPA, CTR"),
      qf("Best for", "Підходить для", "E-commerce, SaaS", "E-commerce, SaaS"),
    ],
    decisionTitle: bi(
      "What makes clients choose Google Ads management: proven ROAS and transparent metrics",
      "Чому клієнти обирають ведення Google Ads: доведений ROAS і прозорі метрики",
    ),
    decisionLead: bi(
      "Clients pick a Google Ads partner when they see consistent ROAS improvement, clear budget tracking, and weekly optimization reports.",
      "Клієнти обирають партнера з Google Ads, коли бачать стабільне зростання ROAS, прозорий облік бюджету та щотижневі звіти з оптимізації.",
    ),
    decisionTags: [
      bi("Weekly optimization reports", "Щотижневі звіти з оптимізації"),
      bi("ROAS-focused strategy", "Стратегія з фокусом на ROAS"),
      bi("Keyword performance tracking", "Відстеження ефективності ключових слів"),
    ],
    decisionCardTexts: [
      bi(
        "Current Google Ads structure, keyword performance, conversion tracking setup and landing page quality.",
        "Поточну структуру Google Ads, ефективність ключових слів, налаштування трекінгу конверсій і якість посадкових сторінок.",
      ),
      bi(
        "Account audit, restructuring plan, target CPA/ROAS and realistic monthly budget estimate.",
        "Аудит акаунта, план перебудови, цільові CPA/ROAS і реалістичну оцінку місячного бюджету.",
      ),
      bi(
        "Usually within 2-3 business days via email with detailed recommendations.",
        "Зазвичай протягом 2–3 робочих днів на email із детальними рекомендаціями.",
      ),
    ],
    tools: ["GA", "GA4", "GTM", "HS", "SC", "Merchant"],
  },
  {
    slug: "bing-ads",
    category: "marketing",
    svcTitle: bi("Bing Ads", "Bing Ads"),
    heroHl1: bi("Bing Ads.", "Bing Ads."),
    heroHl2: bi("Lower CPC.", "Нижчий CPC."),
    heroLead: bi(
      "Bing's audience skews older, wealthier, and more professional. If you're not running here, you're leaving money on the table.",
      "Аудиторія Bing старша, заможніша і більш професійна. Якщо ви тут не рекламуєтесь — втрачаєте гроші.",
    ),
    whatBody: bi(
      "Bing is often overlooked — but CPCs are 30–50% lower than Google, and conversion rates are often higher in B2B and finance niches. We help you capitalize on that.",
      "Bing часто недооцінюють — але CPC тут на 30–50% нижчий, ніж у Google, а конверсія в B2B і фінансових нішах часто вища. Ми допомагаємо на цьому заробити.",
    ),
    checklist: [
      bi("Account structure and setup", "Структура та налаштування акаунта"),
      bi("Keyword import from Google Ads", "Імпорт ключових слів із Google Ads"),
      bi("Bid adjustment strategies", "Стратегії коригування ставок"),
      bi("Ad copy optimization for Bing's audience", "Оптимізація рекламних текстів під аудиторію Bing"),
      bi("Weekly performance monitoring", "Щотижневий моніторинг ефективності"),
      bi("Bid management and scaling", "Управління ставками та масштабування"),
      bi("Quarterly strategy review", "Щоквартальний перегляд стратегії"),
    ],
    quickFacts: [
      qf("Min. ad spend", "Мін. рекламний бюджет", "$600/mo", "$600/міс"),
      qf("Setup time", "Час на запуск", "3–5 days", "3–5 днів"),
      qf("Core metrics", "Ключові метрики", "CPA, CTR, ROAS", "CPA, CTR, ROAS"),
      qf("Best for", "Підходить для", "B2B, finance, professional services", "B2B, фінанси, професійні послуги"),
    ],
    decisionTitle: bi(
      "What makes clients choose Bing Ads: lower CPCs and high-intent audiences",
      "Чому клієнти обирають Bing Ads: нижчий CPC і аудиторія з високим наміром",
    ),
    decisionLead: bi(
      "Clients trust Bing management when they see 30-50% lower CPCs, higher conversion rates and professional audience alignment.",
      "Клієнти довіряють ведення Bing, коли бачать CPC на 30–50% нижчий, вищу конверсію та відповідність професійній аудиторії.",
    ),
    decisionTags: [
      bi("Lower CPC guarantees", "Гарантовано нижчий CPC"),
      bi("B2B audience focus", "Фокус на B2B-аудиторію"),
      bi("Quick setup", "Швидкий запуск"),
    ],
    decisionCardTexts: [
      bi(
        "Current Google Ads performance, audience quality and Bing-specific opportunities.",
        "Поточну ефективність Google Ads, якість аудиторії та можливості, специфічні для Bing.",
      ),
      bi(
        "Account setup plan, keyword import strategy and estimated cost savings.",
        "План налаштування акаунта, стратегію імпорту ключових слів і оцінку економії.",
      ),
      bi(
        "Within 1 business day with CPC comparison analysis.",
        "Протягом 1 робочого дня з порівняльним аналізом CPC.",
      ),
    ],
    tools: ["Bing", "GA4", "SC", "GTM"],
  },
  {
    slug: "meta-ads",
    category: "marketing",
    svcTitle: bi("Meta Ads", "Meta Ads"),
    heroHl1: bi("Meta Ads.", "Meta Ads."),
    heroHl2: bi("Convert Audience.", "Конвертуйте аудиторію."),
    heroLead: bi(
      "Facebook and Instagram campaigns built on creative excellence and audience precision. Every campaign tied to your unit economics, not engagement metrics.",
      "Кампанії у Facebook та Instagram, побудовані на якісному креативі й точному таргетингу аудиторії. Кожна кампанія прив'язана до вашої unit-економіки, а не до метрик залученості.",
    ),
    whatBody: bi(
      "Meta has the best audience targeting in the world. We leverage that to build campaigns that reach people ready to buy — and track every conversion back to the creatives that drove it.",
      "Meta має найкращий у світі таргетинг аудиторії. Ми використовуємо це, щоб будувати кампанії, які доходять до людей, готових купувати, — і відстежуємо кожну конверсію аж до креативу, який її спричинив.",
    ),
    checklist: [
      bi("Audience research and segmentation", "Дослідження та сегментація аудиторії"),
      bi("Campaign structure (broad, lookalike, retargeting)", "Структура кампаній (broad, lookalike, ретаргетинг)"),
      bi("Creative testing framework (3–5 variations)", "Фреймворк тестування креативів (3–5 варіацій)"),
      bi("Conversion API setup for accurate tracking", "Налаштування Conversion API для точного трекінгу"),
      bi("Daily bid optimization", "Щоденна оптимізація ставок"),
      bi("Weekly creative refresh and rotation", "Щотижневе оновлення та ротація креативів"),
      bi("A/B testing documentation", "Документування A/B-тестів"),
      bi("Landing page conversion audit", "Аудит конверсії посадкової сторінки"),
    ],
    quickFacts: [
      qf("Min. ad spend", "Мін. рекламний бюджет", "$1,000/mo", "$1 000/міс"),
      qf("Setup time", "Час на запуск", "1–2 weeks", "1–2 тижні"),
      qf("Core metrics", "Ключові метрики", "ROAS, CTR, CPC", "ROAS, CTR, CPC"),
      qf("Best for", "Підходить для", "E-commerce, SaaS", "E-commerce, SaaS"),
    ],
    decisionTitle: bi(
      "What makes clients choose Meta Ads: creative performance and precise audience targeting",
      "Чому клієнти обирають Meta Ads: ефективність креативів і точний таргетинг аудиторії",
    ),
    decisionLead: bi(
      "Clients trust Meta Ads management when they see creative variations testing, audience segmentation, and consistent CTR/CPC improvements.",
      "Клієнти довіряють ведення Meta Ads, коли бачать тестування варіацій креативів, сегментацію аудиторії та стабільне покращення CTR/CPC.",
    ),
    decisionTags: [
      bi("Creative A/B testing", "A/B-тестування креативів"),
      bi("Audience segmentation", "Сегментація аудиторії"),
      bi("Conversion tracking", "Трекінг конверсій"),
    ],
    decisionCardTexts: [
      bi(
        "Current campaign structure, creative performance, audience setup and conversion pixel accuracy.",
        "Поточну структуру кампаній, ефективність креативів, налаштування аудиторій і точність пікселя конверсій.",
      ),
      bi(
        "Creative audit, audience recommendations, bid strategy and estimated monthly budget range.",
        "Аудит креативів, рекомендації щодо аудиторій, стратегію ставок і орієнтовний місячний бюджет.",
      ),
      bi(
        "Within 2 business days with actionable recommendations and testing roadmap.",
        "Протягом 2 робочих днів із практичними рекомендаціями та планом тестування.",
      ),
    ],
    tools: ["MA", "GA4", "Pixel", "HS", "Merchant", "GTM"],
  },
  {
    slug: "tiktok-ads",
    category: "marketing",
    svcTitle: bi("TikTok Ads", "TikTok Ads"),
    heroHl1: bi("TikTok Ads.", "TikTok Ads."),
    heroHl2: bi("Stop Scrolling.", "Зупиніть скрол."),
    heroLead: bi(
      "TikTok's algorithm is unmatched for reaching young audiences. We build native, authentic campaigns that feel like content, not ads — and convert.",
      "Алгоритм TikTok не має рівних у охопленні молодої аудиторії. Ми створюємо нативні, автентичні кампанії, які сприймаються як контент, а не реклама, — і конвертують.",
    ),
    whatBody: bi(
      "TikTok isn't just for Gen Z anymore. The platform has become a serious performance channel for anyone selling to people under 45. We help you speak their language.",
      "TikTok уже не тільки для покоління Z. Платформа стала серйозним performance-каналом для всіх, хто продає людям до 45 років. Ми допомагаємо говорити їхньою мовою.",
    ),
    checklist: [
      bi("Audience analysis on TikTok", "Аналіз аудиторії в TikTok"),
      bi("Campaign strategy for the platform", "Стратегія кампанії під платформу"),
      bi("Creative direction (native TikTok style)", "Креативний напрям (нативний стиль TikTok)"),
      bi("Campaign structure and bidding", "Структура кампаній і ставки"),
      bi("Daily optimization and scaling", "Щоденна оптимізація та масштабування"),
      bi("Creative refresh every 3–5 days", "Оновлення креативів кожні 3–5 днів"),
      bi("Conversion tracking setup", "Налаштування трекінгу конверсій"),
      bi("Performance reporting", "Звітність з ефективності"),
    ],
    quickFacts: [
      qf("Min. ad spend", "Мін. рекламний бюджет", "$700/mo", "$700/міс"),
      qf("Setup time", "Час на запуск", "1 week", "1 тиждень"),
      qf("Core metrics", "Ключові метрики", "CTR, CPC, ROAS", "CTR, CPC, ROAS"),
      qf("Best for", "Підходить для", "Consumer goods, apps, SaaS", "Споживчі товари, застосунки, SaaS"),
    ],
    decisionTitle: bi(
      "What makes clients choose TikTok Ads: native content performance and algorithm optimization",
      "Чому клієнти обирають TikTok Ads: ефективність нативного контенту й оптимізація під алгоритм",
    ),
    decisionLead: bi(
      "Clients select TikTok management when they see fast creative iteration, native-style ads and consistent CTR improvements.",
      "Клієнти обирають ведення TikTok, коли бачать швидку ітерацію креативів, нативну рекламу і стабільне зростання CTR.",
    ),
    decisionTags: [
      bi("Daily creative refresh", "Щоденне оновлення креативів"),
      bi("Algorithm optimization", "Оптимізація під алгоритм"),
      bi("Native content focus", "Фокус на нативний контент"),
    ],
    decisionCardTexts: [
      bi(
        "TikTok audience insights, current creative performance, account setup and conversion tracking.",
        "Інсайти про аудиторію TikTok, поточну ефективність креативів, налаштування акаунта і трекінг конверсій.",
      ),
      bi(
        "Platform strategy, creative direction, campaign structure and launch timeline.",
        "Стратегію під платформу, креативний напрям, структуру кампаній і терміни запуску.",
      ),
      bi(
        "Within 1 business day with creative briefs and platform recommendations.",
        "Протягом 1 робочого дня з креативними брифами та рекомендаціями щодо платформи.",
      ),
    ],
    tools: ["TT", "GA4", "Pixel", "HS", "Analytics"],
  },
  {
    slug: "x-ads",
    category: "marketing",
    svcTitle: bi("X Ads", "X Ads"),
    heroHl1: bi("X Ads.", "X Ads."),
    heroHl2: bi("Join the Conversation.", "Долучайтесь до розмови."),
    heroLead: bi(
      "X is where conversations happen. We build campaigns that join the conversation, not interrupt it — generating awareness and qualified leads.",
      "X — це простір, де відбуваються розмови. Ми будуємо кампанії, які долучаються до розмови, а не перебивають її, — генеруючи впізнаваність і якісні ліди.",
    ),
    whatBody: bi(
      "X is best for brand awareness and thought leadership, not direct conversion. If you're B2B, SaaS, or in tech, X gives you access to your exact audience in conversation.",
      "X найкраще працює на впізнаваність бренду й експертність, а не на пряму конверсію. Якщо ви в B2B, SaaS чи tech — X дає доступ саме до вашої аудиторії в живій розмові.",
    ),
    checklist: [
      bi("Audience definition and targeting", "Визначення та таргетинг аудиторії"),
      bi("Conversation analysis and strategy", "Аналіз розмов і стратегія"),
      bi("Promoted tweets and threads", "Просунуті твіти та треди"),
      bi("Campaign structure (awareness, engagement, leads)", "Структура кампаній (впізнаваність, залученість, ліди)"),
      bi("Daily monitoring and replies", "Щоденний моніторинг і відповіді"),
      bi("Real-time optimization", "Оптимізація в реальному часі"),
      bi("Lead nurturing strategy", "Стратегія прогріву лідів"),
    ],
    quickFacts: [
      qf("Min. ad spend", "Мін. рекламний бюджет", "$600/mo", "$600/міс"),
      qf("Setup time", "Час на запуск", "1 week", "1 тиждень"),
      qf("Core metrics", "Ключові метрики", "Impressions, engagements, reach", "Покази, залученість, охоплення"),
      qf("Best for", "Підходить для", "B2B, SaaS, tech, thought leaders", "B2B, SaaS, tech, лідери думок"),
    ],
    decisionTitle: bi(
      "What makes clients choose X Ads: brand awareness in real-time conversations",
      "Чому клієнти обирають X Ads: впізнаваність бренду в розмовах у реальному часі",
    ),
    decisionLead: bi(
      "Clients pick X Ads when they want B2B visibility, thought leadership positioning and engagement with industry leaders.",
      "Клієнти обирають X Ads, коли хочуть B2B-впізнаваності, позиціонування як експерта та взаємодії з лідерами галузі.",
    ),
    decisionTags: [
      bi("Real-time engagement", "Залученість у реальному часі"),
      bi("B2B positioning", "B2B-позиціонування"),
      bi("Conversation targeting", "Таргетинг за розмовами"),
    ],
    decisionCardTexts: [
      bi(
        "Brand voice, target audience activity on X and campaign objectives clarity.",
        "Голос бренду, активність цільової аудиторії в X і чіткість цілей кампанії.",
      ),
      bi(
        "Campaign strategy, audience targeting plan and creative guidelines for X.",
        "Стратегію кампанії, план таргетингу аудиторії та креативні гайдлайни для X.",
      ),
      bi(
        "Within 3 business days with platform strategy and content calendar.",
        "Протягом 3 робочих днів зі стратегією під платформу та контент-планом.",
      ),
    ],
    tools: ["X", "GA4", "HS", "Analytics"],
  },
  {
    slug: "youtube-ads",
    category: "marketing",
    svcTitle: bi("YouTube Ads", "YouTube Ads"),
    heroHl1: bi("YouTube Ads.", "YouTube Ads."),
    heroHl2: bi("Hook Viewers.", "Захопіть глядачів."),
    heroLead: bi(
      "YouTube reaches 2.5 billion logged-in users monthly. We build skippable and non-skippable campaigns that respect viewer attention while driving conversions.",
      "YouTube щомісяця охоплює 2,5 мільярда користувачів, які увійшли в акаунт. Ми створюємо кампанії з можливістю та без можливості пропуску, які поважають увагу глядача і при цьому дають конверсії.",
    ),
    whatBody: bi(
      "Video advertising on YouTube works best when the first 5 seconds hook viewers. We help you craft that hook and track every view back to your funnel.",
      "Відеореклама на YouTube працює найкраще, коли перші 5 секунд захоплюють глядача. Ми допомагаємо створити цей гачок і відстежити кожен перегляд аж до вашої воронки.",
    ),
    checklist: [
      bi("Keyword and audience research", "Дослідження ключових слів і аудиторії"),
      bi("Skippable and non-skippable ad strategy", "Стратегія роликів із можливістю та без можливості пропуску"),
      bi("Creative direction and messaging", "Креативний напрям і меседжинг"),
      bi("Campaign structure (search, display, remarketing)", "Структура кампаній (пошук, медійна мережа, ремаркетинг)"),
      bi("Bid management and optimization", "Управління ставками й оптимізація"),
      bi("A/B testing of creative variations", "A/B-тестування варіацій креативів"),
      bi("Weekly performance analysis", "Щотижневий аналіз ефективності"),
    ],
    quickFacts: [
      qf("Min. ad spend", "Мін. рекламний бюджет", "$800/mo", "$800/міс"),
      qf("Setup time", "Час на запуск", "1–2 weeks", "1–2 тижні"),
      qf("Core metrics", "Ключові метрики", "CPV, view rate, CPA", "CPV, view rate, CPA"),
      qf("Best for", "Підходить для", "SaaS, online courses, products", "SaaS, онлайн-курси, товари"),
    ],
    decisionTitle: bi(
      "What makes clients choose YouTube Ads: video engagement and funnel integration",
      "Чому клієнти обирають YouTube Ads: залученість через відео та інтеграцію з воронкою",
    ),
    decisionLead: bi(
      "Clients trust YouTube management when they see high view-through rates, funnel-aligned creatives and audience remarketing.",
      "Клієнти довіряють ведення YouTube, коли бачать високий view-through rate, креативи, узгоджені з воронкою, і ремаркетинг на аудиторію.",
    ),
    decisionTags: [
      bi("Video optimization", "Оптимізація відео"),
      bi("Funnel integration", "Інтеграція з воронкою"),
      bi("Remarketing strategy", "Стратегія ремаркетингу"),
    ],
    decisionCardTexts: [
      bi(
        "Target audience behavior on YouTube, video content quality and funnel setup.",
        "Поведінку цільової аудиторії на YouTube, якість відеоконтенту та налаштування воронки.",
      ),
      bi(
        "Video strategy, campaign structure and audience segments for targeting.",
        "Відеостратегію, структуру кампаній і сегменти аудиторії для таргетингу.",
      ),
      bi(
        "Within 2 business days with creative briefs and audience targeting plan.",
        "Протягом 2 робочих днів із креативними брифами та планом таргетингу аудиторії.",
      ),
    ],
    tools: ["YouTube", "GA4", "GTM", "SC", "Analytics"],
  },
  {
    slug: "seo",
    category: "marketing",
    svcTitle: bi("SEO Promotion", "SEO-просування"),
    heroHl1: bi("SEO.", "SEO."),
    heroHl2: bi("Own Your Rankings.", "Володійте своїми позиціями."),
    heroLead: bi(
      "Organic search is the most sustainable channel. We build technical foundations and content strategies that make Google trust your site and rank it for high-intent keywords.",
      "Органічний пошук — найстійкіший канал. Ми будуємо технічну основу та контент-стратегію, які змушують Google довіряти вашому сайту й ранжувати його за запитами з високим наміром.",
    ),
    whatBody: bi(
      "SEO is a long game (3–6 months for results), but once you rank, the traffic is free. We focus on keywords with commercial intent and the technical foundation that lets you rank.",
      "SEO — це довга гра (результати за 3–6 місяців), але щойно ви потрапляєте в топ, трафік стає безкоштовним. Ми фокусуємось на ключових словах із комерційним наміром і технічній основі, яка дозволяє ранжуватись.",
    ),
    checklist: [
      bi("Technical SEO audit", "Технічний SEO-аудит"),
      bi("Keyword research (intent-driven)", "Дослідження ключових слів (за наміром пошуку)"),
      bi("Content strategy and roadmap", "Контент-стратегія та дорожня карта"),
      bi("On-page optimization", "On-page оптимізація"),
      bi("Link building strategy", "Стратегія лінкбілдингу"),
      bi("Monthly reporting and analysis", "Щомісячна звітність та аналіз"),
      bi("Quarterly strategy reviews", "Щоквартальний перегляд стратегії"),
    ],
    quickFacts: [
      qf("Min. investment", "Мін. інвестиція", "$1,000/mo", "$1 000/міс"),
      qf("Time to results", "Час до результату", "3–6 months", "3–6 місяців"),
      qf("Best for", "Підходить для", "Long-term growth", "Довгострокового зростання"),
      qf("Core metrics", "Ключові метрики", "Rankings, organic traffic", "Позиції, органічний трафік"),
    ],
    decisionTitle: bi(
      "What makes clients choose SEO: long-term organic growth and sustainable traffic",
      "Чому клієнти обирають SEO: довгострокове органічне зростання і стійкий трафік",
    ),
    decisionLead: bi(
      "Clients commit to SEO when they see keyword rankings improve, organic traffic grows and content strategy aligns with search intent.",
      "Клієнти обирають SEO, коли бачать покращення позицій за ключовими словами, зростання органічного трафіку і контент-стратегію, узгоджену з пошуковим наміром.",
    ),
    decisionTags: [
      bi("Organic rankings focus", "Фокус на органічні позиції"),
      bi("Long-term growth", "Довгострокове зростання"),
      bi("Technical SEO", "Технічне SEO"),
    ],
    decisionCardTexts: [
      bi(
        "Current rankings, technical SEO issues, content gaps and backlink profile.",
        "Поточні позиції, технічні SEO-проблеми, прогалини в контенті та профіль зворотних посилань.",
      ),
      bi(
        "Technical audit, keyword roadmap, content strategy and 6-month growth plan.",
        "Технічний аудит, дорожню карту ключових слів, контент-стратегію та план зростання на 6 місяців.",
      ),
      bi(
        "Within 3-5 business days with comprehensive SEO recommendations.",
        "Протягом 3–5 робочих днів із детальними SEO-рекомендаціями.",
      ),
    ],
    tools: ["SC", "GA4", "Semrush", "Ahrefs", "GTM"],
  },
  {
    slug: "email-marketing",
    category: "marketing",
    svcTitle: bi("Email Marketing", "Email-маркетинг"),
    heroHl1: bi("Email Marketing.", "Email-маркетинг."),
    heroHl2: bi("Maximize LTV.", "Максимізуйте LTV."),
    heroLead: bi(
      "Email has the highest ROI of any marketing channel. We build automations and sequences that guide subscribers through your funnel and maximize lifetime value.",
      "Email має найвищий ROI серед усіх маркетингових каналів. Ми будуємо автоматизації та ланцюжки листів, які ведуть підписників по вашій воронці й максимізують lifetime value.",
    ),
    whatBody: bi(
      "Email isn't just newsletters. It's your direct line to customers. We build abandoned cart sequences, post-purchase nurtures, and win-back campaigns that generate real revenue.",
      "Email — це не лише розсилки. Це ваш прямий канал зв'язку з клієнтами. Ми будуємо ланцюжки для покинутих кошиків, прогрів після покупки та win-back кампанії, які приносять реальний дохід.",
    ),
    checklist: [
      bi("Email strategy and planning", "Email-стратегія та планування"),
      bi("List segmentation and hygiene", "Сегментація та очищення бази"),
      bi("Automation sequence building", "Побудова автоматизованих ланцюжків"),
      bi("Copy and template design", "Копірайтинг і дизайн шаблонів"),
      bi("A/B testing framework", "Фреймворк A/B-тестування"),
      bi("Performance analysis and optimization", "Аналіз ефективності та оптимізація"),
      bi("Monthly reporting", "Щомісячна звітність"),
    ],
    quickFacts: [
      qf("Min. subscribers", "Мін. кількість підписників", "1,000+", "1 000+"),
      qf("Setup time", "Час на запуск", "2–3 weeks", "2–3 тижні"),
      qf("Core metrics", "Ключові метрики", "Open rate, click rate, revenue", "Open rate, click rate, дохід"),
      qf("Best for", "Підходить для", "E-commerce, SaaS, membership", "E-commerce, SaaS, membership-проєктів"),
    ],
    decisionTitle: bi(
      "What makes clients choose Email Marketing: subscriber engagement and revenue per contact",
      "Чому клієнти обирають email-маркетинг: залученість підписників і дохід на контакт",
    ),
    decisionLead: bi(
      "Clients pick email management when they see open rate improvements, automation sequences and measurable revenue growth.",
      "Клієнти обирають ведення email-маркетингу, коли бачать зростання open rate, автоматизовані ланцюжки і вимірне зростання доходу.",
    ),
    decisionTags: [
      bi("Automation sequences", "Автоматизовані ланцюжки"),
      bi("Segmentation focus", "Фокус на сегментацію"),
      bi("Revenue tracking", "Трекінг доходу"),
    ],
    decisionCardTexts: [
      bi(
        "Current list quality, automation gaps, segment opportunities and revenue per subscriber.",
        "Поточну якість бази, прогалини в автоматизації, можливості сегментації та дохід на підписника.",
      ),
      bi(
        "Email audit, automation roadmap, segment strategy and revenue forecast.",
        "Email-аудит, дорожню карту автоматизацій, стратегію сегментації та прогноз доходу.",
      ),
      bi(
        "Within 2 business days with actionable automation recommendations.",
        "Протягом 2 робочих днів із практичними рекомендаціями щодо автоматизації.",
      ),
    ],
    tools: ["Klaviyo", "HS", "GA4", "Segment", "GTM"],
  },
  {
    slug: "content-marketing",
    category: "marketing",
    svcTitle: bi("Content Marketing", "Контент-маркетинг"),
    heroHl1: bi("Content.", "Контент."),
    heroHl2: bi("Build Authority.", "Будуйте авторитет."),
    heroLead: bi(
      "Great content ranks in Google, educates your audience, and builds authority. We create content strategies that drive traffic and position you as a leader in your space.",
      "Якісний контент ранжується в Google, навчає вашу аудиторію і будує авторитет. Ми створюємо контент-стратегії, які приводять трафік і позиціонують вас як лідера у своїй ніші.",
    ),
    whatBody: bi(
      "Content marketing works best as part of a larger SEO and paid strategy. We create articles, guides, and case studies that work across all your channels.",
      "Контент-маркетинг працює найкраще як частина ширшої SEO- та платної стратегії. Ми створюємо статті, гайди й кейси, які працюють на всіх ваших каналах.",
    ),
    checklist: [
      bi("Content strategy and editorial calendar", "Контент-стратегія та редакційний календар"),
      bi("Topic research and keyword mapping", "Дослідження тем і мапування ключових слів"),
      bi("Long-form article writing", "Написання розгорнутих статей"),
      bi("Blog optimization and publishing", "Оптимізація та публікація в блозі"),
      bi("Content distribution plan", "План дистрибуції контенту"),
      bi("Performance tracking", "Відстеження ефективності"),
      bi("Monthly reporting", "Щомісячна звітність"),
    ],
    quickFacts: [
      qf("Min. investment", "Мін. інвестиція", "$800/mo", "$800/міс"),
      qf("Frequency", "Частота", "2–4 articles/mo", "2–4 статті/міс"),
      qf("Best for", "Підходить для", "Organic growth", "Органічного зростання"),
      qf("Core metrics", "Ключові метрики", "Traffic, time on page, leads", "Трафік, час на сторінці, ліди"),
    ],
    decisionTitle: bi(
      "What makes clients choose Content Marketing: authority building and organic discovery",
      "Чому клієнти обирають контент-маркетинг: побудову авторитету й органічне охоплення",
    ),
    decisionLead: bi(
      "Clients commit to content when they see SEO improvements, audience authority growth and consistent organic traffic gains.",
      "Клієнти обирають контент, коли бачать покращення SEO, зростання авторитету серед аудиторії та стабільне зростання органічного трафіку.",
    ),
    decisionTags: [
      bi("SEO-aligned content", "Контент, узгоджений із SEO"),
      bi("Authority building", "Побудова авторитету"),
      bi("Consistent publishing", "Регулярні публікації"),
    ],
    decisionCardTexts: [
      bi(
        "Current content performance, keyword opportunities and audience gaps in your niche.",
        "Поточну ефективність контенту, можливості за ключовими словами та прогалини в аудиторії вашої ніші.",
      ),
      bi(
        "Content strategy, editorial calendar and keyword roadmap for 6 months.",
        "Контент-стратегію, редакційний календар і дорожню карту ключових слів на 6 місяців.",
      ),
      bi(
        "Within 3 business days with detailed content strategy and publishing schedule.",
        "Протягом 3 робочих днів із детальною контент-стратегією та графіком публікацій.",
      ),
    ],
    tools: ["GA4", "SC", "Semrush", "Notion", "CMS"],
  },
  {
    slug: "performance-advertising",
    category: "marketing",
    svcTitle: bi("Performance Advertising", "Performance-реклама"),
    heroHl1: bi("Ignite Demand.", "Запаліть попит."),
    heroHl2: bi("Close More Deals.", "Закривайте більше угод."),
    heroLead: bi(
      "Google Ads and Meta Ads built around your unit economics — every dollar tracked back to revenue, not impressions.",
      "Google Ads і Meta Ads, побудовані навколо вашої unit-економіки — кожен долар відстежується аж до доходу, а не показів.",
    ),
    whatBody: bi(
      "Most agencies sell impressions and call it a strategy. We start from your margins and work backwards — what CPA keeps you profitable, what LTV justifies your CAC — and only then build campaigns that hit those numbers.",
      "Більшість агенцій продають покази й називають це стратегією. Ми починаємо з вашої маржі й рухаємось у зворотному напрямку — який CPA залишає вас прибутковим, який LTV виправдовує CAC — і лише потім будуємо кампанії під ці цифри.",
    ),
    checklist: [
      bi("Account and campaign structure audit", "Аудит структури акаунта та кампаній"),
      bi("Google Ads and Meta Ads setup or restructuring", "Налаштування або перебудова Google Ads і Meta Ads"),
      bi(
        "Conversion tracking and attribution (GA4, GTM, server-side)",
        "Трекінг конверсій та атрибуція (GA4, GTM, серверний трекінг)",
      ),
      bi("Creative testing framework and ad variations", "Фреймворк тестування креативів і варіацій оголошень"),
      bi("Weekly bid and budget optimization", "Щотижнева оптимізація ставок і бюджету"),
      bi("Landing page conversion review", "Аналіз конверсії посадкової сторінки"),
      bi(
        "Monthly reporting tied to revenue, not vanity metrics",
        "Щомісячна звітність, прив'язана до доходу, а не показникових метрик",
      ),
      bi("Direct access to the person running your account", "Прямий доступ до людини, яка веде ваш акаунт"),
    ],
    quickFacts: [
      qf("Starting budget", "Стартовий бюджет", "$1,500/mo ad spend", "$1 500/міс на рекламу"),
      qf("First signals", "Перші сигнали", "2–3 weeks after launch", "2–3 тижні після запуску"),
      qf("Core channels", "Основні канали", "Google Ads, Meta Ads", "Google Ads, Meta Ads"),
      qf("Engagement", "Формат співпраці", "Month-to-month", "Помісячно"),
    ],
    decisionTitle: bi(
      "What helps people submit a request faster: clear budget, first steps and launch timeline",
      "Що допомагає швидше залишити заявку: чіткий бюджет, перші кроки та терміни запуску",
    ),
    decisionLead: bi(
      "People reach out faster when they understand the starting budget, first steps and response time before filling the form.",
      "Люди звертаються швидше, коли розуміють стартовий бюджет, перші кроки та час відповіді ще до заповнення форми.",
    ),
    decisionTags: [
      bi("24-hour express review", "Експрес-огляд за 24 години"),
      bi("Transparent starting budget", "Прозорий стартовий бюджет"),
      bi("No long-winded explanations", "Без довгих пояснень"),
    ],
    decisionCardTexts: [
      bi(
        "Lead quality, current ads, website weak spots and response speed.",
        "Якість лідів, поточні оголошення, слабкі місця сайту та швидкість відповіді.",
      ),
      bi(
        "Clear priority list, first launch step and realistic budget range.",
        "Чіткий список пріоритетів, перший крок запуску та реалістичний діапазон бюджету.",
      ),
      bi(
        "Usually within one business day via Telegram or email.",
        "Зазвичай протягом одного робочого дня через Telegram або email.",
      ),
    ],
    tools: [
      "Google Ads",
      "Meta Ads",
      "TikTok Ads",
      "Google Analytics 4",
      "Google Tag Manager",
      "HubSpot",
      "Hotjar",
      "Merchant Center",
      "Klaviyo",
      "Semrush",
      "Search Console",
      "Looker Studio",
    ],
  },
];
