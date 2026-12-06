// Audit Log — spec §33. Every mutating admin action calls this after the
// mutation succeeds. Deliberately takes plain values, not a request/
// response object, so it can't accidentally be handed something
// containing a password/token/API key to log — callers pick exactly what
// goes in oldValue/newValue.
import "server-only";
import { db } from "@/db/client";
import { auditLogs } from "@/db/schema";
import type { AuthorizedUser } from "@/lib/rbac";

type AuditActor = AuthorizedUser | { label: "AI Assistant"; userId: string };

export async function logAudit(opts: {
  actor: AuditActor;
  action: string;
  entity: string;
  entityId?: string;
  oldValue?: unknown;
  newValue?: unknown;
  ip?: string | null;
}) {
  const actorLabel = "roleName" in opts.actor ? opts.actor.roleName : opts.actor.label;
  const userId = "id" in opts.actor ? opts.actor.id : opts.actor.userId;

  await db.insert(auditLogs).values({
    userId,
    actorLabel,
    action: opts.action,
    entity: opts.entity,
    entityId: opts.entityId,
    oldValue: opts.oldValue ?? null,
    newValue: opts.newValue ?? null,
    ip: opts.ip ?? null,
  });
}
