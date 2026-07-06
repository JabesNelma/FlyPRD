"use client";

import * as React from "react";

/**
 * Auto-resize a textarea to fit its content.
 * Returns a ref to attach to the textarea.
 */
export function useAutosizeTextarea(maxHeight = 240) {
  const ref = React.useRef<HTMLTextAreaElement | null>(null);

  const resize = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    const next = Math.min(el.scrollHeight, maxHeight);
    el.style.height = `${next}px`;
    el.style.overflowY = el.scrollHeight > maxHeight ? "auto" : "hidden";
  }, [maxHeight]);

  React.useEffect(() => {
    resize();
  }, [resize]);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.addEventListener("input", resize);
    return () => el.removeEventListener("input", resize);
  }, [resize]);

  return { ref, resize };
}
