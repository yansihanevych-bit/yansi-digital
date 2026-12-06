// Stage 2 CMS data model. See docs/CMS-STAGE2-SPEC.md for the requirements
// this is implementing — section references are noted per table below.
//
// Originally written as a Prisma schema; ported to Drizzle after finding
// that Prisma's CLI needs to download a native query-engine binary from
// binaries.prisma.sh, which this environment's network policy blocks
// outright (not a transient failure — see git history / chat log for the
// full story if this ever needs re-litigating). Drizzle is pure
// TypeScript + the plain `pg` driver, so it has no such binary dependency
// and actually runs here. The relational design is unchanged.
//
// Design notes (so future changes stay consistent):
//
// - Blocks (spec §9) are stored as a JSON array on `pages.draftBlocks` /
//   `pages.publishedBlocks`, not as their own table. The spec's own
//   example block schema is a small JSON object ({id, type, order,
//   visible, data}), and blocks are always accessed in the context of one
//   page, ordered, never queried across pages independently —
//   normalizing them into rows would add joins/migrations for every new
//   block field without buying anything. The integrity guarantee for
//   block shape comes from Zod validation in the application layer
//   (src/lib/blocks/schema.ts), not the database.
// - Roles (spec §20-21) are DB rows with a `permissions` text array, not
//   a hardcoded enum + separate join table. This lets Admin/Super Admin
//   later tune exactly which permissions a role grants (the spec's own
//   nav has a "Roles & Permissions" section, implying this is editable)
//   without a schema migration. `isSystem` protects the 3 built-in roles
//   from deletion/rename through the UI.
// - Settings (spec §18-19) are a key/value table, not fixed columns, so
//   new analytics providers (spec §19: "должна позволять добавлять...
//   без переписывания архитектуры") or new global settings don't need a
//   migration either.
// - Sessions are JWT-based (see src/lib/auth.ts), not database-backed, so
//   there is no session/account/verification-token table here — we don't
//   use an auth-library DB adapter (those are built around OAuth account
//   linking, which this project has no use for with a Credentials-only
//   login). `users.tokenVersion` gives us a cheap way to invalidate all
//   of a user's existing sessions on demand (password change,
//   admin-forced logout, deactivation) despite JWT sessions being
//   otherwise stateless.

import {
  pgTable,
  pgEnum,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createId } from "@paralleldrive/cuid2";

export const pageStatusEnum = pgEnum("page_status", ["DRAFT", "PUBLISHED", "ARCHIVED"]);

/** Roles & Permissions — spec §20, §21. */
export const roles = pgTable("roles", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  /** "Super Admin" | "Admin" | "Editor" for the 3 built-in roles, or a
   * custom name for roles created later through the admin UI. */
  name: text("name").notNull().unique(),
  /** Granular permission strings, e.g. "view_pages", "publish_pages",
   * "manage_users" — see src/lib/permissions.ts for the canonical list. */
  permissions: text("permissions").array().notNull().default([]),
  /** True for the 3 built-in roles this schema seeds — protects them
   * from deletion/rename through the UI. */
  isSystem: boolean("is_system").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Users — spec §20, §22, §22a (initial bootstrap). */
export const users = pgTable("users", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  username: text("username").notNull().unique(),
  email: text("email").unique(),
  /** bcrypt hash — never the plaintext password. See src/lib/auth.ts. */
  passwordHash: text("password_hash").notNull(),
  name: text("name"),
  roleId: text("role_id")
    .notNull()
    .references(() => roles.id),
  /** Bumped to force-invalidate every JWT session this user currently
   * holds (password change, deactivation, "log out everywhere"). */
  tokenVersion: integer("token_version").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Pages — spec §5, §6, §14 (draft/preview/publish), §17 (SEO). */
export const pages = pgTable(
  "pages",
  {
    id: text("id").primaryKey().$defaultFn(() => createId()),
    /** Full site path, e.g. "/", "/services", "/blog/how-to-choose...".
     * Must match Stage 1's existing URLs (spec §6) — this table is not
     * where new information architecture gets invented. */
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    status: pageStatusEnum("status").notNull().default("DRAFT"),
    /** True for every page migrated from Stage 1. Slug/deletion on these
     * pages requires the "protected structure" permission tier (spec
     * §16) regardless of who's asking, human or AI. */
    isSystemPage: boolean("is_system_page").notNull().default(false),
    /** The block tree currently being edited. Shape: BlockNode[] — see
     * src/lib/blocks/schema.ts. Never rendered on the public site. */
    draftBlocks: jsonb("draft_blocks").notNull().default([]),
    /** The block tree currently live on the public site. Null until the
     * page has been published at least once. This — not draftBlocks —
     * is what public rendering reads (spec §14: draft must not leak). */
    publishedBlocks: jsonb("published_blocks"),
    /** {title, description, canonical, ogTitle, ogDescription,
     * ogImageId, robots} — spec §17. Validated in src/lib/seo/schema.ts. */
    seo: jsonb("seo").notNull().default({}),
    createdById: text("created_by_id")
      .notNull()
      .references(() => users.id),
    updatedById: text("updated_by_id")
      .notNull()
      .references(() => users.id),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("pages_status_idx").on(table.status)],
);

/** Version history — spec §15. A snapshot is written every time a page
 * is published, so "View version" / "Restore version" have real data to
 * work with without turning every autosave into a permanent row. */
export const pageVersions = pgTable(
  "page_versions",
  {
    id: text("id").primaryKey().$defaultFn(() => createId()),
    pageId: text("page_id")
      .notNull()
      .references(() => pages.id, { onDelete: "cascade" }),
    blocks: jsonb("blocks").notNull(),
    seo: jsonb("seo").notNull(),
    /** e.g. "Published", "Restored from v3" — shown in the version list. */
    label: text("label"),
    createdById: text("created_by_id")
      .notNull()
      .references(() => users.id),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("page_versions_page_id_created_at_idx").on(table.pageId, table.createdAt)],
);

/** Media Library — spec §12, §13. Files live in Vercel Blob; this row is
 * the metadata + reference (alt text, filename, dimensions, MIME type,
 * file size all need to be editable/searchable independent of the blob
 * storage itself). */
export const media = pgTable("media", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  /** Public Vercel Blob URL. */
  url: text("url").notNull(),
  /** Blob store key/pathname — needed to delete/replace the underlying
   * file, not just the database row. */
  pathname: text("pathname").notNull(),
  filename: text("filename").notNull(),
  mimeType: text("mime_type").notNull(),
  size: integer("size").notNull(),
  width: integer("width"),
  height: integer("height"),
  alt: text("alt").notNull().default(""),
  uploadedById: text("uploaded_by_id")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Global Site Settings + Analytics & Tracking config — spec §18, §19.
 * Key/value on purpose: a new setting or a new tracking provider is a new
 * row, not a migration. */
export const settings = pgTable("settings", {
  /** e.g. "site.name", "site.logoMediaId", "analytics.ga4Id",
   * "analytics.gtmId", "analytics.metaPixelId". */
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
  updatedById: text("updated_by_id").references(() => users.id),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Audit Log — spec §33. Every CMS mutation that matters, human or AI,
 * writes one row here. `actorLabel` is denormalized (kept even if the
 * user row is later deleted) so history stays readable; `userId` stays
 * nullable for the same reason. */
export const auditLogs = pgTable(
  "audit_logs",
  {
    id: text("id").primaryKey().$defaultFn(() => createId()),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    /** e.g. "Admin", "Editor", "AI Assistant" — see spec §33's own
     * examples ("AI Assistant added FAQ block"). */
    actorLabel: text("actor_label").notNull(),
    /** e.g. "page.published", "block.added", "user.created". See
     * src/lib/audit.ts for the canonical action vocabulary. */
    action: text("action").notNull(),
    entity: text("entity").notNull(),
    entityId: text("entity_id"),
    oldValue: jsonb("old_value"),
    newValue: jsonb("new_value"),
    ip: text("ip"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("audit_logs_entity_entity_id_idx").on(table.entity, table.entityId),
    index("audit_logs_created_at_idx").on(table.createdAt),
  ],
);

/** Leads — spec's Public Forms / Leads section. One row per submission of
 * the public contact form / book-a-call modal / calculator (see
 * src/app/api/contact/route.ts, which is the only writer of this table).
 * Column names deliberately mirror that route's already-cleaned `body`
 * object 1:1 — these are a small, fixed, well-known set of fields (see its
 * MAX_LENGTHS map), and every one of them is shown as its own column in
 * the admin leads list, so plain columns (not a jsonb blob, unlike
 * `settings`/`pages.seo` which are only ever read/written as a whole)
 * are the right fit here. Gated in the admin UI behind the existing
 * "manage_analytics" permission (grouped under the same "Marketing" nav
 * section as Analytics & Tracking) rather than a new permission string —
 * Editor doesn't get it by default, matching that leads contain customer
 * PII, and it avoids needing a migration to backfill a brand-new
 * permission onto already-seeded production roles. */
export const leads = pgTable(
  "leads",
  {
    id: text("id").primaryKey().$defaultFn(() => createId()),
    /** "contact" | "book-call" — the submission `type` from the route. */
    type: text("type").notNull(),
    /** Which page/form the submission came from, e.g. "contact",
     * "calculator", "footer" — for lead attribution. */
    source: text("source"),
    locale: text("locale"),
    name: text("name").notNull(),
    email: text("email"),
    phone: text("phone"),
    telegram: text("telegram"),
    message: text("message"),
    budget: text("budget"),
    /** Optional "How did you hear about us?" answer from the contact
     * form: "google_ads" | "meta_ads" | "referral" | "media" (free text
     * otherwise, since this is just attribution, not a hard enum). */
    heardFrom: text("heard_from"),
    day: text("day"),
    time: text("time"),
    ip: text("ip"),
    /** Marketing-channel attribution — captured client-side from the
     * visitor's landing-page URL (see src/lib/attribution.ts) and kept in
     * localStorage for 30 days (first-touch), so it survives navigation
     * to whichever page the form is actually submitted from. Standard
     * UTM parameter names; all nullable since most direct/organic visits
     * won't have any. */
    utmSource: text("utm_source"),
    utmMedium: text("utm_medium"),
    utmCampaign: text("utm_campaign"),
    utmTerm: text("utm_term"),
    utmContent: text("utm_content"),
    /** Public URLs of any files the visitor attached (Vercel Blob — see
     * src/app/api/upload/route.ts). Empty array, not null, when there are
     * none, so admin UI never needs a null-check. */
    fileUrls: text("file_urls").array().notNull().default([]),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("leads_created_at_idx").on(table.createdAt)],
);

/** Entity SEO — SEO admin module, Phase 1. Same job as `pages.seo` (one
 * jsonb blob validated by the same `pageSeoSchema`, see
 * src/lib/seo/schema.ts) but for entities that live in content files
 * rather than the `pages` table: services/platforms/industries (from
 * src/content/detail-pages), cases, blog posts, and the standalone tool
 * pages. `entityType` is deliberately plain text, not a pg enum — see
 * src/lib/seo/entity-registry.ts for the fixed set of values it actually
 * takes; adding a new entity type there never needs a migration here.
 * One row per (entityType, entityId) covers both locales, same
 * bilingual-fields-in-one-row convention as `pages.seo`. */
export const entitySeo = pgTable(
  "entity_seo",
  {
    id: text("id").primaryKey().$defaultFn(() => createId()),
    entityType: text("entity_type").notNull(),
    /** The entity's own slug within its type, e.g. a DetailPageContent
     * slug, a blog post slug, a case slug, or a tool page's id. */
    entityId: text("entity_id").notNull(),
    /** Validated against pageSeoSchema — {title, description, h1,
     * canonical, ogTitle, ogDescription, ogImageUrl, robots,
     * sitemapEnabled}. */
    seo: jsonb("seo").notNull().default({}),
    updatedById: text("updated_by_id").references(() => users.id),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("entity_seo_type_id_unique").on(table.entityType, table.entityId)],
);

/** SEO Templates — SEO admin module, Phase 2. One row per entity TYPE
 * (not per entity, unlike `entity_seo` above) — a reusable
 * title/description pattern with `{title}`/`{siteName}` placeholders that
 * applies to every entity of that type which doesn't already have its own
 * individual override. `entityType` is the primary key itself (see
 * src/lib/seo/entity-registry.ts for the fixed set of values), since
 * there's exactly one template per type by design — no separate surrogate
 * id needed the way entity_seo needs one per (type, id) pair. */
export const seoTemplates = pgTable("seo_templates", {
  entityType: text("entity_type").primaryKey(),
  /** Bilingual, nullable — {en, uk} with `{title}`/`{siteName}` tokens,
   * substituted in src/lib/seo/resolve-seo-template.ts. Null/absent means
   * "no template set for this type," not "empty string title." */
  titleTemplate: jsonb("title_template"),
  descriptionTemplate: jsonb("description_template"),
  updatedById: text("updated_by_id").references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Redirects — SEO admin module, Phase 2. Checked by src/proxy.ts on every
 * public request (before next-intl's own locale routing takes over) so an
 * editor can retire/rename a URL without a code change or redeploy. */
export const redirects = pgTable("redirects", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  /** Locale-independent path, e.g. "/old-page" — must start with "/" and
   * can't be exactly "/" (checked in src/lib/redirects.ts, not here: the
   * DB layer stays free of business rules per this codebase's convention
   * of putting Zod validation in the service layer, not the schema). */
  source: text("source").notNull().unique(),
  /** Either a root-relative path ("/new-page") or an absolute URL
   * ("https://...") — see src/proxy.ts for how each is handled. */
  target: text("target").notNull(),
  statusCode: integer("status_code").notNull().default(301),
  enabled: boolean("enabled").notNull().default(true),
  updatedById: text("updated_by_id").references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Lead = typeof leads.$inferSelect;

// ---- Relations (for the query API — db.query.users.findFirst({ with: ... })) ----

export const rolesRelations = relations(roles, ({ many }) => ({
  users: many(users),
}));

export const usersRelations = relations(users, ({ one, many }) => ({
  role: one(roles, { fields: [users.roleId], references: [roles.id] }),
  pagesCreated: many(pages, { relationName: "pageCreatedBy" }),
  pagesUpdated: many(pages, { relationName: "pageUpdatedBy" }),
  pageVersions: many(pageVersions),
  mediaUploads: many(media),
  auditLogs: many(auditLogs),
}));

export const pagesRelations = relations(pages, ({ one, many }) => ({
  createdBy: one(users, {
    fields: [pages.createdById],
    references: [users.id],
    relationName: "pageCreatedBy",
  }),
  updatedBy: one(users, {
    fields: [pages.updatedById],
    references: [users.id],
    relationName: "pageUpdatedBy",
  }),
  versions: many(pageVersions),
}));

export const pageVersionsRelations = relations(pageVersions, ({ one }) => ({
  page: one(pages, { fields: [pageVersions.pageId], references: [pages.id] }),
  createdBy: one(users, { fields: [pageVersions.createdById], references: [users.id] }),
}));

export const mediaRelations = relations(media, ({ one }) => ({
  uploadedBy: one(users, { fields: [media.uploadedById], references: [users.id] }),
}));

export const auditLogsRelations = relations(auditLogs, ({ one }) => ({
  user: one(users, { fields: [auditLogs.userId], references: [users.id] }),
}));

export const entitySeoRelations = relations(entitySeo, ({ one }) => ({
  updatedBy: one(users, { fields: [entitySeo.updatedById], references: [users.id] }),
}));

export const seoTemplatesRelations = relations(seoTemplates, ({ one }) => ({
  updatedBy: one(users, { fields: [seoTemplates.updatedById], references: [users.id] }),
}));

export const redirectsRelations = relations(redirects, ({ one }) => ({
  updatedBy: one(users, { fields: [redirects.updatedById], references: [users.id] }),
}));

export type Role = typeof roles.$inferSelect;
export type User = typeof users.$inferSelect;
export type Page = typeof pages.$inferSelect;
export type PageVersion = typeof pageVersions.$inferSelect;
export type Media = typeof media.$inferSelect;
export type Setting = typeof settings.$inferSelect;
export type AuditLog = typeof auditLogs.$inferSelect;
export type EntitySeoRow = typeof entitySeo.$inferSelect;
export type SeoTemplateRow = typeof seoTemplates.$inferSelect;
export type RedirectRow = typeof redirects.$inferSelect;
