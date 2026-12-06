import { bi } from "./detail-pages/bi";
import type { BiString } from "./detail-types";

// Content for the /policies page, ported from policies.html. The original
// page's body had no i18n hooks at all (unlike every other page) — its
// legal text was English-only regardless of the language switcher.
// Ukrainian below is a genuine new translation, done to make the site
// actually bilingual rather than leaving the /uk version silently in
// English.
export interface PolicyListItem {
  label?: BiString;
  text: BiString;
}

export interface PolicySubsection {
  heading: BiString;
  paragraphs?: BiString[];
  list?: PolicyListItem[];
  emailContact?: { before: BiString; email: string };
}

export interface PolicySection {
  title: BiString;
  lastUpdated: BiString;
  subsections: PolicySubsection[];
}

export const policiesContent = {
  pageTitle: bi("Policies", "Політики"),
  pageLead: bi(
    "Privacy, Terms of Service, and other important information.",
    "Політика конфіденційності, умови надання послуг та інша важлива інформація.",
  ),
  sections: [
    {
      title: bi("Privacy Policy", "Політика конфіденційності"),
      lastUpdated: bi("Last Updated: January 2026", "Востаннє оновлено: січень 2026"),
      subsections: [
        {
          heading: bi("1. Introduction", "1. Вступ"),
          paragraphs: [
            bi(
              "We at yan-si.io (“Company,” “we,” or “us”) respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.",
              "Ми, yan-si.io («Компанія», «ми»), поважаємо вашу приватність і прагнемо захищати ваші персональні дані. Ця політика конфіденційності пояснює, як ми збираємо, використовуємо, розкриваємо та захищаємо вашу інформацію під час відвідування нашого сайту та використання наших послуг.",
            ),
          ],
        },
        {
          heading: bi("2. Information We Collect", "2. Яку інформацію ми збираємо"),
          list: [
            {
              label: bi("Personal Data", "Персональні дані"),
              text: bi("Name, email, phone, company, project details.", "Ім'я, email, телефон, компанія, деталі проєкту."),
            },
            {
              label: bi("Automatically Collected", "Збирається автоматично"),
              text: bi("IP address, browser type, pages visited.", "IP-адреса, тип браузера, відвідані сторінки."),
            },
            {
              label: bi("Cookies", "Файли cookie"),
              text: bi(
                "We use cookies to enhance your experience.",
                "Ми використовуємо файли cookie для покращення вашого досвіду використання сайту.",
              ),
            },
          ],
        },
        {
          heading: bi("3. Use of Your Information", "3. Використання вашої інформації"),
          list: [
            { text: bi("To provide and maintain our services", "Для надання та підтримки наших послуг") },
            { text: bi("To respond to your inquiries", "Для відповіді на ваші запити") },
            { text: bi("To send promotional communications", "Для надсилання рекламних повідомлень") },
            { text: bi("To improve and optimize our website", "Для покращення та оптимізації нашого сайту") },
            { text: bi("To analyze usage patterns", "Для аналізу патернів використання") },
            { text: bi("To comply with legal obligations", "Для дотримання юридичних зобов'язань") },
          ],
        },
        {
          heading: bi("4. Disclosure of Your Information", "4. Розкриття вашої інформації"),
          paragraphs: [
            bi(
              "We do not sell your personal information. We may share information with service providers and law enforcement if required by law.",
              "Ми не продаємо вашу персональну інформацію. Ми можемо передавати інформацію постачальникам послуг та правоохоронним органам, якщо цього вимагає закон.",
            ),
          ],
        },
        {
          heading: bi("5. Data Retention", "5. Зберігання даних"),
          paragraphs: [
            bi(
              "We retain your data only as long as necessary. You may request deletion by contacting us.",
              "Ми зберігаємо ваші дані лише стільки, скільки це необхідно. Ви можете подати запит на видалення, звернувшись до нас.",
            ),
          ],
        },
        {
          heading: bi("6. Security", "6. Безпека"),
          paragraphs: [
            bi(
              "We implement measures to protect your data against unauthorized access, but no transmission over the Internet is 100% secure.",
              "Ми впроваджуємо заходи для захисту ваших даних від несанкціонованого доступу, однак жодна передача даних через Інтернет не може бути захищена на 100%.",
            ),
          ],
        },
        {
          heading: bi("7. Your Rights", "7. Ваші права"),
          paragraphs: [
            bi(
              "You may have rights to access, correct, or delete your data, and opt-out of marketing communications.",
              "Ви можете мати право на доступ до своїх даних, їх виправлення чи видалення, а також на відмову від маркетингових розсилок.",
            ),
          ],
        },
        {
          heading: bi("8. Contact Us", "8. Зв'язатися з нами"),
          emailContact: { before: bi("For questions, contact us at", "З питаннями звертайтесь на"), email: "contact@yan-si.io" },
        },
      ] as PolicySubsection[],
    },
    {
      title: bi("Terms of Service", "Умови надання послуг"),
      lastUpdated: bi("Last Updated: January 2026", "Востаннє оновлено: січень 2026"),
      subsections: [
        {
          heading: bi("1. Agreement to Terms", "1. Прийняття умов"),
          paragraphs: [
            bi(
              "By using this website and our services, you accept and agree to be bound by these terms.",
              "Використовуючи цей сайт і наші послуги, ви погоджуєтесь дотримуватися цих умов.",
            ),
          ],
        },
        {
          heading: bi("2. Use License", "2. Ліцензія на використання"),
          paragraphs: [
            bi(
              "Permission is granted to temporarily download one copy of materials for personal, non-commercial viewing only.",
              "Надається дозвіл тимчасово завантажити одну копію матеріалів виключно для особистого некомерційного перегляду.",
            ),
          ],
        },
        {
          heading: bi("3. Disclaimer", "3. Відмова від відповідальності"),
          paragraphs: [
            bi(
              "The materials on this website are provided 'as is' without warranties, express or implied.",
              "Матеріали на цьому сайті надаються «як є» без будь-яких гарантій, явних чи неявних.",
            ),
          ],
        },
        {
          heading: bi("4. Limitations", "4. Обмеження відповідальності"),
          paragraphs: [
            bi(
              "We are not liable for damages arising from use or inability to use our services.",
              "Ми не несемо відповідальності за збитки, що виникають внаслідок використання або неможливості використання наших послуг.",
            ),
          ],
        },
        {
          heading: bi("5. Accuracy of Materials", "5. Точність матеріалів"),
          paragraphs: [
            bi(
              "We may make changes to materials on our website at any time without notice.",
              "Ми можемо вносити зміни до матеріалів на нашому сайті в будь-який час без попередження.",
            ),
          ],
        },
        {
          heading: bi("6. Links", "6. Посилання"),
          paragraphs: [
            bi(
              "We are not responsible for the contents of linked sites.",
              "Ми не несемо відповідальності за вміст сайтів, на які веде посилання з нашого сайту.",
            ),
          ],
        },
        {
          heading: bi("7. Modifications", "7. Зміни умов"),
          paragraphs: [
            bi(
              "We may revise these terms at any time without notice.",
              "Ми можемо переглядати ці умови в будь-який час без попередження.",
            ),
          ],
        },
        {
          heading: bi("8. Governing Law", "8. Застосовне право"),
          paragraphs: [bi("These terms are governed by the laws of Ukraine.", "Ці умови регулюються законодавством України.")],
        },
        {
          heading: bi("9. Intellectual Property Rights", "9. Права інтелектуальної власності"),
          paragraphs: [bi("All intellectual property rights are reserved.", "Усі права інтелектуальної власності захищені.")],
        },
        {
          heading: bi("10. Contact Information", "10. Контактна інформація"),
          emailContact: { before: bi("For questions, contact us at", "З питаннями звертайтесь на"), email: "contact@yan-si.io" },
        },
      ] as PolicySubsection[],
    },
  ] as PolicySection[],
};
