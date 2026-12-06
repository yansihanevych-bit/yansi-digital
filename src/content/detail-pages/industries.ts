import type { DetailPageContent } from "../detail-types";
import { bi, qf } from "./bi";

export const industryPages: DetailPageContent[] = [
  {
    slug: "fintech-blockchain",
    category: "industry",
    svcTitle: bi("FinTech & Blockchain", "Фінтех і блокчейн"),
    heroHl1: bi("FinTech & Blockchain.", "Фінтех і блокчейн."),
    heroHl2: bi("Trust Built In.", "Довіра за замовчуванням."),
    heroLead: bi(
      "Marketing and development for fintech products and Web3 projects — compliant funnels, secure platforms and user acquisition that survives ad-policy reviews.",
      "Маркетинг і розробка для фінтех-продуктів та Web3-проєктів — комплаєнтні воронки, безпечні платформи та залучення користувачів, яке проходить перевірки рекламних політик.",
    ),
    whatTitle: bi("How we help fintech grow", "Як ми допомагаємо зростати фінтеху"),
    whatBody: bi(
      "Fintech is where ad accounts get banned and users don't trust landing pages. We build compliant creatives and funnels, wallets and dashboards with security-first architecture, and analytics that tracks LTV, not just installs.",
      "Фінтех — це сфера, де банять рекламні акаунти, а користувачі не довіряють лендінгам. Ми будуємо комплаєнтні креативи й воронки, гаманці та дашборди з архітектурою, орієнтованою на безпеку, і аналітику, яка відстежує LTV, а не лише встановлення.",
    ),
    checklist: [
      bi("Compliant ad campaigns (Google, Meta policies)", "Комплаєнтні рекламні кампанії (політики Google, Meta)"),
      bi("Landing pages that pass financial-vertical review", "Лендінги, які проходять перевірку фінансової вертикалі"),
      bi("Wallet and dashboard development", "Розробка гаманців і дашбордів"),
      bi("Smart contract development and audit prep", "Розробка смарт-контрактів і підготовка до аудиту"),
      bi("KYC/AML flow integration", "Інтеграція KYC/AML-процесів"),
      bi("Onboarding funnels and activation emails", "Онбординг-воронки та активаційні листи"),
      bi("LTV and cohort analytics setup", "Налаштування LTV- та когортної аналітики"),
    ],
    quickFacts: [
      qf("Engagement", "Формат співпраці", "Marketing, development or both", "Маркетинг, розробка або обидва"),
      qf("Typical start", "Типовий старт", "Audit + roadmap in week 1", "Аудит і дорожня карта на 1-му тижні"),
      qf("Compliance", "Комплаєнс", "Ad policies, KYC/AML flows", "Рекламні політики, KYC/AML-процеси"),
      qf("Stack", "Стек", "Web3 + classic fintech", "Web3 + класичний фінтех"),
    ],
    decisionTitle: bi(
      "Why fintech teams choose us: we speak both compliance and conversion",
      "Чому фінтех-команди обирають нас: ми говоримо і мовою комплаєнсу, і мовою конверсії",
    ),
    decisionLead: bi(
      "Fintech clients stay when campaigns stop getting banned, funnels convert regulated audiences and the product ships without security debt.",
      "Фінтех-клієнти залишаються з нами, коли кампанії перестають банити, воронки конвертують регульовану аудиторію, а продукт виходить без технічного боргу з безпеки.",
    ),
    decisionTags: [
      bi("Ad-policy-proof funnels", "Воронки, стійкі до рекламних політик"),
      bi("Security-first development", "Розробка з фокусом на безпеку"),
      bi("LTV-focused analytics", "Аналітика з фокусом на LTV"),
    ],
    decisionCardTexts: [
      bi(
        "Ad account history, compliance constraints, product security posture and unit economics.",
        "Історію рекламного акаунта, комплаєнс-обмеження, стан безпеки продукту та unit-економіку.",
      ),
      bi(
        "Risk map, growth plan compliant with ad policies and a development roadmap if needed.",
        "Карту ризиків, план зростання, що відповідає рекламним політикам, і дорожню карту розробки за потреби.",
      ),
      bi(
        "Within 3 business days with a fintech-specific action plan.",
        "Протягом 3 робочих днів із планом дій, специфічним для фінтеху.",
      ),
    ],
    tools: ["Solidity", "Web3.js", "Node.js", "KYC/AML", "Stripe", "GA4"],
  },
  {
    slug: "healthtech-medtech",
    category: "industry",
    svcTitle: bi("HealthTech & MedTech", "HealthTech і MedTech"),
    heroHl1: bi("HealthTech.", "HealthTech."),
    heroHl2: bi("Grow With Care.", "Зростай дбайливо."),
    heroLead: bi(
      "Patient acquisition and product development for clinics, health apps and medtech — privacy-aware tracking, policy-compliant ads and interfaces patients trust.",
      "Залучення пацієнтів і розробка продуктів для клінік, медичних застосунків і medtech — трекінг з увагою до приватності, реклама відповідно до політик і інтерфейси, яким довіряють пацієнти.",
    ),
    whatTitle: bi("How we help healthtech grow", "Як ми допомагаємо зростати healthtech"),
    whatBody: bi(
      "Health is a restricted vertical: ad platforms limit targeting and tracking, patients expect clarity and privacy. We build compliant acquisition funnels, booking flows that convert and products aligned with HIPAA/GDPR expectations.",
      "Здоров'я — обмежена вертикаль: рекламні платформи звужують таргетинг і трекінг, а пацієнти очікують прозорості й приватності. Ми будуємо комплаєнтні воронки залучення, конверсійні флоу запису на прийом і продукти, узгоджені з очікуваннями HIPAA/GDPR.",
    ),
    checklist: [
      bi("Policy-compliant Google and Meta campaigns", "Кампанії в Google і Meta відповідно до політик"),
      bi("Privacy-aware analytics (no restricted-data leaks)", "Аналітика з увагою до приватності (без витоку обмежених даних)"),
      bi("Clinic and appointment booking funnels", "Воронки запису до клініки"),
      bi("Patient portal and telehealth development", "Розробка порталу пацієнта та телемедицини"),
      bi("HL7/FHIR and EHR integrations", "Інтеграції HL7/FHIR та EHR"),
      bi("Reputation and review management setup", "Налаштування управління репутацією та відгуками"),
      bi("Medical content and SEO strategy", "Медичний контент і SEO-стратегія"),
    ],
    quickFacts: [
      qf("Engagement", "Формат співпраці", "Marketing, development or both", "Маркетинг, розробка або обидва"),
      qf("Typical start", "Типовий старт", "Compliance-safe audit first", "Спершу комплаєнс-безпечний аудит"),
      qf("Privacy", "Приватність", "HIPAA/GDPR-aware setups", "Налаштування з урахуванням HIPAA/GDPR"),
      qf("Best for", "Підходить для", "Clinics, health apps, medtech", "Клінік, медичних застосунків, medtech"),
    ],
    decisionTitle: bi(
      "Why health teams choose us: growth without privacy shortcuts",
      "Чому команди зі сфери здоров'я обирають нас: зростання без компромісів у приватності",
    ),
    decisionLead: bi(
      "Health clients stay when patient acquisition scales inside platform policies and every tracking decision respects patient privacy.",
      "Клієнти зі сфери здоров'я залишаються з нами, коли залучення пацієнтів масштабується в межах політик платформ, а кожне рішення щодо трекінгу поважає приватність пацієнта.",
    ),
    decisionTags: [
      bi("Restricted-vertical expertise", "Експертиза в обмеженій вертикалі"),
      bi("Privacy-aware tracking", "Трекінг з увагою до приватності"),
      bi("Booking-funnel focus", "Фокус на воронку запису"),
    ],
    decisionCardTexts: [
      bi(
        "Current tracking for privacy risks, ad policy exposure and booking funnel drop-offs.",
        "Поточний трекінг на предмет ризиків приватності, вразливості до рекламних політик і відтоку у воронці запису.",
      ),
      bi(
        "Compliance-safe growth plan, funnel fixes and a development roadmap if needed.",
        "Комплаєнс-безпечний план зростання, виправлення воронки та дорожню карту розробки за потреби.",
      ),
      bi(
        "Within 3 business days with a health-specific action plan.",
        "Протягом 3 робочих днів із планом дій, специфічним для сфери здоров'я.",
      ),
    ],
    tools: ["HIPAA", "HL7/FHIR", "React", "Node.js", "GA4", "CRM"],
  },
  {
    slug: "supply-chain-logistics",
    category: "industry",
    svcTitle: bi("Supply Chain & Logistics", "Логістика і supply chain"),
    heroHl1: bi("Logistics.", "Логістика."),
    heroHl2: bi("Move Faster. Waste Less.", "Рухайся швидше. Витрачай менше."),
    heroLead: bi(
      "B2B lead generation and custom software for logistics operators — tracking dashboards, route and warehouse tools, and demand generation that reaches decision-makers.",
      "B2B-лідогенерація та кастомне ПЗ для логістичних операторів — дашборди трекінгу, інструменти для маршрутів і складів та demand generation, що доходить до осіб, які приймають рішення.",
    ),
    whatTitle: bi("How we help logistics grow", "Як ми допомагаємо зростати логістиці"),
    whatBody: bi(
      "Logistics sells to procurement and ops managers, not impulse buyers. We build B2B funnels with long-cycle nurturing, and internal tools — tracking dashboards, TMS integrations, warehouse software — that become your sales argument.",
      "Логістика продає менеджерам із закупівель і операцій, а не імпульсивним покупцям. Ми будуємо B2B-воронки з довгим циклом прогріву та внутрішні інструменти — дашборди трекінгу, інтеграції з TMS, складське ПЗ — які стають вашим аргументом у продажах.",
    ),
    checklist: [
      bi("B2B lead generation (Google, LinkedIn-style ABM)", "B2B-лідогенерація (Google, ABM у стилі LinkedIn)"),
      bi("Long-cycle email nurturing sequences", "Email-ланцюжки прогріву для довгого циклу"),
      bi("Shipment tracking dashboards", "Дашборди відстеження вантажів"),
      bi("TMS / WMS integrations and custom tools", "Інтеграції TMS/WMS і кастомні інструменти"),
      bi("Route and fleet data visualization", "Візуалізація даних маршрутів і автопарку"),
      bi("CRM setup for long B2B sales cycles", "Налаштування CRM під довгий B2B-цикл продажів"),
      bi("Case-study and content production", "Виробництво кейсів і контенту"),
    ],
    quickFacts: [
      qf("Engagement", "Формат співпраці", "Marketing, development or both", "Маркетинг, розробка або обидва"),
      qf("Sales cycle", "Цикл продажів", "Built for 1–6 month B2B cycles", "Розраховано на B2B-цикли 1–6 місяців"),
      qf("Integrations", "Інтеграції", "TMS, WMS, GPS, ERP", "TMS, WMS, GPS, ERP"),
      qf("Best for", "Підходить для", "3PL, freight, warehousing", "3PL, вантажоперевезень, складської логістики"),
    ],
    decisionTitle: bi(
      "Why logistics operators choose us: pipelines for long B2B cycles, tools that close deals",
      "Чому логістичні оператори обирають нас: воронки для довгих B2B-циклів та інструменти, що закривають угоди",
    ),
    decisionLead: bi(
      "Logistics clients stay when the pipeline fills with qualified procurement leads and internal tools become a differentiator in tenders.",
      "Клієнти з логістики залишаються з нами, коли воронка наповнюється кваліфікованими лідами із закупівель, а внутрішні інструменти стають перевагою в тендерах.",
    ),
    decisionTags: [
      bi("B2B decision-maker targeting", "Таргетинг на осіб, які приймають рішення"),
      bi("Long-cycle nurturing", "Прогрів для довгого циклу"),
      bi("Ops tools as sales argument", "Операційні інструменти як аргумент продажів"),
    ],
    decisionCardTexts: [
      bi(
        "Your ICP, current lead sources, sales cycle length and internal tooling gaps.",
        "Ваш ICP, поточні джерела лідів, тривалість циклу продажів і прогалини у внутрішніх інструментах.",
      ),
      bi(
        "B2B funnel plan, nurturing sequence draft and a tooling roadmap if needed.",
        "План B2B-воронки, чернетку ланцюжка прогріву та дорожню карту інструментів за потреби.",
      ),
      bi(
        "Within 3 business days with a logistics-specific plan.",
        "Протягом 3 робочих днів із планом, специфічним для логістики.",
      ),
    ],
    tools: ["Python", "PostgreSQL", "APIs", "GPS", "Power BI", "HubSpot"],
  },
  {
    slug: "retail-ecommerce",
    category: "industry",
    svcTitle: bi("Retail & E-commerce", "Ритейл і e-commerce"),
    heroHl1: bi("E-commerce.", "E-commerce."),
    heroHl2: bi("Sell More. Margin First.", "Продавай більше. Маржа — перш за все."),
    heroLead: bi(
      "Full-funnel growth for online stores — paid ads, email retention and store development on Shopify, Magento or OpenCart, all measured against margin, not just ROAS.",
      "Зростання по всій воронці для онлайн-магазинів — платна реклама, email-утримання та розробка магазину на Shopify, Magento чи OpenCart, — і все це вимірюється маржею, а не лише ROAS.",
    ),
    whatTitle: bi("How we help stores grow", "Як ми допомагаємо зростати магазинам"),
    whatBody: bi(
      "E-commerce lives or dies on margin math. We run Google Shopping, Meta and email as one system tied to product-level profitability, and fix the store itself — speed, product pages, checkout — when that's the real bottleneck.",
      "E-commerce живе або вмирає завдяки математиці маржі. Ми ведемо Google Shopping, Meta та email як одну систему, прив'язану до прибутковості на рівні товару, і виправляємо сам магазин — швидкість, сторінки товарів, оформлення замовлення — коли саме це є справжнім вузьким місцем.",
    ),
    checklist: [
      bi("Google Shopping and Performance Max", "Google Shopping і Performance Max"),
      bi("Meta catalog ads and creative testing", "Каталожна реклама Meta та тестування креативів"),
      bi("Klaviyo retention flows and campaigns", "Утримуючі ланцюжки та кампанії в Klaviyo"),
      bi("Feed optimization and merchant setup", "Оптимізація фіда та налаштування Merchant Center"),
      bi("Store CRO: product pages, cart, checkout", "CRO магазину: сторінки товарів, кошик, оформлення замовлення"),
      bi("Store development and re-platforming", "Розробка магазину та переїзд на іншу платформу"),
      bi("Margin-level reporting per product line", "Звітність за маржею для кожної товарної лінійки"),
    ],
    quickFacts: [
      qf("Engagement", "Формат співпраці", "Ads, retention, development", "Реклама, утримання, розробка"),
      qf("Starting budget", "Стартовий бюджет", "$1,200+/mo ad spend", "від $1 200/міс на рекламу"),
      qf("Platforms", "Платформи", "Shopify, Magento, OpenCart", "Shopify, Magento, OpenCart"),
      qf("North-star metric", "Ключова метрика", "Contribution margin", "Маржинальний прибуток"),
    ],
    decisionTitle: bi(
      "Why store owners choose us: one team for ads, retention and the store itself",
      "Чому власники магазинів обирають нас: одна команда для реклами, утримання та самого магазину",
    ),
    decisionLead: bi(
      "E-commerce clients stay when ads, email and the store stop being three separate vendors pointing at each other — and margin per order grows.",
      "Клієнти з e-commerce залишаються з нами, коли реклама, email і магазин перестають бути трьома окремими підрядниками, які звинувачують одне одного, — а маржа на замовлення зростає.",
    ),
    decisionTags: [
      bi("Margin-first reporting", "Звітність з фокусом на маржу"),
      bi("Ads + email + CRO in one place", "Реклама + email + CRO в одному місці"),
      bi("Platform-agnostic development", "Розробка незалежно від платформи"),
    ],
    decisionCardTexts: [
      bi(
        "Product-level margins, feed quality, retention share of revenue and store conversion bottlenecks.",
        "Маржу на рівні товарів, якість фіда, частку доходу від утримання та вузькі місця конверсії магазину.",
      ),
      bi(
        "Growth audit across ads, email and store, with a prioritized 90-day plan.",
        "Аудит зростання по рекламі, email і магазину з пріоритизованим планом на 90 днів.",
      ),
      bi(
        "Within 2–3 business days with a store-specific growth plan.",
        "Протягом 2–3 робочих днів із планом зростання, специфічним для магазину.",
      ),
    ],
    tools: ["Shopify", "Magento", "GA4", "Meta Ads", "Google Ads", "Klaviyo"],
  },
  {
    slug: "travel-education",
    category: "industry",
    svcTitle: bi("Travel & Education", "Подорожі й освіта"),
    heroHl1: bi("Travel & EdTech.", "Подорожі та EdTech."),
    heroHl2: bi("Book More. Teach Better.", "Більше бронювань. Краще навчання."),
    heroLead: bi(
      "Booking and enrollment funnels for travel brands, schools and online courses — seasonal campaign planning, LMS platforms and payment flows that convert.",
      "Воронки бронювання та запису для тревел-брендів, шкіл та онлайн-курсів — сезонне планування кампаній, LMS-платформи та платіжні флоу, які конвертують.",
    ),
    whatTitle: bi("How we help travel and education grow", "Як ми допомагаємо зростати подорожам та освіті"),
    whatBody: bi(
      "Both verticals sell a decision people research for weeks. We build content and SEO that captures early research, remarketing that stays until the booking, and platforms — booking engines, LMS, course portals — that don't leak conversions.",
      "Обидві вертикалі продають рішення, яке люди досліджують тижнями. Ми будуємо контент і SEO, що захоплюють на етапі раннього дослідження, ремаркетинг, який супроводжує аж до бронювання, і платформи — системи бронювання, LMS, портали курсів, — які не втрачають конверсії.",
    ),
    checklist: [
      bi("Seasonal campaign planning and budgets", "Сезонне планування кампаній і бюджетів"),
      bi("SEO and content for research-stage demand", "SEO та контент для попиту на етапі дослідження"),
      bi("Remarketing across the decision window", "Ремаркетинг протягом усього вікна прийняття рішення"),
      bi("Booking engine and LMS development", "Розробка системи бронювання та LMS"),
      bi("Payment plans and installment flows", "Платіжні плани та розстрочка"),
      bi("Review and reputation strategy", "Стратегія відгуків і репутації"),
      bi("Enrollment/booking funnel analytics", "Аналітика воронки запису/бронювання"),
    ],
    quickFacts: [
      qf("Engagement", "Формат співпраці", "Marketing, development or both", "Маркетинг, розробка або обидва"),
      qf("Seasonality", "Сезонність", "Planned into budgets upfront", "Закладається в бюджет заздалегідь"),
      qf("Platforms", "Платформи", "Booking engines, LMS, portals", "Системи бронювання, LMS, портали"),
      qf("Best for", "Підходить для", "Tours, schools, online courses", "Турів, шкіл, онлайн-курсів"),
    ],
    decisionTitle: bi(
      "Why travel and education brands choose us: funnels built for long decision windows",
      "Чому бренди подорожей і освіти обирають нас: воронки, побудовані під довге вікно прийняття рішення",
    ),
    decisionLead: bi(
      "Clients in these verticals stay when seasonal spikes stop being chaos, and research-stage visitors keep coming back until they book or enroll.",
      "Клієнти в цих вертикалях залишаються з нами, коли сезонні піки перестають бути хаосом, а відвідувачі на етапі дослідження продовжують повертатись, поки не забронюють чи не запишуться.",
    ),
    decisionTags: [
      bi("Seasonal planning", "Сезонне планування"),
      bi("Research-stage capture", "Захоплення на етапі дослідження"),
      bi("Booking-flow optimization", "Оптимізація флоу бронювання"),
    ],
    decisionCardTexts: [
      bi(
        "Seasonality curve, current booking funnel drop-offs and content coverage of research queries.",
        "Криву сезонності, поточний відтік у воронці бронювання та покриття контентом пошукових запитів на етапі дослідження.",
      ),
      bi(
        "Season-aware media plan, funnel fixes and a platform roadmap if needed.",
        "Медіаплан з урахуванням сезонності, виправлення воронки та дорожню карту платформи за потреби.",
      ),
      bi(
        "Within 3 business days with a vertical-specific plan.",
        "Протягом 3 робочих днів із планом, специфічним для вертикалі.",
      ),
    ],
    tools: ["Booking APIs", "LMS", "React", "Stripe", "GA4", "SEO"],
  },
  {
    slug: "specialized-industries",
    category: "industry",
    svcTitle: bi("Specialized Industries", "Спеціалізовані галузі"),
    heroHl1: bi("Niche Markets.", "Нішеві ринки."),
    heroHl2: bi("Complex? Good.", "Складно? Добре."),
    heroLead: bi(
      "Growth for industries where generic playbooks fail — manufacturing, legal, industrial B2B, regulated niches. We learn your market before we spend your budget.",
      "Зростання для галузей, де типові плейбуки не працюють, — виробництво, юридична сфера, індустріальний B2B, регульовані ніші. Ми вивчаємо ваш ринок, перш ніж витрачати ваш бюджет.",
    ),
    whatTitle: bi("How we help niche businesses grow", "Як ми допомагаємо зростати нішевим бізнесам"),
    whatBody: bi(
      "Niche means small audiences, technical products and buyers who smell generic marketing instantly. We start with your sales calls and domain language, build funnels around real buying committees and develop the custom tools your niche is missing.",
      "Ніша означає невелику аудиторію, технічні продукти та покупців, які миттєво відчувають типовий маркетинг. Ми починаємо з ваших дзвінків із продажу та мови вашої галузі, будуємо воронки навколо реальних комітетів закупівель і розробляємо кастомні інструменти, яких бракує вашій ніші.",
    ),
    checklist: [
      bi("Deep-dive into your domain and buyers", "Глибоке занурення у вашу галузь і покупців"),
      bi("Niche keyword and channel research", "Дослідження нішевих ключових слів і каналів"),
      bi("Technical content written with your experts", "Технічний контент, написаний разом із вашими експертами"),
      bi("Account-based campaigns for short lists", "ABM-кампанії для коротких списків клієнтів"),
      bi("Custom tools and calculators for your niche", "Кастомні інструменти та калькулятори для вашої ніші"),
      bi("CRM and pipeline setup for complex sales", "Налаштування CRM і воронки для складних продажів"),
      bi("Analytics tied to deal value, not clicks", "Аналітика, прив'язана до вартості угоди, а не кліків"),
    ],
    quickFacts: [
      qf("Engagement", "Формат співпраці", "Research-first, then execution", "Спершу дослідження, потім виконання"),
      qf("Typical start", "Типовий старт", "Domain immersion in week 1", "Занурення в галузь на 1-му тижні"),
      qf("Best for", "Підходить для", "Industrial, legal, technical B2B", "Індустріального, юридичного, технічного B2B"),
      qf("Approach", "Підхід", "Custom playbook per niche", "Кастомний плейбук під кожну нішу"),
    ],
    decisionTitle: bi(
      "Why niche businesses choose us: we do the homework before spending a dollar",
      "Чому нішеві бізнеси обирають нас: ми робимо домашню роботу, перш ніж витратити хоч долар",
    ),
    decisionLead: bi(
      "Specialized clients stay when the marketing finally speaks their industry's language and leads stop being students and job-seekers.",
      "Спеціалізовані клієнти залишаються з нами, коли маркетинг нарешті починає говорити мовою їхньої галузі, а серед лідів перестають траплятися студенти й шукачі роботи.",
    ),
    decisionTags: [
      bi("Domain immersion first", "Спершу занурення в галузь"),
      bi("Expert-level content", "Контент експертного рівня"),
      bi("Deal-value analytics", "Аналітика за вартістю угоди"),
    ],
    decisionCardTexts: [
      bi(
        "Your sales conversations, buyer roles, niche terminology and where current leads fail.",
        "Ваші розмови з продажу, ролі покупців, термінологію ніші та де саме зараз втрачаються ліди.",
      ),
      bi(
        "A niche-specific playbook: channels, messaging, content plan and tooling ideas.",
        "Плейбук під конкретну нішу: канали, меседжинг, контент-план та ідеї інструментів.",
      ),
      bi(
        "Within 5 business days after domain immersion.",
        "Протягом 5 робочих днів після занурення в галузь.",
      ),
    ],
    tools: ["Custom", "APIs", "React", "Python", "HubSpot", "GA4"],
  },
  {
    slug: "saas",
    category: "industry",
    svcTitle: bi("SaaS", "SaaS"),
    heroHl1: bi("SaaS.", "SaaS."),
    heroHl2: bi("MRR Up. CAC Down.", "MRR вгору. CAC вниз."),
    heroLead: bi(
      "Growth for SaaS products at every stage — demand generation, trial-to-paid funnels, product-led onboarding and the analytics stack to see it all.",
      "Зростання для SaaS-продуктів на кожному етапі — demand generation, воронки trial-to-paid, продуктовий онбординг та стек аналітики, щоб бачити все це.",
    ),
    whatTitle: bi("How we help SaaS grow", "Як ми допомагаємо зростати SaaS"),
    whatBody: bi(
      "SaaS growth is a system: acquisition, activation, retention, expansion. We run paid and content demand-gen tied to MRR, fix trial-to-paid drop-offs in the product itself, and build the tracking (Segment, GA4, CRM) that connects spend to revenue.",
      "Зростання SaaS — це система: залучення, активація, утримання, розширення. Ми ведемо платний і контентний demand-gen, прив'язаний до MRR, виправляємо відтік trial-to-paid у самому продукті та будуємо трекінг (Segment, GA4, CRM), який пов'язує витрати з доходом.",
    ),
    checklist: [
      bi("Demand generation (paid + content + SEO)", "Demand generation (платна реклама + контент + SEO)"),
      bi("Trial-to-paid funnel optimization", "Оптимізація воронки trial-to-paid"),
      bi("Onboarding and activation email flows", "Email-ланцюжки онбордингу та активації"),
      bi("Pricing page and checkout CRO", "CRO сторінки цін і оформлення оплати"),
      bi("Product analytics and event tracking", "Продуктова аналітика та трекінг подій"),
      bi("Feature and dashboard development", "Розробка функцій і дашбордів"),
      bi("MRR, CAC and payback reporting", "Звітність за MRR, CAC і терміном окупності"),
    ],
    quickFacts: [
      qf("Engagement", "Формат співпраці", "Growth, product work or both", "Growth, продуктова робота або обидва"),
      qf("Stage fit", "Підходить на етапі", "Seed to Series B", "Від Seed до Series B"),
      qf("Core metrics", "Ключові метрики", "MRR, CAC payback, activation", "MRR, окупність CAC, активація"),
      qf("Stack", "Стек", "Segment, GA4, Stripe, CRM", "Segment, GA4, Stripe, CRM"),
    ],
    decisionTitle: bi(
      "Why SaaS founders choose us: growth measured in MRR, not traffic",
      "Чому засновники SaaS обирають нас: зростання вимірюється в MRR, а не в трафіку",
    ),
    decisionLead: bi(
      "SaaS clients stay when CAC payback shortens, activation improves inside the product and every channel reports in revenue terms.",
      "SaaS-клієнти залишаються з нами, коли термін окупності CAC скорочується, активація в продукті покращується, а кожен канал звітує в термінах доходу.",
    ),
    decisionTags: [
      bi("MRR-tied reporting", "Звітність, прив'язана до MRR"),
      bi("Trial-to-paid focus", "Фокус на trial-to-paid"),
      bi("Product + marketing in one team", "Продукт і маркетинг в одній команді"),
    ],
    decisionCardTexts: [
      bi(
        "Funnel from visit to paid, activation events, churn points and current CAC math.",
        "Воронку від візиту до оплати, події активації, точки відтоку та поточну математику CAC.",
      ),
      bi(
        "Growth model with priorities, quick wins in the funnel and a 90-day experiment plan.",
        "Модель зростання з пріоритетами, швидкі перемоги у воронці та план експериментів на 90 днів.",
      ),
      bi(
        "Within 3 business days with a SaaS-specific growth plan.",
        "Протягом 3 робочих днів із планом зростання, специфічним для SaaS.",
      ),
    ],
    tools: ["React", "Node.js", "Stripe", "HubSpot", "GA4", "Segment"],
  },
];
