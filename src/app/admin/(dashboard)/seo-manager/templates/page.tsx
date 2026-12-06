import Link from "next/link";
import { getTemplatesForEdit } from "@/lib/seo-templates";
import { getSiteGeneral } from "@/lib/settings";
import { TemplateManager } from "./template-manager";

// SEO Templates — SEO admin module, Phase 2. A template applies to every
// entity of one type that doesn't already have its own individual
// override (see the priority chain comment in src/lib/seo/metadata.ts).
export default async function SeoTemplatesPage() {
  const [templates, general] = await Promise.all([getTemplatesForEdit(), getSiteGeneral()]);

  return (
    <div>
      <p style={{ marginTop: 0 }}>
        <Link href="/admin/seo-manager">← SEO Dashboard</Link>
      </p>
      <h1 style={{ marginTop: 0 }}>SEO Templates</h1>
      <p style={{ color: "var(--admin-text-muted)", fontSize: 14, marginTop: -8, marginBottom: 20 }}>
        Set a reusable title/description pattern for each page type. It applies to every page of
        that type that doesn&apos;t already have its own custom SEO override set on its own page —
        an individual override always wins over the template. Available placeholders:{" "}
        <code>{"{title}"}</code> (the page&apos;s own name) and <code>{"{siteName}"}</code> (
        {general.name}).
      </p>
      <TemplateManager initialTemplates={templates} siteName={general.name} />
    </div>
  );
}
