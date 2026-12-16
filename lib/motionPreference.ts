/**
 * The visitor's "pause motion" choice: one flag shared by the two 3-D scenes
 * and the pause buttons, remembered across pages in localStorage.
 *
 * Motion that starts on its own and runs past five seconds needs a way to
 * stop it (WCAG 2.2.2), separate from the OS-level reduced-motion setting.
 * Plain module state so the three.js loops can read it without React.
 */

const STORAGE_KEY = "motion-paused";

const listeners = new Set<() => void>();
let paused = false;
let loaded = false;

/** Read the stored choice once, on first use in the browser. */
function load(): void {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    paused = window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    // Storage blocked (private mode, strict settings): the choice lasts for this page only.
  }
}

/** Whether the visitor has paused motion. */
export function isMotionPaused(): boolean {
  load();
  return paused;
}

/** Pause or resume motion everywhere, and remember it. */
export function setMotionPaused(next: boolean): void {
  load();
  if (next === paused) return;
  paused = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
  } catch {
    // See load(): without storage the choice still applies until the page unloads.
  }
  listeners.forEach((listener) => listener());
}

/** Run `listener` whenever the choice changes. Returns the unsubscribe function. */
export function subscribeMotionPaused(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
