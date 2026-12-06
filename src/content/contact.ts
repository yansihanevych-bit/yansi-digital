import { bi } from "./detail-pages/bi";

// Content for the /contact page, ported from contact.html.
// Note: the original hero said "Four ways to reach him" while the page
// actually lists six channels (phone, Telegram, LinkedIn, WhatsApp,
// Instagram, email) — a stale copy bug from when the page had fewer
// cards. Fixed here to match the real count.
export const contactContent = {
  eyebrow: bi("Contact", "Контакти"),
  heroHl1: bi("One founder.", "Один засновник."),
  heroHl2: bi("Six ways to reach him.", "Шість способів з ним зв'язатися."),
  lead: bi(
    "No account managers, no ticket queues. You write — I answer, usually within one business day. Pick whichever channel you actually use.",
    "Жодних акаунт-менеджерів і черг тікетів. Ви пишете — я відповідаю, зазвичай протягом одного робочого дня. Обирайте канал, яким користуєтесь насправді.",
  ),
  cards: [
    {
      key: "phone",
      href: "tel:+380682080835",
      label: bi("Phone", "Телефон"),
      value: "+380 68 208 08 35",
      note: bi("Calls and messengers on this number", "Дзвінки та месенджери на цей номер"),
    },
    {
      key: "telegram",
      href: "https://t.me/yansi_carnifex",
      external: true,
      label: bi("Telegram", "Telegram"),
      value: "@yansi_carnifex",
      note: bi("Fastest way to get a reply", "Найшвидший спосіб отримати відповідь"),
    },
    {
      key: "linkedin",
      href: "https://www.linkedin.com/in/yansicmo",
      external: true,
      label: bi("LinkedIn", "LinkedIn"),
      value: "in/yansicmo",
      note: bi("For professional context and references", "Для професійного контексту та рекомендацій"),
    },
    {
      key: "whatsapp",
      href: "https://wa.me/380682080835",
      external: true,
      label: bi("WhatsApp", "WhatsApp"),
      value: "+380 68 208 08 35",
      note: bi("Chat or voice — same number", "Чат або дзвінок — той самий номер"),
    },
    {
      key: "instagram",
      href: "https://www.instagram.com/yansi_carnifex/",
      external: true,
      label: bi("Instagram", "Instagram"),
      value: "@yansi_carnifex",
      note: bi("Behind the scenes and quick DMs", "Закулісся та швидкі повідомлення в директ"),
    },
    {
      key: "email",
      href: "mailto:hello@yan-si.io",
      label: bi("Email", "Email"),
      value: "hello@yan-si.io",
      note: bi("Briefs, documents and anything long-form", "Брифи, документи та все, що довше за кілька рядків"),
    },
  ],
  facts: [
    { label: bi("Response:", "Відповідь:"), value: bi("within 1 business day", "протягом 1 робочого дня") },
    { label: bi("Timezone:", "Часовий пояс:"), value: bi("Europe/Kyiv (GMT+3)", "Europe/Kyiv (GMT+3)") },
    { label: bi("Languages:", "Мови:"), value: bi("EN / UA", "EN / UA") },
  ],
};
