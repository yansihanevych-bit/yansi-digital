// Server-side authorization gate — spec §21, §23, §29 (AI uses the same
// gate, no elevated permissions of its own).
//
// Every admin server action / route handler must call requireSession()
// (or requirePermission()) as its FIRST line, before touching the
// database. Never trust a role/permission/userId that arrived from the
// client (spec §21) — this file only ever reads from the server-side
// session (itself re-validated against the database on every request,
// see src/lib/auth.ts's jwt callback), never from a request body.
import "server-only";
import { auth } from "@/lib/auth";
import type { Permission } from "@/lib/permissions";

export class UnauthorizedError extends Error {
  constructor() {
    super("Not authenticated");
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends Error {
  constructor(permission: string) {
    super(`Missing permission: ${permission}`);
    this.name = "ForbiddenError";
  }
}

export type AuthorizedUser = {
  id: string;
  username: string;
  name?: string | null;
  roleId: string;
  roleName: string;
  permissions: Permission[];
};

/** Authentication step. Throws if there is no valid session. */
export async function requireSession(): Promise<AuthorizedUser> {
  const session = await auth();
  if (!session?.user) throw new UnauthorizedError();
  return session.user;
}

/**
 * Authentication + authorization. Throws if there is no valid session, or
 * if the session's role doesn't carry `permission`. This is the one
 * function every mutating server action/route handler should call before
 * doing anything else — see spec §23's required pipeline.
 */
export async function requirePermission(permission: Permission): Promise<AuthorizedUser> {
  const user = await requireSession();
  if (!user.permissions.includes(permission)) throw new ForbiddenError(permission);
  return user;
}

export function hasPermission(user: AuthorizedUser, permission: Permission): boolean {
  return user.permissions.includes(permission);
}
