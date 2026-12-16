import { channels, contrastRatio, mix } from "./colorMath";
import type { Swatch } from "./looks";

/**
 * Text colours for the page when a Look-picker swatch is its background.
 *
 * The stylesheet's inks are tuned for the default off-white and for the `ink`
 * swatch: one full-strength ink and two muted ones at about 64%. On the
 * mid-tone swatches (teal, orange, gold, grey) the muted inks fall under
 * WCAG's 4.5:1 for body text, so each ink is strengthened just enough for the
 * chosen background. On the default background nothing changes.
 */

/** WCAG AA floor for body text, plus a little room for rendering differences. */
const TEXT_RATIO = 4.6;

/** On dark backgrounds, raised surfaces (the Look panel) are the page colour lifted this far toward white. */
const DARK_SURFACE_LIFT = 0.06;

/** The stylesheet's ink on light and dark backgrounds, and the strengths of `--ink-2` and `--ink-3`. */
const THEME = {
  light: { ink: "#0A0E14", fallback: "#000000", muted: [0.64, 0.62] },
  dark: { ink: "#F4F2EC", fallback: "#FFFFFF", muted: [0.66, 0.62] },
};

/** `ink` over `bg` at `alpha`, raised in small steps until it reads at the text floor, as a CSS colour. */
function mutedInk(ink: string, bg: string, alpha: number): string {
  let strength = alpha;
  while (strength < 1 && contrastRatio(mix(bg, ink, strength), bg) < TEXT_RATIO) {
    strength = Math.min(1, strength + 0.02);
  }
  return `rgba(${channels(ink).join(", ")}, ${Number(strength.toFixed(2))})`;
}

export type PageInks = {
  /** Values for `--ink`, `--ink-2` and `--ink-3`. */
  ink: string;
  ink2: string;
  ink3: string;
  /** True where raised surfaces must stay the page colour for text to read on them. */
  flatSurfaces: boolean;
};

/** The text colours that read on `swatch` as the page background. */
export function pageInks(swatch: Swatch): PageInks {
  const theme = swatch.dark ? THEME.dark : THEME.light;
  const reads = (ink: string, on: string) => contrastRatio(ink, on) >= TEXT_RATIO;
  // The lightest surface this theme's text sits on. Light text loses contrast
  // on a lifted panel. Dark text gains it, so the page colour is its worst case.
  const raised = swatch.dark ? mix(swatch.hex, "#FFFFFF", DARK_SURFACE_LIFT) : swatch.hex;
  // The theme's ink, or pure white / black where that falls short.
  const ink = reads(theme.ink, raised) ? theme.ink : theme.fallback;
  // Where even that cannot read on a lifted surface (deep-teal), surfaces stay flat.
  const flatSurfaces = !reads(ink, raised);
  const surface = flatSurfaces ? swatch.hex : raised;
  const [ink2, ink3] = theme.muted.map((alpha) => mutedInk(ink, surface, alpha));
  return { ink, ink2, ink3, flatSurfaces };
}
