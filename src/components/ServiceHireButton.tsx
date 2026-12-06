"use client";

import { useBookCall } from "@/components/BookCallProvider";

// A small CTA embedded inside the homepage's "CRM & lead gen" service card.
// Opens the same site-wide Book a Call modal as Header.tsx, HomeCtaSection.tsx
// and HireTile.tsx rather than introducing a second contact flow.
export function ServiceHireButton({ label }: { label: string }) {
  const { open: openBookCall } = useBookCall();

  return (
    <button type="button" className="btn-cta btn-solid card-hire-btn" onClick={openBookCall}>
      {label}
    </button>
  );
}
