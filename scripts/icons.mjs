// Draws the app icons and the share picture as PNGs with no dependencies.
// Runs before each build and only writes files that are missing.
import { deflateSync } from 'node:zlib';
import { existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
mkdirSync(out, { recursive: true });

const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

// The mark: a dark 3x3 seen from a corner, with the nearest corner orange. Same maths as Mark.svelte.
function markPolys(cx, cy, s) {
  const P = (x, y, z) => [cx + (x - z) * 0.866 * s, cy + (x + z) * 0.5 * s - y * s];
  const faces = [
    { o: [0, 1, 0], a: [1, 0, 0], b: [0, 0, 1], dark: '#57544f', hot: '#ee9a70' },
    { o: [0, 1, 1], a: [1, 0, 0], b: [0, -1, 0], dark: '#423f3a', hot: '#e5804e' },
    { o: [1, 1, 1], a: [0, 0, -1], b: [0, -1, 0], dark: '#322f2b', hot: '#c9622f' },
  ];
  const m = 0.075, polys = [];
  faces.forEach((f, fi) => {
    const pt = (u, v) => P(f.o[0] + f.a[0] * u + f.b[0] * v, f.o[1] + f.a[1] * u + f.b[1] * v, f.o[2] + f.a[2] * u + f.b[2] * v);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const u0 = (j + m) / 3, u1 = (j + 1 - m) / 3, v0 = (i + m) / 3, v1 = (i + 1 - m) / 3;
      const corner = (fi === 0 && i === 2 && j === 2) || (fi === 1 && i === 0 && j === 2) || (fi === 2 && i === 0 && j === 0);
      polys.push({ pts: [pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)], color: hex(corner ? f.hot : f.dark) });
    }
  });
  return polys;
}

function inside(pts, x, y) {
  let sign = 0;
  for (let i = 0; i < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
    const c = (bx - ax) * (y - ay) - (by - ay) * (x - ax);
    if (c !== 0) { if (sign && Math.sign(c) !== sign) return false; sign = Math.sign(c); }
  }
  return true;
}

/** w x h RGB image: background function, then shapes drawn with 4x4 supersampling. */
function render(w, h, bg, polys, radius = 0) {
  const px = new Float32Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [r, g, b] = bg(x, y);
    const i = (y * w + x) * 4;
    px[i] = r; px[i + 1] = g; px[i + 2] = b; px[i + 3] = 1;
  }
  const S = 4;
  for (const p of polys) {
    const xs = p.pts.map((q) => q[0]), ys = p.pts.map((q) => q[1]);
    const x0 = Math.max(0, Math.floor(Math.min(...xs))), x1 = Math.min(w - 1, Math.ceil(Math.max(...xs)));
    const y0 = Math.max(0, Math.floor(Math.min(...ys))), y1 = Math.min(h - 1, Math.ceil(Math.max(...ys)));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      let hit = 0;
      for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) if (inside(p.pts, x + (sx + 0.5) / S, y + (sy + 0.5) / S)) hit++;
      if (!hit) continue;
      const a = hit / (S * S), i = (y * w + x) * 4;
      for (let k = 0; k < 3; k++) px[i + k] = px[i + k] * (1 - a) + p.color[k] * a;
    }
  }
  if (radius) {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = Math.max(radius - x - 0.5, x + 0.5 - (w - radius), 0), dy = Math.max(radius - y - 0.5, y + 0.5 - (h - radius), 0);
      const d = Math.hypot(dx, dy);
      px[(y * w + x) * 4 + 3] = Math.max(0, Math.min(1, radius - d + 0.5));
    }
  }
  return px;
}

function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(w, h, px) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    for (let x = 0; x < w; x++) for (let k = 0; k < 4; k++) {
      const v = k === 3 ? px[(y * w + x) * 4 + 3] * 255 : px[(y * w + x) * 4 + k];
      raw[y * (w * 4 + 1) + 1 + x * 4 + k] = Math.max(0, Math.min(255, Math.round(v)));
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const BG = hex('#1d1c1a');
const glowBg = (w, h, cx, cy, r, k = 26) => (x, y) => {
  const d = Math.hypot(x - cx, y - cy) / r;
  const g = Math.max(0, 1 - d) ** 2 * k;
  return [BG[0] + g, BG[1] + g * 0.85, BG[2] + g * 0.7];
};

function icon(file, size, { maskable = false, rounded = true } = {}) {
  const path = join(out, file);
  if (existsSync(path)) return;
  const scale = maskable ? 0.5 : 0.62;
  const s = (size * scale) / 2.0; // the mark spans about 2s across
  const polys = markPolys(size / 2, size / 2, s);
  const px = render(size, size, glowBg(size, size, size / 2, size * 0.42, size * 0.7, 18), polys, rounded && !maskable ? size * 0.22 : 0);
  writeFileSync(path, png(size, size, px));
  console.log('wrote', file);
}

icon('icon-192.png', 192);
icon('icon-512.png', 512);
icon('icon-maskable-512.png', 512, { maskable: true });
icon('apple-touch-icon.png', 180, { rounded: false });

const og = join(out, 'og.png');
if (!existsSync(og)) {
  const W = 1200, H = 630, s = 150;
  const px = render(W, H, glowBg(W, H, 820, 250, 620, 30), markPolys(820, 330, s));
  writeFileSync(og, png(W, H, px));
  console.log('wrote og.png');
}

const svgPath = join(out, 'icon.svg');
if (!existsSync(svgPath)) {
  const polys = markPolys(60, 60, 37);
  const f = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
  const body = polys.map((p) => `<polygon points="${p.pts.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="${f(p.color)}"/>`).join('');
  writeFileSync(svgPath, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="26" fill="#1d1c1a"/>${body}</svg>\n`);
  console.log('wrote icon.svg');
}
