"use client";

// Field editors for the 4 CMS-managed block types (src/lib/blocks/schema.ts).
// Each *Fields component owns one block's `data` object and calls
// onChange with the next value — it's the block-editor.tsx list that owns
// the actual blocks[] array and persists changes into it.
//
// BilingualField/TextField themselves live in src/components/admin/fields —
// shared with the SEO settings screen (task #41), which needs the exact
// same generic bilingual/plain-text inputs.
import { BilingualField, TextField } from "@/components/admin/fields";
export { BilingualField, TextField };

// ---- hero -------------------------------------------------------------
import type { HeroBlock } from "@/lib/blocks/schema";

export function HeroFields({ data, onChange }: { data: HeroBlock["data"]; onChange: (d: HeroBlock["data"]) => void }) {
  return (
    <>
      <BilingualField label="Eyebrow" value={data.eyebrow} onChange={(v) => onChange({ ...data, eyebrow: v })} />
      <BilingualField
        label="Title — line 1"
        value={data.titleLine1}
        onChange={(v) => onChange({ ...data, titleLine1: v })}
      />
      <BilingualField
        label="Title — line 2"
        value={data.titleLine2}
        onChange={(v) => onChange({ ...data, titleLine2: v })}
      />
      <BilingualField label="Subtext" value={data.sub} onChange={(v) => onChange({ ...data, sub: v })} multiline />
      <div className="admin-field-grid-2">
        <BilingualField
          label="Primary CTA label"
          value={data.primaryCtaLabel}
          onChange={(v) => onChange({ ...data, primaryCtaLabel: v })}
        />
        <TextField
          label="Primary CTA link"
          value={data.primaryCtaHref}
          onChange={(v) => onChange({ ...data, primaryCtaHref: v })}
        />
      </div>
      <div className="admin-field-grid-2">
        <BilingualField
          label="Secondary CTA label"
          value={data.secondaryCtaLabel}
          onChange={(v) => onChange({ ...data, secondaryCtaLabel: v })}
        />
        <TextField
          label="Secondary CTA link"
          value={data.secondaryCtaHref}
          onChange={(v) => onChange({ ...data, secondaryCtaHref: v })}
        />
      </div>
    </>
  );
}

// ---- cta ----------------------------------------------------------------
import type { CtaBlock } from "@/lib/blocks/schema";

export function CtaFields({ data, onChange }: { data: CtaBlock["data"]; onChange: (d: CtaBlock["data"]) => void }) {
  return (
    <>
      <BilingualField label="Title" value={data.title} onChange={(v) => onChange({ ...data, title: v })} />
      <BilingualField label="Body" value={data.body} onChange={(v) => onChange({ ...data, body: v })} multiline />
      <BilingualField
        label="Primary button label"
        value={data.primaryLabel}
        onChange={(v) => onChange({ ...data, primaryLabel: v })}
      />
    </>
  );
}

// ---- faq ------------------------------------------------------------------
import type { FaqBlock } from "@/lib/blocks/schema";

export function FaqFields({ data, onChange }: { data: FaqBlock["data"]; onChange: (d: FaqBlock["data"]) => void }) {
  function updateItem(i: number, next: FaqBlock["data"]["items"][number]) {
    const items = [...data.items];
    items[i] = next;
    onChange({ ...data, items });
  }
  function addItem() {
    onChange({ ...data, items: [...data.items, { q: { en: "", uk: "" }, a: { en: "", uk: "" } }] });
  }
  function removeItem(i: number) {
    onChange({ ...data, items: data.items.filter((_, idx) => idx !== i) });
  }

  return (
    <>
      <BilingualField label="Eyebrow" value={data.eyebrow} onChange={(v) => onChange({ ...data, eyebrow: v })} />
      <BilingualField label="Title" value={data.title} onChange={(v) => onChange({ ...data, title: v })} />
      <div className="admin-subitems">
        {data.items.map((item, i) => (
          <div className="admin-subitem" key={i}>
            <div className="admin-subitem-head">
              <span>Question {i + 1}</span>
              <button type="button" className="admin-link-btn danger" onClick={() => removeItem(i)}>
                Remove
              </button>
            </div>
            <BilingualField label="Question" value={item.q} onChange={(v) => updateItem(i, { ...item, q: v })} />
            <BilingualField
              label="Answer"
              value={item.a}
              onChange={(v) => updateItem(i, { ...item, a: v })}
              multiline
            />
          </div>
        ))}
        <button type="button" className="admin-link-btn" onClick={addItem}>
          + Add question
        </button>
      </div>
    </>
  );
}

// ---- testimonials -----------------------------------------------------
import type { TestimonialsBlock } from "@/lib/blocks/schema";

export function TestimonialsFields({
  data,
  onChange,
}: {
  data: TestimonialsBlock["data"];
  onChange: (d: TestimonialsBlock["data"]) => void;
}) {
  function updateItem(i: number, next: TestimonialsBlock["data"]["items"][number]) {
    const items = [...data.items];
    items[i] = next;
    onChange({ ...data, items });
  }
  function addItem() {
    onChange({ ...data, items: [...data.items, { text: { en: "", uk: "" }, author: { en: "", uk: "" } }] });
  }
  function removeItem(i: number) {
    onChange({ ...data, items: data.items.filter((_, idx) => idx !== i) });
  }

  return (
    <>
      <BilingualField label="Eyebrow" value={data.eyebrow} onChange={(v) => onChange({ ...data, eyebrow: v })} />
      <BilingualField label="Title" value={data.title} onChange={(v) => onChange({ ...data, title: v })} />
      <BilingualField label="Subtext" value={data.sub} onChange={(v) => onChange({ ...data, sub: v })} multiline />
      <div className="admin-subitems">
        {data.items.map((item, i) => (
          <div className="admin-subitem" key={i}>
            <div className="admin-subitem-head">
              <span>Testimonial {i + 1}</span>
              <button type="button" className="admin-link-btn danger" onClick={() => removeItem(i)}>
                Remove
              </button>
            </div>
            <BilingualField
              label="Quote"
              value={item.text}
              onChange={(v) => updateItem(i, { ...item, text: v })}
              multiline
            />
            <BilingualField
              label="Author"
              value={item.author}
              onChange={(v) => updateItem(i, { ...item, author: v })}
            />
          </div>
        ))}
        <button type="button" className="admin-link-btn" onClick={addItem}>
          + Add testimonial
        </button>
      </div>
    </>
  );
}

// ---- servicesTabs -------------------------------------------------------
import type { ServicesTabsBlock } from "@/lib/blocks/schema";

export function ServicesTabsFields({
  data,
  onChange,
}: {
  data: ServicesTabsBlock["data"];
  onChange: (d: ServicesTabsBlock["data"]) => void;
}) {
  function updateItem(i: number, next: ServicesTabsBlock["data"]["items"][number]) {
    const items = [...data.items];
    items[i] = next;
    onChange({ ...data, items });
  }
  function addItem() {
    onChange({
      ...data,
      items: [...data.items, { label: { en: "", uk: "" }, body: { en: "", uk: "" }, href: "/services" }],
    });
  }
  function removeItem(i: number) {
    onChange({ ...data, items: data.items.filter((_, idx) => idx !== i) });
  }

  return (
    <>
      <BilingualField label="Row label" value={data.label} onChange={(v) => onChange({ ...data, label: v })} />
      <div className="admin-subitems">
        {data.items.map((item, i) => (
          <div className="admin-subitem" key={i}>
            <div className="admin-subitem-head">
              <span>Tab {i + 1}</span>
              <button type="button" className="admin-link-btn danger" onClick={() => removeItem(i)}>
                Remove
              </button>
            </div>
            <BilingualField label="Tab label" value={item.label} onChange={(v) => updateItem(i, { ...item, label: v })} />
            <BilingualField
              label="Tab text"
              value={item.body}
              onChange={(v) => updateItem(i, { ...item, body: v })}
              multiline
            />
            <TextField label={'"Learn more" link'} value={item.href} onChange={(v) => updateItem(i, { ...item, href: v })} />
          </div>
        ))}
        <button type="button" className="admin-link-btn" onClick={addItem}>
          + Add tab
        </button>
      </div>
    </>
  );
}
