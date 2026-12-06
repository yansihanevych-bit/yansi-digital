"use client";

import { useBookCall } from "@/components/BookCallProvider";

// The Services hub page's "Hire us" tile. It used to be a <Link href="/contact">;
// per the routing/breadcrumbs bug-fix pass it now opens the existing site-wide
// Book a Call modal (same BookCallProvider used in Header.tsx and
// HomeCtaSection.tsx) instead of navigating away — reusing the existing popup
// rather than introducing a second one.
export function HireTile({ label }: { label: string }) {
  const { open: openBookCall } = useBookCall();

  return (
    <button type="button" onClick={openBookCall} className="svc-tile hire-tile">
      <span className="hire-circle">{label}</span>
    </button>
  );
}
