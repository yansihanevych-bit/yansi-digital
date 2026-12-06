import Link from "next/link";
import { getRobotsRulesForEdit } from "@/lib/settings";
import { RobotsRulesForm } from "./robots-rules-form";

export default async function SeoRobotsPage() {
  const rules = await getRobotsRulesForEdit();

  return (
    <div>
      <p style={{ marginTop: 0 }}>
        <Link href="/admin/seo-manager">← SEO Dashboard</Link>
      </p>
      <h1 style={{ marginTop: 0 }}>Robots.txt</h1>
      <p style={{ color: "var(--admin-text-muted)", fontSize: 14, marginTop: -8, marginBottom: 20 }}>
        Add paths that search engines should not crawl, e.g. <code>/drafts/</code>. The site is
        indexable (<code>Allow: /</code>) and <code>/api/</code> is always blocked, regardless of
        what&apos;s listed here. Changes are live at{" "}
        <a href="/robots.txt" target="_blank" rel="noreferrer">
          /robots.txt
        </a>{" "}
        right after saving.
      </p>
      <RobotsRulesForm initialDisallow={rules.disallow} />
    </div>
  );
}
