"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/routing";
import { bt } from "@/content/detail-types";
import { utmGeneratorContent, type UtmPlatformKey } from "@/content/utm-generator";

export function UtmGeneratorApp({ locale }: { locale: Locale }) {
  const c = utmGeneratorContent;
  const [platform, setPlatform] = useState<UtmPlatformKey>("google");
  const [baseUrl, setBaseUrl] = useState("https://example.com");
  const [source, setSource] = useState<string>(c.platforms.google.source);
  const [medium, setMedium] = useState<string>(c.platforms.google.medium);
  const [campaign, setCampaign] = useState("");
  const [content, setContent] = useState("");
  const [term, setTerm] = useState("");
  const [copied, setCopied] = useState(false);

  function selectPlatform(key: UtmPlatformKey) {
    setPlatform(key);
    setSource(c.platforms[key].source);
    setMedium(c.platforms[key].medium);
  }

  function insertVariable(code: string) {
    setCampaign((prev) => (prev ? `${prev} ${code}` : code));
  }

  const url = useMemo(() => {
    const base = baseUrl || "https://example.com";
    const params = new URLSearchParams();
    if (source) params.append("utm_source", source);
    if (medium) params.append("utm_medium", medium);
    if (campaign) params.append("utm_campaign", campaign);
    if (content) params.append("utm_content", content);
    if (term) params.append("utm_term", term);
    const qs = params.toString();
    return qs ? `${base}?${qs}` : base;
  }, [baseUrl, source, medium, campaign, content, term]);

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API unavailable — nothing to fall back to silently
    }
  }

  const variables = c.platforms[platform].variables;

  return (
    <section className="app-section">
      <div className="wrap">
        <div className="app-container">
          <div>
            <div className="form-card">
              <div className="tool-form-group">
                <label>{bt(c.baseUrlLabel, locale)}</label>
                <input type="url" value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} placeholder="https://example.com" />
              </div>

              <div className="tool-form-group">
                <label>{bt(c.sourcePlatformLabel, locale)}</label>
                <div className="button-group">
                  {(Object.keys(c.platforms) as UtmPlatformKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      className={`source-btn${platform === key ? " active" : ""}`}
                      onClick={() => selectPlatform(key)}
                    >
                      {bt(c.platforms[key].label, locale)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="tool-form-group">
                <label>{bt(c.fields.utm_source, locale)}</label>
                <input type="text" value={source} onChange={(e) => setSource(e.target.value)} placeholder="google" />
              </div>
              <div className="tool-form-group">
                <label>{bt(c.fields.utm_medium, locale)}</label>
                <input type="text" value={medium} onChange={(e) => setMedium(e.target.value)} placeholder="cpc" />
              </div>
              <div className="tool-form-group">
                <label>{bt(c.fields.utm_campaign, locale)}</label>
                <input type="text" value={campaign} onChange={(e) => setCampaign(e.target.value)} placeholder={c.placeholders.utm_campaign} />
              </div>
              <div className="tool-form-group">
                <label>{bt(c.fields.utm_content, locale)}</label>
                <input type="text" value={content} onChange={(e) => setContent(e.target.value)} placeholder={c.placeholders.utm_content} />
              </div>
              <div className="tool-form-group">
                <label>{bt(c.fields.utm_term, locale)}</label>
                <input type="text" value={term} onChange={(e) => setTerm(e.target.value)} placeholder={c.placeholders.utm_term} />
              </div>

              <div className="variable-list">
                <p className="vl-title">{bt(c.variablesTitle, locale)}</p>
                {variables.length === 0 ? (
                  <p style={{ color: "rgba(255,245,239,.4)" }}>{bt(c.noVariables, locale)}</p>
                ) : (
                  variables.map((v) => (
                    <p key={v.code}>
                      <button type="button" className="variable-code" onClick={() => insertVariable(v.code)}>
                        {v.code}
                      </button>
                      <span style={{ color: "rgba(255,245,239,.4)" }}>{bt(v.desc, locale)}</span>
                    </p>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="output-card">
            <div className="output-label">{bt(c.outputLabel, locale)}</div>
            <div className="url-preview">{url}</div>

            <div className="tool-action-buttons">
              <button type="button" className="btn-tool-action" onClick={copyToClipboard}>
                {bt(c.copy, locale)}
              </button>
              <button type="button" className="btn-tool-action" onClick={() => window.open(url, "_blank")}>
                {bt(c.open, locale)}
              </button>
            </div>

            <div className={`success-message${copied ? " show" : ""}`}>{bt(c.copied, locale)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
