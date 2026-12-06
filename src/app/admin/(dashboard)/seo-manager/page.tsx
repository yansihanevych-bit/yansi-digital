import Link from "next/link";
import { ENTITY_SECTIONS, listAllEntities } from "@/lib/seo/entity-registry";
import { listAllEntitySeoRows, listAllEntityScores } from "@/lib/entity-seo";
import { pageSeoSchema } from "@/lib/seo/schema";

// SEO Dashboard — SEO admin module, Phase 1. A lightweight version of the
// spec's "SEO Problems" scanner: every entity here already gets a decent
// auto title/description/canonical from its own content (see
// buildPageMetadata's fallback chain), so "missing X" isn't a meaningful
// problem the way it would be for a blank CMS page — the checks that
// actually matter at this stage are configuration conflicts (noindex but
// still in the sitemap) and duplicate overrides across entities. Full
// broken-URL / multi-H1 checks are deferred with the rest of the advanced
// scanner per the approved plan.
export default async function SeoDashboardPage() {
  const entities = listAllEntities();
  const [rows, scores] = await Promise.all([listAllEntitySeoRows(), listAllEntityScores()]);

  const averageScore = scores.length > 0 ? Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length) : 0;
  const belowThreshold = scores
    .filter((s) => s.score < 70)
    .sort((a, b) => a.score - b.score);
  const adminSlugFor = (type: (typeof ENTITY_SECTIONS)[number]["type"]) =>
    ENTITY_SECTIONS.find((s) => s.type === type)?.adminSlug ?? "";

  const byKey = new Map(rows.map((r) => [`${r.entityType}:${r.entityId}`, r]));
  const parsedByKey = new Map(
    rows.map((r) => {
      const parsed = pageSeoSchema.safeParse(r.seo);
      return [`${r.entityType}:${r.entityId}`, parsed.success ? parsed.data : undefined] as const;
    }),
  );

  let withOverride = 0;
  let noindexInSitemapConflicts = 0;
  const titleCounts = new Map<string, number>();

  for (const e of entities) {
    const seo = parsedByKey.get(`${e.type}:${e.id}`);
    if (!seo) continue;
    withOverride++;
    const noindex = Boolean(seo.robots?.toLowerCase().includes("noindex"));
    const sitemapEnabled = seo.sitemapEnabled ?? true;
    if (noindex && sitemapEnabled) noindexInSitemapConflicts++;
    const title = seo.title?.en?.trim();
    if (title) titleCounts.set(title, (titleCounts.get(title) ?? 0) + 1);
  }
  const duplicateTitles = [...titleCounts.entries()].filter(([, count]) => count > 1);

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>SEO</h1>
      <p style={{ color: "var(--admin-text-muted)", fontSize: 14, marginTop: -8, marginBottom: 20 }}>
        SEO for every page type — services, platforms, industries, cases, blog posts and tool
        pages. For site-wide defaults, canonical domain and social meta, see{" "}
        <Link href="/admin/seo">Global SEO Settings</Link>.
      </p>

      <p style={{ display: "flex", gap: 16, marginBottom: 20 }}>
        <Link href="/admin/seo-manager/templates">SEO Templates</Link>
        <Link href="/admin/seo-manager/robots">Robots.txt</Link>
        <Link href="/admin/seo-manager/redirects">Redirects</Link>
      </p>

      <div className="admin-field-grid-2" style={{ marginBottom: 24 }}>
        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>Overview</h3>
          <p style={{ margin: "4px 0" }}>{entities.length} indexable pages tracked</p>
          <p style={{ margin: "4px 0" }}>{withOverride} with a custom SEO override</p>
          <p style={{ margin: "4px 0" }}>{entities.length - withOverride} using their default, content-derived SEO</p>
          <p style={{ margin: "4px 0" }}>
            Average SEO score:{" "}
            <strong style={{ color: averageScore < 70 ? "#c0392b" : averageScore < 90 ? "#ff8a00" : undefined }}>
              {averageScore}/100
            </strong>
          </p>
        </div>

        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>Problems</h3>
          {noindexInSitemapConflicts === 0 && duplicateTitles.length === 0 && belowThreshold.length === 0 ? (
            <p style={{ margin: "4px 0", color: "var(--admin-text-muted)" }}>No problems found.</p>
          ) : (
            <>
              {noindexInSitemapConflicts > 0 && (
                <p style={{ margin: "4px 0", color: "#ff8a00" }}>
                  {noindexInSitemapConflicts} page{noindexInSitemapConflicts === 1 ? "" : "s"} set to noindex but still
                  included in sitemap.xml
                </p>
              )}
              {duplicateTitles.length > 0 && (
                <p style={{ margin: "4px 0", color: "#ff8a00" }}>
                  {duplicateTitles.length} duplicate title override{duplicateTitles.length === 1 ? "" : "s"} across
                  pages
                </p>
              )}
              {belowThreshold.length > 0 && (
                <p style={{ margin: "4px 0", color: "#ff8a00" }}>
                  {belowThreshold.length} page{belowThreshold.length === 1 ? "" : "s"} scoring below 70 — see below
                </p>
              )}
            </>
          )}
        </div>
      </div>

      {belowThreshold.length > 0 && (
        <div className="admin-card" style={{ padding: 0, overflowX: "auto", marginBottom: 24 }}>
          <h3 style={{ margin: "16px 0 0 16px" }}>Lowest-scoring pages</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Page</th>
                <th>URL</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {belowThreshold.slice(0, 15).map((row) => (
                <tr key={`${row.type}:${row.id}`}>
                  <td>
                    <Link
                      href={`/admin/seo-manager/${adminSlugFor(row.type)}/${row.id}`}
                      style={{ color: "var(--admin-accent)" }}
                    >
                      {row.title.en}
                    </Link>
                  </td>
                  <td style={{ color: "var(--admin-text-muted)" }}>{row.logicalPath}</td>
                  <td style={{ color: "#c0392b", fontWeight: 600 }}>{row.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="admin-card" style={{ padding: 0, overflowX: "auto" }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Section</th>
              <th>Pages</th>
              <th>With override</th>
            </tr>
          </thead>
          <tbody>
            {ENTITY_SECTIONS.map((section) => {
              const sectionEntities = entities.filter((e) => e.type === section.type);
              const sectionWithOverride = sectionEntities.filter((e) => byKey.has(`${e.type}:${e.id}`)).length;
              return (
                <tr key={section.adminSlug}>
                  <td>
                    <Link href={`/admin/seo-manager/${section.adminSlug}`} style={{ color: "var(--admin-accent)" }}>
                      {section.label}
                    </Link>
                  </td>
                  <td>{sectionEntities.length}</td>
                  <td>{sectionWithOverride}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
