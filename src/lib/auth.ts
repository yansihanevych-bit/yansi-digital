// Real production authentication — spec §22, §22a, §23.
//
// Deliberately NOT `if (username === "admin" && password === ENV)`: this
// is Auth.js (next-auth v5) with a Credentials provider whose authorize()
// looks the user up in the database and checks the password with
// bcrypt.compare against a stored hash. Sessions are JWT-based (see the
// schema.ts comment for why there's no Session table), signed and
// encrypted by Auth.js using AUTH_SECRET, delivered as an HttpOnly,
// SameSite=lax cookie that is additionally marked Secure in production
// (Auth.js does this automatically based on NODE_ENV / the request being
// over HTTPS — see its cookie config docs, not overridden here).
//
// Revocation without a session table: every JWT embeds the user's
// tokenVersion at sign-in time. On every request, the `jwt` callback
// re-checks the current tokenVersion in the database and invalidates the
// token (forces sign-out) if it no longer matches — so changing a user's
// password, deactivating them, or an explicit "log out everywhere" all
// take effect immediately instead of waiting for token expiry.
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { users } from "@/db/schema";
import type { Permission } from "@/lib/permissions";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";

const credentialsSchema = z.object({
  username: z.string().trim().min(1).max(200),
  password: z.string().min(1).max(200),
});

// Module augmentation so `session.user` / the JWT carry our RBAC fields
// with real types instead of `any` everywhere they're read.
declare module "next-auth" {
  interface User {
    id: string;
    username: string;
    roleId: string;
    roleName: string;
    permissions: Permission[];
    tokenVersion: number;
  }
  interface Session {
    user: {
      id: string;
      username: string;
      name?: string | null;
      roleId: string;
      roleName: string;
      permissions: Permission[];
    };
  }
}

// Augmenting the re-export barrel "next-auth/jwt" doesn't merge into the
// actual JWT interface under TS's "bundler" moduleResolution — the
// interface is declared in @auth/core/jwt, which next-auth/jwt just
// re-exports, so that's the module this has to target.
declare module "@auth/core/jwt" {
  interface JWT {
    id: string;
    username: string;
    roleId: string;
    roleName: string;
    permissions: Permission[];
    tokenVersion: number;
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt", maxAge: 12 * 60 * 60 }, // 12h — admin session, not "remember me forever"
  pages: { signIn: "/admin/login" },
  trustHost: true,
  providers: [
    Credentials({
      credentials: { username: {}, password: {} },
      async authorize(raw, request) {
        // Login attempts are rate-limited per IP — an admin login is a
        // much higher-value target for brute-forcing than the public
        // contact form, so this is intentionally stricter (see
        // src/lib/rate-limit.ts for the limiter's single-process caveat).
        const ip = clientIp(request);
        const rl = checkRateLimit(`admin-login:${ip}`, { limit: 10, windowMs: 15 * 60 * 1000 });
        if (!rl.ok) return null;

        const parsed = credentialsSchema.safeParse(raw);
        if (!parsed.success) return null;
        const { username, password } = parsed.data;

        const record = await db.query.users.findFirst({
          where: eq(users.username, username),
          with: { role: true },
        });
        // Constant-shape response whether the user exists or not — avoid
        // giving a timing/response-shape oracle for username enumeration.
        // bcrypt.compare against a fixed dummy hash keeps the timing
        // profile close to the real-user path when the account is
        // missing or deactivated.
        const dummyHash = "$2a$12$CwTycUXWue0Thq9StjUM0uJ8i6ZFO6tW2VvGue1w3v1w3v1w3v1w2";
        const hashToCheck = record?.isActive ? record.passwordHash : dummyHash;
        const passwordOk = await bcrypt.compare(password, hashToCheck);

        if (!record || !record.isActive || !passwordOk) return null;

        await db.update(users).set({ lastLoginAt: new Date() }).where(eq(users.id, record.id));

        return {
          id: record.id,
          username: record.username,
          name: record.name ?? record.username,
          roleId: record.roleId,
          roleName: record.role.name,
          permissions: record.role.permissions as Permission[],
          tokenVersion: record.tokenVersion,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        // Fresh sign-in — seed the token from the just-authenticated user.
        token.id = user.id;
        token.username = user.username;
        token.roleId = user.roleId;
        token.roleName = user.roleName;
        token.permissions = user.permissions;
        token.tokenVersion = user.tokenVersion;
        return token;
      }

      // Every subsequent request: re-read the user's role/permissions and
      // tokenVersion from the database. This is one indexed lookup per
      // request, which is cheap, and it's what makes permission changes
      // and forced logouts take effect immediately instead of only after
      // the JWT's own expiry (spec §23: authorization must always be
      // verified server-side, never trusted from a stale claim).
      if (token.id) {
        const record = await db.query.users.findFirst({
          where: eq(users.id, token.id as string),
          with: { role: true },
        });
        if (!record || !record.isActive || record.tokenVersion !== token.tokenVersion) {
          // Signals next-auth to drop the session — see `session` callback.
          return { ...token, invalid: true };
        }
        token.roleId = record.roleId;
        token.roleName = record.role.name;
        token.permissions = record.role.permissions as Permission[];
      }
      return token;
    },
    async session({ session, token }) {
      if ((token as Record<string, unknown>).invalid) {
        // Returning null-ish user data here still leaves a session
        // object, so route/layout guards must call requireSession() (see
        // src/lib/rbac.ts), which treats a missing/invalid token as
        // unauthenticated rather than trusting session presence alone.
        session.user = undefined as never;
        return session;
      }
      // Auth.js v5's `session` callback param type intersects the
      // database-strategy shape (session.user: AdapterUser) with the JWT
      // one, so TS wants session.user to satisfy both even though only
      // the JWT branch is ever live here (session: {strategy: "jwt"}).
      // The cast is safe: every consumer of the session (requireSession
      // in src/lib/rbac.ts, the module augmentation above) reads it
      // through our own narrower Session["user"] type, never AdapterUser.
      session.user = {
        id: token.id,
        username: token.username,
        name: token.name,
        roleId: token.roleId,
        roleName: token.roleName,
        permissions: token.permissions,
      } as typeof session.user;
      return session;
    },
  },
});
