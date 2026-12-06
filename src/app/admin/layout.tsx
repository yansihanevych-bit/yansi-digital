import type { Metadata } from "next";
import "./admin.css";

// Outer /admin layout — deliberately thin and NOT auth-guarded here (the
// guard lives in (dashboard)/layout.tsx so /admin/login stays reachable
// without a redirect loop). This is also where /admin gets its own
// minimal shell instead of inheriting the public site's Header/Footer/
// fonts — spec §40/§44: the admin panel is a separate application from
// the public website, not a themed subsection of it.
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Yansi.io Admin" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="admin-root">{children}</body>
    </html>
  );
}
