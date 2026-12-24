/* One length of glossy red cloth: up one side of a box, across its top and down the other. */

type Point = [number, number];

/** A stretch of the cloth: a cubic, its width at each end, and how much it swells between. */
export interface Stretch {
  p: [Point, Point, Point, Point];
  from: number;
  to: number;
  belly: number;
}

/**
 * The centre line of the cloth round a `w` by `h` box: hanging down each side, caught in
 * part way, turning each corner and sagging twice with a lift in the middle of the top.
 */
export function drapeShape(w: number, h: number): Stretch[] {
  const corner = Math.min(78, w * 0.2);
  const side = 6;
  const tie = h * 0.58;
  // The top leaves each corner on the line it arrived by, so the cloth never creases there.
  const lift = 5 / (corner * 0.6);
  const left: Stretch[] = [
    { p: [[side + 2, h + 14], [side + 2, h * 0.86], [side - 5, h * 0.72], [side - 5, tie]], from: 0.78, to: 0.44, belly: 0.06 },
    { p: [[side - 5, tie], [side - 5, tie * 0.7], [side, corner * 1.2], [side, corner * 0.8]], from: 0.44, to: 0.82, belly: 0.1 },
    { p: [[side, corner * 0.8], [side, corner * 0.2], [corner * 0.4, -3], [corner, 2]], from: 0.82, to: 0.88, belly: 0.06 },
    { p: [[corner, 2], [w * 0.22, 2 + lift * (w * 0.22 - corner)], [w * 0.4, -12], [w / 2, -12]], from: 0.88, to: 0.72, belly: 0.3 },
  ];
  // The right half is the left one mirrored and walked the other way.
  const right = left.map(({ p, from, to, belly }) => ({
    p: [...p].reverse().map(([x, y]) => [w - x, y]) as Stretch["p"],
    from: to,
    to: from,
    belly,
  }));
  return [...left, ...right.reverse()];
}

export function pointAt([a, b, c, d]: Stretch["p"], t: number): Point {
  const u = 1 - t;
  const mix = (i: 0 | 1) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i];
  return [mix(0), mix(1)];
}

const DEEP = [38, 0, 8];
const RED = [150, 6, 30];
const SHEEN = [240, 62, 84];
const GLEAM = [110, 62, 70];

const LIGHT = [-0.33, -0.57, 0.75];
/** Halfway between the light and the eye, for the gloss. */
const HALF = (() => {
  const h = [LIGHT[0], LIGHT[1], LIGHT[2] + 1];
  const length = Math.hypot(...h);
  return h.map((v) => v / length);
})();

/** Paints the cloth into RGBA pixels as a smooth, softly pleated, glossy surface. */
export function paintDrape(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  shape: Stretch[],
  { radius, scale, left, top }: { radius: number; scale: number; left: number; top: number },
) {
  let run = 0;
  for (const { p, from, to, belly } of shape) {
    const length = p.slice(1).reduce((sum, q, i) => sum + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
    const steps = Math.ceil((length * scale) / 0.4);
    let last = pointAt(p, 0);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const here = pointAt(p, t);
      run += Math.hypot(here[0] - last[0], here[1] - last[1]);
      last = here;
      const ahead = pointAt(p, Math.min(1, t + 0.001));
      const behind = pointAt(p, Math.max(0, t - 0.001));
      const span = Math.hypot(ahead[0] - behind[0], ahead[1] - behind[1]) || 1;
      const nx = -(ahead[1] - behind[1]) / span;
      const ny = (ahead[0] - behind[0]) / span;
      const half = radius * (from + (to - from) * t + belly * Math.sin(Math.PI * t)) * scale;
      // The pleats wander slowly along the length, and never break.
      const drift = 1.1 * Math.sin(run / 170);

      for (let d = -half; d <= half; d += 0.6) {
        const v = d / half;
        const x = Math.round((here[0] - left) * scale + nx * d);
        const y = Math.round((here[1] - top) * scale + ny * d);
        if (x < 0 || y < 0 || x >= width || y >= height) continue;

        const fold = Math.PI * 3.3 * v + drift;
        const tilt = Math.max(-0.95, Math.min(0.95, v * 0.35 + 0.72 * Math.sin(fold)));
        const facing = Math.sqrt(1 - tilt * tilt);
        const [sx, sy, sz] = [nx * tilt, ny * tilt, facing];
        const lit = Math.max(0, sx * LIGHT[0] + sy * LIGHT[1] + sz * LIGHT[2]);
        const rim = Math.min(1, Math.pow(1 - facing, 1.4) * (0.3 + lit));
        const gloss = Math.pow(Math.max(0, sx * HALF[0] + sy * HALF[1] + sz * HALF[2]), 16);
        // Shadow lies in the valleys between pleats and along both hems.
        const shadow = (0.8 + 0.2 * Math.cos(fold)) * (1 - Math.pow(Math.abs(v), 8) * 0.45);

        const o = (y * width + x) * 4;
        // The outermost pixel fades, over whatever cloth is already beneath.
        const alpha = Math.min(1, (half - Math.abs(d)) / scale);
        const under = pixels[o + 3] / 255;
        const out = alpha + under * (1 - alpha);
        if (out === 0) continue;
        for (let k = 0; k < 3; k++) {
          const body = DEEP[k] + (RED[k] - DEEP[k]) * Math.pow(lit, 1.4);
          const colour = (body + (SHEEN[k] - body) * rim + GLEAM[k] * gloss) * shadow;
          pixels[o + k] = (colour * alpha + pixels[o + k] * under * (1 - alpha)) / out;
        }
        pixels[o + 3] = out * 255;
      }
    }
  }
}
