// Canonical permission vocabulary — spec §21. This is the single source
// of truth for what a "permission string" can be; Role.permissions rows
// in the database are just string[] and are NOT constrained by a DB enum
// (so a future migration isn't needed to add one), but every place that
// *checks* a permission should import PERMISSIONS from here rather than
// writing string literals, so a typo fails at compile time instead of
// silently granting nothing.

export const PERMISSIONS = [
  "view_pages",
  "create_pages",
  "edit_pages",
  "delete_pages",
  "publish_pages",
  "manage_media",
  "manage_users",
  "manage_roles",
  "manage_settings",
  "manage_analytics",
  "manage_ai",
  // Not in the spec's minimum list (§21) but required by §16 (Site
  // Structure Protection) and §19 (critical tracking settings) — both
  // sections describe a permission tier above ordinary "manage_settings"/
  // "manage_analytics" that only Super Admin gets by default. Naming it
  // explicitly (instead of overloading manage_settings) is what makes
  // §16's "Editor: No / Admin: Optional / Super Admin: Yes" actually
  // expressible per-role.
  "manage_protected_structure",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

export function isPermission(value: string): value is Permission {
  return (PERMISSIONS as readonly string[]).includes(value);
}

/**
 * Default permission sets for the 3 built-in roles (spec §20). These are
 * only the *seeded* defaults — Role.permissions lives in the database
 * specifically so Admin/Super Admin can tune them later (via the Roles &
 * Permissions screen, once built) without a code change or migration.
 *
 * Rationale for what's excluded by default:
 *  - Editor gets content-editing permissions only (§20: "pages; blocks;
 *    media; drafts... без доступа к users; critical settings; system
 *    configuration; critical tracking; permissions; architecture"). It
 *    deliberately excludes publish_pages and delete_pages by default —
 *    the spec's own Definition-of-Done Test 4 explicitly exercises
 *    "cannot publish if publish permission is absent", which only makes
 *    sense to test if some real role ships without it.
 *  - Admin gets everything content/site-operational, but not
 *    manage_users/manage_roles/manage_protected_structure — §20 lists
 *    those specifically under Super Admin, and §16 marks protected
 *    structure changes as "Admin: Optional" (i.e. grantable per-install,
 *    not on by default) rather than unconditional.
 *  - Super Admin gets everything, unconditionally (§20).
 */
export const DEFAULT_ROLE_PERMISSIONS: Record<"Super Admin" | "Admin" | "Editor", Permission[]> = {
  "Super Admin": [...PERMISSIONS],
  Admin: [
    "view_pages",
    "create_pages",
    "edit_pages",
    "delete_pages",
    "publish_pages",
    "manage_media",
    "manage_settings",
    "manage_analytics",
    "manage_ai",
  ],
  Editor: ["view_pages", "edit_pages", "manage_media"],
};

export const SYSTEM_ROLE_NAMES = Object.keys(DEFAULT_ROLE_PERMISSIONS) as Array<
  keyof typeof DEFAULT_ROLE_PERMISSIONS
>;
