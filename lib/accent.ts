import type { CSSProperties } from "react";
import { contrastRatio, darken, mix } from "./colorMath";
import type { Swatch } from "./looks";

/**
 * Text-safe forms of a project accent.
 *
 * The raw accent colours are picked for banners and rules, and several are too
 * light to read as text on the page background (chartreuse is 2.5:1). These
 * helpers return the accent itself when it already passes WCAG contrast, and a
 * darker step of the same hue when it doesn't.
 */

/** Page background the accents are read against (`--bg` in globals.css). */
const PAGE_BG = "#FAFAF7";

/** WCAG AA floor for body-size text. */
const TEXT_RATIO = 4.5;
/** WCAG AA floor for large display type (24px+, or 19px+ bold). */
const DISPLAY_RATIO = 3;
/** The banner's text colour on every accent. */
const BANNER_TEXT = "#FFFFFF";
/** Target for the banner's small text: the body-text floor plus a little room for rendering differences. */
const BANNER_TEXT_RATIO = TEXT_RATIO + 0.2;
/**
 * The lightest background the banner's text ever sits on, in the banner's own
 * terms: its first line starts at least this far along the accent-to-deep
 * diagonal, under at least this much of the top-to-bottom black ramp. Both
 * follow from the banner's padding in globals.css (the worst case is a
 * tablet-width banner), so measure the banners again if that padding changes.
 */
const BANNER_TEXT_SPOT = { towardDeep: 0.1, ramp: 0.085 };

/**
 * The accent as a text colour on the page background: the accent itself when
 * it meets `minRatio`, otherwise its `deep` companion, darkened in small steps
 * if even that falls short.
 */
export function accentText(accent: Swatch, minRatio: number): string {
  if (contrastRatio(accent.hex, PAGE_BG) >= minRatio) return accent.hex;
  let color = accent.deep;
  while (contrastRatio(color, PAGE_BG) < minRatio) color = darken(color, 0.94);
  return color;
}

/**
 * How much extra black to lay over an accent banner (0 to 1) so its small
 * white text meets the body-text floor where that text starts. Zero for the
 * accents that already pass, and no more than needed on the light ones, so
 * chartreuse and gold-leaf keep as much of their colour as the text allows.
 */
export function bannerScrim(accent: Swatch): number {
  const spot = mix(accent.hex, accent.deep, BANNER_TEXT_SPOT.towardDeep);
  const underRamp = 1 - BANNER_TEXT_SPOT.ramp;
  let alpha = 0;
  // A black layer at `alpha` over a colour scales each channel by (1 - alpha).
  while (contrastRatio(BANNER_TEXT, darken(spot, underRamp * (1 - alpha))) < BANNER_TEXT_RATIO) alpha += 0.01;
  return Number(alpha.toFixed(2));
}

/**
 * The CSS custom properties a project surface sets: `--accent` (rules, fills,
 * the banner), `--accent-ink` (body-size text) and `--accent-display` (large
 * numerals).
 */
export function accentVars(accent: Swatch): CSSProperties {
  return {
    "--accent": accent.hex,
    "--accent-ink": accentText(accent, TEXT_RATIO),
    "--accent-display": accentText(accent, DISPLAY_RATIO),
  } as CSSProperties;
}
