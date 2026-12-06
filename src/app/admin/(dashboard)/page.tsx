import { count } from "drizzle-orm";
import { db } from "@/db/client";
import { pages, media } from "@/db/schema";
import { requireSession } from "@/lib/rbac";

// Real counts from the real database — spec §41: Dashboard shows
// pages/drafts/published/media/recent activity. There's no Pages/Media
// CRUD yet (that's Phase 2+), so these will genuinely read 0 until then;
// that's the honest state of the system, not something to fake with
// placeholder numbers while the underlying features don't exist yet.
export default async function AdminDashboardPage() {
  await requireSession();

  const [pageCount, mediaCount, recentActivity] = await Promise.all([
    db.select({ value: count() }).from(pages),
    db.select({ value: count() }).from(media),
    db.query.auditLogs.findMany({
      orderBy: (t, { desc }) => [desc(t.createdAt)],
      limit: 10,
    }),
  ]);

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Dashboard</h1>

      <div className="admin-grid">
        <div className="admin-card admin-stat">
          <div className="label">Pages</div>
          <div className="value">{pageCount[0]?.value ?? 0}</div>
        </div>
        <div className="admin-card admin-stat">
          <div className="label">Media items</div>
          <div className="value">{mediaCount[0]?.value ?? 0}</div>
        </div>
      </div>

      <div className="admin-card">
        <h3 style={{ marginTop: 0 }}>Recent activity</h3>
        {recentActivity.length === 0 ? (
          <p style={{ color: "var(--admin-text-muted)", fontSize: 14 }}>
            Nothing logged yet — the Pages/Blocks builder (Phase 2) is what will start generating
            audit log entries here.
          </p>
        ) : (
          <ul style={{ paddingLeft: 18, fontSize: 14 }}>
            {recentActivity.map((entry) => (
              <li key={entry.id}>
                <strong>{entry.actorLabel}</strong> — {entry.action} ({entry.entity}
                {entry.entityId ? ` #${entry.entityId}` : ""}) —{" "}
                {new Date(entry.createdAt).toLocaleString()}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
