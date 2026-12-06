import { bi } from "./detail-pages/bi";
import type { BiString } from "./detail-types";

// Content for /videoproduction — the "AI Video" direction. The route/file
// name stays the pre-existing technical slug on purpose (see AGENTS
// instructions for this page: never rename working URLs without strong
// reason); every user-facing string must say "AI Video" / "AI VIDEO" and
// never "Video Production" — see the naming-rules note further down.
//
// Brand/category terms (AI Video Ads, AI Social Video, AI UGC, etc.) are
// kept in English for both locales, the same way the "SaaS" industry name
// is never translated elsewhere in this codebase — these are meant to read
// as a fixed vocabulary, not a translated phrase.

export interface CapabilityTile {
  title: string; // brand term, English in both locales — see note above
  body: BiString;
}

export interface ComparisonRow {
  traditional: BiString;
  aiVideo: BiString;
}

export const aiVideoContent = {
  seo: {
    title: "AI Video | AI-Powered Creative by YanSi",
    description:
      "Create high-impact AI video for ads, social media, products and brands. AI-powered creative designed for speed, scale and performance.",
  },

  hero: {
    eyebrow: "AI VIDEO",
    heroHl1: "AI video",
    heroHl2: "built to perform.",
    lead: bi(
      "We create scroll-stopping AI video for ads, social, products and brands — faster, smarter and at scale.",
      "Ми створюємо AI-відео, яке зупиняє скрол, — для реклами, соцмереж, продуктів і брендів. Швидше, розумніше і в масштабі.",
    ),
    ctaPrimary: bi("Create with AI", "Створити з AI"),
    ctaSecondary: bi("See our work", "Наші роботи"),
  },

  positioning: {
    eyebrow: bi("Positioning", "Позиціювання"),
    title: bi("Don't just create content.", "Не просто створюйте контент."),
    titleAccent: bi("Create possibilities.", "Створюйте можливості."),
    lead: bi(
      "AI changes what's possible in video. We use it to explore more ideas, create faster, produce at scale and build creative that performs.",
      "AI змінює те, що можливо у відео. Ми використовуємо це, щоб досліджувати більше ідей, створювати швидше, виробляти в масштабі та будувати креатив, який працює.",
    ),
    principle: bi(
      "AI is not a tool we add to video. AI is how we rethink video.",
      "AI — це не інструмент, який ми додаємо до відео. AI — це те, як ми переосмислюємо відео.",
    ),
  },

  capabilities: {
    eyebrow: bi("Capabilities", "Можливості"),
    title: bi("What can we create?", "Що ми можемо створити?"),
    tiles: [
      {
        title: "AI Video Ads",
        body: bi(
          "Performance-focused AI video creatives for Meta, TikTok, YouTube and other advertising platforms.",
          "Перформанс-орієнтовані AI-відеокреативи для Meta, TikTok, YouTube та інших рекламних платформ.",
        ),
      },
      {
        title: "AI Social Video",
        body: bi(
          "Reels, TikToks, Shorts and other short-form content designed for attention.",
          "Reels, TikTok-и, Shorts та інший короткий формат контенту, створений, щоб утримувати увагу.",
        ),
      },
      {
        title: "AI Product Video",
        body: bi(
          "Product launches, demos, explainers and feature-driven visual content.",
          "Запуски продуктів, демо, пояснювальні ролики та візуальний контент, що показує можливості продукту.",
        ),
      },
      {
        title: "AI Brand Video",
        body: bi(
          "Visual brand stories, campaigns and cinematic AI-generated content.",
          "Візуальні бренд-історії, кампанії та кінематографічний AI-згенерований контент.",
        ),
      },
      {
        title: "AI UGC",
        body: bi(
          "AI-powered creator-style content and scalable variations.",
          "AI-контент у стилі креаторів і масштабовані варіації.",
        ),
      },
      {
        title: "AI Motion",
        body: bi(
          "AI-assisted motion graphics, animation and visual effects.",
          "Моушн-графіка, анімація та візуальні ефекти за допомогою AI.",
        ),
      },
      {
        title: "AI Concepts",
        body: bi(
          "Rapidly turn ideas into visual concepts, scenes, characters and creative directions.",
          "Швидко перетворюємо ідеї на візуальні концепції, сцени, персонажів і креативні напрямки.",
        ),
      },
      {
        title: "AI Creative Variations",
        body: bi(
          "Create multiple hooks, scenes, edits and visual directions from one core idea.",
          "Створюємо кілька гачків, сцен, монтажів і візуальних напрямків з однієї базової ідеї.",
        ),
      },
    ] satisfies CapabilityTile[],
  },

  workflow: {
    eyebrow: bi("AI Workflow", "AI-процес"),
    title: bi("From idea to video.", "Від ідеї до відео."),
    steps: [
      bi("Idea", "Ідея"),
      bi("Prompt", "Промпт"),
      bi("Concept", "Концепція"),
      bi("Generate", "Генерація"),
      bi("Edit", "Монтаж"),
      bi("Iterate", "Ітерація"),
      bi("Perform", "Результат"),
    ],
  },

  process: {
    eyebrow: bi("Process", "Процес"),
    title: bi("The AI creative process", "AI-креативний процес"),
    steps: [
      {
        title: bi("Idea", "Ідея"),
        body: bi(
          "Understand the audience, message and business objective.",
          "Розуміємо аудиторію, меседж і бізнес-мету.",
        ),
      },
      {
        title: bi("Concept", "Концепція"),
        body: bi(
          "Explore multiple creative directions using AI.",
          "Досліджуємо кілька креативних напрямків за допомогою AI.",
        ),
      },
      {
        title: bi("Generation", "Генерація"),
        body: bi(
          "Create scenes, characters, environments, products and visual worlds.",
          "Створюємо сцени, персонажів, середовища, продукти та візуальні світи.",
        ),
      },
      {
        title: bi("Edit", "Монтаж"),
        body: bi(
          "Turn generated assets into a coherent piece of content.",
          "Перетворюємо згенеровані матеріали на цілісний контент.",
        ),
      },
      {
        title: bi("Variations", "Варіації"),
        body: bi(
          "Create different hooks, formats, lengths and creative directions.",
          "Створюємо різні гачки, формати, тривалості та креативні напрямки.",
        ),
      },
      {
        title: bi("Performance", "Результат"),
        body: bi(
          "Launch, measure, learn and generate the next iteration.",
          "Запускаємо, вимірюємо, робимо висновки та генеруємо наступну ітерацію.",
        ),
      },
    ],
  },

  aiHuman: {
    eyebrow: bi("AI + Human", "AI + людина"),
    title: bi("AI generates possibilities.", "AI генерує можливості."),
    titleAccent: bi("We create the direction.", "Ми створюємо напрямок."),
    aiLabel: bi("AI brings", "AI дає"),
    aiPoints: [
      bi("Speed", "Швидкість"),
      bi("Scale", "Масштаб"),
      bi("Experimentation", "Експериментування"),
      bi("Variations", "Варіації"),
      bi("Visual generation", "Візуальну генерацію"),
    ],
    yansiLabel: bi("YanSi brings", "YanSi дає"),
    yansiPoints: [
      bi("Strategy", "Стратегію"),
      bi("Creative direction", "Креативний напрямок"),
      bi("Storytelling", "Сторітелінг"),
      bi("Art direction", "Арт-дирекшн"),
      bi("Brand", "Бренд"),
      bi("Performance", "Перформанс"),
    ],
    result: bi("Better creative", "Кращий креатив"),
  },

  featuredWork: {
    eyebrow: bi("Featured Work", "Наші роботи"),
    title: bi("Welcome to the new way of making video.", "Ласкаво просимо у новий спосіб створення відео."),
    comingSoon: bi("Coming soon", "Скоро"),
    categories: [
      {
        name: "AI Ad",
        body: bi(
          "Performance-driven creative built to stop the scroll and convert.",
          "Перформанс-креатив, створений, щоб зупинити скрол і конвертувати.",
        ),
      },
      {
        name: "AI Social",
        body: bi(
          "Short-form content made for Reels, TikTok and Shorts feeds.",
          "Короткий формат для стрічок Reels, TikTok і Shorts.",
        ),
      },
      {
        name: "AI Product",
        body: bi(
          "Launches, demos and feature-driven visual storytelling.",
          "Запуски, демо та візуальний сторітелінг про можливості продукту.",
        ),
      },
      {
        name: "AI Brand",
        body: bi(
          "Cinematic, brand-led campaigns built to be remembered.",
          "Кінематографічні бренд-кампанії, які запам'ятовуються.",
        ),
      },
      {
        name: "AI UGC",
        body: bi(
          "Creator-style content that scales across variations.",
          "Контент у стилі креаторів, що масштабується у варіаціях.",
        ),
      },
      {
        name: "AI Experiment",
        body: bi(
          "Where we push the format to see what AI video can do next.",
          "Тут ми тестуємо межі формату, щоб побачити, на що ще здатне AI-відео.",
        ),
      },
    ],
  },

  creativeScaling: {
    eyebrow: bi("Creative Scaling", "Масштабування креативу"),
    title: bi("One idea.", "Одна ідея."),
    titleAccent: bi("Infinite possibilities.", "Безмежні можливості."),
    lead: bi(
      "AI allows us to scale creative exploration before and after production.",
      "AI дозволяє нам масштабувати креативне дослідження — і до, і після виробництва.",
    ),
    steps: [
      bi("One idea", "Одна ідея"),
      bi("10 hooks", "10 гачків"),
      bi("5 visual directions", "5 візуальних напрямків"),
      bi("3 formats", "3 формати"),
      bi("Multiple ads", "Кілька реклам"),
      bi("Performance data", "Дані про результати"),
      bi("New iterations", "Нові ітерації"),
    ],
  },

  performance: {
    eyebrow: bi("Performance", "Результати"),
    title: bi("AI makes creative faster.", "AI робить креатив швидшим."),
    titleAccent: bi("Performance makes it smarter.", "Результати роблять його розумнішим."),
    steps: [
      bi("Create", "Створення"),
      bi("Launch", "Запуск"),
      bi("Measure", "Вимірювання"),
      bi("Learn", "Висновки"),
      bi("Generate", "Генерація"),
      bi("Test", "Тестування"),
    ],
    loopLine: bi("The loop never stops.", "Цикл ніколи не зупиняється."),
  },

  whyYansi: {
    eyebrow: bi("Why YanSi", "Чому YanSi"),
    title: bi("Why AI Video with YanSi?", "Чому AI Video саме з YanSi?"),
    pillars: [
      {
        title: bi("AI-native", "AI-нативність"),
        body: bi(
          "AI is the foundation of the workflow, not an added feature.",
          "AI — основа процесу, а не додаткова функція.",
        ),
      },
      {
        title: bi("Marketing-first", "Маркетинг у пріоритеті"),
        body: bi(
          "We start with the business goal, audience and distribution channel.",
          "Ми починаємо з бізнес-мети, аудиторії та каналу дистрибуції.",
        ),
      },
      {
        title: bi("Creative-led", "Креатив на чолі"),
        body: bi(
          "AI creates possibilities, but the direction stays with the creative team.",
          "AI створює можливості, але напрямок залишається за креативною командою.",
        ),
      },
      {
        title: bi("Performance-driven", "Орієнтація на результат"),
        body: bi(
          "We build creative that can be tested and improved.",
          "Ми створюємо креатив, який можна тестувати й покращувати.",
        ),
      },
      {
        title: bi("Scalable", "Масштабованість"),
        body: bi(
          "One idea can become dozens of creative directions and variations.",
          "Одна ідея може стати десятками креативних напрямків і варіацій.",
        ),
      },
    ],
  },

  compare: {
    eyebrow: bi("AI vs Traditional", "AI проти традиційного підходу"),
    title: bi("AI expands what's creatively possible.", "AI розширює межі творчих можливостей."),
    headTraditional: bi("Traditional approach", "Традиційний підхід"),
    headAiVideo: "AI Video",
    rows: [
      { traditional: bi("Limited concepts", "Обмежена кількість концепцій"), aiVideo: bi("Explore many concepts", "Дослідження багатьох концепцій") },
      { traditional: bi("Expensive iterations", "Дорогі ітерації"), aiVideo: bi("Rapid iterations", "Швидкі ітерації") },
      { traditional: bi("Fixed production", "Фіксоване виробництво"), aiVideo: bi("Flexible generation", "Гнучка генерація") },
      { traditional: bi("One final version", "Одна фінальна версія"), aiVideo: bi("Multiple variations", "Багато варіацій") },
      { traditional: bi("Slow changes", "Повільні зміни"), aiVideo: bi("Fast creative testing", "Швидке тестування креативу") },
    ] satisfies ComparisonRow[],
  },

  finalCta: {
    eyebrow: "AI VIDEO",
    title: bi("What will you create", "Що ви створите"),
    titleLine2: bi("with AI?", "за допомогою AI?"),
    body: bi(
      "Bring us an idea, a product, a campaign or just a question. We'll turn it into something worth watching.",
      "Принесіть нам ідею, продукт, кампанію чи просто запитання. Ми перетворимо це на те, що варто подивитися.",
    ),
    ctaPrimary: bi("Create with AI", "Створити з AI"),
  },
};
