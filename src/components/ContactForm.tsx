"use client";

import { useRef, useState, type DragEvent, type FormEvent } from "react";
import type { Locale } from "@/i18n/routing";
import { siteDict } from "@/content/site";
import { t } from "@/content/dictionary";
import { getStoredUtm } from "@/lib/attribution";
import { uploadLeadFiles } from "@/lib/uploadLeadFiles";

type Status = "idle" | "submitting" | "sent" | "error";
const MAX_FILE_BYTES = 5 * 1024 * 1024;

export function ContactForm({ locale, source }: { locale: Locale; source: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<File[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function addFiles(list: FileList | null) {
    if (!list) return;
    const incoming = Array.from(list);
    const tooLarge = incoming.filter((f) => f.size > MAX_FILE_BYTES);
    if (tooLarge.length > 0) {
      const label = t(siteDict, locale, "form_file_too_large");
      setErrors((prev) => ({
        ...prev,
        files: tooLarge.map((f) => `${f.name} ${label}`).join(" "),
      }));
    } else {
      setErrors((prev) => {
        if (!("files" in prev)) return prev;
        const next = { ...prev };
        delete next.files;
        return next;
      });
    }
    setFiles((prev) => [...prev, ...incoming.filter((f) => f.size <= MAX_FILE_BYTES)]);
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragOver(false);
    addFiles(e.dataTransfer.files);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const msg = String(data.get("msg") || "").trim();
    const budget = String(data.get("budget") || "").trim();
    const heardFrom = String(data.get("heardFrom") || "").trim();

    const nextErrors: Record<string, string> = {};
    const required = t(siteDict, locale, "form_required");
    if (!name) nextErrors.name = required;
    if (!/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = t(siteDict, locale, "form_invalid_email");
    if (!phone) nextErrors.phone = required;
    if (!msg) nextErrors.msg = required;
    if (!budget) nextErrors.budget = required;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");
    try {
      // Real upload first — files.map(f => f.name) used to be the entire
      // "attachment" (the actual bytes were silently dropped; the server
      // never even read the field). Now each file goes to Vercel Blob and
      // the lead gets the real, clickable URLs.
      const fileUrls = await uploadLeadFiles(files);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          source,
          locale,
          name,
          email,
          phone,
          telegram: data.get("telegram"),
          message: msg,
          budget,
          heardFrom: heardFrom || undefined,
          fileUrls,
          ...getStoredUtm(),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
      setFiles([]);
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact" onSubmit={onSubmit} noValidate>
      <div className="form-grid-2">
        <div className="field">
          <label htmlFor={`${source}-name`}>
            {t(siteDict, locale, "form_name")} <span className="required">*</span>
          </label>
          <input id={`${source}-name`} name="name" type="text" placeholder={t(siteDict, locale, "form_name_ph")} />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor={`${source}-email`}>
            {t(siteDict, locale, "form_email")} <span className="required">*</span>
          </label>
          <input id={`${source}-email`} name="email" type="email" placeholder={t(siteDict, locale, "form_email_ph")} />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>
      </div>

      <div className="form-grid-2">
        <div className="field">
          <label htmlFor={`${source}-phone`}>
            {t(siteDict, locale, "form_phone")} <span className="required">*</span>
          </label>
          <input id={`${source}-phone`} name="phone" type="tel" placeholder={t(siteDict, locale, "form_phone_ph")} />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>
        <div className="field">
          <label htmlFor={`${source}-telegram`}>{t(siteDict, locale, "form_telegram")}</label>
          <input id={`${source}-telegram`} name="telegram" type="text" placeholder={t(siteDict, locale, "form_telegram_ph")} />
        </div>
      </div>

      <div className="field">
        <label htmlFor={`${source}-msg`}>
          {t(siteDict, locale, "form_msg")} <span className="required">*</span>
        </label>
        <textarea id={`${source}-msg`} name="msg" placeholder={t(siteDict, locale, "form_msg_ph")} />
        {errors.msg && <span className="form-error">{errors.msg}</span>}
      </div>

      <div className="field">
        <label htmlFor={`${source}-budget`}>
          {t(siteDict, locale, "form_budget")} <span className="required">*</span>
        </label>
        <select id={`${source}-budget`} name="budget" defaultValue="">
          <option value="" disabled>
            {t(siteDict, locale, "form_budget_choose")}
          </option>
          <option value="500-1000">$500 - $1,000</option>
          <option value="1500-2000">$1,500 - $2,000</option>
          <option value="2000-5000">$2,000 - $5,000</option>
          <option value="5000plus">$5,000+</option>
          <option value="unsure">{t(siteDict, locale, "form_budget_unsure")}</option>
        </select>
        {errors.budget && <span className="form-error">{errors.budget}</span>}
      </div>

      <div className="field">
        <label htmlFor={`${source}-heardFrom`}>{t(siteDict, locale, "form_source")}</label>
        <select id={`${source}-heardFrom`} name="heardFrom" defaultValue="">
          <option value="">{t(siteDict, locale, "form_source_ph")}</option>
          <option value="google_ads">{t(siteDict, locale, "form_source_google_ads")}</option>
          <option value="meta_ads">{t(siteDict, locale, "form_source_meta_ads")}</option>
          <option value="referral">{t(siteDict, locale, "form_source_referral")}</option>
          <option value="media">{t(siteDict, locale, "form_source_media")}</option>
        </select>
      </div>

      <div className="field">
        <label>{t(siteDict, locale, "form_files")}</label>
        <div
          className={`file-upload${dragOver ? " dragover" : ""}`}
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2v20m0 0l7-7m-7 7l-7-7" />
          </svg>
          <div className="file-text">
            <span className="file-main">
              {t(siteDict, locale, "form_files_main")} <span className="file-browse">{t(siteDict, locale, "form_files_browse")}</span>
            </span>
            <span className="file-sub">{t(siteDict, locale, "form_files_sub")}</span>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            hidden
            onChange={(e) => addFiles(e.target.files)}
          />
        </div>
        {files.length > 0 && (
          <div className="file-list">{files.map((f) => f.name).join(", ")}</div>
        )}
        {errors.files && <span className="form-error">{errors.files}</span>}
      </div>

      <button type="submit" className="submit-btn" disabled={status === "submitting"}>
        <span>
          {status === "submitting"
            ? t(siteDict, locale, "form_submitting")
            : status === "sent"
              ? t(siteDict, locale, "form_sent")
              : t(siteDict, locale, "form_submit")}
        </span>
        <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#140900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </svg>
      </button>
      {status === "error" && <div className="form-error">{t(siteDict, locale, "form_error")}</div>}
      <div className="form-note">{t(siteDict, locale, "form_note")}</div>
    </form>
  );
}
