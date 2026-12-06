import { bi } from "./detail-pages/bi";

// Content for the /utm-generator tool, ported from utm-generator.html.
// Ukrainian is a genuine new translation — like the other standalone
// tools, the original shipped this page English-only.
export const utmGeneratorContent = {
  eyebrow: bi("UTM Generator", "UTM-генератор"),
  heroHl1: bi("Track every", "Відстежуйте кожен"),
  heroHl2: bi("click", "клік"),
  lead: bi(
    "Generate precise UTM parameters for any traffic source. Real-time URL preview with one-click copy.",
    "Генеруйте точні UTM-параметри для будь-якого джерела трафіку. Миттєвий попередній перегляд URL і копіювання в один клік.",
  ),
  baseUrlLabel: bi("Base URL *", "Базовий URL *"),
  sourcePlatformLabel: bi("Source Platform", "Джерело трафіку"),
  fields: {
    utm_source: bi("utm_source *", "utm_source *"),
    utm_medium: bi("utm_medium *", "utm_medium *"),
    utm_campaign: bi("utm_campaign *", "utm_campaign *"),
    utm_content: bi("utm_content", "utm_content"),
    utm_term: bi("utm_term", "utm_term"),
  },
  placeholders: {
    utm_campaign: "summer_sale",
    utm_content: "banner_v1",
    utm_term: "luxury watches",
  },
  variablesTitle: bi("Dynamic Variables:", "Динамічні змінні:"),
  noVariables: bi("No dynamic variables", "Немає динамічних змінних"),
  outputLabel: bi("Generated URL", "Згенерований URL"),
  copy: bi("📋 Copy", "📋 Копіювати"),
  open: bi("↗ Open", "↗ Відкрити"),
  copied: bi("✓ Copied to clipboard!", "✓ Скопійовано в буфер обміну!"),
  platforms: {
    google: {
      label: bi("Google", "Google"),
      source: "google",
      medium: "cpc",
      variables: [
        { code: "{campaignid}", desc: bi("Campaign ID", "ID кампанії") },
        { code: "{adgroupid}", desc: bi("Ad Group ID", "ID групи оголошень") },
        { code: "{keyword}", desc: bi("Matched Keyword", "Відповідне ключове слово") },
        { code: "{matchtype}", desc: bi("Match Type", "Тип відповідності") },
        { code: "{device}", desc: bi("Device", "Пристрій") },
      ],
    },
    meta: {
      label: bi("Meta", "Meta"),
      source: "facebook",
      medium: "cpc",
      variables: [
        { code: "{{campaign.name}}", desc: bi("Campaign Name", "Назва кампанії") },
        { code: "{{adset.name}}", desc: bi("Ad Set Name", "Назва групи оголошень") },
        { code: "{{ad.name}}", desc: bi("Ad Name", "Назва оголошення") },
        { code: "{{placement}}", desc: bi("Placement", "Розміщення") },
      ],
    },
    tiktok: {
      label: bi("TikTok", "TikTok"),
      source: "tiktok",
      medium: "cpc",
      variables: [
        { code: "__CAMPAIGN_NAME__", desc: bi("Campaign Name", "Назва кампанії") },
        { code: "__AID__", desc: bi("Ad ID", "ID оголошення") },
        { code: "__CID__", desc: bi("Campaign ID", "ID кампанії") },
      ],
    },
    linkedin: {
      label: bi("LinkedIn", "LinkedIn"),
      source: "linkedin",
      medium: "cpc",
      variables: [
        { code: "{campaignid}", desc: bi("Campaign ID", "ID кампанії") },
        { code: "{accountid}", desc: bi("Account ID", "ID акаунта") },
      ],
    },
    email: {
      label: bi("Email", "Email"),
      source: "email",
      medium: "email",
      variables: [
        { code: "{subscriber_id}", desc: bi("Subscriber ID", "ID підписника") },
        { code: "{email_type}", desc: bi("Email Type", "Тип листа") },
      ],
    },
    organic: { label: bi("Organic", "Органічний"), source: "organic", medium: "organic", variables: [] },
    manual: { label: bi("Manual", "Вручну"), source: "", medium: "", variables: [] },
  },
} as const;

export type UtmPlatformKey = keyof typeof utmGeneratorContent.platforms;
