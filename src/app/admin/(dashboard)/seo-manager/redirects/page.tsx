import Link from "next/link";
import { listRedirects } from "@/lib/redirects";
import { RedirectsManager } from "./redirects-manager";

export default async function SeoRedirectsPage() {
  const redirects = await listRedirects();

  return (
    <div>
      <p style={{ marginTop: 0 }}>
        <Link href="/admin/seo-manager">← SEO Dashboard</Link>
      </p>
      <h1 style={{ marginTop: 0 }}>Redirects</h1>
      <p style={{ color: "var(--admin-text-muted)", fontSize: 14, marginTop: -8, marginBottom: 20 }}>
        Send visitors from an old URL to a new one. Works for both languages automatically —
        redirecting <code>/old-page</code> also covers <code>/uk/old-page</code>. Changes take
        effect within about 30 seconds, no redeploy needed.
      </p>
      <RedirectsManager initialRedirects={redirects} />
    </div>
  );
}
