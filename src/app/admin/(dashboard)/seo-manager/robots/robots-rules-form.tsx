"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveRobotsRulesAction } from "./actions";

export function RobotsRulesForm({ initialDisallow }: { initialDisallow: string[] }) {
  const router = useRouter();
  const [rules, setRules] = useState<string[]>(initialDisallow);
  const [draft, setDraft] = useState("");
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  function addRule() {
    const value = draft.trim();
    setMessage(null);
    if (!value) return;
    if (!value.startsWith("/")) {
      setMessage({ kind: "error", text: 'A rule must start with "/" (e.g. /drafts/).' });
      return;
    }
    if (rules.includes(value)) {
      setMessage({ kind: "error", text: "That rule is already in the list." });
      return;
    }
    setRules([...rules, value]);
    setDraft("");
  }

  function removeRule(value: string) {
    setRules(rules.filter((r) => r !== value));
  }

  function save() {
    // A rule of exactly "/" blocks the entire site from every search
    // engine — this is the one mistake this screen can't recover from
    // automatically (Google can take weeks to re-crawl and un-drop
    // pages), so it gets its own explicit, named warning rather than
    // relying on the general "are you sure" pattern used elsewhere.
    if (rules.includes("/")) {
      const confirmed = window.confirm(
        'One of your rules is exactly "/" — this will block search engines from the ENTIRE site, not just one page. Are you sure you want to save this?',
      );
      if (!confirmed) return;
    }
    setMessage(null);
    startTransition(async () => {
      const result = await saveRobotsRulesAction(rules);
      if (result.ok) {
        setMessage({ kind: "ok", text: "Saved. /robots.txt is updated." });
        router.refresh();
      } else {
        setMessage({ kind: "error", text: result.error });
      }
    });
  }

  return (
    <div className="admin-card">
      {message && <div className={message.kind === "error" ? "admin-error" : "admin-notice"}>{message.text}</div>}

      {rules.length === 0 ? (
        <p style={{ color: "var(--admin-text-muted)", margin: "0 0 12px" }}>No blocked paths yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 16px" }}>
          {rules.map((rule) => (
            <li
              key={rule}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom: "1px solid var(--admin-border)",
              }}
            >
              <code>{rule}</code>
              <button type="button" className="admin-link-btn danger" onClick={() => removeRule(rule)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={draft}
          placeholder="/drafts/"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addRule();
            }
          }}
          style={{ flex: 1 }}
        />
        <button type="button" className="admin-link-btn" onClick={addRule}>
          Add
        </button>
      </div>

      <button className="admin-btn" style={{ width: "auto", padding: "10px 20px" }} disabled={isPending} onClick={save}>
        {isPending ? "Saving…" : "Save"}
      </button>
    </div>
  );
}
