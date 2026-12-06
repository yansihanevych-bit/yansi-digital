import Link from "next/link";
import { notFound } from "next/navigation";
import { sectionByAdminSlug, ENTITY_SECTIONS } from "@/lib/seo/entity-registry";
import { listEntitySeoStatus } from "@/lib/entity-seo";
import { SectionList } from "./section-list";

// One list page for every entity type (Services / Web Dev Platforms /
// Industries / Cases / Blog / Tools) — SEO admin module, Phase 1. A
// single dynamic route instead of 6 near-identical page files, per the
// approved plan's "one reusable admin UI, not 5 bespoke ones." The actual
// table (with row checkboxes + bulk actions, Phase 2) lives in the
// SectionList client component below.
export function generateStaticParams() {
  return ENTITY_SECTIONS.map((s) => ({ section: s.adminSlug }));
}

export default async function SeoSectionListPage({ params }: { params: Promise<{ section: string }> }) {
  const { section: adminSlug } = await params;
  const section = sectionByAdminSlug(adminSlug);
  if (!section) notFound();

  const rows = await listEntitySeoStatus(section.type);

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>{section.label}</h1>
      <p style={{ color: "var(--admin-text-muted)", fontSize: 14, marginTop: -8, marginBottom: 20 }}>
        <Link href="/admin/seo-manager">← SEO Dashboard</Link> — {rows.length} page
        {rows.length === 1 ? "" : "s"}. Each one already has a working title/description/canonical
        from its own content; open one to override it, or select several below for a bulk action.
      </p>

      <SectionList adminSlug={adminSlug} label={section.label} rows={rows} />
    </div>
  );
}
