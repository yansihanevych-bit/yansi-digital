"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { BilingualField } from "@/components/admin/fields";
import type { BilingualText } from "@/lib/blocks/schema";
import type { SeoTemplateForEdit } from "@/lib/seo-templates";
import { saveSeoTemplateAction } from "./actions";

/** Mirrors src/lib/seo/resolve-seo-template.ts's applySeoTemplate exactly,
 * for a live client-side preview with no server round-trip — same
 * approach as the fallback-title preview in components/admin/seo-fields.tsx. */
function applyTemplate(template: string, vars: { title: string; siteName: string }): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    if (key === "title") return vars.title;
    if (key === "siteName") return vars.siteName;
    return match;
  });
}

function TemplateCard({
  template,
  siteName,
}: {
  template: SeoTemplateForEdit;
  siteName: string;
}) {
  const router = useRouter();
  const [titleTemplate, setTitleTemplate] = useState<BilingualText>(template.titleTemplate);
  const [descriptionTemplate, setDescriptionTemplate] = useState<BilingualText>(template.descriptionTemplate);
  const [locale, setLocale] = useState<"en" | "uk">("en");
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const exampleTitle = template.exampleTitle?.[locale] ?? "";
  const previewTitle = titleTemplate[locale].trim()
    ? applyTemplate(titleTemplate[locale], { title: exampleTitle, siteName })
    : null;
  const previewDescription = descriptionTemplate[locale].trim()
    ? applyTemplate(descriptionTemplate[locale], { title: exampleTitle, siteName })
    : null;

  function save() {
    setMessage(null);
    startTransition(async () => {
      const result = await saveSeoTemplateAction(template.entityType, titleTemplate, descriptionTemplate);
      if (result.ok) {
        setMessage({ kind: "ok", text: "Saved." });
        router.refresh();
      } else {
        setMessage({ kind: "error", text: result.error });
      }
    });
  }

  return (
    <div className="admin-card" style={{ marginBottom: 16 }}>
      <h3 style={{ marginTop: 0 }}>{template.label}</h3>
      {message && <div className={message.kind === "error" ? "admin-error" : "admin-notice"}>{message.text}</div>}

      <div className="admin-field-grid-2" style={{ alignItems: "start" }}>
        <div>
          <BilingualField label="Title template" value={titleTemplate} onChange={setTitleTemplate} />
          <BilingualField
            label="Description template"
            value={descriptionTemplate}
            onChange={setDescriptionTemplate}
            multiline
          />
        </div>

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
          <div style={{ fontSize: 12, color: "var(--admin-text-muted)", marginBottom: 6 }}>
            Example, using &quot;{exampleTitle || "(no page of this type yet)"}&quot;:
          </div>
          <div style={{ background: "#fff", border: "1px solid var(--admin-border)", borderRadius: 8, padding: 14 }}>
            <div style={{ fontSize: 18, color: "#1a0dab", lineHeight: 1.3, marginBottom: 2 }}>
              {previewTitle ?? <span style={{ color: "var(--admin-text-muted)", fontStyle: "italic" }}>No template set — the page&apos;s own title is used as-is.</span>}
            </div>
            <div style={{ fontSize: 13, color: "#4d5156" }}>
              {previewDescription ?? (previewTitle ? "" : "")}
            </div>
          </div>
        </div>
      </div>

      <button
        className="admin-btn"
        style={{ width: "auto", padding: "10px 20px", marginTop: 16 }}
        disabled={isPending}
        onClick={save}
      >
        {isPending ? "Saving…" : "Save"}
      </button>
    </div>
  );
}

export function TemplateManager({
  initialTemplates,
  siteName,
}: {
  initialTemplates: SeoTemplateForEdit[];
  siteName: string;
}) {
  return (
    <div>
      {initialTemplates.map((template) => (
        <TemplateCard key={template.entityType} template={template} siteName={siteName} />
      ))}
    </div>
  );
}
