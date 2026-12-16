/**
 * Colour arithmetic for contrast work: WCAG luminance and contrast ratio, and
 * the two blends the stylesheet uses (a black layer over a colour, and a
 * gradient between two colours). All colours are `#RRGGBB` strings.
 */

/** `#RRGGBB` to its three 0-255 channels. */
export function channels(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Three 0-255 channels back to `#rrggbb`. */
function toHex(rgb: number[]): string {
  return `#${rgb.map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`;
}

/** WCAG relative luminance of a colour (0 black to 1 white). */
function luminance(hex: string): number {
  const [r, g, b] = channels(hex).map((value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two colours (1 to 21). */
export function contrastRatio(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

/** The colour scaled toward black by `factor` (1 = unchanged). A black layer at alpha `a` is a factor of `1 - a`. */
export function darken(hex: string, factor: number): string {
  return toHex(channels(hex).map((c) => c * factor));
}

/**
 * A colour `t` of the way from `from` to `to`, channel by channel. This is how
 * a CSS gradient blends, and also `to` laid over `from` at alpha `t`.
 */
export function mix(from: string, to: string, t: number): string {
  const [a, b] = [channels(from), channels(to)];
  return toHex(a.map((c, i) => c + (b[i] - c) * t));
}
