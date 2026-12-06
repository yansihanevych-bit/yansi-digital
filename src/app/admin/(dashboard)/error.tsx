"use client";

// Shared error boundary for every route under /admin/(dashboard) — spec
// §21/§23: requirePermission() throwing ForbiddenError/UnauthorizedError
// is the actual authorization gate (see e.g. leads/page.tsx, pages/[id]/
// page.tsx, audit-log/page.tsx), but without this boundary that throw
// surfaced as Next's generic 500 error page instead of a legible message
// — caught during task #39's own verification pass, fixed here rather
// than left as a rough edge across every permission-gated page.
//
// Deliberately doesn't try to distinguish "access denied" from other
// errors by inspecting `error.name`/`error.message`: Next.js redacts both
// for errors that cross from a Server Component into a client error
// boundary like this one in production (verified — only `digest` survives
// reliably), so a name-based check would silently stop working outside
// dev mode. Showing every case as one honest generic message beats a
// distinction that only works in dev.
export default function AdminDashboardError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="admin-card" style={{ maxWidth: 480 }}>
      <h2 style={{ marginTop: 0 }}>Something went wrong</h2>
      <p style={{ color: "var(--admin-text-muted)", fontSize: 14 }}>
        This page couldn&apos;t be loaded — either it hit an unexpected error, or your account
        doesn&apos;t have permission to view it. You can try again, or come back later.
      </p>
      <button className="admin-btn" style={{ width: "auto", padding: "8px 16px" }} onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}
