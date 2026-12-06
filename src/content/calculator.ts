import { bi } from "./detail-pages/bi";

// Content for the /calculator wizard, ported from calculator.html. The
// original had no i18n hooks on this content at all (English-only
// regardless of the language switcher); Ukrainian below is a genuine new
// translation, for the same reason as /policies.
export const calculatorContent = {
  steps: {
    step1: {
      title: bi("Calculate your project cost", "Розрахуйте вартість проєкту"),
      sub: bi("Select the services you need", "Оберіть потрібні послуги"),
    },
    step2: {
      title: bi("How else can we help?", "Чим ще ми можемо допомогти?"),
      sub: bi("Select additional services (optional)", "Оберіть додаткові послуги (необов'язково)"),
    },
    step3: {
      title: bi("Your industry", "Ваша галузь"),
      sub: bi("Select the area you work in", "Оберіть сферу, в якій ви працюєте"),
    },
    step4: {
      title: bi("We have an approximate vision", "У нас уже є орієнтовне бачення"),
      sub: bi(
        "Fill in your contact details and get a free consultation!",
        "Залиште контакти та отримайте безкоштовну консультацію!",
      ),
    },
  },
  services: [
    { key: "retention", label: bi("Retention Marketing", "Ретеншн-маркетинг") },
    { key: "analytics", label: bi("Analytics", "Аналітика") },
    { key: "content", label: bi("Content Marketing", "Контент-маркетинг") },
    { key: "smm", label: bi("SMM", "SMM") },
    { key: "ppc", label: bi("PPC", "PPC") },
    { key: "media", label: bi("Media", "Медіа") },
  ],
  additional: [
    {
      key: "strategy",
      title: bi("Strategy Consulting", "Стратегічний консалтинг"),
      desc: bi("Marketing strategy development", "Розробка маркетингової стратегії"),
    },
    {
      key: "creative",
      title: bi("Creative Production", "Продакшн креативів"),
      desc: bi("Creative design and copywriting", "Дизайн креативів і копірайтинг"),
    },
    {
      key: "setup",
      title: bi("Setup & Implementation", "Налаштування та запуск"),
      desc: bi("Campaign setup and launch", "Налаштування та запуск кампаній"),
    },
  ],
  industries: [
    { key: "ecommerce", label: bi("E-commerce", "E-commerce") },
    { key: "saas", label: bi("SaaS", "SaaS") },
    { key: "realestate", label: bi("Real Estate", "Нерухомість") },
    { key: "education", label: bi("Education", "Освіта") },
    { key: "b2b", label: bi("B2B", "B2B") },
    { key: "other", label: bi("Other", "Інше") },
  ],
  labels: {
    next: bi("Next →", "Далі →"),
    back: bi("← Back", "← Назад"),
    getConsultation: bi("Get consultation", "Отримати консультацію"),
    yourSelection: bi("Your selection:", "Ваш вибір:"),
    mainServices: bi("Main services:", "Основні послуги:"),
    additionalLabel: bi("Additional:", "Додатково:"),
    industryLabel: bi("Industry:", "Галузь:"),
    notSelected: bi("not selected", "не обрано"),
    name: bi("Name", "Ім'я"),
    email: bi("Email", "Email"),
    phone: bi("Phone", "Телефон"),
    telegramOrViber: bi("Telegram or Viber", "Telegram чи Viber"),
    namePh: bi("Your name", "Ваше ім'я"),
    emailPh: bi("your@email.com", "your@email.com"),
    phonePh: bi("+380 50 123 4567", "+380 50 123 4567"),
    telegramPh: bi("@username", "@username"),
    fillRequired: bi("Please fill in all required fields", "Заповніть, будь ласка, всі обов'язкові поля"),
    sending: bi("Sending…", "Надсилаємо…"),
    thankYou: bi("Thank you! We'll be in touch within one business day.", "Дякуємо! Ми зв'яжемось із вами протягом робочого дня."),
    sendError: bi("Something went wrong. Please try again or email us directly.", "Щось пішло не так. Спробуйте ще раз або напишіть нам напряму."),
  },
};
