"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { RedirectRow } from "@/db/schema";
import { createRedirectAction, updateRedirectAction, deleteRedirectAction, type RedirectFormInput } from "./actions";

const STATUS_CODES = [301, 302, 307, 308] as const;

function emptyForm(): RedirectFormInput {
  return { source: "", target: "", statusCode: 301, enabled: true };
}

function RedirectForm({
  initial,
  onSubmit,
  onCancel,
  submitLabel,
  isPending,
}: {
  initial: RedirectFormInput;
  onSubmit: (input: RedirectFormInput) => void;
  onCancel?: () => void;
  submitLabel: string;
  isPending: boolean;
}) {
  const [form, setForm] = useState<RedirectFormInput>(initial);

  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
      <input
        placeholder="/old-page"
        value={form.source}
        onChange={(e) => setForm({ ...form, source: e.target.value })}
        style={{ flex: "1 1 180px" }}
      />
      <span style={{ color: "var(--admin-text-muted)" }}>→</span>
      <input
        placeholder="/new-page or https://..."
        value={form.target}
        onChange={(e) => setForm({ ...form, target: e.target.value })}
        style={{ flex: "1 1 180px" }}
      />
      <select
        value={form.statusCode}
        onChange={(e) => setForm({ ...form, statusCode: Number(e.target.value) })}
      >
        {STATUS_CODES.map((code) => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>
      <label style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13 }}>
        <input
          type="checkbox"
          checked={form.enabled}
          onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
        />
        Enabled
      </label>
      <button type="button" className="admin-link-btn" disabled={isPending} onClick={() => onSubmit(form)}>
        {submitLabel}
      </button>
      {onCancel && (
        <button type="button" className="admin-link-btn" onClick={onCancel}>
          Cancel
        </button>
      )}
    </div>
  );
}

export function RedirectsManager({ initialRedirects }: { initialRedirects: RedirectRow[] }) {
  const router = useRouter();
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [isPending, startTransition] = useTransition();

  function create(input: RedirectFormInput) {
    setMessage(null);
    startTransition(async () => {
      const result = await createRedirectAction(input);
      if (result.ok) {
        setAdding(false);
        router.refresh();
      } else {
        setMessage({ kind: "error", text: result.error });
      }
    });
  }

  function update(id: string, input: RedirectFormInput) {
    setMessage(null);
    startTransition(async () => {
      const result = await updateRedirectAction(id, input);
      if (result.ok) {
        setEditingId(null);
        router.refresh();
      } else {
        setMessage({ kind: "error", text: result.error });
      }
    });
  }

  function remove(row: RedirectRow) {
    if (!window.confirm(`Delete the redirect from "${row.source}"?`)) return;
    setMessage(null);
    startTransition(async () => {
      const result = await deleteRedirectAction(row.id);
      if (result.ok) {
        router.refresh();
      } else {
        setMessage({ kind: "error", text: result.error });
      }
    });
  }

  return (
    <div>
      {message && <div className="admin-error">{message.text}</div>}

      <div className="admin-card" style={{ padding: 0, overflowX: "auto", marginBottom: 16 }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>From</th>
              <th></th>
              <th>To</th>
              <th>Status</th>
              <th>Enabled</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {initialRedirects.length === 0 && !adding && (
              <tr>
                <td colSpan={6} style={{ color: "var(--admin-text-muted)" }}>
                  No redirects yet.
                </td>
              </tr>
            )}
            {initialRedirects.map((row) =>
              editingId === row.id ? (
                <tr key={row.id}>
                  <td colSpan={6}>
                    <RedirectForm
                      initial={{ source: row.source, target: row.target, statusCode: row.statusCode, enabled: row.enabled }}
                      onSubmit={(input) => update(row.id, input)}
                      onCancel={() => setEditingId(null)}
                      submitLabel="Save"
                      isPending={isPending}
                    />
                  </td>
                </tr>
              ) : (
                <tr key={row.id}>
                  <td>
                    <code>{row.source}</code>
                  </td>
                  <td style={{ color: "var(--admin-text-muted)" }}>→</td>
                  <td>
                    <code>{row.target}</code>
                  </td>
                  <td>{row.statusCode}</td>
                  <td>{row.enabled ? "Yes" : "No"}</td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <button type="button" className="admin-link-btn" onClick={() => setEditingId(row.id)}>
                      Edit
                    </button>{" "}
                    <button type="button" className="admin-link-btn danger" disabled={isPending} onClick={() => remove(row)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>

      {adding ? (
        <div className="admin-card">
          <RedirectForm
            initial={emptyForm()}
            onSubmit={create}
            onCancel={() => setAdding(false)}
            submitLabel="Add redirect"
            isPending={isPending}
          />
        </div>
      ) : (
        <button className="admin-btn" style={{ width: "auto", padding: "10px 20px" }} onClick={() => setAdding(true)}>
          + Add redirect
        </button>
      )}
    </div>
  );
}
