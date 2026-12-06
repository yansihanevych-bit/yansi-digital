import Link from "next/link";
import { listPages } from "@/lib/pages";
import { requireSession } from "@/lib/rbac";
import { NewPageForm } from "./new-page-form";

const STATUS_COLORS: Record<string, string> = {
  PUBLISHED: "#3ddc84",
  DRAFT: "#ff8a00",
  ARCHIVED: "#a89489",
};

export default async function AdminPagesListPage() {
  // listPages() itself only requires view_pages — fetch the session
  // separately so this page can also decide whether to show the create
  // form, without loosening what listPages() checks.
  const user = await requireSession();
  const pageRows = await listPages();
  const canCreate = user.permissions.includes("create_pages");

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Pages</h1>
      <p style={{ color: "var(--admin-text-muted)", fontSize: 14, marginTop: -8, marginBottom: 20 }}>
        Structured, CMS-managed content. Each page has a draft you can edit freely and a
        published version the public site actually renders — nothing here goes live until you
        publish it.
      </p>

      {canCreate && (
        <div style={{ marginBottom: 24 }}>
          <NewPageForm />
        </div>
      )}

      <div className="admin-card" style={{ padding: 0, overflowX: "auto" }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Slug</th>
              <th>Title</th>
              <th>Status</th>
              <th>Last updated</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((page) => (
              <tr key={page.id}>
                <td>
                  <Link href={`/admin/pages/${page.id}`} style={{ color: "var(--admin-accent)" }}>
                    {page.slug}
                  </Link>
                  {page.isSystemPage && (
                    <span
                      style={{
                        marginLeft: 8,
                        fontSize: 11,
                        color: "var(--admin-text-muted)",
                        border: "1px solid var(--admin-border)",
                        borderRadius: 4,
                        padding: "1px 6px",
                      }}
                    >
                      system
                    </span>
                  )}
                </td>
                <td>{page.title}</td>
                <td>
                  <span style={{ color: STATUS_COLORS[page.status] ?? "inherit", fontWeight: 600 }}>
                    {page.status}
                  </span>
                </td>
                <td style={{ whiteSpace: "nowrap", color: "var(--admin-text-muted)" }}>
                  {new Date(page.updatedAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
