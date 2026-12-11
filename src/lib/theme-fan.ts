/**
 * Where a keyboard stands in the themes fan (ThemeFan.astro), given how many
 * places it is from the middle. One function, used for the page as it is
 * built and by the script that turns the fan, so the first frame the browser
 * paints is exactly the frame the script would have drawn.
 *
 * The middle keyboard is full size. Each one further out is smaller, darker,
 * behind its inner neighbour and closer to it than the last was, which is what
 * makes it a fan and not a row. Three show on either side; the fourth is on
 * its way in or out, and anything beyond that is not on the page at all, so
 * its picture is not fetched until it comes near.
 */

/** Places either side of the middle that are fully there. */
export const SHOWN = 3;
/** How far the first neighbour stands from the middle, in keyboard widths. */
export const STEP = 0.635;

export interface Standing {
  /** Offset of its centre from the fan's, in keyboard widths. */
  x: number;
  scale: number;
  brightness: number;
  opacity: number;
  z: number;
  /** Whether it is on the page at all. */
  present: boolean;
}

export function stand(places: number): Standing {
  const far = Math.abs(places);
  const reach = Math.min(far, 4.5);
  return {
    x: Math.sign(places) * (0.7 * reach - 0.065 * reach * reach),
    scale: Math.max(0.46, 1 - 0.17 * far + 0.01 * far * far),
    brightness: Math.max(0.62, 1 - 0.1 * far),
    opacity: Math.min(1, Math.max(0, (SHOWN + 0.75 - far) / 0.75)),
    z: 100 - Math.round(far * 10),
    present: far < SHOWN + 1.6,
  };
}

/** The same, as the inline style of the keyboard. */
export function standingStyle(places: number): string {
  const s = stand(places);
  if (!s.present) return 'display:none';
  return [
    `translate:${(s.x * 100 - 50).toFixed(2)}% 0`,
    `scale:${s.scale.toFixed(4)}`,
    `z-index:${s.z}`,
    `opacity:${s.opacity.toFixed(3)}`,
    `filter:brightness(${s.brightness.toFixed(3)})`,
  ].join(';');
}

/** Place `index` of `count`, seen from `turn`: the shortest way round. */
export function placesFrom(index: number, turn: number, count: number): number {
  const places = (((index - turn) % count) + count) % count;
  return places > count / 2 ? places - count : places;
}
