import confetti from 'canvas-confetti';

const PALETTE = ['#f6b8c4', '#f3d9a4', '#c9627c', '#ffffff', '#ffd6de'];
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let heart;
const heartShape = () => {
  if (!heart && confetti.shapeFromPath) {
    heart = confetti.shapeFromPath({
      path: 'M167 72c19,-38 37,-56 75,-56 42,0 76,33 76,75 0,76 -76,151 -151,227 -76,-76 -151,-151 -151,-227 0,-42 33,-75 75,-75 38,0 57,18 76,56z',
    });
  }
  return heart;
};

/** Soft confetti burst from a point (0–1 page coordinates). */
export function burst({ x = 0.5, y = 0.5, count = 90, spread = 80, scalar = 1 } = {}) {
  if (reduced()) return;
  const shapes = heartShape() ? [heartShape(), 'circle'] : ['circle'];
  confetti({ particleCount: count, spread, startVelocity: 38, origin: { x, y }, colors: PALETTE, scalar, shapes, ticks: 220, zIndex: 80 });
}

/** Golden sparkle burst used for unboxing. */
export function sparkle({ x = 0.5, y = 0.5 } = {}) {
  if (reduced()) return;
  confetti({ particleCount: 46, spread: 360, startVelocity: 18, gravity: 0.6, decay: 0.92, origin: { x, y }, colors: ['#f3d9a4', '#fff4d6', '#f6b8c4'], shapes: ['star'], scalar: 0.9, ticks: 120, zIndex: 80 });
}

/** Big two-sided celebration. */
export function celebrate() {
  if (reduced()) return;
  const end = Date.now() + 1400;
  (function frame() {
    confetti({ particleCount: 5, angle: 60, spread: 60, origin: { x: 0, y: 0.75 }, colors: PALETTE, zIndex: 80 });
    confetti({ particleCount: 5, angle: 120, spread: 60, origin: { x: 1, y: 0.75 }, colors: PALETTE, zIndex: 80 });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

export const elementOrigin = (element) => {
  if (!element) return { x: 0.5, y: 0.5 };
  const rect = element.getBoundingClientRect();
  return { x: (rect.left + rect.width / 2) / window.innerWidth, y: (rect.top + rect.height / 2) / window.innerHeight };
};
