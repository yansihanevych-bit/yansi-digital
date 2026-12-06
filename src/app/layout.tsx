import type { ReactNode } from "react";

// The real <html>/<body> shell lives in app/[locale]/layout.tsx — next-intl
// needs the locale segment to resolve the active locale before rendering
// the document, so this root layout is an intentionally thin pass-through.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
