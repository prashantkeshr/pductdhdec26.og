// Renders the velvet cloth pictures in public/festive by letting simulated cloth hang.
// Run from the project folder: node scripts/render-velvet.mjs
import { mkdirSync } from "node:fs";
import sharp from "sharp";

const OUT = "public/festive";

/** A flat piece of fabric and where each point of it starts. `width(t)` may change downwards. */
function cloth(cols, rows, width, height, place) {
  const points = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const u = c / (cols - 1);
      const t = r / (rows - 1);
      const { at, pin = false } = place(u, t, r);
      points.push({ rest: [(u - 0.5) * width(t), t * height], p: [...at], q: [...at], pin });
    }
  }
  return { cols, rows, points };
}

/** Verlet cloth: gravity pulls, then every thread is nudged back to its cut length. */
function hang({ cols, rows, points }, steps = 500, iterations = 12) {
  const links = [];
  for (const [dr, dc, k] of [[0, 1, 1], [1, 0, 1], [1, 1, 0.5], [1, -1, 0.5], [0, 2, 0.1], [2, 0, 0.1]]) {
    for (let r = 0; r < rows - dr; r++) {
      for (let c = Math.max(0, -dc); c < cols - Math.max(0, dc); c++) {
        const a = points[r * cols + c];
        const b = points[(r + dr) * cols + c + dc];
        links.push([a, b, Math.hypot(a.rest[0] - b.rest[0], a.rest[1] - b.rest[1]), k]);
      }
    }
  }
  for (let s = 0; s < steps; s++) {
    for (const point of points) {
      if (point.pin) continue;
      for (let i = 0; i < 3; i++) {
        const now = point.p[i];
        point.p[i] += (now - point.q[i]) * 0.975 + (i === 1 ? 0.00045 : 0);
        point.q[i] = now;
      }
    }
    for (let n = 0; n < iterations; n++) {
      for (const [a, b, length, k] of links) {
        const d = [b.p[0] - a.p[0], b.p[1] - a.p[1], b.p[2] - a.p[2]];
        const dist = Math.hypot(...d) || 1e-9;
        const free = (a.pin ? 0 : 1) + (b.pin ? 0 : 1);
        if (!free) continue;
        const fix = ((dist - length) / dist) * k / free;
        for (let i = 0; i < 3; i++) {
          if (!a.pin) a.p[i] += d[i] * fix;
          if (!b.pin) b.p[i] -= d[i] * fix;
        }
      }
    }
  }
  return { cols, rows, grid: points.map((point) => point.p) };
}

/** Catmull-Rom between the simulated points, so the folds are smooth. */
function refine({ cols, rows, grid }, factor = 4) {
  const spline = (line) => {
    const g = [line[0].map((v, i) => 2 * v - line[1][i]), ...line, line.at(-1).map((v, i) => 2 * v - line.at(-2)[i])];
    const out = [];
    for (let k = 1; k < g.length - 2; k++) {
      for (let f = 0; f < factor; f++) {
        const t = f / factor;
        const [a, b, c, d] = [g[k - 1], g[k], g[k + 1], g[k + 2]];
        out.push(b.map((_, i) => 0.5 * (2 * b[i] + (c[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t * t
          + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * t ** 3)));
      }
    }
    out.push(line.at(-1));
    return out;
  };
  const wide = Array.from({ length: rows }, (_, r) => spline(grid.slice(r * cols, (r + 1) * cols)));
  const tall = wide[0].map((_, c) => spline(wide.map((row) => row[c])));
  return { rows: tall[0].length, cols: tall.length, grid: tall[0].flatMap((_, r) => tall.map((col) => col[r])) };
}

const unit = (v) => {
  const l = Math.hypot(...v) || 1;
  return v.map((x) => x / l);
};

async function render(pieces, width, name) {
  const sheets = [pieces].flat().map((piece) => refine(piece));
  const grid = sheets.flatMap((sheet) => sheet.grid);
  const ss = 2;
  const margin = 6 * ss;
  const xs = grid.map((p) => p[0]);
  const ys = grid.map((p) => p[1]);
  const smallest = (list) => list.reduce((m, v) => Math.min(m, v), Infinity);
  const largest = (list) => list.reduce((m, v) => Math.max(m, v), -Infinity);
  const [x0, y0] = [smallest(xs), smallest(ys)];
  const w = width * ss;
  const scale = (w - 2 * margin) / (largest(xs) - x0);
  const h = Math.ceil(((largest(ys) - y0) * scale + 2 * margin) / ss) * ss;
  const verts = grid.map((p) => [(p[0] - x0) * scale + margin, (p[1] - y0) * scale + margin, p[2] * scale]);

  let first = 0;
  for (const sheet of sheets) {
    sheet.first = first;
    first += sheet.grid.length;
  }
  const normals = sheets.flatMap(({ cols, rows, first }) => {
    const corner = verts.slice(first, first + cols * rows);
    return Array.from({ length: cols * rows }, (_, i) => {
        const r = Math.floor(i / cols);
    const c = i % cols;
    const a = corner[r * cols + Math.max(0, c - 1)];
    const b = corner[r * cols + Math.min(cols - 1, c + 1)];
    const d = corner[Math.max(0, r - 1) * cols + c];
    const e = corner[Math.min(rows - 1, r + 1) * cols + c];
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const v = [e[0] - d[0], e[1] - d[1], e[2] - d[2]];
    return unit([u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]);
    });
  });

  const depth = new Float32Array(w * h).fill(-1e9);
  const nbuf = new Float32Array(w * h * 3);
  const triangle = (i, j, k) => {
    const [a, b, c] = [verts[i], verts[j], verts[k]];
    const area = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]);
    if (Math.abs(area) < 1e-9) return;
    for (let y = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))); y <= Math.min(h - 1, Math.max(a[1], b[1], c[1])); y++) {
      for (let x = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))); x <= Math.min(w - 1, Math.max(a[0], b[0], c[0])); x++) {
        const px = x + 0.5 - a[0];
        const py = y + 0.5 - a[1];
        const s = (px * (c[1] - a[1]) - (c[0] - a[0]) * py) / area;
        const t = ((b[0] - a[0]) * py - px * (b[1] - a[1])) / area;
        if (s < -1e-6 || t < -1e-6 || s + t > 1 + 1e-6) continue;
        const z = (1 - s - t) * a[2] + s * b[2] + t * c[2];
        const o = y * w + x;
        if (z <= depth[o]) continue;
        depth[o] = z;
        for (let q = 0; q < 3; q++) nbuf[o * 3 + q] = (1 - s - t) * normals[i][q] + s * normals[j][q] + t * normals[k][q];
      }
    }
  };
  for (const { cols, rows, first } of sheets) {
    for (let r = 0; r < rows - 1; r++) {
      for (let c = 0; c < cols - 1; c++) {
        const i = first + r * cols + c;
        triangle(i, i + 1, i + cols + 1);
        triangle(i, i + cols + 1, i + cols);
      }
    }
  }

  // Valleys sit in shadow: compare each point with the average depth of the cloth around it.
  const sum = new Float64Array((w + 1) * (h + 1));
  const seen = new Float64Array((w + 1) * (h + 1));
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y + 1) * (w + 1) + x + 1;
      const on = depth[y * w + x] > -1e8;
      sum[i] = (on ? depth[y * w + x] : 0) + sum[i - 1] + sum[i - w - 1] - sum[i - w - 2];
      seen[i] = (on ? 1 : 0) + seen[i - 1] + seen[i - w - 1] - seen[i - w - 2];
    }
  }
  const reach = 16 * ss;
  const around = (table, x, y) => {
    const [l, r] = [Math.max(0, x - reach), Math.min(w, x + reach)];
    const [t, b] = [Math.max(0, y - reach), Math.min(h, y + reach)];
    return table[b * (w + 1) + r] - table[b * (w + 1) + l] - table[t * (w + 1) + r] + table[t * (w + 1) + l];
  };

  const light = unit([-0.35, -0.6, 0.72]);
  const [deep, body, sheen] = [[34, 0, 7], [146, 6, 28], [244, 66, 88]];
  const half = unit([light[0], light[1], light[2] + 1]); // halfway between the light and the eye
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const out = Buffer.alloc((w / ss) * (h / ss) * 4);
  const total = new Float64Array((w / ss) * (h / ss) * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const o = y * w + x;
      const grain = 1 + (random() + random() - 1) * 0.13;
      if (depth[o] <= -1e8) continue;
      let n = unit([nbuf[o * 3], nbuf[o * 3 + 1], nbuf[o * 3 + 2]]);
      if (n[2] < 0) n = n.map((v) => -v); // both faces of the cloth are the same velvet
      const diffuse = Math.max(0, n[0] * light[0] + n[1] * light[1] + n[2] * light[2]);
      const rim = (1 - Math.min(1, n[2])) ** 1.5;
      const shine = Math.min(1, rim * (0.25 + diffuse) * 0.95);
      const shadow = Math.min(1.15, Math.max(0.35, 1 + (depth[o] - around(sum, x, y) / around(seen, x, y)) / (20 * ss)));
      const at = (Math.floor(y / ss) * (w / ss) + Math.floor(x / ss)) * 4;
      for (let q = 0; q < 3; q++) {
        const lit = deep[q] + (body[q] - deep[q]) * diffuse ** 1.5;
        // The satin gleam: a tight highlight along each fold that faces the light.
        const gleam = Math.max(0, n[0] * half[0] + n[1] * half[1] + n[2] * half[2]) ** 14 * [120, 55, 65][q];
        total[at + q] += Math.min(255, (lit + (sheen[q] - lit) * shine + gleam) * shadow * grain);
      }
      total[at + 3] += 1;
    }
  }
  for (let i = 0; i < out.length; i += 4) {
    const covered = total[i + 3];
    for (let q = 0; q < 3; q++) out[i + q] = covered ? total[i + q] / covered : 0;
    out[i + 3] = (covered / (ss * ss)) * 255;
  }
  mkdirSync(OUT, { recursive: true });
  const info = await sharp(out, { raw: { width: w / ss, height: h / ss, channels: 4 } })
    .webp({ quality: 88 }).toFile(`${OUT}/${name}`);
  console.log(name, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}

const wave = (x) => Math.sin(x * Math.PI);

/**
 * One tier of a swag: tacked along a curve that dips by `dip`, gathered at both ends, with
 * spare width below the tacks that falls into folds. `back` sets it behind the others.
 */
function tier(dip, depth, back) {
  const hung = hang(cloth(90, 30, (t) => 1.02 + 0.2 * t, depth * 1.4, (u, t) => {
    const end = u === 0 || u === 1;
    const top = t === 0;
    const ripple = top ? 0.003 * Math.sin(u * Math.PI * 13) : (end ? 0.024 : 0.03) * wave(t * 5) + (end ? 0 : 0.004 * Math.sin(u * 23 + t * 11));
    return { pin: end || top, at: [u, dip * wave(u) + t * depth * (end ? 0.45 : 1), ripple] };
  }), 500, 24);
  return { ...hung, grid: hung.grid.map(([x, y, z]) => [x, y, z + back]) };
}

/** A length held only at its ends, left to sag into deep folds. */
function loose(depth, back) {
  const hung = hang(cloth(80, 36, (t) => 0.99 + 0.2 * t, depth, (u, t) => {
    const pin = u === 0 || u === 1;
    return { pin, at: [u, t * (pin ? 0.07 : 0.12), (pin ? 0.024 : 0.03) * wave(t * 7) + (pin ? 0 : 0.004 * Math.sin(u * 23 + t * 11))] };
  }), 500, 40);
  return { ...hung, grid: hung.grid.map(([x, y, z]) => [x, y, z + back]) };
}

/** Tacked tiers fill the top; a loose length falls in folds across the front of them. */
const swag = () => [tier(0.012, 0.085, -0.2), tier(0.075, 0.09, -0.14), loose(0.2, 0)];

/** A side curtain: pleated at the top, caught back part way, loose at the hem. */
const fall = () => hang(cloth(46, 120, () => 0.62, 2.1, (u, t, r) => {
  const tie = r === 66;
  return {
    pin: r === 0 || tie,
    at: tie ? [0.015 + u * 0.13, 0.55 * 2.1, 0.03 * wave(u * 10)] : [u * 0.34, t * 2.1, 0.035 * wave(u * 10)],
  };
}), 600);

/** The bunched end that stands out from a corner: gathered at one end, fanned at the other. */
const knot = () => hang(cloth(44, 40, (t) => 0.3 + 0.55 * t, 0.36, (u, t) => (
  { pin: t === 0, at: [(u - 0.5) * (0.1 + 0.3 * t), t * 0.35, (0.02 + 0.03 * t) * wave(u * 9)] }
)), 400);

await render(swag(), 1100, "velvet-swag.webp");
await render(fall(), 220, "velvet-fall.webp");
await render(knot(), 200, "velvet-knot.webp");
