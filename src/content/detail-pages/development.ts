import type { DetailPageContent } from "../detail-types";
import { bi, qf } from "./bi";

export const developmentPages: DetailPageContent[] = [
  {
    slug: "blockchain-development",
    category: "development",
    svcTitle: bi("Blockchain Development", "Розробка на блокчейні"),
    heroHl1: bi("Blockchain.", "Блокчейн."),
    heroHl2: bi("Decentralize. Secure.", "Децентралізуй. Захисти."),
    heroLead: bi(
      "Smart contracts, dApps, and blockchain integrations built with security and usability in mind. We build for Ethereum, Polygon, and other networks.",
      "Смарт-контракти, dApp та блокчейн-інтеграції, створені з урахуванням безпеки та зручності використання. Розробляємо для Ethereum, Polygon та інших мереж.",
    ),
    whatBody: bi(
      "Blockchain isn't just for crypto. It's a tool for transparency, decentralization, and security. We help you figure out where it actually adds value and build accordingly.",
      "Блокчейн — це не лише про криптовалюту. Це інструмент прозорості, децентралізації та безпеки. Ми допомагаємо зрозуміти, де він справді додає цінність, і будуємо рішення відповідно.",
    ),
    checklist: [
      bi("Blockchain strategy consultation", "Консультація з блокчейн-стратегії"),
      bi("Smart contract development", "Розробка смарт-контрактів"),
      bi("dApp frontend and backend", "Фронтенд і бекенд dApp"),
      bi("Token economics design", "Проєктування токеноміки"),
      bi("Security audits", "Аудити безпеки"),
      bi("Testnet deployment and launch", "Деплой у тестову мережу та запуск"),
      bi("Post-launch support", "Підтримка після запуску"),
    ],
    quickFacts: [
      qf("Complexity", "Складність", "Custom quote", "Індивідуальна оцінка"),
      qf("Timeline", "Терміни", "8–16 weeks", "8–16 тижнів"),
      qf("Networks", "Мережі", "Ethereum, Polygon, others", "Ethereum, Polygon та інші"),
      qf("Best for", "Підходить для", "Web3, DeFi, DAOs", "Web3, DeFi, DAO"),
    ],
    decisionTitle: bi(
      "What makes clients choose Blockchain Development: security and decentralization benefits",
      "Чому клієнти обирають розробку на блокчейні: переваги безпеки та децентралізації",
    ),
    decisionLead: bi(
      "Clients select blockchain when they need transparency, security or decentralized architecture for their solution.",
      "Клієнти обирають блокчейн, коли їхньому рішенню потрібна прозорість, безпека або децентралізована архітектура.",
    ),
    decisionTags: [
      bi("Security audits", "Аудити безпеки"),
      bi("Decentralization focus", "Фокус на децентралізацію"),
      bi("Compliance ready", "Готовність до комплаєнсу"),
    ],
    decisionCardTexts: [
      bi(
        "Use case viability, blockchain network selection and smart contract requirements.",
        "Життєздатність кейсу використання, вибір блокчейн-мережі та вимоги до смарт-контрактів.",
      ),
      bi(
        "Blockchain strategy, network recommendation, architecture design and cost estimate.",
        "Блокчейн-стратегію, рекомендацію щодо мережі, архітектуру рішення та оцінку вартості.",
      ),
      bi(
        "Within 5 business days with detailed technical specification and timeline.",
        "Протягом 5 робочих днів із детальною технічною специфікацією та термінами.",
      ),
    ],
    tools: ["Solidity", "Web3.js", "Hardhat", "Ethereum", "Polygon"],
  },
  {
    slug: "nft-marketplace-development-services",
    category: "development",
    svcTitle: bi("NFT Marketplace Development", "Розробка NFT-маркетплейсів"),
    heroHl1: bi("NFT Marketplaces.", "NFT-маркетплейси."),
    heroHl2: bi("Mint. Trade. Own.", "Мінтіть. Торгуйте. Володійте."),
    heroLead: bi(
      "Custom NFT marketplaces with minting, trading, and community features. From concept to launch in 8–12 weeks.",
      "Кастомні NFT-маркетплейси з мінтингом, торгівлею та функціями для спільноти. Від концепції до запуску за 8–12 тижнів.",
    ),
    whatBody: bi(
      "NFT marketplaces need more than smart contracts — they need UX, community features, and security. We build all of it.",
      "NFT-маркетплейсам потрібні не лише смарт-контракти — а й UX, функції для спільноти та безпека. Ми будуємо все це.",
    ),
    checklist: [
      bi("Marketplace design and UX", "Дизайн і UX маркетплейсу"),
      bi("Smart contract development", "Розробка смарт-контрактів"),
      bi("Minting and listing systems", "Системи мінтингу та лістингу"),
      bi("Wallet integration", "Інтеграція гаманців"),
      bi("Collection management tools", "Інструменти управління колекціями"),
      bi("Trading and bidding logic", "Логіка торгівлі та ставок"),
      bi("Security audit", "Аудит безпеки"),
      bi("Launch support", "Підтримка запуску"),
    ],
    quickFacts: [
      qf("Complexity", "Складність", "Custom quote", "Індивідуальна оцінка"),
      qf("Timeline", "Терміни", "8–12 weeks", "8–12 тижнів"),
      qf("Features", "Функції", "Mint, trade, bid, collections", "Мінтинг, торгівля, ставки, колекції"),
      qf("Best for", "Підходить для", "Creators, brands, communities", "Творців, брендів, спільнот"),
    ],
    decisionTitle: bi(
      "What makes clients choose NFT Marketplace Development: community and creator tools",
      "Чому клієнти обирають розробку NFT-маркетплейсів: інструменти для спільноти й творців",
    ),
    decisionLead: bi(
      "Clients trust NFT marketplace development when they see secure trading, creator-friendly tools and community features.",
      "Клієнти довіряють розробку NFT-маркетплейсів, коли бачать безпечну торгівлю, зручні інструменти для творців і функції для спільноти.",
    ),
    decisionTags: [
      bi("Creator-focused tools", "Інструменти для творців"),
      bi("Secure trading", "Безпечна торгівля"),
      bi("Community features", "Функції для спільноти"),
    ],
    decisionCardTexts: [
      bi(
        "Marketplace vision, creator workflow, community needs and competitive landscape.",
        "Бачення маркетплейсу, робочий процес творців, потреби спільноти та конкурентне середовище.",
      ),
      bi(
        "Marketplace design, feature roadmap, smart contract architecture and launch strategy.",
        "Дизайн маркетплейсу, дорожню карту функцій, архітектуру смарт-контрактів і стратегію запуску.",
      ),
      bi(
        "Within 5 business days with design mockups and technical specification.",
        "Протягом 5 робочих днів із макетами дизайну та технічною специфікацією.",
      ),
    ],
    tools: ["Solidity", "React", "Web3.js", "IPFS", "Ethereum"],
  },
  {
    slug: "web-development-services",
    category: "development",
    svcTitle: bi("Web Development", "Веброзробка"),
    heroHl1: bi("Web Development.", "Веброзробка."),
    heroHl2: bi("Build Fast. Convert.", "Швидко. З конверсією."),
    heroLead: bi(
      "Fast, beautiful, conversion-focused websites built on modern tech stacks. We build sites that work as hard as your marketing campaigns.",
      "Швидкі, красиві сайти з фокусом на конверсію, побудовані на сучасному стеку технологій. Ми створюємо сайти, які працюють так само наполегливо, як і ваші маркетингові кампанії.",
    ),
    whatBody: bi(
      "Your website is your sales funnel. We build them for speed, mobile responsiveness, and conversion — not just looks. Every page is optimized to move visitors toward your goal.",
      "Ваш сайт — це ваша воронка продажів. Ми будуємо їх заради швидкості, мобільної адаптивності та конверсії, а не лише зовнішнього вигляду. Кожна сторінка оптимізована, щоб вести відвідувача до вашої цілі.",
    ),
    checklist: [
      bi("Discovery and requirements gathering", "Дискавері та збір вимог"),
      bi("UI/UX design and prototyping", "UI/UX-дизайн і прототипування"),
      bi("Full-stack web development", "Full-stack веброзробка"),
      bi("Mobile responsiveness optimization", "Оптимізація мобільної адаптивності"),
      bi("SEO-friendly structure", "SEO-дружня структура"),
      bi("Performance optimization", "Оптимізація продуктивності"),
      bi("Deployment and hosting setup", "Деплой і налаштування хостингу"),
      bi("Post-launch support (1 month)", "Підтримка після запуску (1 місяць)"),
    ],
    quickFacts: [
      qf("Project scope", "Обсяг проєкту", "Custom quote", "Індивідуальна оцінка"),
      qf("Timeline", "Терміни", "6–12 weeks", "6–12 тижнів"),
      qf("Tech stack", "Технологічний стек", "React, Node, databases", "React, Node, бази даних"),
      qf("Best for", "Підходить для", "SaaS, marketplaces, startups", "SaaS, маркетплейсів, стартапів"),
    ],
    decisionTitle: bi(
      "What makes clients choose Web Development: conversion-focused design and performance",
      "Чому клієнти обирають веброзробку: дизайн з фокусом на конверсію та продуктивність",
    ),
    decisionLead: bi(
      "Clients pick web development when they see fast load times, mobile responsiveness and clear conversion paths.",
      "Клієнти обирають веброзробку, коли бачать швидке завантаження, мобільну адаптивність і чіткі шляхи конверсії.",
    ),
    decisionTags: [
      bi("Mobile-first design", "Mobile-first дизайн"),
      bi("Conversion optimization", "Оптимізація конверсії"),
      bi("Performance metrics", "Метрики продуктивності"),
    ],
    decisionCardTexts: [
      bi(
        "Current site performance, conversion bottlenecks, mobile experience and SEO foundation.",
        "Поточну продуктивність сайту, вузькі місця конверсії, мобільний досвід та SEO-основу.",
      ),
      bi(
        "Design concepts, tech stack recommendation, project timeline and cost estimate.",
        "Дизайн-концепції, рекомендацію щодо технологічного стеку, терміни проєкту та оцінку вартості.",
      ),
      bi(
        "Within 3-5 business days with detailed project proposal and design mockups.",
        "Протягом 3–5 робочих днів із детальною пропозицією проєкту та макетами дизайну.",
      ),
    ],
    tools: ["Next.js", "React", "Node.js", "PostgreSQL", "Vercel", "Tailwind"],
  },
  {
    slug: "ai-development-services",
    category: "development",
    svcTitle: bi("AI Development", "AI-розробка"),
    heroHl1: bi("AI Development.", "AI-розробка."),
    heroHl2: bi("Automate. Scale. Win.", "Автоматизуй. Масштабуй. Перемагай."),
    heroLead: bi(
      "Custom AI solutions that automate workflows, enhance products, and unlock new revenue streams. From chatbots to predictive models — we build what you need.",
      "Кастомні AI-рішення, які автоматизують робочі процеси, покращують продукти та відкривають нові джерела доходу. Від чат-ботів до прогнозних моделей — ми будуємо те, що вам потрібно.",
    ),
    whatBody: bi(
      "AI isn't just ChatGPT. We build custom AI solutions tailored to your business — whether that's automating customer support, generating leads, or analyzing data at scale.",
      "AI — це не лише ChatGPT. Ми будуємо кастомні AI-рішення під ваш бізнес — чи то автоматизація підтримки клієнтів, генерація лідів, чи аналіз даних у великому масштабі.",
    ),
    checklist: [
      bi("AI audit and problem definition", "AI-аудит і визначення задачі"),
      bi("Data strategy and collection", "Стратегія та збір даних"),
      bi("Model development or API integration", "Розробка моделі або інтеграція API"),
      bi("Custom chatbot or agent building", "Створення кастомного чат-бота чи агента"),
      bi("Training and documentation", "Навчання команди та документація"),
      bi("Ongoing optimization", "Постійна оптимізація"),
      bi("Performance monitoring", "Моніторинг ефективності"),
    ],
    quickFacts: [
      qf("Complexity", "Складність", "Custom quote", "Індивідуальна оцінка"),
      qf("Timeline", "Терміни", "4–12 weeks", "4–12 тижнів"),
      qf("Tech stack", "Технологічний стек", "Python, LLMs, APIs", "Python, LLM, API"),
      qf("Best for", "Підходить для", "Automation, analytics, products", "Автоматизації, аналітики, продуктів"),
    ],
    decisionTitle: bi(
      "What makes clients choose AI Development: automation impact and measurable ROI",
      "Чому клієнти обирають AI-розробку: вплив автоматизації та вимірний ROI",
    ),
    decisionLead: bi(
      "Clients trust AI development when they see workflow automation, cost reduction and clear performance improvements.",
      "Клієнти довіряють AI-розробку, коли бачать автоматизацію процесів, зниження витрат і чітке покращення показників.",
    ),
    decisionTags: [
      bi("Workflow automation", "Автоматизація процесів"),
      bi("Cost reduction focus", "Фокус на скорочення витрат"),
      bi("Performance metrics", "Метрики ефективності"),
    ],
    decisionCardTexts: [
      bi(
        "Current workflows, automation opportunities, data quality and integration points.",
        "Поточні робочі процеси, можливості автоматизації, якість даних і точки інтеграції.",
      ),
      bi(
        "AI audit, opportunity prioritization, solution roadmap and ROI estimation.",
        "AI-аудит, пріоритизацію можливостей, дорожню карту рішення та оцінку ROI.",
      ),
      bi(
        "Within 3-5 business days with detailed implementation plan and cost-benefit analysis.",
        "Протягом 3–5 робочих днів із детальним планом впровадження та аналізом витрат і вигод.",
      ),
    ],
    tools: ["Python", "TensorFlow", "GPT-4", "LLMs", "n8n", "Make"],
  },
  {
    slug: "custom-ai-agents",
    category: "development",
    svcTitle: bi("Custom AI Agents", "Кастомні AI-агенти"),
    heroHl1: bi("AI Agents.", "AI-агенти."),
    heroHl2: bi("Work While You Sleep.", "Працюють, поки ви спите."),
    heroLead: bi(
      "Autonomous AI agents that handle repetitive tasks, qualify leads, and generate insights. Built on modern LLMs and deployed to n8n or Make.",
      "Автономні AI-агенти, які виконують рутинні задачі, кваліфікують ліди та генерують інсайти. Побудовані на сучасних LLM і розгорнуті в n8n або Make.",
    ),
    whatBody: bi(
      "AI agents can handle customer support, lead qualification, data analysis, and more. We build agents that understand context, make decisions, and take action.",
      "AI-агенти можуть обробляти підтримку клієнтів, кваліфікацію лідів, аналіз даних та багато іншого. Ми будуємо агентів, які розуміють контекст, приймають рішення та діють.",
    ),
    checklist: [
      bi("Agent design and workflow planning", "Проєктування агента та планування робочого процесу"),
      bi("LLM fine-tuning and prompting", "Файнтюнінг LLM і промпт-інжиніринг"),
      bi("Integration with your tools (CRM, email, etc)", "Інтеграція з вашими інструментами (CRM, email тощо)"),
      bi("Training and documentation", "Навчання команди та документація"),
      bi("Performance monitoring and optimization", "Моніторинг ефективності та оптимізація"),
      bi("Continuous improvement", "Постійне вдосконалення"),
    ],
    quickFacts: [
      qf("Complexity", "Складність", "Custom quote", "Індивідуальна оцінка"),
      qf("Timeline", "Терміни", "2–6 weeks", "2–6 тижнів"),
      qf("Platforms", "Платформи", "n8n, Make, custom", "n8n, Make, кастомні рішення"),
      qf("Best for", "Підходить для", "Automation, support, sales", "Автоматизації, підтримки, продажів"),
    ],
    decisionTitle: bi(
      "What makes clients choose AI Agents: 24/7 automation and instant responses",
      "Чому клієнти обирають AI-агентів: цілодобова автоматизація та миттєві відповіді",
    ),
    decisionLead: bi(
      "Clients pick AI agents when they want 24/7 task handling, instant customer responses and reduced manual workload.",
      "Клієнти обирають AI-агентів, коли хочуть цілодобову обробку задач, миттєві відповіді клієнтам і менше ручної роботи.",
    ),
    decisionTags: [
      bi("24/7 availability", "Доступність 24/7"),
      bi("Task automation", "Автоматизація задач"),
      bi("Response speed", "Швидкість відповіді"),
    ],
    decisionCardTexts: [
      bi(
        "Current workflow bottlenecks, automation opportunities and integration requirements.",
        "Поточні вузькі місця процесів, можливості автоматизації та вимоги до інтеграції.",
      ),
      bi(
        "Agent workflow design, platform selection, training plan and deployment timeline.",
        "Дизайн робочого процесу агента, вибір платформи, план навчання та терміни розгортання.",
      ),
      bi(
        "Within 2-3 business days with workflow design and implementation plan.",
        "Протягом 2–3 робочих днів із дизайном процесу та планом впровадження.",
      ),
    ],
    tools: ["GPT-4", "Claude", "n8n", "Make", "Python", "APIs"],
  },
];
