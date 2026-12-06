export interface FaqItem {
  q: string;
  a: string;
}

// Shared FAQ accordion markup used on the homepage and (per Task 8/9) any
// other page that needs a Q&A list. Native <details>/<summary> — no JS
// needed for the open/close behavior, matching the original site's
// (CSS-only) accordion but without the original's global scroll-jump bug.
export function FaqAccordion({ items, firstOpen = true }: { items: FaqItem[]; firstOpen?: boolean }) {
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <details key={item.q} open={firstOpen && i === 0}>
          <summary>
            <span>{item.q}</span> <span className="plus">+</span>
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
