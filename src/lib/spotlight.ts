import type { PointerEvent } from "react";

/**
 * Handler para la utilidad CSS `spotlight`: escribe la posición del cursor
 * como variables CSS directamente en el elemento (sin estado de React).
 */
export function spotlightMove(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}
