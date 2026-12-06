// Initial CMS bootstrap — spec §22a. Creates the 3 system roles (if
// missing), the initial Super Admin account (if no users exist yet) from
// ADMIN_INITIAL_USERNAME / ADMIN_INITIAL_PASSWORD, and the CMS-managed
// "home" page row (if it doesn't exist yet) — spec §6/§14.
//
// Safe to run on every deploy: it's fully idempotent. It will NOT touch
// anything once at least one user row exists (for the admin account) or
// once a page with slug "/" exists (for the home page), so it can't reset
// a real admin's password, duplicate accounts, or clobber edits made
// through the admin panel on a second run.
//
// Run with: npm run db:bootstrap
import "./load-env";
import { db } from "./client";
import { roles, users, pages } from "./schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { DEFAULT_ROLE_PERMISSIONS, SYSTEM_ROLE_NAMES } from "@/lib/permissions";
import { emptyPageSeo } from "@/lib/seo/schema";
import { buildHomeBlocks } from "@/lib/pages/home-defaults";

const BCRYPT_COST = 12;

async function ensureSystemRoles() {
  const roleIds: Record<string, string> = {};
  for (const name of SYSTEM_ROLE_NAMES) {
    const existing = await db.query.roles.findFirst({ where: eq(roles.name, name) });
    if (existing) {
      roleIds[name] = existing.id;
      continue;
    }
    const [created] = await db
      .insert(roles)
      .values({
        name,
        permissions: DEFAULT_ROLE_PERMISSIONS[name],
        isSystem: true,
      })
      .returning();
    console.log(`[bootstrap] created role "${name}" (${created.permissions.length} permissions)`);
    roleIds[name] = created.id;
  }
  return roleIds;
}

async function ensureInitialSuperAdmin(superAdminRoleId: string) {
  const anyUser = await db.query.users.findFirst();
  if (anyUser) {
    console.log("[bootstrap] users already exist — skipping initial admin creation.");
    return;
  }

  const username = process.env.ADMIN_INITIAL_USERNAME;
  const password = process.env.ADMIN_INITIAL_PASSWORD;
  if (!username || !password) {
    console.warn(
      "[bootstrap] No users exist yet, but ADMIN_INITIAL_USERNAME / ADMIN_INITIAL_PASSWORD " +
        "are not set — skipping. Set them (see .env.example) and re-run `npm run db:bootstrap` " +
        "to create the first Super Admin account.",
    );
    return;
  }
  if (password.length < 8) {
    // Deliberately not logging the password itself, just its length —
    // never even echo it back to a terminal that might be recorded. 8 is
    // a floor against empty/trivial values, not a strength policy — spec
    // §22a requires the specific initial credential to work on first run
    // and expects it to be changed right after login, not judged here.
    throw new Error(
      "ADMIN_INITIAL_PASSWORD is too short (minimum 8 characters) — refusing to bootstrap with an unusably weak initial credential.",
    );
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_COST);

  await db.insert(users).values({
    username,
    passwordHash,
    name: "Super Admin",
    roleId: superAdminRoleId,
  });

  // Deliberately does not log the password, and only confirms success —
  // spec §22a: never log, expose, or return the password.
  console.log(`[bootstrap] created initial Super Admin user "${username}".`);
}

/** Seeds the "/" page row so it's already PUBLISHED with content that
 * matches the current live hardcoded homepage exactly — wiring the public
 * page to read from the CMS (a later task) then causes zero visible
 * change on first deploy. Only runs once: if a page at slug "/" already
 * exists, it's left untouched no matter what it contains, so this can
 * never overwrite edits made through the admin panel. */
async function ensureHomePage(actorUserId: string) {
  const existing = await db.query.pages.findFirst({ where: eq(pages.slug, "/") });
  if (existing) {
    console.log('[bootstrap] page "/" already exists — skipping home page seed.');
    return;
  }

  const blocks = buildHomeBlocks();
  const now = new Date();
  await db.insert(pages).values({
    slug: "/",
    title: "Home",
    status: "PUBLISHED",
    isSystemPage: true,
    draftBlocks: blocks,
    publishedBlocks: blocks,
    seo: emptyPageSeo,
    createdById: actorUserId,
    updatedById: actorUserId,
    publishedAt: now,
  });

  console.log('[bootstrap] seeded "/" page with hero/testimonials/cta/faq/servicesTabs blocks (PUBLISHED).');
}

async function main() {
  const roleIds = await ensureSystemRoles();
  await ensureInitialSuperAdmin(roleIds["Super Admin"]);

  // Any existing user works as the attribution for the seeded home page —
  // pages.createdById/updatedById are NOT NULL, so we need a real user
  // row to point at. If none exists (fresh DB, initial admin env vars not
  // set yet), there's nothing valid to attribute it to; skip and let the
  // next bootstrap run (once an admin exists) seed it instead.
  const actor = await db.query.users.findFirst();
  if (actor) {
    await ensureHomePage(actor.id);
  } else {
    console.warn('[bootstrap] no users exist yet — skipping home page seed until an admin is bootstrapped.');
  }

  console.log("[bootstrap] done.");
  process.exit(0);
}

main().catch((err) => {
  console.error("[bootstrap] failed:", err);
  process.exit(1);
});
