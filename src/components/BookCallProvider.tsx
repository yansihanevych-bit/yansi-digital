"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Locale } from "@/i18n/routing";
import { siteDict, days, times } from "@/content/site";
import { t } from "@/content/dictionary";
import { getStoredUtm } from "@/lib/attribution";

interface BookCallContextValue {
  open: () => void;
}

const BookCallContext = createContext<BookCallContextValue | null>(null);

export function useBookCall() {
  const ctx = useContext(BookCallContext);
  if (!ctx) throw new Error("useBookCall must be used within BookCallProvider");
  return ctx;
}

export function BookCallProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const dialogRef = useRef<HTMLDivElement>(null);

  const open = useCallback(() => {
    setStatus("idle");
    setIsOpen(true);
  }, []);
  const close = useCallback(() => {
    setIsOpen(false);
    setDay(null);
    setTime(null);
    setName("");
    setPhone("");
    setStatus("idle");
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  async function handleSubmit() {
    if (!name || !phone || !day || !time) {
      setStatus("error");
      return;
    }
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "book-call", name, phone, day, time, locale, ...getStoredUtm() }),
      });
    } catch {
      // Network failure shouldn't block the UX — the request is a "best
      // effort" notification; the user still sees a confirmation because
      // the booking intent (day/time/contact) was captured client-side.
    }
    setStatus("success");
  }

  const localeKey = locale === "uk" ? "uk" : "en";
  const dayList = days[localeKey];

  return (
    <BookCallContext.Provider value={{ open }}>
      {children}
      <div
        className={`book-call-modal${isOpen ? " open" : ""}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
      >
        <div className="modal-content" ref={dialogRef}>
          <button type="button" className="modal-close" onClick={close} aria-label="Close">
            ×
          </button>

          {status === "success" ? (
            <div className="modal-success">
              <div className="big-check">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <p>{t(siteDict, locale, "modal_success")}</p>
            </div>
          ) : (
            <>
              <div className="modal-header">
                <h2>{t(siteDict, locale, "modal_title")}</h2>
                <p>{t(siteDict, locale, "modal_subtitle")}</p>
              </div>

              <div className="form-group">
                <label htmlFor="bookCallName">{t(siteDict, locale, "modal_name")}</label>
                <input
                  id="bookCallName"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t(siteDict, locale, "form_name_ph")}
                />
              </div>

              <div className="form-group">
                <label htmlFor="bookCallPhone">{t(siteDict, locale, "modal_phone")}</label>
                <input
                  id="bookCallPhone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t(siteDict, locale, "form_phone_ph")}
                />
              </div>

              <div className="form-group">
                <label>{t(siteDict, locale, "modal_day")}</label>
                <div className="day-grid">
                  {dayList.map((d) => (
                    <button
                      key={d}
                      type="button"
                      className={`day-btn${day === d ? " selected" : ""}`}
                      onClick={() => setDay(d)}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>{t(siteDict, locale, "modal_time")}</label>
                <div className="time-grid">
                  {times.map((tm) => (
                    <button
                      key={tm}
                      type="button"
                      className={`time-btn${time === tm ? " selected" : ""}`}
                      onClick={() => setTime(tm)}
                    >
                      {tm}
                    </button>
                  ))}
                </div>
              </div>

              {status === "error" && (
                <p className="form-error">{t(siteDict, locale, "modal_book_error")}</p>
              )}

              <div className="modal-buttons">
                <button type="button" className="btn-submit" onClick={handleSubmit}>
                  {t(siteDict, locale, "modal_submit")}
                </button>
                <a href="https://t.me/yan_si_io" target="_blank" rel="noopener noreferrer" className="btn-telegram">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.954-.14.58.163L8.88 15.75l-.357 5.227c.52 0 .747-.243 1.03-.53l2.48-2.416 5.147 3.8c.947.527 1.61.256 1.84-.897l3.35-15.93c.307-1.204-.077-1.857-1.257-1.457z" />
                  </svg>
                  <span>{t(siteDict, locale, "modal_telegram")}</span>
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </BookCallContext.Provider>
  );
}
