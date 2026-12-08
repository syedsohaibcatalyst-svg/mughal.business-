/*! Adapted from lattice-drift src/lib/motionState.ts, MIT. See LICENSE.lattice-drift.txt. */
export function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

// Publish scroll metrics outside React's render cycle. The engine owns input.
export function createScrollState() {
  return { progress: 0, velocity: 0 };
}
