"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/routing";
import { bt } from "@/content/detail-types";
import { googleAdsGeneratorContent as c } from "@/content/google-ads-generator";

interface AdGroup {
  adGroupName: string;
  keyword: string;
  headlines: [string, string, string];
  descriptions: [string, string];
  finalUrl: string;
  path1: string;
  path2: string;
}

function replaceTemplate(template: string, keyword: string) {
  return template.replace(/\{keyword\}/gi, keyword);
}

function keywordCountLabel(n: number, locale: Locale): string {
  if (locale !== "uk") return `${n} keyword${n !== 1 ? "s" : ""}`;
  const mod10 = n % 10;
  const mod100 = n % 100;
  let word: string;
  if (mod10 === 1 && mod100 !== 11) word = "ключове слово";
  else if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) word = "ключових слова".replace("их слова", "і слова");
  else word = "ключових слів";
  return `${n} ${word}`;
}

export function GoogleAdsGeneratorApp({ locale }: { locale: Locale }) {
  const [keywords, setKeywords] = useState("");
  const [campaignName, setCampaignName] = useState("");
  const [finalUrl, setFinalUrl] = useState("");
  const [path1, setPath1] = useState("");
  const [path2, setPath2] = useState("");
  const [h1, setH1] = useState("{keyword}");
  const [h2, setH2] = useState(c.h2Default);
  const [h3, setH3] = useState(c.h3Default);
  const [d1, setD1] = useState(bt(c.d1Default, locale));
  const [d2, setD2] = useState(bt(c.d2Default, locale));
  const [adGroups, setAdGroups] = useState<AdGroup[] | null>(null);
  const [error, setError] = useState("");
  const [copyMsg, setCopyMsg] = useState(false);

  const keywordList = useMemo(
    () => keywords.split("\n").map((k) => k.trim()).filter(Boolean),
    [keywords],
  );

  function generateCampaign() {
    if (keywordList.length === 0) {
      setError(bt(c.emptyKeywordsError, locale));
      return;
    }
    setError("");
    const url = finalUrl || "https://example.com";
    const groups: AdGroup[] = keywordList.map((keyword) => ({
      adGroupName: keyword,
      keyword,
      headlines: [replaceTemplate(h1, keyword), replaceTemplate(h2, keyword), replaceTemplate(h3, keyword)],
      descriptions: [replaceTemplate(d1, keyword), replaceTemplate(d2, keyword)],
      finalUrl: url,
      path1,
      path2,
    }));
    setAdGroups(groups);
  }

  function downloadCSV() {
    if (!adGroups || adGroups.length === 0) return;
    const rows = [
      ["Campaign", "Ad Group", "Keyword", "Headline 1", "Headline 2", "Headline 3", "Description 1", "Description 2", "Final URL", "Display Path 1", "Display Path 2"],
      ...adGroups.map((g) => [
        campaignName || "Campaign",
        g.adGroupName,
        g.keyword,
        g.headlines[0],
        g.headlines[1],
        g.headlines[2],
        g.descriptions[0],
        g.descriptions[1],
        g.finalUrl,
        g.path1,
        g.path2,
      ]),
    ];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "google-ads-campaign.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  }

  async function copyAll() {
    if (!adGroups || adGroups.length === 0) return;
    let text = "";
    adGroups.forEach((g) => {
      text += `Campaign: ${campaignName || "Campaign"}\nAd Group: ${g.adGroupName}\nKeyword: ${g.keyword}\n`;
      text += `H1: ${g.headlines[0]}\nH2: ${g.headlines[1]}\nH3: ${g.headlines[2]}\n`;
      text += `D1: ${g.descriptions[0]}\nD2: ${g.descriptions[1]}\n`;
      text += `URL: ${g.finalUrl}\nPath: ${g.path1} > ${g.path2}\n\n`;
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopyMsg(true);
      setTimeout(() => setCopyMsg(false), 2000);
    } catch {
      // clipboard API unavailable
    }
  }

  return (
    <section className="app-section">
      <div className="wrap">
        <div className="form-card">
          <h3 className="section-title">{bt(c.keywordsTitle, locale)}</h3>
          <div className="tool-form-group">
            <label>{bt(c.keywordsLabel, locale)}</label>
            <textarea value={keywords} onChange={(e) => setKeywords(e.target.value)} placeholder={c.keywordsPlaceholder} rows={5} />
            <div className="char-counter">{keywordCountLabel(keywordList.length, locale)}</div>
          </div>
        </div>

        <div className="form-card">
          <h3 className="section-title">{bt(c.settingsTitle, locale)}</h3>
          <div className="tool-grid-2">
            <div className="tool-form-group">
              <label>{bt(c.campaignNameLabel, locale)}</label>
              <input type="text" value={campaignName} onChange={(e) => setCampaignName(e.target.value)} placeholder={c.campaignNamePlaceholder} />
            </div>
            <div className="tool-form-group">
              <label>{bt(c.finalUrlLabel, locale)}</label>
              <input type="url" value={finalUrl} onChange={(e) => setFinalUrl(e.target.value)} placeholder="https://example.com" />
            </div>
            <div className="tool-form-group">
              <label>{bt(c.path1Label, locale)}</label>
              <input type="text" value={path1} onChange={(e) => setPath1(e.target.value.slice(0, 15))} placeholder={c.path1Placeholder} maxLength={15} />
              <div className={`char-counter${path1.length > 15 ? " error" : ""}`}>{path1.length} / 15</div>
            </div>
            <div className="tool-form-group">
              <label>{bt(c.path2Label, locale)}</label>
              <input type="text" value={path2} onChange={(e) => setPath2(e.target.value.slice(0, 15))} placeholder={c.path2Placeholder} maxLength={15} />
              <div className={`char-counter${path2.length > 15 ? " error" : ""}`}>{path2.length} / 15</div>
            </div>
          </div>
        </div>

        <div className="form-card">
          <h3 className="section-title">{bt(c.templatesTitle, locale)}</h3>
          <div className="tool-form-group">
            <label>{bt(c.h1Label, locale)}</label>
            <input type="text" value={h1} onChange={(e) => setH1(e.target.value)} placeholder="{keyword}" />
          </div>
          <div className="tool-form-group">
            <label>{bt(c.h2Label, locale)}</label>
            <input type="text" value={h2} onChange={(e) => setH2(e.target.value)} placeholder={c.h2Default} />
          </div>
          <div className="tool-form-group">
            <label>{bt(c.h3Label, locale)}</label>
            <input type="text" value={h3} onChange={(e) => setH3(e.target.value)} placeholder={c.h3Default} />
          </div>
          <div className="tool-form-group">
            <label>{bt(c.d1Label, locale)}</label>
            <input type="text" value={d1} onChange={(e) => setD1(e.target.value)} placeholder={bt(c.d1Default, locale)} />
            <div className={`char-counter${d1.length > 90 ? " error" : ""}`}>{d1.length} / 90</div>
          </div>
          <div className="tool-form-group">
            <label>{bt(c.d2Label, locale)}</label>
            <input type="text" value={d2} onChange={(e) => setD2(e.target.value)} placeholder={bt(c.d2Default, locale)} />
            <div className={`char-counter${d2.length > 90 ? " error" : ""}`}>{d2.length} / 90</div>
          </div>

          {error && <p className="warning" style={{ marginTop: 8 }}>{error}</p>}
          <button type="button" className="generate-btn" onClick={generateCampaign}>
            {bt(c.generateBtn, locale)}
          </button>
        </div>

        {adGroups && adGroups.length > 0 && (
          <div className="result-section">
            <div className="result-actions">
              <button type="button" className="btn-export" onClick={downloadCSV}>
                {bt(c.downloadCsv, locale)}
              </button>
              <button type="button" className="btn-export" onClick={copyAll}>
                {bt(c.copyAll, locale)}
              </button>
            </div>
            {copyMsg && <div className="success-message show">{bt(c.copiedAll, locale)}</div>}

            {adGroups.map((g) => (
              <div className="ad-group" key={g.keyword}>
                <div className="ad-group-name">
                  {bt(c.adGroupPrefix, locale)} {g.keyword}
                </div>
                <div className="ad-preview">
                  <div className="headline">{g.headlines[0]}</div>
                  <div className="headline">{g.headlines[1]}</div>
                  <div className="headline">{g.headlines[2]}</div>
                  <div style={{ marginTop: 8, color: "rgba(255,245,239,.6)" }}>{g.finalUrl}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,245,239,.4)" }}>
                    {g.path1} &gt; {g.path2}
                  </div>
                  <div className="description" style={{ marginTop: 8 }}>
                    {g.descriptions[0]}
                  </div>
                  <div className="description">{g.descriptions[1]}</div>
                </div>
                <div className="ad-stats">
                  <span>H1: {g.headlines[0].length}/30</span> | <span>H2: {g.headlines[1].length}/30</span> |{" "}
                  <span>H3: {g.headlines[2].length}/30</span>
                  <br />
                  <span>D1: {g.descriptions[0].length}/90</span> | <span>D2: {g.descriptions[1].length}/90</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
