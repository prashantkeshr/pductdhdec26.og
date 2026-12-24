/* The velvet cloth over the icon box: its shape, taken from a hand sketch, and its shading. */

type Point = [number, number];

/** A stretch of the cloth: a cubic, its width at each end, and how much it swells between. */
export interface Stretch {
  p: [Point, Point, Point, Point];
  from: number;
  to: number;
  belly: number;
}

/** In from the left, a loop at each corner, a sag either side of a centre peak, out to the right. */
export function clothShape(w: number, past: number): Stretch[] {
  const m = w / 2;
  const c = Math.min(70, w * 0.18);
  const left: Stretch[] = [
    { p: [[-past, 22], [0, 22], [c * 0.3, 10], [c * 0.55, -6]], from: 0.9, to: 0.8, belly: 0.15 },
    { p: [[c * 0.55, -6], [c, -40], [c * 0.05, -48], [c * 0.12, -20]], from: 0.8, to: 0.7, belly: 0.1 },
    { p: [[c * 0.12, -20], [c * 0.2, 4], [c * 0.6, 8], [c, 5]], from: 0.7, to: 0.65, belly: 0.1 },
    { p: [[c, 5], [w * 0.28, 24], [w * 0.4, -8], [m, -30]], from: 0.65, to: 0.7, belly: 0.55 },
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

const DEEP = [30, 1, 5];
const RED = [118, 5, 20];
const SHEEN = [214, 34, 56];

const grain = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

/**
 * Paints the cloth into RGBA pixels. Every point across the band is lit as a rounded,
 * pleated surface; velvet is darkest face-on and catches light where the pile turns away.
 */
export function paintCloth(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  shape: Stretch[],
  { radius, scale, left, top }: { radius: number; scale: number; left: number; top: number },
) {
  let run = 0;
  for (const { p, from, to, belly } of shape) {
    const length = p.slice(1).reduce((sum, q, i) => sum + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
    const steps = Math.ceil((length * scale) / 0.35);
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

      for (let d = -half; d <= half; d += 0.6) {
        const v = d / half;
        const x = Math.round((here[0] - left) * scale + nx * d);
        const y = Math.round((here[1] - top) * scale + ny * d);
        if (x < 0 || y < 0 || x >= width || y >= height) continue;

        // Two sets of pleats that drift across the band as it runs, so it reads as gathered cloth.
        const a = 2 * Math.PI * (v * 1.15 + run / 130);
        const b = 2 * Math.PI * (v * 2.3 - run / 71);
        const fold = Math.sin(a) * 0.7 + Math.sin(b) * 0.3;
        const slope = v * 0.75 + Math.cos(a) * 0.55 + Math.cos(b) * 0.3;
        const tilt = Math.max(-0.96, Math.min(0.96, slope));
        const facing = Math.sqrt(1 - tilt * tilt);
        // Light from above and a little in front.
        const lit = Math.max(0, -ny * tilt * 0.62 + facing * 0.55 - nx * tilt * 0.2);
        const sheen = Math.pow(1 - facing, 1.6) * (0.35 + lit);
        const shade = Math.min(1, lit * 1.05) * (0.78 + 0.22 * fold) * (1 - Math.pow(Math.abs(v), 6) * 0.55);
        const pile = 0.9 + grain(x, y) * 0.2;

        const o = (y * width + x) * 4;
        // The outermost pixel fades, over whatever cloth is already beneath.
        const alpha = Math.min(1, (half - Math.abs(d)) / scale);
        const under = pixels[o + 3] / 255;
        const out = alpha + under * (1 - alpha);
        if (out === 0) continue;
        for (let k = 0; k < 3; k++) {
          const body = DEEP[k] + (RED[k] - DEEP[k]) * shade;
          const colour = (body + (SHEEN[k] - body) * Math.min(1, sheen)) * pile;
          pixels[o + k] = (colour * alpha + pixels[o + k] * under * (1 - alpha)) / out;
        }
        pixels[o + 3] = out * 255;
      }
    }
  }
}
