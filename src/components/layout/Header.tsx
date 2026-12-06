"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/routing";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import {
  siteDict,
  marketingServices,
  developmentServices,
  websitePlatforms,
  industries,
} from "@/content/site";
import { t } from "@/content/dictionary";
import { useBookCall } from "@/components/BookCallProvider";

export function Header({ locale }: { locale: Locale }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "industries" | null>(null);
  // Separate from `openMenu` (desktop hover/click mega-menu): the mobile
  // accordion needs its own state so resizing the window or the desktop
  // menu's own open/close doesn't leak into the mobile panel.
  const [mobileAccordion, setMobileAccordion] = useState<"services" | "industries" | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { open: openBookCall } = useBookCall();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  // Lock background scroll while the full-screen mobile panel is open, and
  // let Escape close it — small touches that make it feel like a real
  // overlay instead of just another long block of the page.
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeMobile();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  function closeMobile() {
    setMobileOpen(false);
    setMobileAccordion(null);
  }

  function switchLocale(next: Locale) {
    router.replace(pathname, { locale: next });
  }

  return (
    // The mobile panel below is rendered as a *sibling* of <header>, not a
    // child of it. header.nav has `backdrop-filter: blur(2px)` for the
    // translucent-on-scroll effect, and per spec `backdrop-filter` (like
    // `filter`) makes an element a containing block for its
    // position:fixed descendants — so a `.mobile-menu` nested inside it
    // was resolving `inset: 0` against header.nav's own ~88px-tall box,
    // not the viewport. In practice that meant the "full-screen" panel
    // only ever rendered as a clipped 88px sliver at the top of the
    // screen in any spec-compliant browser (Chrome and Safari both
    // implement this) — a real, pre-existing bug, not just a visual
    // preference.
    <>
    <header className="nav">
      <div className="wrap" ref={navRef}>
        <Link href="/" className="logo">
          <span className="logo-yan">Yan</span>
          <span className="logo-si">Si</span>
        </Link>

        <nav className="links">
          <Link href="/#about">{t(siteDict, locale, "nav_about")}</Link>

          <div className={`nav-item${openMenu === "services" ? " open" : ""}`}>
            <Link
              href="/services"
              className="nav-trigger"
              onClick={() => setOpenMenu(null)}
            >
              {t(siteDict, locale, "nav_services")}
              <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </Link>
            <div className="mega">
              <div className="mega-panel">
                <div className="mega-col">
                  <div className="mega-heading">{locale === "uk" ? "Маркетинг" : "Marketing"}</div>
                  {marketingServices.map((s) => (
                    <Link key={s.slug} href={s.href}>
                      {locale === "uk" ? s.uk : s.en}
                    </Link>
                  ))}
                </div>
                <div className="mega-col">
                  <div className="mega-heading">{locale === "uk" ? "Розробка" : "Development"}</div>
                  {developmentServices.map((s) => (
                    <Link key={s.slug} href={s.href}>
                      {locale === "uk" ? s.uk : s.en}
                    </Link>
                  ))}
                  <div className="mega-subheading">{locale === "uk" ? "Сайти на" : "Websites on"}</div>
                  {websitePlatforms.map((s) => (
                    <Link key={s.slug} href={s.href}>
                      {locale === "uk" ? s.uk : s.en}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className={`nav-item${openMenu === "industries" ? " open" : ""}`}>
            <Link
              href="/industries"
              className="nav-trigger"
              onClick={() => setOpenMenu(null)}
            >
              {t(siteDict, locale, "nav_industries")}
              <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </Link>
            <div className="mega mega-single">
              <div className="mega-panel">
                {industries.map((s) => (
                  <Link key={s.slug} href={s.href}>
                    {locale === "uk" ? s.uk : s.en}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* AI Video hidden until content is ready */}
          <Link href="/cases">{t(siteDict, locale, "nav_cases")}</Link>
          <Link href="/blog">{t(siteDict, locale, "nav_blog")}</Link>
          <Link href="/contact">{t(siteDict, locale, "nav_contact_link")}</Link>
        </nav>

        <div className="nav-right">
          <div className="lang-switch">
            <button type="button" className={locale === "en" ? "active" : ""} onClick={() => switchLocale("en")}>
              EN
            </button>
            <button type="button" className={locale === "uk" ? "active" : ""} onClick={() => switchLocale("uk")}>
              UA
            </button>
            <button type="button" className={locale === "de" ? "active" : ""} onClick={() => switchLocale("de")}>
              DE
            </button>
            <button type="button" className={locale === "fr" ? "active" : ""} onClick={() => switchLocale("fr")}>
              FR
            </button>
            <button type="button" className={locale === "pl" ? "active" : ""} onClick={() => switchLocale("pl")}>
              PL
            </button>
            <button type="button" className={locale === "cs" ? "active" : ""} onClick={() => switchLocale("cs")}>
              CS
            </button>
          </div>
          <button type="button" className="btn-ghost" onClick={openBookCall}>
            {t(siteDict, locale, "nav_book_call")}
          </button>
          <Link href="/contact" className="btn-cta">
            <span>{t(siteDict, locale, "nav_cta")}</span>
            <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF8A00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>
        </div>

        <button
          type="button"
          className={`hamburger${mobileOpen ? " open" : ""}`}
          aria-label="Menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>

      <div className={`mobile-menu${mobileOpen ? " open" : ""}`} aria-hidden={!mobileOpen}>
        <div className="mobile-menu-head">
          <Link href="/" className="logo" onClick={closeMobile}>
            <span className="logo-yan">Yan</span>
            <span className="logo-si">Si</span>
          </Link>
          <div className="lang-switch">
            <button type="button" className={locale === "en" ? "active" : ""} onClick={() => switchLocale("en")}>
              EN
            </button>
            <button type="button" className={locale === "uk" ? "active" : ""} onClick={() => switchLocale("uk")}>
              UA
            </button>
            <button type="button" className={locale === "de" ? "active" : ""} onClick={() => switchLocale("de")}>
              DE
            </button>
            <button type="button" className={locale === "fr" ? "active" : ""} onClick={() => switchLocale("fr")}>
              FR
            </button>
            <button type="button" className={locale === "pl" ? "active" : ""} onClick={() => switchLocale("pl")}>
              PL
            </button>
            <button type="button" className={locale === "cs" ? "active" : ""} onClick={() => switchLocale("cs")}>
              CS
            </button>
          </div>
          <button type="button" className="mobile-menu-close" aria-label="Close menu" onClick={closeMobile}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          </button>
        </div>

        <nav className="mobile-menu-body">
          <Link href="/#about" className="m-top-link" onClick={closeMobile}>
            {t(siteDict, locale, "nav_about")}
          </Link>

          <div className={`m-accordion${mobileAccordion === "services" ? " open" : ""}`}>
            <button
              type="button"
              className="m-top-link m-accordion-trigger"
              aria-expanded={mobileAccordion === "services"}
              onClick={() => setMobileAccordion(mobileAccordion === "services" ? null : "services")}
            >
              {t(siteDict, locale, "nav_services")}
              <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <div className="m-accordion-panel">
              <div className="m-accordion-inner">
                <div className="m-group-label">{locale === "uk" ? "Маркетинг" : "Marketing"}</div>
                {marketingServices.map((s) => (
                  <Link key={s.slug} className="m-sub" href={s.href} onClick={closeMobile}>
                    {locale === "uk" ? s.uk : s.en}
                  </Link>
                ))}
                <div className="m-group-label">{locale === "uk" ? "Розробка" : "Development"}</div>
                {developmentServices.map((s) => (
                  <Link key={s.slug} className="m-sub" href={s.href} onClick={closeMobile}>
                    {locale === "uk" ? s.uk : s.en}
                  </Link>
                ))}
                <div className="m-group-label">{locale === "uk" ? "Сайти на" : "Websites on"}</div>
                {websitePlatforms.map((s) => (
                  <Link key={s.slug} className="m-sub" href={s.href} onClick={closeMobile}>
                    {locale === "uk" ? s.uk : s.en}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className={`m-accordion${mobileAccordion === "industries" ? " open" : ""}`}>
            <button
              type="button"
              className="m-top-link m-accordion-trigger"
              aria-expanded={mobileAccordion === "industries"}
              onClick={() => setMobileAccordion(mobileAccordion === "industries" ? null : "industries")}
            >
              {t(siteDict, locale, "nav_industries")}
              <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <div className="m-accordion-panel">
              <div className="m-accordion-inner">
                {industries.map((s) => (
                  <Link key={s.slug} className="m-sub" href={s.href} onClick={closeMobile}>
                    {locale === "uk" ? s.uk : s.en}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* AI Video hidden until content is ready */}
          <Link href="/cases" className="m-top-link" onClick={closeMobile}>
            {t(siteDict, locale, "nav_cases")}
          </Link>
          <Link href="/blog" className="m-top-link" onClick={closeMobile}>
            {t(siteDict, locale, "nav_blog")}
          </Link>
          <Link href="/contact" className="m-top-link" onClick={closeMobile}>
            {t(siteDict, locale, "nav_contact_link")}
          </Link>
        </nav>

        <div className="m-cta">
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              closeMobile();
              openBookCall();
            }}
          >
            {t(siteDict, locale, "nav_book_call")}
          </button>
          <Link href="/contact" className="btn-cta" onClick={closeMobile}>
            <span>{t(siteDict, locale, "nav_cta")}</span>
          </Link>
        </div>
      </div>
    </>
  );
}
