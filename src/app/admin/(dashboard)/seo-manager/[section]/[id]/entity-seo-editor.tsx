"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { PageSeo } from "@/lib/seo/schema";
import type { BiString } from "@/content/detail-types";
import { SeoFields } from "@/components/admin/seo-fields";
import { saveEntitySeoAction, removeEntitySeoAction } from "./actions";

export function EntitySeoEditor({
  adminSlug,
  id,
  initialSeo,
  previewUrl,
  fallbackTitle,
}: {
  adminSlug: string;
  id: string;
  initialSeo: PageSeo;
  previewUrl: string;
  fallbackTitle: BiString;
}) {
  const router = useRouter();
  const [seo, setSeo] = useState(initialSeo);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  function save() {
    setMessage(null);
    startTransition(async () => {
      const result = await saveEntitySeoAction(adminSlug, id, seo);
      if (result.ok) {
        setMessage({ kind: "ok", text: "Saved. Changes are live on the public site now." });
        router.refresh();
      } else {
        setMessage({ kind: "error", text: result.error });
      }
    });
  }

  function removeOverride() {
    if (!window.confirm("Remove this page's SEO override? It will fall back to its normal, content-derived title/description.")) {
      return;
    }
    setMessage(null);
    startTransition(async () => {
      const result = await removeEntitySeoAction(adminSlug, id);
      if (result.ok) {
        setSeo({});
        setMessage({ kind: "ok", text: "Override removed." });
        router.refresh();
      } else {
        setMessage({ kind: "error", text: result.error });
      }
    });
  }

  return (
    <div>
      {message && <div className={message.kind === "error" ? "admin-error" : "admin-notice"}>{message.text}</div>}

      <SeoFields seo={seo} onChange={setSeo} previewUrl={previewUrl} fallbackTitle={fallbackTitle} />

      <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
        <button className="admin-btn" style={{ width: "auto", padding: "10px 20px" }} disabled={isPending} onClick={save}>
          {isPending ? "Saving…" : "Save"}
        </button>
        <button type="button" className="admin-link-btn danger" disabled={isPending} onClick={removeOverride}>
          Remove override
        </button>
      </div>
    </div>
  );
}
