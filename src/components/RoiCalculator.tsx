"use client";

import { useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import { t } from "@/content/dictionary";
import { homeDict } from "@/content/home";
import type { Locale } from "@/i18n/routing";

// A free, no-signup ROI illustration widget for the homepage — distinct
// from /calculator (which collects name/email/phone to send a real
// project-cost lead). This one never leaves the browser: it's pure
// client-side math on numbers the visitor types in themselves, framed
// explicitly as an illustration ("not a guarantee") rather than a claim
// about what this agency will deliver.
const money = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export function RoiCalculator({ locale }: { locale: Locale }) {
  const tt = (key: string) => t(homeDict, locale, key);

  const [spend, setSpend] = useState(3000);
  const [conversions, setConversions] = useState(50);
  const [deal, setDeal] = useState(500);
  const [improvement, setImprovement] = useState(20);

  const { current, additional, projected, roas } = useMemo(() => {
    const current = conversions * deal;
    const additional = current * (improvement / 100);
    const projected = current + additional;
    return { current, additional, projected, roas: spend > 0 ? projected / spend : 0 };
  }, [conversions, deal, improvement, spend]);

  return (
    <section className="section sec-roi" id="roi">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow mono">
            <span className="line" />
            <span>{tt("roi_eyebrow")}</span>
          </div>
          <h2>{tt("roi_title")}</h2>
          <p>{tt("roi_sub")}</p>
        </div>

        <div className="roi-card">
          <div className="roi-inputs">
            <RoiSlider
              label={tt("roi_label_spend")}
              value={spend}
              min={500}
              max={50000}
              step={100}
              format={(v) => `$${money.format(v)}`}
              onChange={setSpend}
            />
            <RoiSlider
              label={tt("roi_label_conversions")}
              value={conversions}
              min={1}
              max={1000}
              step={1}
              format={(v) => money.format(v)}
              onChange={setConversions}
            />
            <RoiSlider
              label={tt("roi_label_deal")}
              value={deal}
              min={10}
              max={20000}
              step={10}
              format={(v) => `$${money.format(v)}`}
              onChange={setDeal}
            />
            <RoiSlider
              label={tt("roi_label_improvement")}
              value={improvement}
              min={0}
              max={100}
              step={1}
              format={(v) => `${v}%`}
              onChange={setImprovement}
            />
          </div>

          <div className="roi-results">
            <div className="roi-result">
              <div className="label">{tt("roi_result_current")}</div>
              <div className="value">${money.format(current)}</div>
            </div>
            <div className="roi-result roi-result-accent">
              <div className="label">{tt("roi_result_additional")}</div>
              <div className="value">${money.format(additional)}</div>
            </div>
            <div className="roi-result">
              <div className="label">{tt("roi_result_projected")}</div>
              <div className="value">${money.format(projected)}</div>
            </div>
            <div className="roi-result">
              <div className="label">{tt("roi_result_roas")}</div>
              <div className="value">{roas.toFixed(1)}×</div>
            </div>
            <p className="roi-disclaimer">{tt("roi_disclaimer")}</p>
            <Link href="/calculator" className="btn-cta btn-solid roi-cta">
              <span>{tt("roi_cta")}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function RoiSlider({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="roi-field">
      <div className="roi-field-head">
        <label>{label}</label>
        <span className="roi-field-value">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="roi-slider"
      />
    </div>
  );
}
