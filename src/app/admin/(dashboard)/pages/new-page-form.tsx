"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createPageAction, type CreatePageState } from "./actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button className="admin-btn" type="submit" disabled={pending} style={{ width: "auto", padding: "10px 18px" }}>
      {pending ? "Creating…" : "Create page"}
    </button>
  );
}

const initialState: CreatePageState = {};

/** create_pages is checked again server-side inside createPage() itself
 * (spec §23) — the caller only renders this form for users who already
 * have the permission, but that's a UX nicety, not the actual gate. */
export function NewPageForm() {
  const [state, formAction] = useActionState(createPageAction, initialState);

  return (
    <form action={formAction} className="admin-card" style={{ display: "flex", gap: 12, alignItems: "flex-end", flexWrap: "wrap" }}>
      {state.error && (
        <div className="admin-error" style={{ width: "100%", marginBottom: 0 }}>
          {state.error}
        </div>
      )}
      <div className="admin-field" style={{ margin: 0, flex: "1 1 200px" }}>
        <label htmlFor="new-page-slug">Slug</label>
        <input id="new-page-slug" name="slug" placeholder="/about" required />
      </div>
      <div className="admin-field" style={{ margin: 0, flex: "2 1 280px" }}>
        <label htmlFor="new-page-title">Title (internal, not shown on the site)</label>
        <input id="new-page-title" name="title" placeholder="About" required />
      </div>
      <SubmitButton />
    </form>
  );
}
