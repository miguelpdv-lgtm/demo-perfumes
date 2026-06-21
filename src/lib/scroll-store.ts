/**
 * Tiny module-level scroll store.
 *
 * Lenis writes the latest scroll progress here on every scroll event, and the
 * R3F render loop reads it inside useFrame. This deliberately bypasses React
 * state so scrolling never triggers re-renders — critical for holding 60fps
 * while the 3D scene reacts to scroll.
 */
export const scrollState = {
  /** Normalized 0..1 progress through the whole document. */
  progress: 0,
  /** Raw scroll offset in px. */
  scroll: 0,
  /** Instantaneous velocity from Lenis. */
  velocity: 0,
};

export type ScrollState = typeof scrollState;
