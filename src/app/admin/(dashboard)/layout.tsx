import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { SignOutButton } from "./sign-out-button";

// Real server-side auth guard — spec §23: never rely on UI-only
// restrictions. Every route nested under (dashboard) renders only after
// this resolves a valid session; there is no client-side-only check
// anywhere in the admin panel that a direct request could bypass.
export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) {
    redirect("/admin/login");
  }

  const { user } = session;

  return (
    <div className="admin-shell">
      <nav className="admin-nav">
        <div className="brand">Yansi.io Admin</div>
        <Link href="/admin">Dashboard</Link>

        <div className="group-label">Content</div>
        <Link href="/admin/pages">Pages</Link>
        <Link href="/admin/media">Media</Link>

        <div className="group-label">Marketing</div>
        {user.permissions.includes("manage_analytics") && (
          <Link href="/admin/leads">Leads</Link>
        )}
        {user.permissions.includes("manage_settings") && (
          <>
            <Link href="/admin/seo-manager">SEO</Link>
            <Link href="/admin/seo" style={{ fontSize: 13, paddingLeft: 12 }}>
              Global SEO Settings
            </Link>
          </>
        )}
        <Link href="/admin/analytics">Analytics &amp; Tracking</Link>

        <div className="group-label">AI</div>
        <Link href="/admin/ai">AI Assistant</Link>

        {user.permissions.includes("manage_users") && (
          <>
            <div className="group-label">System</div>
            <Link href="/admin/users">Users</Link>
            <Link href="/admin/roles">Roles &amp; Permissions</Link>
            <Link href="/admin/settings">Site Settings</Link>
            <Link href="/admin/audit-log">Audit Log</Link>
          </>
        )}
      </nav>
      <main className="admin-main">
        <div className="admin-topbar">
          <div className="who">
            Signed in as <strong>{user.name ?? user.username}</strong> — {user.roleName}
          </div>
          <SignOutButton />
        </div>
        {children}
      </main>
    </div>
  );
}
