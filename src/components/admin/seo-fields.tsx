"use client";

import { useState } from "react";
import type { PageSeo } from "@/lib/seo/schema";
import type { BiString } from "@/content/detail-types";
import { BilingualField, TextField, CheckboxField } from "@/components/admin/fields";

// The one SEO-editing UI in the codebase — SEO admin module, Phase 1.
// Originally lived only at src/app/admin/(dashboard)/pages/[id]/seo-fields.tsx
// for CMS-page overrides; moved here (with an H1 field, a sitemap toggle,
// char counters, and a live SERP/OG preview added) so it can be reused
// unchanged by every new entity-type editor (services, platforms,
// industries, cases, blog, tools) — same PageSeo shape, same component,
// no per-type duplicates.

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

function CharCount({ value, max }: { value: string; max: number }) {
  const over = value.length > max;
  return (
    <span style={{ color: over ? "#c0392b" : "var(--admin-text-muted)" }}>
      {value.length}/{max}
    </span>
  );
}

function CharCountRow({ value, max }: { value: BiString; max: number }) {
  return (
    <div style={{ display: "flex", gap: 16, marginTop: -6, marginBottom: 10, fontSize: 11 }}>
      <span>
        EN <CharCount value={value.en} max={max} />
      </span>
      <span>
        UK <CharCount value={value.uk} max={max} />
      </span>
    </div>
  );
}

function pick(value: BiString | undefined, locale: "en" | "uk"): string {
  return value?.[locale]?.trim() ?? "";
}

/** Google SERP mock + OG/Twitter card mock, built live from the form's
 * current values — spec's "SERP preview / social preview", built in
 * Phase 1 per the site owner's own "сделать сразу" decision rather than
 * deferred. No server round-trip: this is exactly what buildPageMetadata
 * would resolve to for this locale, computed the same way client-side. */
function SeoPreview({
  seo,
  fallbackTitle,
  fallbackDescription,
  previewUrl,
}: {
  seo: PageSeo;
  fallbackTitle?: BiString;
  fallbackDescription?: BiString;
  previewUrl: string;
}) {
  const [locale, setLocale] = useState<"en" | "uk">("en");

  const title = pick(seo.title, locale) || pick(fallbackTitle, locale) || "(no title set)";
  const description = pick(seo.description, locale) || pick(fallbackDescription, locale) || "(no description set)";
  const ogTitle = pick(seo.ogTitle, locale) || title;
  const ogDescription = pick(seo.ogDescription, locale) || description;

  return (
    <div>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        {(["en", "uk"] as const).map((l) => (
          <button
            key={l}
            type="button"
            className="admin-link-btn"
            onClick={() => setLocale(l)}
            style={{ fontWeight: locale === l ? 700 : 400, textDecoration: locale === l ? "underline" : "none" }}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: 6, fontSize: 12, color: "var(--admin-text-muted)" }}>Google search preview</div>
      <div style={{ background: "#fff", border: "1px solid var(--admin-border)", borderRadius: 8, padding: 14, marginBottom: 14 }}>
        <div style={{ fontSize: 13, color: "#202124", marginBottom: 2 }}>{previewUrl}</div>
        <div style={{ fontSize: 18, color: "#1a0dab", lineHeight: 1.3, marginBottom: 2 }}>{title}</div>
        <div style={{ fontSize: 13, color: "#4d5156" }}>{description}</div>
      </div>

      <div style={{ marginBottom: 6, fontSize: 12, color: "var(--admin-text-muted)" }}>Social share preview (OG / Twitter card)</div>
      <div style={{ background: "#fff", border: "1px solid var(--admin-border)", borderRadius: 8, overflow: "hidden" }}>
        {seo.ogImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- arbitrary admin-entered URL, not a next/image-optimizable local asset
          <img src={seo.ogImageUrl} alt="" style={{ width: "100%", height: 140, objectFit: "cover", display: "block" }} />
        ) : (
          <div style={{ width: "100%", height: 100, background: "var(--admin-border)" }} />
        )}
        <div style={{ padding: "10px 14px" }}>
          <div style={{ fontSize: 11, color: "#65676b", textTransform: "uppercase", marginBottom: 2 }}>
            {previewUrl.replace(/^https?:\/\//, "")}
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#050505" }}>{ogTitle}</div>
          <div style={{ fontSize: 12, color: "#65676b" }}>{ogDescription}</div>
        </div>
      </div>
    </div>
  );
}

export function SeoFields({
  seo,
  onChange,
  previewUrl,
  fallbackTitle,
  fallbackDescription,
}: {
  seo: PageSeo;
  onChange: (next: PageSeo) => void;
  /** Absolute URL shown in the SERP/OG preview, e.g. "https://yan-si.io/services/foo". */
  previewUrl: string;
  /** The title/description this page would use if no override is set
   * below (content-derived) — shown in the preview so it's never blank
   * before an editor has typed anything. */
  fallbackTitle?: BiString;
  fallbackDescription?: BiString;
}) {
  const title = seo.title ?? { en: "", uk: "" };
  const description = seo.description ?? { en: "", uk: "" };
  const h1 = seo.h1 ?? { en: "", uk: "" };
  const ogTitle = seo.ogTitle ?? { en: "", uk: "" };
  const ogDescription = seo.ogDescription ?? { en: "", uk: "" };

  return (
    <div className="admin-field-grid-2" style={{ alignItems: "start" }}>
      <div className="admin-card">
        <h3 style={{ marginTop: 0 }}>SEO</h3>
        <p style={{ color: "var(--admin-text-muted)", fontSize: 13, marginTop: -8 }}>
          Leave a field blank to fall back to the site-wide default.
        </p>

        <BilingualField label="Meta title" value={title} onChange={(v) => onChange({ ...seo, title: v })} />
        <CharCountRow value={title} max={TITLE_MAX} />

        <BilingualField
          label="Meta description"
          value={description}
          onChange={(v) => onChange({ ...seo, description: v })}
          multiline
        />
        <CharCountRow value={description} max={DESCRIPTION_MAX} />

        <BilingualField label="H1 (on-page heading)" value={h1} onChange={(v) => onChange({ ...seo, h1: v })} />

        <TextField
          label="Canonical URL"
          value={seo.canonical ?? ""}
          onChange={(v) => onChange({ ...seo, canonical: v })}
        />
        <BilingualField label="OG title" value={ogTitle} onChange={(v) => onChange({ ...seo, ogTitle: v })} />
        <BilingualField
          label="OG description"
          value={ogDescription}
          onChange={(v) => onChange({ ...seo, ogDescription: v })}
          multiline
        />
        <TextField
          label="OG image URL"
          value={seo.ogImageUrl ?? ""}
          onChange={(v) => onChange({ ...seo, ogImageUrl: v })}
        />
        <TextField label="Robots" value={seo.robots ?? ""} onChange={(v) => onChange({ ...seo, robots: v })} />
        <CheckboxField
          label="Include in sitemap.xml"
          checked={seo.sitemapEnabled ?? true}
          onChange={(v) => onChange({ ...seo, sitemapEnabled: v })}
          hint="Turned off automatically for unpublished/noindex pages regardless of this toggle."
        />
      </div>

      <div className="admin-card">
        <h3 style={{ marginTop: 0 }}>Preview</h3>
        <SeoPreview seo={seo} fallbackTitle={fallbackTitle} fallbackDescription={fallbackDescription} previewUrl={previewUrl} />
      </div>
    </div>
  );
}
