"use client";

import { useEffect, type RefObject } from "react";

/**
 * Keyboard focus for a sheet or popup that opens over the page.
 *
 * While `open`, focus moves into the container, Tab and Shift+Tab cycle inside
 * it, and on close focus goes back to the control that opened it. Without
 * this a keyboard user keeps tabbing through the page hidden behind the sheet.
 * Closing on Escape stays with each component.
 */

/** Everything a keyboard can land on, minus anything pulled from the tab order. */
const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]",
]
  .map((selector) => `${selector}:not([tabindex="-1"])`)
  .join(", ");

export function useModalFocus(open: boolean, containerRef: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    if (!open) return;
    const container = containerRef.current;
    if (!container) return;

    const opener = document.activeElement as HTMLElement | null;
    // Rendered elements only: `display: none` controls have no client rects.
    const focusables = () =>
      Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.getClientRects().length > 0,
      );

    // One frame later, so the container has dropped `inert` / `visibility: hidden`.
    const frame = requestAnimationFrame(() => focusables()[0]?.focus());

    function onKeyDown(e: KeyboardEvent): void {
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !container!.contains(active);
      if (e.shiftKey ? active === first || outside : active === last || outside) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      // Hand focus back only if it was left stranded. A click elsewhere that
      // closed the popup has already put focus where the visitor wants it.
      const active = document.activeElement;
      const stranded = !active || active === document.body || container.contains(active);
      if (stranded && opener?.isConnected) opener.focus();
    };
  }, [open, containerRef]);
}
