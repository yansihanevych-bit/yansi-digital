import { db } from "@/db/client";
import { requirePermission } from "@/lib/rbac";

// Audit log viewer — spec §33. Read-only, gated behind manage_users (same
// permission the nav link in layout.tsx already checks before showing
// this link — that's a UX nicety, this requirePermission call is the
// actual gate, per spec §23: never rely on a hidden nav link alone).
export default async function AdminAuditLogPage() {
  await requirePermission("manage_users");

  const rows = await db.query.auditLogs.findMany({
    orderBy: (t, { desc }) => [desc(t.createdAt)],
    limit: 200,
    with: { user: { columns: { username: true } } },
  });

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Audit Log</h1>
      <p style={{ color: "var(--admin-text-muted)", fontSize: 14, marginTop: -8, marginBottom: 20 }}>
        Every mutation made through the admin panel or the AI assistant — most recent 200.
      </p>

      {rows.length === 0 ? (
        <div className="admin-card">
          <p style={{ margin: 0, color: "var(--admin-text-muted)", fontSize: 14 }}>
            No activity recorded yet. Every create, edit, publish, or settings change will show up
            here.
          </p>
        </div>
      ) : (
        <div className="admin-card" style={{ padding: 0, overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Actor</th>
                <th>Action</th>
                <th>Entity</th>
                <th>IP</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td style={{ whiteSpace: "nowrap" }}>{new Date(row.createdAt).toLocaleString()}</td>
                  <td>
                    {row.actorLabel}
                    {row.user?.username && (
                      <div style={{ color: "var(--admin-text-muted)", fontSize: 12 }}>
                        @{row.user.username}
                      </div>
                    )}
                  </td>
                  <td>
                    <code style={{ fontSize: 12 }}>{row.action}</code>
                  </td>
                  <td>
                    {row.entity}
                    {row.entityId && (
                      <div style={{ color: "var(--admin-text-muted)", fontSize: 11, wordBreak: "break-all" }}>
                        {row.entityId}
                      </div>
                    )}
                  </td>
                  <td style={{ fontSize: 12, color: "var(--admin-text-muted)" }}>{row.ip ?? "—"}</td>
                  <td style={{ minWidth: 200 }}>
                    {row.oldValue || row.newValue ? (
                      <details>
                        <summary style={{ cursor: "pointer", color: "var(--admin-accent)", fontSize: 12 }}>
                          View
                        </summary>
                        <pre
                          style={{
                            fontSize: 11,
                            maxWidth: 480,
                            maxHeight: 300,
                            overflow: "auto",
                            background: "var(--admin-bg)",
                            border: "1px solid var(--admin-border)",
                            borderRadius: 6,
                            padding: 8,
                            whiteSpace: "pre-wrap",
                            wordBreak: "break-word",
                          }}
                        >
                          {JSON.stringify({ old: row.oldValue, new: row.newValue }, null, 2)}
                        </pre>
                      </details>
                    ) : (
                      <span style={{ color: "var(--admin-text-muted)" }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
