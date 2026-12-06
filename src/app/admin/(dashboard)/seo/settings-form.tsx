"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { SiteGeneral, SiteDefaultSeo } from "@/lib/settings/schema";
import { BilingualField, TextField } from "@/components/admin/fields";
import { saveSiteSettingsAction } from "./actions";

export function SiteSettingsForm({
  initialGeneral,
  initialDefaultSeo,
}: {
  initialGeneral: SiteGeneral;
  initialDefaultSeo: SiteDefaultSeo;
}) {
  const router = useRouter();
  const [general, setGeneral] = useState(initialGeneral);
  const [defaultSeo, setDefaultSeo] = useState(initialDefaultSeo);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  function save() {
    setMessage(null);
    startTransition(async () => {
      const result = await saveSiteSettingsAction(general, defaultSeo);
      if (result.ok) {
        setMessage({ kind: "ok", text: "Saved. Changes are live on the public site now." });
        router.refresh();
      } else {
        setMessage({ kind: "error", text: result.error });
      }
    });
  }

  return (
    <div>
      {message && <div className={message.kind === "error" ? "admin-error" : "admin-notice"}>{message.text}</div>}

      <div className="admin-card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>Site identity</h3>
        <TextField label="Site name" value={general.name} onChange={(v) => setGeneral({ ...general, name: v })} />
        <div className="admin-field-grid-2">
          <TextField label="Logo URL" value={general.logoUrl} onChange={(v) => setGeneral({ ...general, logoUrl: v })} />
          <TextField
            label="Favicon URL"
            value={general.faviconUrl}
            onChange={(v) => setGeneral({ ...general, faviconUrl: v })}
          />
        </div>
        <p style={{ color: "var(--admin-text-muted)", fontSize: 12, marginTop: -8 }}>
          Logo feeds structured data only (the header logo is styled text, not an image). Favicon
          won&apos;t override the tab icon in browsers while the site still ships a static
          favicon.ico file — ask engineering to remove that file first if you need this to take
          effect.
        </p>
      </div>

      <div className="admin-card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>Contact info</h3>
        <div className="admin-field-grid-2">
          <TextField
            label="Contact email"
            value={general.contactEmail}
            onChange={(v) => setGeneral({ ...general, contactEmail: v })}
          />
          <TextField
            label="Contact phone"
            value={general.contactPhone}
            onChange={(v) => setGeneral({ ...general, contactPhone: v })}
          />
        </div>
        <TextField label="Address" value={general.address} onChange={(v) => setGeneral({ ...general, address: v })} />
      </div>

      <div className="admin-card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>Social links</h3>
        <TextField
          label="LinkedIn"
          value={general.social.linkedin}
          onChange={(v) => setGeneral({ ...general, social: { ...general.social, linkedin: v } })}
        />
        <TextField
          label="Telegram"
          value={general.social.telegram}
          onChange={(v) => setGeneral({ ...general, social: { ...general.social, telegram: v } })}
        />
        <TextField
          label="Instagram"
          value={general.social.instagram}
          onChange={(v) => setGeneral({ ...general, social: { ...general.social, instagram: v } })}
        />
      </div>

      <div className="admin-card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>Default SEO</h3>
        <p style={{ color: "var(--admin-text-muted)", fontSize: 13, marginTop: -8 }}>
          Used for any page that doesn&apos;t set its own SEO title/description/OG image (per-page
          overrides live on each page in Pages → SEO).
        </p>
        <BilingualField
          label="Default title"
          value={defaultSeo.title}
          onChange={(v) => setDefaultSeo({ ...defaultSeo, title: v })}
        />
        <BilingualField
          label="Default description"
          value={defaultSeo.description}
          onChange={(v) => setDefaultSeo({ ...defaultSeo, description: v })}
          multiline
        />
        <TextField
          label="Default OG image URL"
          value={defaultSeo.ogImageUrl}
          onChange={(v) => setDefaultSeo({ ...defaultSeo, ogImageUrl: v })}
        />
      </div>

      <button className="admin-btn" style={{ width: "auto", padding: "10px 20px" }} disabled={isPending} onClick={save}>
        {isPending ? "Saving…" : "Save"}
      </button>
    </div>
  );
}
