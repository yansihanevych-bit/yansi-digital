import { bi } from "./detail-pages/bi";
import type { BiString } from "./detail-types";

// Content for the /services hub page, ported verbatim (EN) from the
// original services.html markup. Ukrainian is a genuine new translation —
// the original never shipped working UA copy for this page either (its
// i18n keys existed but several, like this page's, resolved to English
// leftovers). Tile order follows the source page's own grid order, which
// differs slightly from the header mega-menu's alphabetical-ish grouping —
// that's a real (harmless) property of the original content, not a bug.
export interface HubTile {
  slug: string;
  href: string;
  title: BiString;
  body: BiString;
}

export const servicesHub = {
  eyebrow: bi("All services", "Усі послуги"),
  heroHl1: bi("Everything that turns budget", "Все, що перетворює бюджет"),
  heroHl2: bi("into predictable growth", "на прогнозоване зростання"),
  lead: bi(
    "Marketing and development disciplines that usually live with different vendors — here they run from one place. Pick one service or combine several.",
    "Маркетингові та девелоперські напрями, які зазвичай ведуть різні підрядники, — тут вони працюють з одного місця. Оберіть одну послугу або поєднайте кілька.",
  ),
  learnMore: bi("Learn more", "Дізнатися більше"),
  hireUs: bi("Hire us", "Найняти нас"),
  marketing: {
    num: "/01",
    catTitle: bi("Marketing", "Маркетинг"),
    catSub: bi(
      "Paid acquisition, SEO and retention channels built around unit economics.",
      "Платне залучення, SEO та канали утримання, побудовані навколо юніт-економіки.",
    ),
    tiles: [
      {
        slug: "google-ads",
        href: "/services/google-ads",
        title: bi("Google Ads", "Google Ads"),
        body: bi(
          "Search and Shopping campaigns optimized around your unit economics. Every impression, click, and conversion tracked back to revenue.",
          "Кампанії в Пошуку та Shopping, оптимізовані під вашу юніт-економіку. Кожен показ, клік і конверсія простежуються аж до виручки.",
        ),
      },
      {
        slug: "meta-ads",
        href: "/services/meta-ads",
        title: bi("Meta Ads", "Meta Ads"),
        body: bi(
          "Facebook and Instagram campaigns built on creative excellence and audience precision. Every campaign tied to your unit economics, not engagement metrics.",
          "Кампанії у Facebook та Instagram на основі якісного креативу й точного таргетингу аудиторії. Кожна кампанія прив'язана до юніт-економіки, а не до метрик залучення.",
        ),
      },
      {
        slug: "tiktok-ads",
        href: "/services/tiktok-ads",
        title: bi("TikTok Ads", "TikTok Ads"),
        body: bi(
          "TikTok's algorithm is unmatched for reaching young audiences. We build native, authentic campaigns that feel like content, not ads — and convert.",
          "Алгоритм TikTok не має рівних у охопленні молодої аудиторії. Ми створюємо нативні, автентичні кампанії, які сприймаються як контент, а не реклама, — і при цьому конвертують.",
        ),
      },
      {
        slug: "bing-ads",
        href: "/services/bing-ads",
        title: bi("Bing Ads", "Bing Ads"),
        body: bi(
          "Bing's audience skews older, wealthier, and more professional. If you're not running here, you're leaving money on the table.",
          "Аудиторія Bing старша, заможніша і більш професійна. Якщо ви тут не рекламуєтесь, ви втрачаєте гроші.",
        ),
      },
      {
        slug: "x-ads",
        href: "/services/x-ads",
        title: bi("X Ads", "X Ads"),
        body: bi(
          "X is where conversations happen. We build campaigns that join the conversation, not interrupt it — generating awareness and qualified leads.",
          "X — це простір, де відбуваються розмови. Ми будуємо кампанії, які приєднуються до розмови, а не перебивають її, генеруючи впізнаваність і кваліфіковані ліди.",
        ),
      },
      {
        slug: "youtube-ads",
        href: "/services/youtube-ads",
        title: bi("YouTube Ads", "YouTube Ads"),
        body: bi(
          "YouTube reaches 2.5 billion logged-in users monthly. We build skippable and non-skippable campaigns that respect viewer attention while driving conversions.",
          "YouTube щомісяця охоплює 2,5 мільярда авторизованих користувачів. Ми створюємо кампанії з можливістю пропуску і без, які поважають увагу глядача та водночас забезпечують конверсії.",
        ),
      },
      {
        slug: "seo",
        href: "/services/seo",
        title: bi("SEO Promotion", "SEO-просування"),
        body: bi(
          "Organic search is the most sustainable channel. We build technical foundations and content strategies that make Google trust your site and rank it for high-intent keywords.",
          "Органічний пошук — найстійкіший канал. Ми будуємо технічну основу та контент-стратегії, які змушують Google довіряти вашому сайту й ранжувати його за високоінтентними запитами.",
        ),
      },
      {
        slug: "email-marketing",
        href: "/services/email-marketing",
        title: bi("Email Marketing", "Email-маркетинг"),
        body: bi(
          "Email has the highest ROI of any marketing channel. We build automations and sequences that guide subscribers through your funnel and maximize lifetime value.",
          "Email має найвищий ROI серед усіх маркетингових каналів. Ми будуємо автоматизації та ланцюжки листів, які ведуть підписників через вашу воронку і максимізують довічну цінність клієнта.",
        ),
      },
      {
        slug: "content-marketing",
        href: "/services/content-marketing",
        title: bi("Content Marketing", "Контент-маркетинг"),
        body: bi(
          "Great content ranks in Google, educates your audience, and builds authority. We create content strategies that drive traffic and position you as a leader in your space.",
          "Якісний контент ранжується в Google, навчає вашу аудиторію та формує авторитет. Ми створюємо контент-стратегії, які генерують трафік і позиціонують вас як лідера у вашій ніші.",
        ),
      },
    ] as HubTile[],
  },
  development: {
    num: "/02",
    catTitle: bi("Development", "Розробка"),
    catSub: bi(
      "Websites, AI and blockchain products engineered to convert and scale.",
      "Сайти, AI- та блокчейн-продукти, створені для конверсії та масштабування.",
    ),
    tiles: [
      {
        slug: "web-development-services",
        href: "/web-development-services",
        title: bi("Web Development", "Веброзробка"),
        body: bi(
          "Fast, beautiful, conversion-focused websites built on modern tech stacks. We build sites that work as hard as your marketing campaigns.",
          "Швидкі, красиві сайти, орієнтовані на конверсію, побудовані на сучасних технологіях. Ми створюємо сайти, які працюють так само наполегливо, як і ваші маркетингові кампанії.",
        ),
      },
      {
        slug: "ai-development-services",
        href: "/ai-development-services",
        title: bi("AI Development", "AI-розробка"),
        body: bi(
          "Custom AI solutions that automate workflows, enhance products, and unlock new revenue streams. From chatbots to predictive models — we build what you need.",
          "Кастомні AI-рішення, які автоматизують процеси, покращують продукти й відкривають нові джерела доходу. Від чат-ботів до прогнозних моделей — ми створюємо те, що вам потрібно.",
        ),
      },
      {
        slug: "blockchain-development",
        href: "/blockchain-development",
        title: bi("Blockchain Development", "Розробка на блокчейні"),
        body: bi(
          "Smart contracts, dApps, and blockchain integrations built with security and usability in mind. We build for Ethereum, Polygon, and other networks.",
          "Смарт-контракти, dApps та блокчейн-інтеграції, створені з урахуванням безпеки та зручності використання. Ми розробляємо для Ethereum, Polygon та інших мереж.",
        ),
      },
      {
        slug: "nft-marketplace-development-services",
        href: "/nft-marketplace-development-services",
        title: bi("NFT Marketplace Development", "Розробка NFT-маркетплейсів"),
        body: bi(
          "Custom NFT marketplaces with minting, trading, and community features. From concept to launch in 8–12 weeks.",
          "Кастомні NFT-маркетплейси з функціями мінтингу, торгівлі та спільноти. Від концепції до запуску за 8–12 тижнів.",
        ),
      },
      {
        slug: "custom-ai-agents",
        href: "/custom-ai-agents",
        title: bi("Custom AI Agents", "Кастомні AI-агенти"),
        body: bi(
          "Autonomous AI agents that handle repetitive tasks, qualify leads, and generate insights. Built on modern LLMs and deployed to n8n or Make.",
          "Автономні AI-агенти, які виконують рутинні завдання, кваліфікують ліди та генерують інсайти. Побудовані на сучасних LLM і розгорнуті в n8n або Make.",
        ),
      },
    ] as HubTile[],
  },
};
