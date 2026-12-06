import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { siteDict } from "@/content/site";
import { t } from "@/content/dictionary";
import { bt } from "@/content/detail-types";
import { contactContent } from "@/content/contact";
import { contactIcons } from "@/components/ContactIcons";
import { FooterParticles } from "@/components/FooterParticles";
import { ContactForm } from "@/components/ContactForm";

const MARQUEE_TEXT = "Close More Deals";

export function Footer({ locale, source = "footer" }: { locale: Locale; source?: string }) {
  return (
    <footer className="footer-grad" id="contact">
      <div className="footer-marquee" aria-hidden="true">
        <div className="track">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i}>{MARQUEE_TEXT}</span>
          ))}
        </div>
      </div>
      <FooterParticles />
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-left">
            <h2 dangerouslySetInnerHTML={{ __html: t(siteDict, locale, "footer_title") }} />
            {/* Fills the empty space this column otherwise leaves under the
                heading (the form column is much taller) with the same
                contact channels as /contact, instead of duplicating that
                page's fuller cards. */}
            <div className="footer-contacts">
              {contactContent.cards.map((card) => (
                <a
                  key={card.key}
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  className="footer-contact"
                >
                  <span className="fc-icon">{contactIcons[card.key]}</span>
                  <span>
                    <span className="fc-label">{bt(card.label, locale)}</span>
                    <span className="fc-value">{card.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <ContactForm locale={locale} source={source} />
        </div>

        <div className="footer-bottom">
          <div className="logo">
            <span className="logo-yan">Yan</span>
            <span className="logo-si">Si</span>
          </div>
          <div className="footer-links">
            <Link href="/policies">{t(siteDict, locale, "footer_policies")}</Link>
          </div>
          <div>{t(siteDict, locale, "footer_rights")}</div>
        </div>
      </div>
    </footer>
  );
}
