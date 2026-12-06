import { db } from "@/db/client";
import { requirePermission } from "@/lib/rbac";

// Leads list — spec's Public Forms / Leads section. Read-only for now
// (Phase 2+ can add status/notes/export); every row here was written by
// src/app/api/contact/route.ts, the same real backend the public contact
// form, calculator, and "Book a call" modal already submit to. Gated
// behind "manage_analytics" rather than a new permission — see the
// rationale on the `leads` table in src/db/schema.ts.
export default async function AdminLeadsPage() {
  await requirePermission("manage_analytics");

  const rows = await db.query.leads.findMany({
    orderBy: (t, { desc }) => [desc(t.createdAt)],
    limit: 200,
  });

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Leads</h1>
      <p style={{ color: "var(--admin-text-muted)", fontSize: 14, marginTop: -8, marginBottom: 20 }}>
        Every submission from the public contact form, calculator, and &quot;Book a call&quot;
        modal — most recent 200.
      </p>

      {rows.length === 0 ? (
        <div className="admin-card">
          <p style={{ margin: 0, color: "var(--admin-text-muted)", fontSize: 14 }}>
            No submissions yet. As soon as someone submits a form on the public site, it will
            show up here.
          </p>
        </div>
      ) : (
        <div className="admin-card" style={{ padding: 0, overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Name</th>
                <th>Contact</th>
                <th>Message</th>
                <th>Source</th>
                <th>Channel</th>
                <th>Files</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((lead) => (
                <tr key={lead.id}>
                  <td style={{ whiteSpace: "nowrap" }}>{new Date(lead.createdAt).toLocaleString()}</td>
                  <td>{lead.type === "book-call" ? "Call booking" : "Contact"}</td>
                  <td>{lead.name}</td>
                  <td>
                    {lead.email && <div>{lead.email}</div>}
                    {lead.phone && <div>{lead.phone}</div>}
                    {lead.telegram && <div>@{lead.telegram.replace(/^@/, "")}</div>}
                    {lead.type === "book-call" && (lead.day || lead.time) && (
                      <div style={{ color: "var(--admin-text-muted)" }}>
                        {[lead.day, lead.time].filter(Boolean).join(" ")}
                      </div>
                    )}
                  </td>
                  <td style={{ maxWidth: 320, whiteSpace: "pre-wrap" }}>
                    {lead.message || <span style={{ color: "var(--admin-text-muted)" }}>—</span>}
                    {lead.budget && (
                      <div style={{ color: "var(--admin-text-muted)", fontSize: 12, marginTop: 4 }}>
                        Budget: {lead.budget}
                      </div>
                    )}
                    {lead.heardFrom && (
                      <div style={{ color: "var(--admin-text-muted)", fontSize: 12, marginTop: 2 }}>
                        Heard from: {lead.heardFrom}
                      </div>
                    )}
                  </td>
                  <td>{lead.source || <span style={{ color: "var(--admin-text-muted)" }}>—</span>}</td>
                  <td style={{ fontSize: 12 }}>
                    {lead.utmSource || lead.utmMedium || lead.utmCampaign ? (
                      <>
                        {lead.utmSource && <div>src: {lead.utmSource}</div>}
                        {lead.utmMedium && <div>medium: {lead.utmMedium}</div>}
                        {lead.utmCampaign && <div>campaign: {lead.utmCampaign}</div>}
                      </>
                    ) : (
                      <span style={{ color: "var(--admin-text-muted)" }}>direct / organic</span>
                    )}
                  </td>
                  <td>
                    {lead.fileUrls.length > 0 ? (
                      lead.fileUrls.map((url, i) => (
                        <div key={url}>
                          <a href={url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--admin-accent)" }}>
                            File {i + 1}
                          </a>
                        </div>
                      ))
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
