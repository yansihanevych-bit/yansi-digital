"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import type { CSSProperties, HTMLAttributes } from "react";
import { useRouter } from "next/navigation";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  BLOCK_TYPES,
  BLOCK_TYPE_LABELS,
  emptyBlockData,
  type Block,
  type BlockType,
} from "@/lib/blocks/schema";
import type { PageSeo } from "@/lib/seo/schema";
import {
  saveDraftAction,
  autosaveDraftAction,
  publishAction,
  restoreVersionAction,
  resyncHomeDefaultsAction,
} from "../actions";
import { HeroFields, CtaFields, FaqFields, TestimonialsFields, ServicesTabsFields } from "./block-fields";
import { SeoFields } from "@/components/admin/seo-fields";

type VersionRow = {
  id: string;
  label: string | null;
  createdAt: Date;
  createdBy: { name: string | null; username: string } | null;
};

// The bridge posts this shape from inside the live-preview iframe — see
// src/components/admin/block-click-bridge.tsx. Kept here rather than a
// shared module since it's a tiny, one-directional wire format specific to
// this pairing (bridge component <-> this editor).
type BuilderClickMessage = {
  source: "yansi-builder";
  blockId?: string;
  blockType?: string;
};

function isBuilderClickMessage(data: unknown): data is BuilderClickMessage {
  return typeof data === "object" && data !== null && (data as { source?: unknown }).source === "yansi-builder";
}

function withOrder(blocks: Block[]): Block[] {
  return blocks.map((b, i) => ({ ...b, order: i }));
}

function newBlock(type: BlockType, order: number): Block {
  const base = { id: crypto.randomUUID(), order, visible: true };
  // emptyBlockData(type) is typed as the union of all 4 data shapes; each
  // branch below narrows `type` first so the object it builds always
  // matches that one block's own data type.
  switch (type) {
    case "hero":
      return { ...base, type: "hero", data: emptyBlockData("hero") };
    case "cta":
      return { ...base, type: "cta", data: emptyBlockData("cta") };
    case "faq":
      return { ...base, type: "faq", data: emptyBlockData("faq") };
    case "testimonials":
      return { ...base, type: "testimonials", data: emptyBlockData("testimonials") };
    case "servicesTabs":
      return { ...base, type: "servicesTabs", data: emptyBlockData("servicesTabs") };
  }
}

// Thin wrapper around useSortable so the hook is always called the same
// number of times per render (once per block, only when the page is a
// non-home page — see the DndContext/SortableContext usage below) without
// duplicating the drag-wiring logic into the block-card renderer itself.
// Render-prop shape keeps renderBlockCard() the single source of truth for
// a block card's actual markup, whether or not it's draggable.
function SortableBlockCard({
  block,
  children,
}: {
  block: Block;
  children: (
    dragHandleProps: HTMLAttributes<HTMLButtonElement>,
    setNodeRef: (el: HTMLElement | null) => void,
    style: CSSProperties,
  ) => React.ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: block.id });
  const style: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 1 : undefined,
    position: isDragging ? "relative" : undefined,
  };
  return <>{children({ ...attributes, ...listeners } as HTMLAttributes<HTMLButtonElement>, setNodeRef, style)}</>;
}

export function PageEditor({
  pageId,
  slug,
  status,
  initialBlocks,
  initialSeo,
  versions,
  canEdit,
  canPublish,
  previewHrefs,
}: {
  pageId: string;
  slug: string;
  status: string;
  initialBlocks: Block[];
  initialSeo: PageSeo;
  versions: VersionRow[];
  canEdit: boolean;
  canPublish: boolean;
  previewHrefs: { en: string; uk: string };
}) {
  const router = useRouter();
  const [blocks, setBlocks] = useState<Block[]>(initialBlocks);
  const [seo, setSeo] = useState<PageSeo>(initialSeo);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  // Visual page builder: live-preview canvas state. `previewNonce` is a
  // cache-busting query param bumped after every successful autosave so
  // the iframe actually reloads and shows the fresh draft — changing the
  // src to the exact same URL would otherwise not reload anything.
  const [previewLocale, setPreviewLocale] = useState<"en" | "uk">("en");
  const [previewWidth, setPreviewWidth] = useState<"desktop" | "mobile">("desktop");
  const [previewNonce, setPreviewNonce] = useState(0);
  const [autosaveStatus, setAutosaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const hasMounted = useRef(false);
  const autosaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  // Autosave: debounced ~1.2s after the last edit to blocks/seo, so the
  // preview iframe stays fresh while someone is actively working, without
  // writing to the DB on every keystroke. Skips the very first run (the
  // initial mount, where blocks/seo just came from props — nothing has
  // changed yet) and does nothing for a read-only session. Deliberately
  // silent on success/failure beyond the small status label near the
  // preview toolbar — see autosaveDraftAction's own comment for why this
  // never touches the Audit Log or the manual-save `message` banner.
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    if (!canEdit) return;

    if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    // "Saving…" is set once the debounced request actually fires, not at
    // the top of this effect — a synchronous setState right here would
    // just be describing the debounce wait itself, not a real save, and
    // trips react-hooks/set-state-in-effect (setState belongs in a
    // callback reacting to something, not unconditionally in the effect
    // body every time blocks/seo change).
    autosaveTimer.current = setTimeout(() => {
      setAutosaveStatus("saving");
      autosaveDraftAction(pageId, blocks, seo).then((result) => {
        setAutosaveStatus(result.ok ? "saved" : "error");
        if (result.ok) setPreviewNonce((n) => n + 1);
      });
    }, 1200);

    return () => {
      if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fires on content changes only, not on pageId/canEdit toggling mid-session
  }, [blocks, seo]);

  // Click-to-select bridge: BlockClickBridge (rendered inside the iframe's
  // own page, only in draft mode) posts {source, blockId?, blockType?}
  // whenever the visitor clicks a rendered block. Matched by id first
  // (the generic CMS-page renderer always has one); the homepage renderer
  // only tags elements by *type* (see resolve-home-blocks.ts — at most one
  // visible block per type there), so blockType is the fallback, matching
  // the first block of that type the same way the homepage itself picks it.
  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin) return;
      if (!isBuilderClickMessage(event.data)) return;
      const { blockId, blockType } = event.data;
      const match = (blockId && blocks.find((b) => b.id === blockId)) || (blockType && blocks.find((b) => b.type === blockType));
      if (!match) return;
      setExpanded((prev) => ({ ...prev, [match.id]: true }));
      // Scroll after letting the just-expanded card actually render — a
      // plain setState-driven effect for this would need its own
      // "consume and clear" state just to run once, which is what trips
      // react-hooks/set-state-in-effect; a one-shot timeout reacting to
      // this specific click does the same job without extra state.
      setTimeout(() => {
        document.querySelector(`[data-block-card-id="${match.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 50);
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [blocks]);

  function updateBlock(id: string, next: Block) {
    setBlocks((prev) => prev.map((b) => (b.id === id ? next : b)));
  }

  function addBlock(type: BlockType) {
    setBlocks((prev) => withOrder([...prev, newBlock(type, prev.length)]));
  }

  function removeBlock(id: string) {
    if (!window.confirm("Remove this block from the draft? This can't be undone unless you have a saved version to restore.")) {
      return;
    }
    setBlocks((prev) => withOrder(prev.filter((b) => b.id !== id)));
  }

  function duplicateBlock(id: string) {
    setBlocks((prev) => {
      const idx = prev.findIndex((b) => b.id === id);
      if (idx === -1) return prev;
      const copy: Block = { ...prev[idx], id: crypto.randomUUID() };
      const next = [...prev];
      next.splice(idx + 1, 0, copy);
      return withOrder(next);
    });
  }

  function moveBlock(id: string, dir: -1 | 1) {
    setBlocks((prev) => {
      const idx = prev.findIndex((b) => b.id === id);
      const target = idx + dir;
      if (idx === -1 || target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[idx], next[target]] = [next[target], next[idx]];
      return withOrder(next);
    });
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setBlocks((prev) => {
      const oldIndex = prev.findIndex((b) => b.id === active.id);
      const newIndex = prev.findIndex((b) => b.id === over.id);
      if (oldIndex === -1 || newIndex === -1) return prev;
      return withOrder(arrayMove(prev, oldIndex, newIndex));
    });
  }

  function toggleVisible(id: string) {
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, visible: !b.visible } : b)));
  }

  function toggleExpanded(id: string) {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function saveDraft(onDone?: () => void) {
    setMessage(null);
    startTransition(async () => {
      const result = await saveDraftAction(pageId, blocks, seo);
      if (result.ok) {
        setMessage({ kind: "ok", text: "Draft saved." });
        router.refresh();
        onDone?.();
      } else {
        setMessage({ kind: "error", text: result.error });
      }
    });
  }

  function publish() {
    if (!window.confirm("Publish this draft? It will immediately go live on the public site.")) return;
    setMessage(null);
    startTransition(async () => {
      // Publish always publishes whatever is currently saved as the
      // draft — save first so "Publish" can never ship unsaved edits
      // sitting only in this browser tab. Only when this session can
      // actually edit, though: a publish_pages-only role (no edit_pages)
      // has the Publish button but its content fields are disabled, so
      // there's never anything unsaved to flush — calling saveDraftAction
      // anyway used to fail with a permissions error for that role and
      // silently block it from ever publishing, even a completely
      // untouched draft.
      if (canEdit) {
        const saveResult = await saveDraftAction(pageId, blocks, seo);
        if (!saveResult.ok) {
          setMessage({ kind: "error", text: saveResult.error });
          return;
        }
      }
      const result = await publishAction(pageId);
      if (result.ok) {
        setMessage({ kind: "ok", text: "Published." });
        router.refresh();
      } else {
        setMessage({ kind: "error", text: result.error });
      }
    });
  }

  function restore(versionId: string) {
    if (!window.confirm("Restore this version into the draft? Your current unsaved edits will be discarded.")) return;
    setMessage(null);
    startTransition(async () => {
      const result = await restoreVersionAction(pageId, versionId);
      if (result.ok) {
        // Apply the restored content directly rather than waiting on
        // router.refresh() — this component's blocks/seo state was seeded
        // from props once, on mount, so a refreshed server render alone
        // never reaches it (see restoreVersionAction's own comment).
        setBlocks(result.blocks);
        setSeo(result.seo);
        setExpanded({});
        setMessage({ kind: "ok", text: "Version restored to draft." });
        router.refresh();
      } else {
        setMessage({ kind: "error", text: result.error });
      }
    });
  }

  function resyncHomeDefaults() {
    if (
      !window.confirm(
        "Pull the current wording from the site's content source into this draft? This replaces every field below with the site's current defaults — your unsaved edits will be discarded. Nothing goes live until you click Publish afterwards.",
      )
    ) {
      return;
    }
    setMessage(null);
    startTransition(async () => {
      const result = await resyncHomeDefaultsAction(pageId);
      if (result.ok) {
        setBlocks(result.blocks);
        setSeo(result.seo);
        setExpanded({});
        setMessage({ kind: "ok", text: "Draft updated from current site defaults — review below, then Publish when ready." });
        router.refresh();
      } else {
        setMessage({ kind: "error", text: result.error });
      }
    });
  }

  function renderBlockCard(
    block: Block,
    i: number,
    dnd?: { dragHandleProps: HTMLAttributes<HTMLButtonElement>; setNodeRef: (el: HTMLElement | null) => void; style: CSSProperties },
  ) {
    return (
      <div
        className="admin-card admin-block-card"
        key={block.id}
        data-block-card-id={block.id}
        ref={dnd?.setNodeRef}
        style={{ marginBottom: 12, opacity: block.visible ? 1 : 0.55, ...dnd?.style }}
      >
        <div className="admin-block-head" onClick={() => toggleExpanded(block.id)}>
          <span className="admin-block-title" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {dnd && (
              <button
                type="button"
                className="admin-drag-handle"
                {...dnd.dragHandleProps}
                onClick={(e) => e.stopPropagation()}
                aria-label="Drag to reorder"
                title="Drag to reorder"
              >
                ⠿
              </button>
            )}
            {i + 1}. {BLOCK_TYPE_LABELS[block.type]}
            {!block.visible && <em style={{ marginLeft: 8, color: "var(--admin-text-muted)" }}>(hidden)</em>}
          </span>
          <span className="admin-block-toggle">{expanded[block.id] ? "▲" : "▼"}</span>
        </div>

        {canEdit && (
          <div className="admin-block-toolbar" onClick={(e) => e.stopPropagation()}>
            {slug !== "/" && (
              <>
                <button type="button" className="admin-link-btn" disabled={i === 0} onClick={() => moveBlock(block.id, -1)}>
                  ↑ Move up
                </button>
                <button
                  type="button"
                  className="admin-link-btn"
                  disabled={i === blocks.length - 1}
                  onClick={() => moveBlock(block.id, 1)}
                >
                  ↓ Move down
                </button>
              </>
            )}
            <button type="button" className="admin-link-btn" onClick={() => duplicateBlock(block.id)}>
              Duplicate
            </button>
            <button type="button" className="admin-link-btn" onClick={() => toggleVisible(block.id)}>
              {block.visible ? "Hide" : "Show"}
            </button>
            <button type="button" className="admin-link-btn danger" onClick={() => removeBlock(block.id)}>
              Delete
            </button>
          </div>
        )}

        {expanded[block.id] && (
          <fieldset disabled={!canEdit} className="admin-block-body">
            {block.type === "hero" && (
              <HeroFields data={block.data} onChange={(data) => updateBlock(block.id, { ...block, data })} />
            )}
            {block.type === "cta" && (
              <CtaFields data={block.data} onChange={(data) => updateBlock(block.id, { ...block, data })} />
            )}
            {block.type === "faq" && (
              <FaqFields data={block.data} onChange={(data) => updateBlock(block.id, { ...block, data })} />
            )}
            {block.type === "testimonials" && (
              <TestimonialsFields
                data={block.data}
                onChange={(data) => updateBlock(block.id, { ...block, data })}
              />
            )}
            {block.type === "servicesTabs" && (
              <ServicesTabsFields
                data={block.data}
                onChange={(data) => updateBlock(block.id, { ...block, data })}
              />
            )}
          </fieldset>
        )}
      </div>
    );
  }

  const iframeSrc = `${previewHrefs[previewLocale]}&_r=${previewNonce}`;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0 }}>{slug}</h1>
          <div style={{ color: "var(--admin-text-muted)", fontSize: 13, marginTop: 4 }}>
            Status: <strong>{status}</strong>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <a href={previewHrefs.en} target="_blank" rel="noopener noreferrer" className="admin-signout-btn">
            Preview EN
          </a>
          <a href={previewHrefs.uk} target="_blank" rel="noopener noreferrer" className="admin-signout-btn">
            Preview UK
          </a>
          {canEdit && slug === "/" && (
            <button
              className="admin-signout-btn"
              disabled={isPending}
              onClick={resyncHomeDefaults}
              title="Pull the current wording from the site's content source into this draft"
            >
              Reset to site defaults
            </button>
          )}
          {canEdit && (
            <button className="admin-btn" style={{ width: "auto", padding: "8px 16px" }} disabled={isPending} onClick={() => saveDraft()}>
              {isPending ? "Saving…" : "Save draft"}
            </button>
          )}
          {canPublish && (
            <button
              className="admin-btn"
              style={{ width: "auto", padding: "8px 16px", background: "var(--admin-danger)" }}
              disabled={isPending}
              onClick={publish}
            >
              Publish
            </button>
          )}
        </div>
      </div>

      {message && (
        <div className={message.kind === "error" ? "admin-error" : "admin-notice"}>{message.text}</div>
      )}

      {!canEdit && (
        <div className="admin-notice" style={{ marginBottom: 16 }}>
          You have read-only access to this page&apos;s content.
        </div>
      )}

      {slug !== "/" && (
        <div className="admin-notice" style={{ marginBottom: 16 }}>
          The blocks below render live only if <strong>{slug}</strong> isn&apos;t already one of the
          site&apos;s existing built-in pages — otherwise that page keeps its own design and only the
          SEO tab at the bottom has any effect here. For a brand-new URL, publishing this page makes
          it appear on the live site immediately, built from these blocks.
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(380px, 1fr) minmax(360px, 640px) 260px",
          gap: 20,
          alignItems: "start",
        }}
      >
        <div>
          {canEdit && (
            <div className="admin-card" style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--admin-text-muted)", marginBottom: 10 }}>
                Add a block
              </div>
              <div className="admin-addblock-grid">
                {BLOCK_TYPES.map((t) => (
                  <button key={t} type="button" className="admin-addblock-card" onClick={() => addBlock(t)}>
                    + {BLOCK_TYPE_LABELS[t]}
                  </button>
                ))}
              </div>
            </div>
          )}

          {blocks.length === 0 && (
            <div className="admin-card">
              <p style={{ margin: 0, color: "var(--admin-text-muted)" }}>
                No blocks yet. Add one above to start building this page.
              </p>
            </div>
          )}

          {slug === "/" && blocks.length > 0 && (
            <div className="admin-notice">
              Block order on the homepage is fixed by its own design — each section always renders
              in its own fixed place on the page, so drag-and-drop and Move up/down don&apos;t apply
              here. Use Hide/Show and Delete below to control which sections appear.
            </div>
          )}

          {slug === "/" ? (
            blocks.map((block, i) => renderBlockCard(block, i))
          ) : (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
                {blocks.map((block, i) => (
                  <SortableBlockCard key={block.id} block={block}>
                    {(dragHandleProps, setNodeRef, style) =>
                      renderBlockCard(block, i, { dragHandleProps, setNodeRef, style })
                    }
                  </SortableBlockCard>
                ))}
              </SortableContext>
            </DndContext>
          )}

          <fieldset disabled={!canEdit} style={{ border: "none", padding: 0, margin: 0 }}>
            <SeoFields
              seo={seo}
              onChange={setSeo}
              previewUrl={`https://yan-si.io${slug === "/" ? "" : slug}`}
            />
          </fieldset>
        </div>

        <div
          className="admin-card"
          style={{
            position: "sticky",
            top: 20,
            padding: 0,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            height: "calc(100vh - 160px)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px 14px",
              borderBottom: "1px solid var(--admin-border)",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", gap: 12 }}>
              <div className="admin-toggle-group">
                <button
                  type="button"
                  className={`admin-toggle-btn${previewLocale === "en" ? " active" : ""}`}
                  onClick={() => setPreviewLocale("en")}
                >
                  EN
                </button>
                <button
                  type="button"
                  className={`admin-toggle-btn${previewLocale === "uk" ? " active" : ""}`}
                  onClick={() => setPreviewLocale("uk")}
                >
                  UK
                </button>
              </div>
              <div className="admin-toggle-group">
                <button
                  type="button"
                  className={`admin-toggle-btn${previewWidth === "desktop" ? " active" : ""}`}
                  onClick={() => setPreviewWidth("desktop")}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  className={`admin-toggle-btn${previewWidth === "mobile" ? " active" : ""}`}
                  onClick={() => setPreviewWidth("mobile")}
                >
                  Mobile
                </button>
              </div>
            </div>
            <span style={{ fontSize: 11, color: "var(--admin-text-muted)" }}>
              {autosaveStatus === "saving" && "Saving…"}
              {autosaveStatus === "saved" && "Synced"}
              {autosaveStatus === "error" && "Autosave failed"}
            </span>
          </div>
          <div style={{ flex: 1, overflow: "auto", background: "#2a2118", display: "flex", justifyContent: "center" }}>
            <iframe
              title="Live preview"
              src={iframeSrc}
              style={{
                width: previewWidth === "mobile" ? 390 : "100%",
                height: "100%",
                border: "none",
                background: "#fff",
              }}
            />
          </div>
        </div>

        <div className="admin-card">
          <h3 style={{ marginTop: 0 }}>Version history</h3>
          {versions.length === 0 ? (
            <p style={{ color: "var(--admin-text-muted)", fontSize: 13, margin: 0 }}>
              No published versions yet — a snapshot is saved every time this page is published.
            </p>
          ) : (
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {versions.map((v) => (
                <li key={v.id} style={{ borderBottom: "1px solid var(--admin-border)", paddingBottom: 10 }}>
                  <div style={{ fontSize: 13 }}>{v.label ?? "Snapshot"}</div>
                  <div style={{ fontSize: 12, color: "var(--admin-text-muted)" }}>
                    {new Date(v.createdAt).toLocaleString()}
                    {v.createdBy && <> · {v.createdBy.name ?? v.createdBy.username}</>}
                  </div>
                  {canEdit && (
                    <button type="button" className="admin-link-btn" onClick={() => restore(v.id)}>
                      Restore to draft
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
