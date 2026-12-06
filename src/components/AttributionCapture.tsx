"use client";

import { useEffect } from "react";
import { captureUtmFromUrl } from "@/lib/attribution";

/** Renders nothing — just runs the one-time UTM capture (see
 * src/lib/attribution.ts) on every page load. Mounted once in the root
 * locale layout so it covers every route, including ones a paid ad might
 * actually land on. */
export function AttributionCapture() {
  useEffect(() => {
    captureUtmFromUrl();
  }, []);
  return null;
}
