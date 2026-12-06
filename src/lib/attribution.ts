"use client";

// First-touch UTM attribution, client-side only. A visitor might land on
// /services?utm_source=google from an ad, then actually submit a form
// from /contact three pages later — by then the UTM params are long gone
// from the URL, so this captures them once (on whichever page they first
// appear) and keeps them in localStorage for 30 days so every form
// submission across the site can still say which channel brought the
// lead in. "First touch" on purpose: a later organic visit re-reading the
// same URL shouldn't overwrite genuine ad attribution from days earlier.

const STORAGE_KEY = "ysi_utm_v1";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

export interface UtmAttribution {
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmTerm: string | null;
  utmContent: string | null;
}

const EMPTY: UtmAttribution = {
  utmSource: null,
  utmMedium: null,
  utmCampaign: null,
  utmTerm: null,
  utmContent: null,
};

interface StoredAttribution extends UtmAttribution {
  capturedAt: number;
}

function readStored(): StoredAttribution | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredAttribution;
    if (typeof parsed.capturedAt !== "number") return null;
    if (Date.now() - parsed.capturedAt > MAX_AGE_MS) return null;
    return parsed;
  } catch {
    // Private browsing / storage disabled / corrupted value — attribution
    // is a nice-to-have, never something worth breaking a page over.
    return null;
  }
}

/**
 * Call once on mount (see AttributionCapture below). If the current URL
 * carries any utm_* params and there's no still-valid stored attribution,
 * stores them. Safe to call on every page — it's a no-op once attribution
 * is already captured for the current 30-day window.
 */
export function captureUtmFromUrl(): void {
  if (readStored()) return;

  const params = new URLSearchParams(window.location.search);
  const next: UtmAttribution = {
    utmSource: params.get("utm_source"),
    utmMedium: params.get("utm_medium"),
    utmCampaign: params.get("utm_campaign"),
    utmTerm: params.get("utm_term"),
    utmContent: params.get("utm_content"),
  };
  if (!Object.values(next).some(Boolean)) return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...next, capturedAt: Date.now() }));
  } catch {
    // Ignore — see readStored's comment.
  }
}

/** Reads whatever attribution is currently stored, for a form to include
 * in its /api/contact submission. Returns all-null if nothing was ever
 * captured (direct/organic traffic) — never throws. */
export function getStoredUtm(): UtmAttribution {
  const stored = readStored();
  if (!stored) return EMPTY;
  const { utmSource, utmMedium, utmCampaign, utmTerm, utmContent } = stored;
  return { utmSource, utmMedium, utmCampaign, utmTerm, utmContent };
}
