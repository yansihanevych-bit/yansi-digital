"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/routing";
import { bt } from "@/content/detail-types";
import { calculatorContent } from "@/content/calculator";
import { getStoredUtm } from "@/lib/attribution";

type Status = "idle" | "submitting" | "sent" | "error";

export function CalculatorWizard({ locale }: { locale: Locale }) {
  const { steps, services, additional, industries, labels } = calculatorContent;
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set());
  const [selectedAdditional, setSelectedAdditional] = useState<Set<string>>(new Set());
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function toggleService(key: string) {
    setSelectedServices((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  function toggleAdditional(key: string) {
    setSelectedAdditional((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  function goNext() {
    setStep((s) => Math.min(4, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function goBack() {
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const serviceLabels = services.filter((s) => selectedServices.has(s.key)).map((s) => bt(s.label, locale));
  const additionalLabels = additional.filter((a) => selectedAdditional.has(a.key)).map((a) => bt(a.title, locale));
  const industryLabel = industries.find((i) => i.key === selectedIndustry);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError(bt(labels.fillRequired, locale));
      return;
    }
    setError("");
    setStatus("submitting");

    const messageLines = [
      `${bt(labels.mainServices, locale)} ${serviceLabels.join(", ") || bt(labels.notSelected, locale)}`,
      additionalLabels.length ? `${bt(labels.additionalLabel, locale)} ${additionalLabels.join(", ")}` : null,
      `${bt(labels.industryLabel, locale)} ${industryLabel ? bt(industryLabel.label, locale) : bt(labels.notSelected, locale)}`,
    ].filter(Boolean);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          source: "calculator",
          locale,
          name,
          email,
          phone,
          telegram: contact,
          message: messageLines.join("\n"),
          budget: "",
          ...getStoredUtm(),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="calculator-page">
      <div className="wrap">
        <div className="step-indicator">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className={`step-dot${n <= step ? " active" : ""}`} />
          ))}
        </div>

        <div className={`step${step === 1 ? " active" : ""}`}>
          <div className="step-header">
            <h2>{bt(steps.step1.title, locale)}</h2>
            <p>{bt(steps.step1.sub, locale)}</p>
          </div>
          <div className="step-content">
            <div className="options-grid">
              {services.map((s) => (
                <div
                  key={s.key}
                  className={`option-card${selectedServices.has(s.key) ? " selected" : ""}`}
                  onClick={() => toggleService(s.key)}
                  role="button"
                  tabIndex={0}
                >
                  <h3>{bt(s.label, locale)}</h3>
                </div>
              ))}
            </div>
            <div className="step-buttons">
              <button className="btn btn-primary" disabled={selectedServices.size === 0} onClick={goNext}>
                {bt(labels.next, locale)}
              </button>
            </div>
          </div>
        </div>

        <div className={`step${step === 2 ? " active" : ""}`}>
          <div className="step-header">
            <h2>{bt(steps.step2.title, locale)}</h2>
            <p>{bt(steps.step2.sub, locale)}</p>
          </div>
          <div className="step-content">
            <div className="checkbox-group">
              {additional.map((a) => (
                <label className="checkbox-item" key={a.key}>
                  <input type="checkbox" checked={selectedAdditional.has(a.key)} onChange={() => toggleAdditional(a.key)} />
                  <div className="checkbox-label">
                    <strong>{bt(a.title, locale)}</strong>
                    <span>{bt(a.desc, locale)}</span>
                  </div>
                </label>
              ))}
            </div>
            <div className="step-buttons">
              <button className="btn btn-secondary" onClick={goBack}>
                {bt(labels.back, locale)}
              </button>
              <button className="btn btn-primary" onClick={goNext}>
                {bt(labels.next, locale)}
              </button>
            </div>
          </div>
        </div>

        <div className={`step${step === 3 ? " active" : ""}`}>
          <div className="step-header">
            <h2>{bt(steps.step3.title, locale)}</h2>
            <p>{bt(steps.step3.sub, locale)}</p>
          </div>
          <div className="step-content">
            <div className="options-grid">
              {industries.map((i) => (
                <div
                  key={i.key}
                  className={`option-card${selectedIndustry === i.key ? " selected" : ""}`}
                  onClick={() => setSelectedIndustry(i.key)}
                  role="button"
                  tabIndex={0}
                >
                  <h3>{bt(i.label, locale)}</h3>
                </div>
              ))}
            </div>
            <div className="step-buttons">
              <button className="btn btn-secondary" onClick={goBack}>
                {bt(labels.back, locale)}
              </button>
              <button className="btn btn-primary" onClick={goNext}>
                {bt(labels.next, locale)}
              </button>
            </div>
          </div>
        </div>

        <div className={`step${step === 4 ? " active" : ""}`}>
          <div className="step-header">
            <h2>{bt(steps.step4.title, locale)}</h2>
            <p>{bt(steps.step4.sub, locale)}</p>
          </div>
          <div className="step-content">
            {status === "sent" ? (
              <div className="calc-success">
                <div className="big-check">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#140900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <p>{bt(labels.thankYou, locale)}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <div className="summary-box">
                  <h4>{bt(labels.yourSelection, locale)}</h4>
                  <div className="summary-item">
                    <strong>{bt(labels.mainServices, locale)}</strong> {serviceLabels.join(", ") || bt(labels.notSelected, locale)}
                  </div>
                  {additionalLabels.length > 0 && (
                    <div className="summary-item">
                      <strong>{bt(labels.additionalLabel, locale)}</strong> {additionalLabels.join(", ")}
                    </div>
                  )}
                  <div className="summary-item">
                    <strong>{bt(labels.industryLabel, locale)}</strong> {industryLabel ? bt(industryLabel.label, locale) : bt(labels.notSelected, locale)}
                  </div>
                </div>

                <div className="form-field">
                  <label>
                    {bt(labels.name, locale)} <span style={{ color: "var(--c-red)" }}>*</span>
                  </label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={bt(labels.namePh, locale)} required />
                </div>
                <div className="form-field">
                  <label>
                    {bt(labels.email, locale)} <span style={{ color: "var(--c-red)" }}>*</span>
                  </label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={bt(labels.emailPh, locale)} required />
                </div>
                <div className="form-field">
                  <label>
                    {bt(labels.phone, locale)} <span style={{ color: "var(--c-red)" }}>*</span>
                  </label>
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={bt(labels.phonePh, locale)} required />
                </div>
                <div className="form-field">
                  <label>{bt(labels.telegramOrViber, locale)}</label>
                  <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} placeholder={bt(labels.telegramPh, locale)} />
                </div>

                {error && <p style={{ color: "var(--c-red)", fontSize: 13, marginBottom: 12 }}>{error}</p>}
                {status === "error" && <p style={{ color: "var(--c-red)", fontSize: 13, marginBottom: 12 }}>{bt(labels.sendError, locale)}</p>}

                <div className="step-buttons">
                  <button type="button" className="btn btn-secondary" onClick={goBack}>
                    {bt(labels.back, locale)}
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
                    {status === "submitting" ? bt(labels.sending, locale) : bt(labels.getConsultation, locale)}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
