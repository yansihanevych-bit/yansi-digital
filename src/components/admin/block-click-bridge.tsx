"use client";

import { useEffect } from "react";

// Visual page builder: lets the admin page editor's live-preview iframe
// report which rendered block was clicked, so the editor can jump straight
// to that block's edit form instead of hunting for it in the sidebar list.
//
// Rendered only when this page is being served in Draft Mode (see the two
// call sites: src/app/[locale]/page.tsx and src/app/[locale]/[slug]/page.tsx,
// both already compute an `isPreview` flag) — a real visitor's browser
// never loads this component or does anything different because of the
// data-cms-block-id/data-cms-block-type attributes it looks for.
//
// Even within a draft-mode preview, this only does anything when actually
// embedded in an iframe (window.self !== window.top) — someone who just
// clicked the plain "Preview EN/UK" link and is browsing a normal new tab
// should see an ordinary preview, not hover outlines and click handling
// meant for the builder's canvas.
export function BlockClickBridge() {
  useEffect(() => {
    if (window.self === window.top) return;

    function handleClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>("[data-cms-block-id], [data-cms-block-type]");
      if (!el) return;
      window.parent.postMessage(
        {
          source: "yansi-builder",
          blockId: el.getAttribute("data-cms-block-id") ?? undefined,
          blockType: el.getAttribute("data-cms-block-type") ?? undefined,
        },
        window.location.origin,
      );
    }

    const style = document.createElement("style");
    style.textContent = `
      [data-cms-block-id], [data-cms-block-type] { cursor: pointer; }
      [data-cms-block-id]:hover, [data-cms-block-type]:hover {
        outline: 2px dashed #ff6a00;
        outline-offset: -2px;
      }
    `;
    document.head.appendChild(style);
    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
      style.remove();
    };
  }, []);

  return null;
}
