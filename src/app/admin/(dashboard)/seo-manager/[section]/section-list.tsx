"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { EntitySeoStatus } from "@/lib/entity-seo";
import type { BulkSeoAction } from "@/lib/entity-seo";
import { bulkUpdateEntitySeoAction } from "./actions";

export function SectionList({
  adminSlug,
  label,
  rows,
}: {
  adminSlug: string;
  label: string;
  rows: EntitySeoStatus[];
}) {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const allSelected = rows.length > 0 && selected.size === rows.length;

  function toggleAll() {
    setSelected(allSelected ? new Set() : new Set(rows.map((r) => r.id)));
  }

  function toggleOne(id: string) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  }

  function runBulk(action: BulkSeoAction, confirmText?: string) {
    if (confirmText && !window.confirm(confirmText)) return;
    setMessage(null);
    startTransition(async () => {
      const result = await bulkUpdateEntitySeoAction(adminSlug, [...selected], action);
      if (result.ok) {
        setSelected(new Set());
        router.refresh();
      } else {
        setMessage({ kind: "error", text: result.error });
      }
    });
  }

  return (
    <div>
      {message && <div className="admin-error">{message.text}</div>}

      {selected.size > 0 && (
        <div
          className="admin-card"
          style={{ marginBottom: 12, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}
        >
          <span style={{ fontSize: 13, marginRight: 4 }}>
            {selected.size} selected
          </span>
          <button
            type="button"
            className="admin-link-btn"
            disabled={isPending}
            onClick={() => runBulk({ action: "setRobotsFlag", token: "noindex", value: false })}
          >
            Set Index
          </button>
          <button
            type="button"
            className="admin-link-btn"
            disabled={isPending}
            onClick={() => runBulk({ action: "setRobotsFlag", token: "noindex", value: true })}
          >
            Set Noindex
          </button>
          <button
            type="button"
            className="admin-link-btn"
            disabled={isPending}
            onClick={() => runBulk({ action: "setRobotsFlag", token: "nofollow", value: false })}
          >
            Set Follow
          </button>
          <button
            type="button"
            className="admin-link-btn"
            disabled={isPending}
            onClick={() => runBulk({ action: "setRobotsFlag", token: "nofollow", value: true })}
          >
            Set Nofollow
          </button>
          <button
            type="button"
            className="admin-link-btn"
            disabled={isPending}
            onClick={() => runBulk({ action: "setSitemapEnabled", value: true })}
          >
            Add to sitemap
          </button>
          <button
            type="button"
            className="admin-link-btn"
            disabled={isPending}
            onClick={() => runBulk({ action: "setSitemapEnabled", value: false })}
          >
            Remove from sitemap
          </button>
          <button
            type="button"
            className="admin-link-btn danger"
            disabled={isPending}
            onClick={() =>
              runBulk(
                { action: "removeOverride" },
                `Remove the SEO override on ${selected.size} page${selected.size === 1 ? "" : "s"}? Each will fall back to its template/content-derived SEO.`,
              )
            }
          >
            Remove SEO override
          </button>
        </div>
      )}

      <div className="admin-card" style={{ padding: 0, overflowX: "auto" }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: 28 }}>
                <input type="checkbox" checked={allSelected} onChange={toggleAll} aria-label={`Select all ${label}`} />
              </th>
              <th>Page</th>
              <th>URL</th>
              <th>SEO override</th>
              <th>Sitemap</th>
              <th>Robots</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <input type="checkbox" checked={selected.has(row.id)} onChange={() => toggleOne(row.id)} />
                </td>
                <td>
                  <Link href={`/admin/seo-manager/${adminSlug}/${row.id}`} style={{ color: "var(--admin-accent)" }}>
                    {row.title.en}
                  </Link>
                </td>
                <td style={{ color: "var(--admin-text-muted)" }}>{row.logicalPath}</td>
                <td>{row.hasOverride ? "Custom" : "Default"}</td>
                <td>{row.sitemapEnabled ? "Included" : "Excluded"}</td>
                <td>
                  {row.noindex ? <span style={{ color: "#ff8a00", fontWeight: 600 }}>noindex</span> : "index"}
                </td>
                <td style={{ color: row.score < 70 ? "#c0392b" : row.score < 90 ? "#ff8a00" : undefined, fontWeight: 600 }}>
                  {row.score}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
