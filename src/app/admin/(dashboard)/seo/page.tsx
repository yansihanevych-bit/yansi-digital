import { getSiteSettingsForEdit } from "@/lib/settings";
import { SiteSettingsForm } from "./settings-form";

// Global Site Settings — spec §18. getSiteSettingsForEdit() itself
// requires manage_settings (Editor role doesn't have it — spec §20/§21:
// "Editor... без доступа к... critical settings"), same as every other
// permission-gated admin page.
export default async function AdminSeoPage() {
  const { general, defaultSeo } = await getSiteSettingsForEdit();

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>SEO &amp; Site Settings</h1>
      <p style={{ color: "var(--admin-text-muted)", fontSize: 14, marginTop: -8, marginBottom: 20 }}>
        Site-wide identity, contact info, and the default SEO fallback used across the whole
        public site.
      </p>
      <SiteSettingsForm initialGeneral={general} initialDefaultSeo={defaultSeo} />
    </div>
  );
}
