"use client";

// Shared low-level field components for admin forms — bilingual (en/uk)
// text inputs and plain text inputs. Originally lived in the page block
// editor only (src/app/admin/(dashboard)/pages/[id]/block-fields.tsx);
// moved here once the SEO settings screen (task #41) needed the exact
// same primitives, since both are just "one or two labeled inputs bound
// to onChange" with no block- or page-specific logic in them.
import type { BilingualText } from "@/lib/blocks/schema";

export function BilingualField({
  label,
  value,
  onChange,
  multiline,
}: {
  label: string;
  value: BilingualText;
  onChange: (next: BilingualText) => void;
  multiline?: boolean;
}) {
  const Tag = multiline ? "textarea" : "input";
  return (
    <div className="admin-field">
      <label>{label}</label>
      <div className="bi-field-row">
        <div className="bi-field-col">
          <span className="bi-lang-tag">EN</span>
          <Tag
            value={value.en}
            onChange={(e) => onChange({ ...value, en: e.target.value })}
            rows={multiline ? 3 : undefined}
          />
        </div>
        <div className="bi-field-col">
          <span className="bi-lang-tag">UK</span>
          <Tag
            value={value.uk}
            onChange={(e) => onChange({ ...value, uk: e.target.value })}
            rows={multiline ? 3 : undefined}
          />
        </div>
      </div>
    </div>
  );
}

export function TextField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <div className="admin-field">
      <label>{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function CheckboxField({
  label,
  checked,
  onChange,
  hint,
}: {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  hint?: string;
}) {
  return (
    <div className="admin-field">
      <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        {label}
      </label>
      {hint && <p style={{ color: "var(--admin-text-muted)", fontSize: 12, margin: "2px 0 0" }}>{hint}</p>}
    </div>
  );
}
