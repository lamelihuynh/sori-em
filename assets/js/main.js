const $ = s => document.querySelector(s), root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv = $('#fx'), c = cv.getContext('2d');
const R = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const COLS = ['#ffdf9e', '#fff0cf', '#f5a65a', '#ee7f56', '#a9d3dc'];
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgb = (a, o = 1) => 'rgba(' + a.map(v => Math.max(0, Math.min(255, v | 0))) + ',' + o + ')';

// ---------- Nền tranh: mỗi trang một bảng màu ----------
const E1 = [[.28, .95, .3, 1], [.8, 1.32, .26, -1], [.62, .45, .22, 1]];
const DAY = {stops: [[0, '#35668c'], [.4, '#6d9fa8'], [.68, '#dcc58a'], [.8, '#f0b765']], acc: ['#86b8c4', '#f2dfa4', '#2d5a86'], field: ['#c98f35', '#e6b84e', '#a8742c', '#f3d481']};
const GOLD = {stops: [[0, '#4d8297'], [.32, '#c7b878'], [.6, '#f2bd5c'], [.8, '#ee9a4a']], acc: ['#f7df93', '#7fb0ab', '#e78a4b'], field: ['#d59a33', '#f0c452', '#b87a2b', '#f9dd86']};
const THEME = [
  DAY,
  {stops: [[0, '#1f5f9e'], [.35, '#4f93c4'], [.62, '#a9cbd0'], [.8, '#f2cf7e']], acc: ['#8cc0de', '#f6d878', '#2a4f94'], field: ['#e3a72f', '#f6cc4a', '#5f8f3f', '#c9802a'], land: .84, eddy: [[.15, .35, .3, 1], [.9, .8, .32, -1]]},
  {stops: [[0, '#4f9da6'], [.5, '#74b7b4'], [1, '#a3cdb9']], acc: ['#3c8797', '#b9dccb', '#5fb0c0'], land: 1.1, eddy: [[.1, .3, .3, 1], [.95, 1.5, .4, -1]], extra: blossom},
  GOLD,
  {stops: [[0, '#39508f'], [.4, '#7384b9'], [.68, '#c9a3ad'], [.82, '#e0ae8c']], acc: ['#a7b4d8', '#5a64a6', '#e6c7bd'], field: ['#4f7a4a', '#6a59a3', '#8c79c4', '#3c6147'], land: .82, eddy: [[.75, .6, .3, -1], [.2, 1.2, .28, 1]]},
  {stops: [[0, '#4a2a6e'], [.35, '#8a4a96'], [.65, '#cf7fae'], [.82, '#eeb0a8']], acc: ['#e79cc6', '#5a3a8c', '#f6cfc0'], field: ['#7d3f7f', '#b3628f', '#5c3472', '#e59aa8'], land: .86, eddy: [[.2, .5, .3, 1], [.85, 1.2, .3, -1]], stars: [[.86, .2, .09], [.12, .16, .07], [.93, 1.45, .08]]},
  {stops: [[0, '#f3b9a0'], [.35, '#f7d3a4'], [.62, '#fbe6b4'], [.82, '#f4cf8a']], acc: ['#fff0cc', '#ee9a8c', '#e7b0b4'], field: ['#7d9a44', '#a9b04a', '#5a7f42', '#d8c05a'], land: .84, eddy: [[.15, .4, .3, -1], [.85, .9, .3, 1]]},
  {stops: [[0, '#0e1c40'], [.4, '#1c3866'], [.66, '#3b4a6e'], [.8, '#8a5c40']], acc: ['#2f5c96', '#12224c', '#c98a45'], field: ['#3a4562', '#56607c', '#8f6a48', '#252f4a'], mode: 'stone', land: .8, eddy: [[.75, .9, .3, 1], [.2, .5, .28, -1]], stars: [[.12, .08, .07], [.9, .13, .08]]},
  {stops: [[0, '#2f6b52'], [.4, '#5c9464'], [.7, '#a9bd74'], [.84, '#dcc873']], acc: ['#8dbb7c', '#1f4f45', '#f0d983'], field: ['#4f8a45', '#7aa94f', '#d6b84a', '#386b3c'], land: .84, eddy: [[.12, .3, .3, 1], [.88, .7, .32, -1]]},
  {stops: [[0, '#23455f'], [.4, '#3f6f80'], [.7, '#8fb0a0'], [.82, '#d9c48c']], acc: ['#5f93a0', '#1d3a56', '#e6d6a0'], field: ['#8a9a50', '#c2b060', '#5f7f4a', '#e2cb7a'], land: .84, eddy: [[.25, .4, .32, -1], [.85, 1.1, .3, 1]]},
  {stops: [[0, '#142a55'], [.4, '#1f4a7a'], [.65, '#2d6484'], [.8, '#4c7f86']], acc: ['#3b77a8', '#16305f', '#5b98ab'], field: ['#1f3a3c', '#2f5548', '#16293a', '#5d6b3a'],
    stars: [[.84, .24, .15], [.14, .5, .1], [.42, .16, .07], [.92, 1.5, .1], [.1, 1.45, .09]]},
  {stops: [[0, '#3f8fa5'], [.3, '#a9c69a'], [.55, '#f7d469'], [.8, '#f3a444']], acc: ['#fbe9a4', '#ee8a45', '#7fc0b4'], field: ['#6f8f3a', '#a9b04a', '#d8b84a', '#4d7440'], eddy: [[.2, .9, .3, -1], [.85, 1.1, .3, 1]], sun: [.76, .34, .13], extra: cypress},
  {stops: [[0, '#10204c'], [.35, '#1f4583'], [.62, '#4a4a63'], [.78, '#9a5a2c']], acc: ['#2f66a8', '#14285a', '#c9812f'], field: ['#c27a2c', '#8a4f2a', '#e2a23c', '#3c5279'], mode: 'stone', eddy: [[.7, .7, .3, -1], [.2, .3, .24, 1]],
    stars: [[.18, .2, .09], [.55, .12, .06], [.86, .3, .11], [.36, .46, .06]]},
  {stops: [[0, '#3f8fc0'], [.35, '#86bccd'], [.6, '#f3dfa6'], [.8, '#f2c26a']], acc: ['#cfe4dc', '#f8e8b0', '#4a86b8'], field: ['#4f8a45', '#e3a72f', '#7a5cc0', '#e2553f'], land: .7, eddy: [[.18, .5, .3, 1], [.85, .9, .3, -1]]},
  {stops: [[0, '#13245a'], [.4, '#24508c'], [.66, '#5f7a94'], [.82, '#d9a35f']], acc: ['#4a86ba', '#182a60', '#f0c46a'], field: ['#c98a35', '#e9b645', '#7a5cc0', '#4f6a45'], land: .86, eddy: [[.5, .92, .42, 1], [.95, .4, .2, -1]], stars: [[.14, .2, .08], [.86, .3, .1], [.08, 1.5, .08], [.93, 1.45, .07]]},
  {stops: [[0, '#4f9fae'], [.3, '#b9d3a8'], [.52, '#fbd98a'], [.72, '#f0a062']], acc: ['#fdeeb8', '#ee8f5a', '#8ac4b8'], field: ['#3f8a8c', '#6fb0a0', '#2f6f7c', '#e9b66a'], mode: 'water', land: .72, eddy: [[.3, .5, .3, 1], [.8, 1, .3, -1]], sun: [.56, .2, .12], extra: palms},
  {stops: [[0, '#0f2350'], [.45, '#1b4a80'], [.72, '#2f6f93']], acc: ['#3c7fb4', '#12285a', '#66a5b8'], field: ['#143560', '#1f5585', '#2f7299', '#0f2850'], mode: 'water', land: .7, eddy: [[.3, .55, .3, 1], [.78, .95, .26, -1]],
    stars: [[.8, .2, .15], [.15, .24, .09], [.48, .1, .07], [.92, .8, .08], [.08, .9, .08]]},
];
const LAST = THEME.length - 1, NIGHT = 10;

function flow(x, y, stars, eddy = E1) {
  let u = 1, v = .45 * Math.sin(x * 5 + y * 2.2) + .25 * Math.sin(y * 7 - x * 3);
  for (const [cx, cy, r, s] of eddy) {
    const dx = x - cx, dy = y - cy, w = 4.5 * s * Math.exp(-(dx * dx + dy * dy) / (r * r));
    u += -dy / r * w; v += dx / r * w;
  }
  for (const [cx, cy, r] of stars || []) {
    const dx = x - cx, dy = y - cy, w = 9 * Math.exp(-(dx * dx + dy * dy) / (r * r));
    u += -dy / r * w; v += dx / r * w;
  }
  return Math.atan2(v, u);
}
function paint(el, T) { for (const _ of painting(el, T)); }
function* painting(el, T) {
  const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2), g = el.getContext('2d');
  el.width = Math.round(w * d); el.height = Math.round(h * d); g.scale(d, d); g.lineCap = 'round';
  const U = Math.min(w, 620), cols = T.stops.map(([t, c]) => [t, hex(c)]), acc = T.acc.map(hex), glow = T.sun ? [T.sun] : T.stars || [];
  const at = t => { let i = 1; while (i < cols.length - 1 && cols[i][0] < t) i++; const [a, A] = cols[i - 1], [b, B] = cols[i]; return mix(A, B, Math.min(1, Math.max(0, (t - a) / (b - a)))); };
  const bg = g.createLinearGradient(0, 0, 0, h); cols.forEach(([t, c]) => bg.addColorStop(Math.min(1, t), rgb(c))); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  const step = Math.sqrt(w * h / 3300), land = h * (T.land || .8);
  for (let pass = 0; pass < 2; pass++) for (let gy = 0; gy < Math.min(land, h) + step; gy += step) { yield; for (let gx = -step; gx < w + step; gx += step) {
    let x = gx + R(-step, step), y = gy + R(-step, step), col = at(y / h);
    if (Math.random() < .26) col = mix(col, pick(acc), R(.25, .6));
    for (const [cx, cy, r] of glow) {
      const q = Math.hypot((x - w / 2) / U + .5 - cx, y / U - cy) / r, core = T.sun ? .75 : .35;
      if (q < 1.7) col = mix(col, hex(q < core ? '#fff3b4' : Math.sin(q * 11) > 0 ? '#f3c650' : T.sun ? '#f39a45' : '#8fc0c0'), q < core ? 1 : (1.7 - q) / 1.7);
    }
    col = mix(col, Math.random() < .5 ? [255, 250, 225] : [20, 45, 70], R(0, .13));
    const L = step * R(.45, .75), pts = [[x, y]];
    for (let i = 0; i < 5; i++) { const a = flow((x - w / 2) / U + .5, y / U, glow, T.eddy); x += Math.cos(a) * L; y += Math.sin(a) * L; pts.push([x, y]); }
    stroke(g, pts, step * R(.34, .55), col, .92);
  } }
  if (T.field) for (let i = 0; i < 1500; i++) {
    if (i % 60 === 0) yield;
    const t = i / 1500, x = R(-10, w + 10), y = land + (h - land + 20) * t + 6 * Math.sin(i), fld = T.field.map(hex);
    let col = mix(pick(fld), pick(fld), R(0, 1));
    if (T.mode) { // mặt nước hoặc mặt đường: nét nằm ngang
      const l = step * R(1, 2.4), s = Math.sin(x / 26 + i) * 2;
      if (T.mode === 'water') for (const [cx,, r] of glow) if (Math.abs((x - w / 2) / U + .5 - cx) < r * R(.1, .5) && Math.random() < .75) col = mix(col, hex(pick(['#f8d05a', '#fff0b0', '#f0a040'])), .85);
      stroke(g, T.mode === 'water' ? [[x, y], [x + l / 2, y + s], [x + l, y]] : [[x, y + 3], [x + l * .3, y], [x + l * .6, y + 3]], step * R(.22, .42), col, .95);
    } else {
      const l = step * R(.8, 1.9) * (.6 + t), a = -Math.PI / 2 + .45 * Math.sin(x / U * 6 + t * 2);
      stroke(g, [[x, y], [x + Math.cos(a) * l * .5, y + Math.sin(a) * l * .5], [x + Math.cos(a + .3) * l, y + Math.sin(a + .2) * l]], step * R(.18, .32), col, .95);
    }
  }
  yield; if (T.extra) T.extra(g, w, h);
}
// Cành hoa nở sau lá thư
function blossom(g, w, h) {
  const S = Math.min(w, 520) / 375, spots = [];
  const grow = (x, y, a, l, wd, n) => {
    const pts = [[x, y]];
    for (let i = 0; i < 6; i++) { a += R(-.2, .2); x += Math.cos(a) * l / 6; y += Math.sin(a) * l / 6; pts.push([x, y]); if (n < 3 && Math.random() < .55) spots.push([x + R(-9, 9), y + R(-9, 9)]); }
    stroke(g, pts, wd, mix(hex('#4d5b3f'), hex('#6e4f35'), R(0, 1)), 1);
    if (n) for (const s of [-1, 1]) grow(x, y, a + s * R(.3, .7), l * R(.6, .85), wd * .62, n - 1);
    if (n > 1) { const [mx, my] = pts[3]; grow(mx, my, a + pick([-1, 1]) * R(.6, 1), l * .6, wd * .5, n - 2); }
  };
  grow(-10, h * .16, -.25, 130 * S, 11 * S, 3); grow(w + 10, h * .97, Math.PI + .35, 140 * S, 12 * S, 3); grow(w + 10, h * .1, Math.PI - .1, 90 * S, 8 * S, 2); grow(-10, h * .9, .1, 100 * S, 9 * S, 2);
  for (const [x, y] of spots) {
    const r = R(7, 12) * S, o = R(0, 6);
    for (let i = 0; i < 5; i++) { const a = o + i * 1.257; stroke(g, [[x + Math.cos(a) * r * .35, y + Math.sin(a) * r * .35], [x + Math.cos(a) * r, y + Math.sin(a) * r]], r * .85, hex(pick(['#fffaf0', '#fdeee6', '#f9d8d3', '#fff'.padEnd(7, 'f')])), 1); }
    stroke(g, [[x, y], [x + 1, y + 1]], r * .42, hex('#e3b04b'), 1);
  }
}
// Hàng dừa bên sông
function palms(g, w, h) {
  const S = Math.min(w, 520) / 375, leaf = ['#2f6b3f', '#4f8f45', '#1f4f3c', '#8aa844', '#c9b04a'].map(hex);
  for (const [bx, by, tx, ty, k] of [[.02, .76, .17, .2, 1], [-.02, .8, .02, .36, .8], [1.02, .77, .9, .3, .9], [.93, .74, .99, .46, .6]]) {
    const X = t => w * (bx + (tx - bx) * t) + Math.sin(t * 3.1) * 12 * S * (bx < .5 ? 1 : -1), Y = t => h * (by + (ty - by) * t);
    for (let t = 0; t < 1; t += .018) { const q = (9 - 4 * t) * S * k; stroke(g, [[X(t) - q / 2, Y(t) + 2], [X(t) + q / 2, Y(t) - 1]], 5.5 * S * k, mix(hex('#6b4a32'), hex('#c79a62'), R(0, .8)), 1); }
    for (let f = 0; f < 11; f++) {
      const a = -Math.PI * (f / 10) * 1.16 + .25, L = R(62, 84) * S * k, px = [], cx = X(1), cy = Y(1);
      for (let i = 0; i <= 9; i++) { const t = i / 9; px.push([cx + Math.cos(a) * L * t, cy + Math.sin(a) * L * t * .8 + t * t * 42 * S * k]); }
      stroke(g, px, 2.4 * S * k, hex('#6d8a3c'), 1);
      px.forEach(([x, y], i) => { if (i) for (const d of [-1, 1]) { const l = (22 - Math.abs(i - 4) * 2.4) * S * k; stroke(g, [[x, y], [x + Math.cos(a) * l * .5 + d * 3, y + l * .55], [x + Math.cos(a) * l * .7 + d * 6 * S, y + l]], 3 * S * k, mix(pick(leaf), pick(leaf), R(0, 1)), 1); } });
    }
    for (let i = 0; i < 6; i++) { const x = X(1) + R(-9, 9) * S * k, y = Y(1) + R(3, 14) * S * k; stroke(g, [[x, y], [x + 1, y + 2]], 9 * S * k, hex(pick(['#a87a35', '#7d9440', '#8a5a2c'])), 1); }
  }
}
function cypress(g, w, h) {
  for (const [cx, top, wd] of [[.07, .42, 34], [.17, .58, 22]]) for (let i = 0; i < 260; i++) {
    const t = Math.sqrt(Math.random()), y = h * (top + (.86 - top) * t), x = w * cx + R(-1, 1) * wd * t, s = Math.sin(y / 22) * 5;
    stroke(g, [[x, y], [x + s, y - 13], [x + s * .4 + (w * cx - x) * .3, y - 28]], R(3, 6), mix(hex('#1f4a3a'), hex(pick(['#3f7040', '#173a3c', '#6d8a3c'])), R(0, .8)), 1);
  }
}
// Một nét cọ: thân màu dày, thêm gờ sáng và gờ tối để thấy lớp sơn nổi
function stroke(g, pts, w, col, o) {
  const line = k => { g.beginPath(); g.moveTo(pts[0][0] + k, pts[0][1] + k); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0] + k, pts[i][1] + k); g.stroke(); };
  g.lineCap = g.lineJoin = 'round'; g.strokeStyle = rgb(col, o); g.lineWidth = w; line(0);
  g.strokeStyle = rgb(mix(col, [255, 255, 240], .5), .4); g.lineWidth = w * .16; line(-w * .24);
  g.strokeStyle = rgb(mix(col, [10, 25, 45], .5), .3); line(w * .28);
}

const NS = 'http://www.w3.org/2000/svg';
const add = (el, tag, at) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); el.append(n); return n; };
// Phủ vệt cọ lên một hình SVG
function hatch(sel, shape, [x, y, w, h], n, ang, cols, wd = 4, o = .6) {
  const g = $(sel), id = 'c' + sel.slice(1); add(add(g, 'clipPath', {id}), 'path', {d: shape});
  const k = add(g, 'g', {'clip-path': 'url(#' + id + ')', fill: 'none', 'stroke-linecap': 'round', opacity: o});
  for (let i = 0; i < n; i++) {
    const px = R(x, x + w), py = R(y, y + h), a = ang(px, py), l = R(9, 20), b = R(-4, 4);
    add(k, 'path', {d: `M${px} ${py} q${Math.cos(a) * l / 2 + b} ${Math.sin(a) * l / 2 + b} ${Math.cos(a) * l} ${Math.sin(a) * l}`, stroke: pick(cols), 'stroke-width': R(wd * .6, wd * 1.3)});
  }
}
// Nhành thông đặt cạnh nến
hatch('#lampHatch', 'M27 130 C17 98 4 64 14 32 C20 12 38 5 57 5 C76 5 93 13 98 33 C107 64 94 99 86 130 C68 138 45 138 27 130Z', [5, 5, 95, 125], 110, x => Math.PI / 2 + (x - 56) / 120, ['#fff2b8', '#f9c65f', '#e98a45', '#d96f3c', '#ffe08a'], 5, .6);
document.querySelectorAll('.rings').forEach(g => {
  const [cx, cy] = g.dataset.c.split(' '), cols = ['#fff0a8', '#f8cc58', '#f2a647', '#f8dc85', '#e9964a', '#a9c7b4'];
  cols.forEach((c, i) => add(g, 'circle', {cx, cy, r: 62 + i * 15, stroke: c, 'stroke-width': 6 - i * .4, 'stroke-dasharray': `${15 + i * 3} ${11 + i * 4}`, opacity: .85 - i * .12}));
});

// ---------- Giấy thư, khung thoại, mảng màu sau lời hứa ----------
function fit(el) { const w = el.offsetWidth, h = el.offsetHeight, d = Math.min(devicePixelRatio || 1, 2), g = el.getContext('2d'); el.width = w * d; el.height = h * d; g.scale(d, d); return [g, w, h]; }
// Mảng sơn dày quét ngang, mép xơ
function swath(el, gold = true, pad = 16) {
  const [g, w, h] = fit(el), rows = Math.ceil(h / 9);
  if (gold) for (let i = 0; i < rows * .9; i++) { const y = pad + 5 + (h - pad * 1.6) * i / (rows * .9); stroke(g, [[R(2, 16), y], [w / 2, y + R(-3, 3)], [w - R(1, 12), y + R(-2, 4)]], 12, hex(pick(['#e0a83c', '#c98a2e', '#f0c452'])), 1); }
  for (let k = 0; k < 3; k++) for (let i = 0; i < rows; i++) {
    const y = pad - 3 + (h - pad * 2.1) * i / (rows - 1), a = k ? R(8, w * .6) : R(5, 20), b = k ? a + R(50, w * .4) : w - R(5, 22);
    g.lineWidth = k ? R(5, 9) : 13; g.lineCap = 'round'; const e = Math.min(b, w - 6), m = y + R(-3, 3);
    for (const [o, wd, c] of [[1.2, 1, '#dcc594'], [0, 1, 0], [-1.5, .16, '#fffefa']]) { g.lineWidth *= wd; g.strokeStyle = c || rgb(mix(hex('#fdf4dc'), hex(pick(['#fffdf4', '#f4e3ba', '#f9ecc9'])), R(0, .8))); g.beginPath(); g.moveTo(a, y + o); g.quadraticCurveTo((a + b) / 2, m + o, e, y + o); g.stroke(); }
  }
}
// Bông hướng dương, side = hướng nghiêng của thân
function sunflower(el, side) {
  const [g, w, h] = fit(el), u = w / 190, cx = w / 2, cy = w / 2, green = ['#4d7440', '#6f8f3a', '#2f5a3c', '#93a848'].map(hex);
  const X = y => cx + side * Math.sin((y - cy) / (h - cy) * 3.1) * 13 * u;
  for (let k = 0; k < 90; k++) { const y = cy + (h - cy) * k / 90, o = R(-4, 4) * u; stroke(g, [[X(y) + o, y], [X(y + 9) + o, y + 9], [X(y + 18) + o, y + 18]], 5 * u, mix(pick(green), hex('#23452f'), o > 1 ? .5 : 0), 1); }
  for (const [t, d] of [[.42, side], [.66, -side]]) { const y0 = cy + (h - cy) * t, x0 = X(y0); for (let k = 0; k < 46; k++) { const q = k / 46, b = R(-1, 1); stroke(g, [[x0 + d * q * 52 * u, y0 - Math.sin(q * 2.4) * 20 * u + b * Math.sin(q * 3.1) * 13 * u], [x0 + d * (q * 52 + 10) * u, y0 - Math.sin(q * 2.4 + .2) * 20 * u + b * Math.sin(q * 3.1 + .3) * 11 * u]], 4.5 * u, mix(pick(green), hex('#c9c060'), b < -.3 ? .4 : 0), 1); } }
  const gold = ['#f6c52f', '#eda321', '#fadb5e', '#d9822b', '#f9e88e'].map(hex);
  for (const [n, r0, r1, dark] of [[22, 38, 88, .28], [20, 36, 78, 0], [16, 34, 62, 0]]) for (let i = 0; i < n; i++) {
    const a = i / n * 6.283 + R(-.09, .09), L = r1 * R(.88, 1.04), bend = R(-.16, .16), base = mix(pick(gold), hex('#a8551f'), dark);
    for (let k = -3; k <= 3; k++) { const f = k / 3, P = [0, .35, .7, 1].map(t => { const ra = (r0 + (L - r0) * t) * u, aa = a + bend * t + f * .16 * Math.sin(.5 + t * 2.64); return [cx + Math.cos(aa) * ra, cy + Math.sin(aa) * ra]; }); stroke(g, P, 4.2 * u, mix(base, hex(k > 1 ? '#b8661f' : '#fff0a0'), Math.abs(f) * .4 * Math.random()), 1); }
  }
  for (let i = 0; i < 420; i++) { const q = Math.sqrt(i / 420), a = i * 2.39996, ra = q * 41 * u, x = cx + Math.cos(a) * ra, y = cy + Math.sin(a) * ra, col = mix(hex(q < .4 ? '#7a8a3a' : q < .72 ? '#5a3216' : '#8f4f1e'), hex('#e8a83c'), Math.random() < .25 ? .6 : R(0, .2)); stroke(g, [[x, y], [x - Math.sin(a) * 4 * u, y + Math.cos(a) * 4 * u]], 4 * u, col, 1); }
}
// Tờ lịch bloc ngày 31
function calendar() {
  const [g, w, h] = fit($('#cal')), top = h * .27, u = w / 190;
  const fill = (y0, y1, cols, wd) => { for (let k = 0; k < 2; k++) for (let y = y0; y < y1; y += wd * .45) { const a = k ? R(6, w * .6) : 7, b = k ? a + R(20, w * .4) : w - 7; stroke(g, [[a * 1 + R(0, 2), y], [(a + b) / 2, y + R(-1.5, 1.5)], [Math.min(b, w - 7), y]], wd, hex(pick(cols)), 1); } };
  fill(top + 10, h - 5, ['#d9c391', '#c9ae74'], 6 * u); fill(top, h - 11 * u, ['#fffaf0', '#fbf1da', '#fdf6e6'], 8 * u); fill(9 * u, top, ['#b7352a', '#c9432f', '#a22b26', '#d65a3c'], 8 * u);
  for (const x of [.28, .72]) stroke(g, [[w * x, 2 + 2 * u], [w * x, 17 * u]], 7 * u, hex('#d9ac4e'), 1);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const text = (t, y, px, c) => { g.font = px * u + 'px "Patrick Hand"'; g.fillStyle = c; g.fillText(t, w / 2, y); };
  text('Tháng 12', top * .62, 29, '#fff3d2'); text('31', h * .56, 104, '#b23a24'); text('Thứ Năm', h * .84, 25, '#223a58');
}
const dressed = [];
function dress(i) {
  if (dressed[i]) return; dressed[i] = true;
  if (pages[i].querySelector('#cal')) calendar();
  pages[i].querySelectorAll('.sun').forEach((e, k) => sunflower(e, k ? 1 : -1));
  if (i === 3) swath($('#talk canvas'), true, 12);
  pages[i].querySelectorAll('.swath').forEach(e => swath(e));
}

// ---------- Nhạc: điệu valse nhỏ, tổng hợp ngay trong trình duyệt ----------
const sound = (() => {
  const song = new Audio(); song.loop = true; song.preload = 'auto'; let useSong = true, vol;
  song.addEventListener('error', () => useSong = false); song.src = "assets/media/track.mp3";
  let a, out, wet, hiss, on = true, next = 0, bar = 0, lastBrush = 0, ticker;
  const BEAT = .7, hz = m => 440 * 2 ** ((m - 69) / 12);
  // [nốt trầm, hợp âm, giai điệu [phách, nốt, độ dài]]
  const SONG = [
    [50, [57, 62, 66], [[0, 69, 1.5], [1.5, 71, .5], [2, 74, 1]]], [49, [57, 61, 64], [[0, 73, 2], [2, 69, 1]]],
    [47, [54, 59, 62], [[0, 71, 1.5], [1.5, 73, .5], [2, 78, 1]]], [42, [57, 61, 66], [[0, 76, 2], [2, 73, 1]]],
    [43, [55, 59, 62], [[0, 74, 1], [1, 71, 1], [2, 67, 1]]], [42, [57, 62, 66], [[0, 69, 2], [2, 66, 1]]],
    [40, [55, 59, 62], [[0, 67, 1], [1, 71, 1], [2, 74, 1]]], [45, [55, 61, 64], [[0, 73, 3]]],
    [50, [57, 62, 66], [[0, 78, 1.5], [1.5, 76, .5], [2, 74, 1]]], [46, [54, 58, 64], [[0, 73, 2], [2, 70, 1]]],
    [47, [54, 59, 62], [[0, 71, 1], [1, 74, 1], [2, 78, 1]]], [48, [54, 57, 62], [[0, 81, 2], [2, 78, 1]]],
    [43, [55, 59, 62], [[0, 79, 1.5], [1.5, 78, .5], [2, 74, 1]]], [43, [55, 58, 62], [[0, 70, 1], [1, 74, 1], [2, 79, 1]]],
    [45, [55, 61, 64], [[0, 78, 1.5], [1.5, 76, .5], [2, 73, 1]]], [38, [54, 57, 62], [[0, 74, 3]]],
  ];
  function build(ctx) {
    a = ctx;
    out = a.createGain(); out.gain.value = .8;
    const c = a.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 4; out.connect(c); c.connect(a.destination);
    const len = a.sampleRate * 2.8 | 0, ir = a.createBuffer(2, len, a.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const b = ir.getChannelData(ch); for (let i = 0; i < len; i++) b[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3.2; }
    wet = a.createConvolver(); wet.buffer = ir; const wg = a.createGain(); wg.gain.value = .5; wet.connect(wg); wg.connect(out);
    hiss = a.createBuffer(1, a.sampleRate * 2, a.sampleRate); const n = hiss.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
    next = a.currentTime + .6; bar = 0;
  }
  const send = (n, w = 1) => { n.connect(out); const s = a.createGain(); s.gain.value = w; n.connect(s); s.connect(wet); };
  function piano(m, t, dur, vol) {
    const g = a.createGain(), end = t + dur * BEAT + 1.6; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(vol * .3, t + .5); g.gain.exponentialRampToValueAtTime(.0001, end); send(g, .7);
    [[1, 1], [2, .3], [3, .1], [4.02, .04]].forEach(([k, v]) => { const o = a.createOscillator(), q = a.createGain(); o.frequency.value = hz(m) * k; q.gain.value = v; o.connect(q); q.connect(g); o.start(t); o.stop(end); });
  }
  function bow(m, t, dur, vol) { // tiếng đàn dây có rung
    const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain(), v = a.createOscillator(), vg = a.createGain(), T = dur * BEAT;
    o.type = 'sawtooth'; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.value = 1500; v.frequency.value = 5.2; vg.gain.value = hz(m) * .005; v.connect(vg); vg.connect(o.frequency);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.22, T * .4)); g.gain.setValueAtTime(vol, t + T * .8); g.gain.linearRampToValueAtTime(0, t + T + .3);
    o.connect(f); f.connect(g); send(g, 1); o.start(t); v.start(t); o.stop(t + T + .4); v.stop(t + T + .4);
  }
  function measure() {
    const [low, chord, tune] = SONG[bar % 16], round = (bar / 16 | 0) % 2, t = next, j = () => Math.random() * .018;
    piano(low, t + j(), 2.6, .17);
    for (const b of [1, 2]) chord.forEach((m, i) => piano(m, t + b * BEAT + i * .02 + j(), 1, .045));
    for (const [b, m, d] of tune) { piano(m, t + b * BEAT + j(), d, round ? .09 : .16); if (round) bow(m, t + b * BEAT, d, .045); }
    chord.forEach(m => bow(m, t, 3, .012));
    next += BEAT * 3; bar++;
  }
  function noise(t, dur, f0, f1, vol, type = 'bandpass', q = .8) {
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = hiss; s.loop = true; f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .25); g.gain.linearRampToValueAtTime(0, t + dur);
    s.connect(f); f.connect(g); send(g, .35); s.start(t, Math.random()); s.stop(t + dur + .05);
  }
  const ok = () => a && on && a.state !== 'suspended';
  return {
    build, fill: until => { while (next < until) measure(); },
    start() {
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
      try { build(new (window.AudioContext || window.webkitAudioContext)()); a.resume(); } catch (e) { a = null; return; }
      if (useSong) {
        try { vol = a.createGain(); vol.gain.value = .7; a.createMediaElementSource(song).connect(vol); vol.connect(a.destination); } catch (e) {}
        song.play().catch(() => { if (song.error) useSong = false; });
      }
      noise(a.currentTime + .05, .9, 500, 1800, .12); if (!useSong) this.chime();
      ticker = setInterval(() => {
        if (!ok()) return;
        if (next < a.currentTime) next = a.currentTime + .1;
        if (!useSong) this.fill(a.currentTime + 1);
        if (cur === 0) for (let i = 0; i < 2; i++) if (Math.random() < .5) noise(a.currentTime + Math.random() * .3, .018, 2600, 1500, R(.03, .12)); // bấc gỗ nổ lách tách
      }, 300);
    },
    song, hasSong: () => useSong,
    // Dời bài hát êm: nhỏ dần, nhảy tới giây t, lớn lại
    glide(t, then) {
      const v = vol && vol.gain, n = a.currentTime; if (v) { v.setValueAtTime(.7, n); v.linearRampToValueAtTime(0, n + .7); }
      setTimeout(() => { song.currentTime = t; if (v) { v.setValueAtTime(0, a.currentTime); v.linearRampToValueAtTime(.7, a.currentTime + .8); } then(); }, 750);
    },
    set(v) { on = v; if (a) on ? a.resume() : a.suspend(); if (a && useSong) on ? song.play().catch(() => {}) : song.pause(); },
    pause(h) { if (!a || !on) return; h ? a.suspend() : a.resume(); if (useSong) h ? song.pause() : song.play().catch(() => {}); },
    wipe() { if (ok()) for (let i = 0; i < 4; i++) noise(a.currentTime + i * .2, .3, i % 2 ? 900 : 2100, i % 2 ? 2100 : 900, .1); },
    brush() { if (ok() && a.currentTime > lastBrush) { lastBrush = a.currentTime + R(.3, .55); noise(a.currentTime, R(.14, .28), R(1500, 2600), R(900, 1500), .05); } },
    knock() { if (ok()) for (const d of [0, .24, .48]) { const t = a.currentTime + d, o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(210, t); o.frequency.exponentialRampToValueAtTime(95, t + .09); g.gain.setValueAtTime(.4, t); g.gain.exponentialRampToValueAtTime(.001, t + .14); o.connect(g); send(g, .5); o.start(t); o.stop(t + .16); noise(t, .04, 1400, 500, .22); } },
    creak() { if (ok()) for (let i = 0; i < 26; i++) { const t = a.currentTime + i * .055 + Math.random() * .02; noise(t, .035, 520 + 260 * Math.sin(i / 5), 430 + 200 * Math.sin(i / 4), .13 * Math.sin((i + 1) / 27 * 3.14), 'bandpass', 14); } },
    step() { if (ok()) noise(a.currentTime, .13, 900, 260, .11); },
    chime() { if (a && !useSong) [74, 81, 86, 90].forEach((m, i) => piano(m, a.currentTime + .15 + i * .13, 2, .06)); },
    boom(p = 1) { if (ok()) { const t = a.currentTime; noise(t, .9, 190, 50, .05 * p, 'lowpass'); for (let i = 0; i < 9; i++) noise(t + .3 + Math.random() * .9, .03, 3200, 2000, .025); } },
  };
})();

// ---------- Hạt sáng, đèn trời, pháo hoa ----------
let W, H, streams = [], bits = [], lamps = [], shots = [], lit = false, show = false, dark = 0, last = 0, nextShot = 0, nextLamp = 0, cur = 0;
// Đốm sáng nhoè, không có lõi trắng gắt
const dots = {};
for (const col of COLS) {
  const d = dots[col] = document.createElement('canvas'); d.width = d.height = 64;
  const x = d.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, col); g.addColorStop(.22, col + 'cc'); g.addColorStop(.5, col + '33'); g.addColorStop(1, col + '00');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
}
const dot = (col, x, y, r) => c.drawImage(dots[col], x - r, y - r, r * 2, r * 2);

function size() {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * d; cv.height = H * d;
  c.setTransform(d, 0, 0, d, 0, 0);
  streams = Array.from({length: 90}, () => ({x: R(0, W), y: R(0, H * .78), t: R(0, 1), r: R(2, 4.5), col: pick(['#8fc0d0', '#f0d27a', '#dbeadf', '#4f8fbb'])}));
}
size();

const dust = (x = R(0, W), y = H + 10, vx = R(-.2, .2), vy = R(-.8, -.25)) =>
  bits.push({k: 'dust', x, y, vx, vy, r: R(4, 12), life: 1, d: R(.0015, .003), p: R(0, 6), col: pick(COLS.slice(0, 3))});
const lamp = (y = H + 60) => { const z = R(.3, 1); lamps.push({x: R(0, W), y, z, v: z * R(.4, .75), p: R(0, 6)}); lamps.sort((a, b) => a.z - b.z); };

function burst(x, y, {n = 90, power = 4.5, col = pick(COLS), fall = .016, slow = .007} = {}) {
  sound.boom(power);
  if (bits.length > 1300) return;
  for (let i = 0; i < n; i++) {
    const t = R(0, Math.PI * 2), v = power * Math.sqrt(R(.02, 1));
    bits.push({k: 'spark', x, y, vx: Math.cos(t) * v, vy: Math.sin(t) * v, r: R(4, 9), life: 1, d: R(slow, slow * 1.8), g: fall, p: R(0, 6), col: Math.random() < .8 ? col : '#fff0cf'});
  }
}
const rocket = (x, y, o) => cur === LAST && bits.push({k: 'rocket', x, y: H + 10, vx: 0, vy: -(H + 10 - y) / 62, r: 7, life: 1, d: 0, ty: y, o, col: '#ffdf9e'});

function drawLamp(l, t) {
  const w = 34 * l.z, h = 44 * l.z;
  c.save(); c.translate(l.x + Math.sin(t / 1900 + l.p) * 16 * l.z, l.y); c.rotate(Math.sin(t / 1600 + l.p) * .08);
  c.globalAlpha = .5; dot('#ffdf9e', 0, h * .15, w * 2);
  c.globalAlpha = .4 + .55 * l.z;
  const g = c.createLinearGradient(0, -h / 2, 0, h / 2);
  g.addColorStop(0, '#dd9066'); g.addColorStop(.6, '#ffcb82'); g.addColorStop(1, '#fff4cf');
  c.fillStyle = g; c.beginPath(); c.moveTo(-w * .32, h / 2);
  c.bezierCurveTo(-w * .46, h * .1, -w * .62, -h * .5, 0, -h * .5);
  c.bezierCurveTo(w * .62, -h * .5, w * .46, h * .1, w * .32, h / 2);
  c.quadraticCurveTo(0, h * .58, -w * .32, h / 2); c.fill();
  c.restore();
}

function frame(t) {
  const k = Math.min((t - last) / 16.7 || 1, 2.5); last = t;
  if (cur === 0 && !lit) return void requestAnimationFrame(frame);
  c.clearRect(0, 0, W, H);
  dark += ((THEME[cur].stars ? 1 : 0) - dark) * .05 * k;
  // Nét cọ trôi theo dòng xoáy cho bầu trời đêm chuyển động
  c.lineCap = 'round';
  if (dark > .05) for (const s of streams) {
    const U = Math.min(W, 620), a = flow((s.x - W / 2) / U + .5, s.y / U, THEME[cur].stars, THEME[cur].eddy);
    s.x += Math.cos(a) * .55 * k; s.y += Math.sin(a) * .55 * k; s.t += .004 * k;
    if (s.t > 1 || s.x < -20 || s.x > W + 20 || s.y > H * .8) { s.t = 0; s.x = R(0, W); s.y = R(0, H * .78); }
    c.globalAlpha = dark * .6 * Math.sin(Math.max(0, s.t) * Math.PI); c.strokeStyle = s.col; c.lineWidth = s.r;
    c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - Math.cos(a) * 15, s.y - Math.sin(a) * 15); c.stroke();
  }
  if (dark > .6 && t > nextShot) { shots.push({x: R(W * .4, W * 1.2), y: R(0, H * .28), v: R(5, 8), life: 1}); nextShot = t + R(1600, 3800); }
  if (lit && t > nextLamp) { if (dark > .9 && (show || cur === LAST)) lamp(); nextLamp = t + (show ? 330 : 1500); }
  if (lit && bits.length < 300 && Math.random() < .14 * k) dust();

  shots = shots.filter(m => m.life > 0);
  for (const m of shots) {
    m.x -= m.v * k; m.y += m.v * .42 * k; m.life -= .012 * k;
    const g = c.createLinearGradient(m.x, m.y, m.x + 120, m.y - 50);
    g.addColorStop(0, '#fff6e0'); g.addColorStop(1, '#fff6e000');
    c.globalAlpha = Math.max(0, Math.sin(m.life * Math.PI)) * .8; c.strokeStyle = g; c.lineWidth = 1.6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(m.x, m.y); c.lineTo(m.x + 120, m.y - 50); c.stroke();
  }
  lamps = lamps.filter(l => l.y > -70);
  for (const l of lamps) { l.y -= l.v * k * (show ? 1.7 : 1); drawLamp(l, t); }

  const now = bits; bits = [];
  for (const b of now) {
    b.life -= b.d * k; b.x += b.vx * k; b.y += b.vy * k;
    if (b.k === 'rocket' && b.y <= b.ty) { burst(b.x, b.y, b.o); continue; }
    if (b.life <= 0 || b.y > H + 40) continue;
    bits.push(b);
    if (b.k !== 'rocket') {
      b.x += Math.sin(t / 800 + b.p) * .25 * k;
      if (b.k === 'spark') { const f = .968 ** k; b.vx *= f; b.vy = b.vy * f + b.g * k; }
    }
    const o = Math.min(1, b.life * 1.5), sp = Math.hypot(b.vx, b.vy) || 1, l = Math.min(13, 3 + sp * 3);
    c.globalAlpha = o * .4; dot(b.col, b.x, b.y, b.r * 1.5);
    c.globalAlpha = o; c.strokeStyle = b.col; c.lineWidth = b.r * .42;
    c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(b.x - b.vx / sp * l, b.y - b.vy / sp * l); c.stroke();
  }
  c.globalAlpha = 1;
  if (!calm) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);


const SPRITE = {di0: "assets/sprites/di0.webp", di1: "assets/sprites/di1.webp", di2: "assets/sprites/di2.webp", di3: "assets/sprites/di3.webp", di4: "assets/sprites/di4.webp", di5: "assets/sprites/di5.webp", hello0: "assets/sprites/hello0.webp", hello1: "assets/sprites/hello1.webp", show0: "assets/sprites/show0.webp", show1: "assets/sprites/show1.webp"};
// Hoạ sĩ: quét nhiều lớp từ nét to tới nét nhỏ, hai khuôn mặt tỉa sau cùng
let studio = () => {}, easel = () => {};
(function () {
  const box = $('#studio'), img = $('#real'), art = $('#art'), g = art.getContext('2d'), man = $('#man');
  const AW = art.width, AH = art.height, FACE = [[.408, .258], [.556, .314]];
  img.onerror = () => box.remove();
  let px, plan = [], idx = 0, seen = false, grown = false, clock = 0, prev = 0, tx = .3, ty = .2, mx = 40, tipCol = '#f4cf55', bye = 0;

  // ---------- Van Gogh gõ cửa, bước ra chào ----------
  const HELLO = [['Xin chào, tôi là Van Gogh.', 'hello'], ['Cậu chủ Nhật Linh nhờ tôi ra đây, vẽ tặng cô một bức tranh.', 'show'], ['Cậu ấy thích bức này lắm.', 'show'], ['Còn vẽ gì thì cô chờ chút nha.', 'hello']];
  // Ảnh thật hiện ra đúng 1:57 của bài hát. Mỗi câu kèm thứ tự ưu tiên, ít thời gian thì bớt câu
  const DROP = 116.5;
  const CHAT = [[1, 'Tranh có hai người. Khoan, cô đừng đoán vội.'], [6, 'Tôi quen vẽ trời sao với đồng lúa, vẽ người thì phải ngắm kỹ hơn.'], [2, 'Tấm này cậu ấy không tự chụp đâu, có người gửi cho cậu ấy đó.'], [4, 'Ai gửi hả? Vẽ xong tôi nói.'],
    [7, 'Cậu chủ dặn tôi đừng vẽ ẩu.'], [5, 'Màu xanh này là áo tốt nghiệp. Cô thấy quen không?'], [8, 'Thêm chút vàng cho ấm.'], [9, 'Cô cứ nghe nhạc đi, sắp xong rồi.'], [3, 'Còn hai khuôn mặt nữa thôi.'], [10, 'Cô nhìn kỹ nha.']];
  let work = [], gliding = false, pace = .5;
  const synced = () => sound.hasSong() && !sound.song.paused && sound.song.currentTime > 0;
  function aim() { // canh lại nhịp vẽ mỗi khi bắt đầu hoặc quay lại trang
    if (!plan.total || bye) return;
    const end = plan.total + .5, left = (end - clock) / end; let secs = (end - clock) / pace;
    if (synced()) {
      secs = DROP - sound.song.currentTime; const lo = 16 * left + 3, hi = 64 * left + 3;
      if (secs < lo || secs > hi) { secs = secs < lo ? 34 * left + 4 : hi; gliding = true; sound.glide(DROP - secs, () => gliding = false); }
    }
    const n = Math.max(1, Math.min(CHAT.length, secs / 5.4 | 0)), said = work.filter(w => w[2]).map(w => w[1]);
    const keep = CHAT.filter(c => !said.includes(c[1])).sort((p, q) => p[0] - q[0]).slice(0, n);
    work = CHAT.filter(c => keep.includes(c)).map((c, k) => [clock + (end - clock) * (.015 + .97 * k / keep.length), c[1], false]);
    work.unshift(...said.map(t => [-1, t, true]));
  }
  const talk = $('#talk'), words = $('#talk span'), gate = $('#gate'), pics = {}, OPEN = [100, 70, 175, 435];
  for (const n of ['di0', 'di1', 'di2', 'di3', 'di4', 'di5', 'hello0', 'hello1', 'show0', 'show1']) { pics[n] = new Image(); pics[n].src = SPRITE[n]; }
  let door, frame, met = false, gt = 0, line = -1, text = '', shown = 0, rest = 0, wk = 0;
  const say = s => { text = s; shown = 0; rest = 0; words.textContent = ''; talk.classList.remove('wait'); talk.classList.add('up'); };
  const speak = dt => { // chữ hiện dần theo lời nói
    if (shown < text.length) { shown = Math.min(text.length, shown + dt * 24); words.textContent = text.slice(0, shown | 0); return true; }
    rest += dt; return false;
  };
  talk.parentNode.addEventListener('click', () => { if (met || line < 0) return; if (shown < text.length) shown = text.length - .01; else rest = 99; });

  function oil(w, h, col, dir, layers) {
    const e = document.createElement('canvas'), q = e.getContext('2d'); e.width = w * 2; e.height = h * 2; q.scale(2, 2);
    for (const [n, wd, len] of layers) for (let i = 0; i < n; i++) {
      const x = R(0, w), y = R(0, h), v = col(x, y); if (!v) continue;
      const a = dir(x, y) + R(-.12, .12), l = len * R(.6, 1.3) / 2, j = R(-9, 9);
      const X = Math.cos(a) * l, Y = Math.sin(a) * l; if (!col(x + X, y + Y) || !col(x - X, y - Y)) continue;
      stroke(q, [[x - X, y - Y], [x + R(-.5, .5), y], [x + X, y + Y]], wd * R(.7, 1.2), v.map(k => k + j), 1);
    }
    return [e, q];
  }
  function carpenter() {
    const [, , w, h] = OPEN, P = [[17, 20, 63, 165], [95, 20, 63, 165], [17, 215, 63, 198], [95, 215, 63, 198]];
    const leaf = (x, y) => {
      if (x < 0 || y < 0 || x > w || y > h) return null;
      let c = mix(hex('#3f7f7a'), hex('#5fa394'), .5 + .5 * Math.sin(x * .9 + Math.sin(y / 60) * 2)), k = 0;
      for (const [a, b, u, v] of P) if (x > a && y > b && x < a + u && y < b + v) {
        const l = x - a, t = y - b, r = a + u - x, d = b + v - y, e = Math.min(l, t, r, d);
        k = e < 7 ? (e === l || e === t ? -.62 : .5) : e < 10 ? .22 : e < 12 ? -.25 : .1; break;
      }
      if (x < 3 || x > w - 3) k = -.5;
      k += .16 - y / h * .3;
      return mix(c, k < 0 ? [14, 38, 48] : [226, 240, 200], Math.min(.8, Math.abs(k)));
    };
    let q; [door, q] = oil(w, h, leaf, (x, y) => { for (const [a, b, u, v] of P) if (x > a && x < a + u && (Math.abs(y - b - 4) < 4 || Math.abs(y - b - v + 4) < 4)) return 0; return Math.PI / 2; }, [[1500, 9, 40], [5200, 3.4, 20], [7000, 1.7, 9]]);
    q.fillStyle = '#1b2f34aa'; q.beginPath(); q.ellipse(151, 206, 10, 11, 0, 0, 7); q.fill(); // nắm cửa đồng
    for (let r = 8; r > 0; r -= .8) for (let a = 0; a < 6.3; a += .5) stroke(q, [[148 + Math.cos(a) * r, 202 + Math.sin(a) * r], [148 + Math.cos(a + .5) * r, 202 + Math.sin(a + .5) * r]], 2, mix(hex('#b07a26'), Math.cos(a + 2.3) > 0 ? hex('#fff0b4') : hex('#4d2f12'), Math.abs(Math.cos(a + 2.3)) * r / 9), 1);
    stroke(q, [[145, 198], [147, 197]], 2.6, [255, 252, 225], 1);
    const B = 24, T = 34, wood = (x, y) => {
      if (x < 0 || y < 0 || x > w + 2 * B || y > h + T || (x > B && x < w + B && y > T)) return null;
      const side = y > T || x < y * .7 || w + 2 * B - x < y * .7, e = side ? (x < B + 9 ? x : w + 2 * B - x) : y, m = side ? B : T, left = x < w / 2;
      let k = e < 3 ? .35 : e < 6 ? -.3 : e > m - 4 ? -.6 : e > m - 8 ? .3 : .08; if (side && !left) k -= .16;
      return mix(mix(hex('#b57a3a'), hex('#d9a55a'), .5 + .5 * Math.sin((side ? x : y) * 1.6 + Math.sin((side ? y : x) / 40))), k < 0 ? [52, 28, 20] : [255, 232, 170], Math.min(.8, Math.abs(k)));
    };
    [frame] = oil(w + 2 * B, h + T, wood, (x, y) => y > T || x < y * .7 || w + 2 * B - x < y * .7 ? Math.PI / 2 : 0, [[2600, 6, 22], [9000, 2.6, 13], [8000, 1.5, 7]]);
  }
  const ease = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); };
  function hall(dt) {
    const T0 = gt; gt += dt; const at = v => T0 < v && gt >= v;
    if (at(.9)) sound.knock();
    if (at(2.3)) sound.creak();
    const open = ease((gt - 2.3) / 1.7), p = Math.min(1, Math.max(0, (gt - 3.7) / 3.6)), q = gate.getContext('2d'), D = Math.min(devicePixelRatio || 1, 2);
    const walking = gt > 3.7 && p < 1; if (walking) { const o = wk; wk += dt * 7.5; if ((o / 3 | 0) !== (wk / 3 | 0)) sound.step(); }
    if (p === 1 && line < 0 && gt > 7.6) { line = 0; say(HELLO[0][0]); }
    let busyMouth = false;
    if (line >= 0) { busyMouth = speak(dt); if (!busyMouth) { talk.classList.add('wait'); if (rest > 1.5 + text.length * .028) { if (++line < HELLO.length) say(HELLO[line][0]); else { met = true; aim(); talk.classList.remove('up', 'wait'); box.classList.remove('meet'); return; } } } }
    const cw = Math.round(gate.clientWidth * D), ch = Math.round(gate.clientHeight * D); if (gate.width !== cw) { gate.width = cw; gate.height = ch; }
    q.setTransform(cw / 525, 0, 0, ch / 680, cw * 75 / 525, ch * 80 / 680); q.clearRect(-75, -80, 525, 680);
    const [x, y, w, h] = OPEN, sh = q.createRadialGradient(187, 0, 10, 187, 0, 165); sh.addColorStop(0, '#3b2410aa'); sh.addColorStop(1, '#3b241000');
    q.save(); q.translate(0, 508); q.scale(1, .13); q.fillStyle = sh; q.fillRect(0, -170, 375, 340); q.restore();
    const man = () => {
      const k = Math.pow(p, 1.25), s = 2 + 1.35 * k, foot = 497 + 168 * k, pose = line < 0 ? null : HELLO[Math.min(line, HELLO.length - 1)][1];
      const bob = walking ? Math.abs(Math.sin(wk / 6 * 6.283)) * 1.4 * s : Math.sin(gt * 1.7) * .25 * s, tilt = walking ? Math.sin(wk / 6 * 6.283) * .012 : Math.sin(gt * 1.1) * .006;
      q.save(); q.translate(187 + 9 * k, foot - bob); q.rotate(tilt);
      if (p < 1) q.drawImage(pics['di' + ((wk | 0) % 6)], -46 * s, -191 * s, 92 * s, 190 * s);
      else { const o = busyMouth && Math.sin(gt * 21) + Math.sin(gt * 13.3) > -.1 ? 1 : 0; q.drawImage(pics[(pose || 'show') + o], -56 * s, -191 * s, 102 * s, 147 * s); }
      q.restore();
    };
    q.save(); q.beginPath(); q.rect(x, y, w, h); q.clip();
    ensure(NIGHT); const n = bgs[NIGHT], sw = n.width * .8; q.drawImage(n, n.width * .2, 0, sw, sw * h / w, x, y, w, h);
    const gl = q.createRadialGradient(187, 300, 10, 187, 300, 230); gl.addColorStop(0, 'rgba(255,222,140,' + .75 * open + ')'); gl.addColorStop(1, 'rgba(255,190,90,0)'); q.fillStyle = gl; q.fillRect(x, y, w, h);
    if (p < .12) man();
    const th = open * 1.42 + (T0 > .9 && T0 < 1.6 ? Math.abs(Math.sin((T0 - .9) * 13)) * .008 : 0), N = 44, F = 620, pj = u => { const k = F / (F + u * w * Math.sin(th)); return [187 + (x + u * w * Math.cos(th) - 187) * k, 270 + (y - 270) * k, 270 + (y + h - 270) * k]; };
    for (let i = 0; i < N; i++) { const [a, b, c1] = pj(i / N), [a2] = pj((i + 1) / N); if (a2 - a < .02) continue; q.drawImage(door, i / N * door.width, 0, door.width / N, door.height, a, b, a2 - a + .7, c1 - b); q.fillStyle = 'rgba(10,22,44,' + .5 * Math.sin(th) + ')'; q.fillRect(a, b, a2 - a, c1 - b); }
    q.restore();
    q.drawImage(frame, x - 24, y - 34, w + 48, h + 34);
    if (p >= .12) man();
  }

  function build() {
    const w = 472, h = 590, s = document.createElement('canvas'); s.width = w; s.height = h;
    const q = s.getContext('2d', {willReadFrequently: true}), ih = img.naturalWidth * 1.25;
    q.drawImage(img, 0, (img.naturalHeight - ih) * .6, img.naturalWidth, ih, 0, 0, w, h);
    px = q.getImageData(0, 0, w, h).data;
    const P = (x, y) => { const i = (Math.min(h - 1, Math.max(0, y | 0)) * w + Math.min(w - 1, Math.max(0, x | 0))) * 4; return [px[i], px[i + 1], px[i + 2]]; };
    const lum = (x, y) => { const c = P(x, y); return c[0] * .3 + c[1] * .6 + c[2] * .1; };
    const make = (x, y, wd, len, near) => {
      let col = P(x * w, y * h);
      const hi = Math.max(...col), lo = Math.min(...col), sat = (hi - lo) / (hi + 1), m = (hi + lo) / 2;
      if (!near) {
        col = col.map(v => m + (v - m) * 1.45);
        if (sat < .16) col = mix(col, hex(m > 125 ? pick(['#f3dc95', '#a9cbd0', '#f7ecc4', '#e8c472']) : pick(['#2c5a86', '#3f6f7c', '#6b5a7a'])), m > 125 ? R(.5, .85) : R(.25, .55));
      }
      col = col.map(v => v + R(-9, 9));
      const pts = [[x * AW, y * AH]]; let cx = x * w, cy = y * h;
      for (let i = 0; i < 4; i++) {
        const gx = lum(cx + 2, cy) - lum(cx - 2, cy), gy = lum(cx, cy + 2) - lum(cx, cy - 2);
        const a = Math.hypot(gx, gy) > 11 ? Math.atan2(gx, -gy) : flow(cx / w * 1.1, cy / w * 1.1 + .2, false);
        cx += Math.cos(a) * len / 4 * w / AW; cy += Math.sin(a) * len / 4 * h / AH;
        pts.push([cx / w * AW, cy / h * AH]);
      }
      return {pts, wd, col, x, y};
    };
    const layer = (n, wd, len, bands, secs) => {
      const list = [];
      for (let i = 0; i < n; i++) { const b = i / n * bands, row = b | 0, u = b - row; list.push(make(Math.min(1, Math.max(0, (row % 2 ? 1 - u : u) + R(-.09, .09))), (row + R(-.15, 1.15)) / bands, wd * R(.7, 1.25), len * R(.7, 1.2))); }
      plan.push({list, secs});
    };
    layer(520, 40, 95, 4, 3); layer(1900, 19, 52, 5, 3.6); layer(5600, 8.5, 25, 6, 4); layer(9000, 4.6, 14, 6, 4);
    const fine = [];
    for (const [fx, fy] of FACE) for (let i = 0; i < 4200; i++) {
      const a = R(0, 6.3), r = Math.sqrt(R(0, 1)); const x = fx + Math.cos(a) * r * .1, y = fy + Math.sin(a) * r * .1;
      const v = P(x * w, y * h), hi = Math.max(...v), lo = Math.min(...v);
      if (hi > 150 && (hi - lo) / hi < .13) continue; // bỏ qua mảng tường quanh đầu
      fine.push(make(x, y, R(1.8, 3.6), 7, true));
    }
    plan.push({list: fine, secs: 3.4});
    let t = 0; for (const l of plan) { l.t0 = t; t += l.secs; l.i = 0; } plan.total = t;
  }

  // Lúa trước mặt, che chân hoạ sĩ và chân giá vẽ
  function wheat() {
    const el = $('#wheat'), w = el.clientWidth, h = el.clientHeight, d = Math.min(devicePixelRatio || 1, 2), q = el.getContext('2d');
    el.width = w * d; el.height = h * d; q.scale(d, d);
    const C = ['#c98a2e', '#e9b645', '#a86f28', '#f6d678', '#d9a03a', '#8f7a34'].map(hex);
    for (let i = 0; i < 1500; i++) {
      const u = i / 1500, y = h * (.32 + u * .8), x = R(-8, w + 8), l = h * R(.2, .36), a = -Math.PI / 2 + .28 * Math.sin(x / 38 + u * 3) + R(-.12, .12);
      const P = [0, .5, 1].map(k => [x + Math.cos(a + k * .25) * l * k, y + Math.sin(a) * l * k]), col = mix(pick(C), pick(C), R(0, 1));
      stroke(q, P, R(2, 3.6), col, .97);
      if (i % 3 === 0) { const [ex, ey] = P[2]; for (let j = 0; j < 4; j++) stroke(q, [[ex, ey + j * 4], [ex + (j % 2 ? 4 : -4), ey + j * 4 - 5]], 2.6, mix(col, hex('#fbe39a'), .45), 1); }
    }
  }

  // Tay hai khớp: vai cố định, đầu cọ luôn chạm đúng chỗ đang vẽ
  const K = 2.2, L1 = 29 * K, L2 = 62 * K;
  let ax = 230, ay = 160, rise = 0;
  function pose(t) {
    const X = 92 + tx * 236, Y = 40 + ty * 295;
    const want = bye ? -230 : Math.min(186, Math.max(28, X - 128));
    mx += Math.max(-1.9, Math.min(1.9, (want - mx) * .05));
    rise += ((bye ? 0 : Math.min(50, Math.max(0, (175 - Y) * .4))) - rise) * .06;
    const my = 540 - rise + Math.sin(t / 900) * 1.2, lean = bye ? 0 : (X - mx - 130) * .03;
    man.setAttribute('transform', `translate(${mx} ${my}) rotate(${lean})`);
    const k = lean * Math.PI / 180, sx = mx + 4.4 * K + 138 * K * Math.sin(k), sy = my - 138 * K * Math.cos(k);
    const gx = bye ? sx + 105 : X + Math.sin(t / 70) * 3, gy = bye ? sy + 95 : Y + Math.cos(t / 90) * 3;
    ax += (gx - ax) * (bye ? .06 : .35); ay += (gy - ay) * (bye ? .06 : .35);
    const D = Math.max(L2 - L1 + 6, Math.min(L1 + L2 - 1, Math.hypot(ax - sx, ay - sy))), a = Math.atan2(ay - sy, ax - sx);
    const a1 = a + Math.acos((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D)), ex = sx + Math.cos(a1) * L1, ey = sy + Math.sin(a1) * L1;
    const a2 = Math.atan2(sy + Math.sin(a) * D - ey, sx + Math.cos(a) * D - ex), deg = v => v * 180 / Math.PI;
    $('#upper').setAttribute('transform', `translate(${sx} ${sy}) rotate(${deg(a1)})`);
    $('#fore').setAttribute('transform', `translate(${ex} ${ey}) rotate(${deg(a2)})`);
    $('#tip').setAttribute('stroke', tipCol);
  }

  function tick(t) {
    const dt = Math.min(.2, (t - prev) / 1000 || 0); prev = t;
    if (seen && !met) hall(dt);
    else if (seen || bye) {
      if (!bye && !gliding) {
        const end = plan.total + .5;
        if (synced()) { const left = DROP - sound.song.currentTime; if (left > .05 && left < 90) pace = Math.min(3, (end - clock) / left); else if (left <= .05 && left > -3) clock = end; }
        clock += dt * pace;
      }
      const next = !bye && work.find(w => !w[2]);
      if (next && clock > next[0]) { next[2] = true; say(next[1]); }
      if (text && talk.classList.contains('up')) { speak(dt); if (rest > (bye ? 5 : 2.6)) talk.classList.remove('up'); }
      if (!bye) {
        sound.brush();
        for (const l of plan) {
          const to = Math.min(l.list.length, Math.max(0, (clock - l.t0) / l.secs * l.list.length | 0));
          for (; l.i < to; l.i++) { const s = l.list[l.i]; stroke(g, s.pts, s.wd, s.col, .95); if (l.i === to - 1) { tx += (s.x - tx) * .14; ty += (s.y - ty) * .14; tipCol = rgb(s.col); } }
        }
        if (clock >= plan.total + .5) { bye = t; sound.chime(); box.classList.add('done'); setTimeout(() => say('Người gửi là cô đó, cô Thư.'), 2600); }
      } else if (t - bye > 3600) { box.classList.add('gone'); if (t - bye > 14000) return; }
      pose(t);
    }
    requestAnimationFrame(tick);
  }

  const start = () => {
    try { if (calm) throw 0; build(); } catch (e) { box.classList.remove('meet'); box.classList.add('done', 'gone'); return; }
    met || setTimeout(() => door || carpenter(), calm ? 2600 : 14000);
    pose(0); easel = () => { door || carpenter(); };
    // Chỉ vẽ khi trang này đang mở, qua trang khác thì hoạ sĩ dừng tay
    studio = v => { if (v && !grown) { grown = true; wheat(); door || carpenter(); } if (v && !seen && met) aim(); seen = v; };
    studio(cur === 3);
    requestAnimationFrame(tick);
  };
  img.complete && img.naturalWidth ? start() : img.addEventListener('load', start);
})();

// ---------- Lật trang: cọ quét bức tranh kế tiếp đè lên trang cũ ----------
const pages = [...document.querySelectorAll('.page')], bgs = [], ready = [];
// ---------- Đêm thả hoa đăng: sông đêm, phố bên kia bờ lên đèn, hoa đăng trôi. Em chạm thì cả sông sáng dần ----------
const river = (() => {
  const el = $('#river'), box = $('#candle'); let base, g, D, HZ, w0 = 0, h0 = 0, small = [], boats = [], gl, T = 0, prev = 0, going = false, at = -1, ping = [];
  const sheetOf = (w, h, f) => { const e = document.createElement('canvas'), q = e.getContext('2d'); e.width = Math.round(w * 2); e.height = Math.round(h * 2); q.scale(2, 2); q.lineCap = 'round'; f(q, w, h); return e; };
  const HUE = [['#c9487a', '#f29ab8', '#ffe3ea'], ['#c8662f', '#f6b06a', '#fff0cf'], ['#b04a8a', '#e6a0d0', '#fdeaff']];
  // một cánh sen: nét cọ chạy từ gốc ra chót cánh
  function petal(q, bx, by, a, L, w, hue, lit, bend = 0) {
    const [d, m, l] = hue.map(hex), n = Math.round(w * 1.15), sx = Math.sin(a), sy = -Math.cos(a);
    for (let i = 0; i <= n; i++) {
      const v = i / n * 2 - 1, e = Math.abs(v), pts = [], j = R(0, .1); for (let k = 0; k <= 9; k++) { const t = k / 9, wd = w * Math.sin(Math.pow(t, .72) * 3.05) * .5 * v, up = L * t, b = bend * t * t * L; pts.push([bx + sx * up - sy * wd + sy * -b * .0 + Math.cos(a) * b, by + sy * up + sx * wd + Math.sin(a) * b]); }
      for (let k = 0; k < 9; k++) { const t = (k + .5) / 9; let c = mix(mix(l, m, Math.min(1, t * .95)), d, Math.max(0, t - .62) * 1.5 + (e > .82 ? .34 : 0)); c = mix(c, v < 0 ? [255, 250, 240] : [96, 30, 80], .12 * e + j); if (lit) c = mix(c, [255, 214, 120], Math.max(0, .85 - t * 1.05)); stroke(q, [pts[k], pts[k + 1]], Math.max(1.2, w / n * 2.1), c, 1); }
    }
  }
  const back = (q, hue, lit, x = 150, y = 150) => { for (const [a, L, w] of [[-1.32, 112, 40], [1.32, 112, 40], [-.98, 122, 46], [.98, 122, 46], [-.62, 128, 50], [.62, 128, 50], [-.26, 130, 50], [.26, 130, 50]]) petal(q, x + Math.sin(a) * 22, y, a, L, w, hue, lit, a > 0 ? .1 : -.1); };
  const front = (q, hue, lit, x = 150, y = 160) => { for (const [a, L, w] of [[-1.5, 124, 38], [1.5, 124, 38], [-1.12, 100, 46], [1.12, 100, 46], [-.7, 82, 50], [.7, 82, 50], [-.3, 72, 48], [.3, 72, 48], [0, 62, 52]]) petal(q, x + Math.sin(a) * 26, y, a, L, w, hue, lit, a > 0 ? -.16 : .16); };
  function measure() {
    w0 = W; h0 = H; D = Math.min(devicePixelRatio || 1, 2); el.width = Math.round(W * D); el.height = Math.round(H * D); g = el.getContext('2d'); HZ = H * .43;
    base = document.createElement('canvas');
    paint(base, {stops: [[0, '#0b1a45'], [.2, '#15356f'], [.36, '#2b6390'], [.44, '#3f8598'], [.6, '#173f6c'], [1, '#0a1c44']], acc: ['#3f7fb4', '#0f2352', '#79b4b8'], land: .43, stars: [[.86, .16, .075], [.13, .2, .085], [.5, .07, .045], [.68, .44, .045], [.33, .5, .05], [.98, .5, .05], [.03, .55, .045]], eddy: [[.5, .33, .3, 1]], field: ['#1d4f7c', '#123763', '#2f6f94', '#0f2b58'], mode: 'water', extra: town});
    if (!small.length) {
      small = HUE.map(h => [0, 1].map(l => sheetOf(300, 190, q => { back(q, h, l); if (l) { q.save(); q.globalCompositeOperation = 'lighter'; const r = q.createRadialGradient(150, 112, 0, 150, 112, 74); r.addColorStop(0, 'rgba(255,240,180,.95)'); r.addColorStop(.3, 'rgba(255,196,90,.6)'); r.addColorStop(1, 'rgba(255,150,60,0)'); q.fillStyle = r; q.fillRect(0, 0, 300, 190); q.restore(); } else { q.fillStyle = '#f4e6cc'; q.fillRect(140, 88, 20, 46); } front(q, h, l); if (!l) { q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(12,24,70,.56)'; q.fillRect(0, 0, 300, 190); } })));
      gl = sheetOf(128, 128, q => { const r = q.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,226,140,.9)'); r.addColorStop(.35, 'rgba(255,180,80,.34)'); r.addColorStop(1, 'rgba(255,150,60,0)'); q.fillStyle = r; q.fillRect(0, 0, 128, 128); });
      for (const [id, f] of [['#petalB', back], ['#petalF', front]]) { const e = $(id), q = e.getContext('2d'); e.width = 900; e.height = 570; q.scale(3, 3); q.lineCap = 'round'; f(q, HUE[0], 1); }
      for (let i = 0; i < 46; i++) { const u = Math.pow((i + .5) / 46, 1.35); boats.push({x: (i * .618 + .13) % 1 * 1.3 - .15, u, k: i % 3, p: R(0, 6), v: R(.5, 1.2) * (i % 2 ? 1 : -1), on: i % 4 === 1 ? 1 : 0, first: i % 4 === 1}); }
    }
  }
  function town(q, w, h) { // phố bên kia sông, đèn soi dài xuống nước
    const y = h * .43;
    for (let i = 0; i < 330; i++) { const x = R(-10, w), t = (Math.sin(x / w * 9) + Math.sin(x / w * 21 + 2) * .5) * 7 + 21, yy = y - R(0, t); stroke(q, [[x, yy], [x + 9, yy - 2], [x + 18, yy]], 6, mix(hex('#0c1f46'), hex(pick(['#1c3f66', '#17305c', '#24526e'])), R(0, 1)), 1); }
    for (let i = 0; i < 19; i++) { const x = w * (i + R(.1, .9)) / 19, b = R(13, 24), t = R(15, 40); for (let k = 0; k < b * t / 22; k++) { const X = x + R(0, b), Y = y - R(0, t); stroke(q, [[X, Y], [X + 1, Y + 5]], 4, mix(hex('#13264f'), hex('#3a5078'), R(0, .8)), 1); } line(q, [[x - 2, y - t], [x + b / 2, y - t - 8], [x + b + 3, y - t]], 3.6, '#5c3f52'); for (let k = 0; k < t / 11; k++) line(q, [[x + R(3, b - 3), y - 5 - k * 10], [x + R(3, b - 3), y - 5 - k * 10]].map((p, i, a) => [a[0][0] + i * 2.4, p[1]]), 3.6, pick(['#ffd873', '#ffe9a4', '#f6a94a'])); }
    for (let i = 0; i < 13; i++) { // đèn bờ kè và vệt sáng
      const x = w * (i + .5 + R(-.22, .22)) / 13, L = h * R(.1, .27), c = pick([['#ffe28a', '#f6b94a', '#fff3c0'], ['#ffcf7a', '#ef8f3f', '#ffe9b0']]);
      for (let k = 0; k < 46; k++) { const t = Math.random() ** 1.25, yy = y + 4 + L * t, l = (4 + 9 * t) * (1.1 - t * .55); stroke(q, [[x - l + R(-3, 3), yy], [x + R(-1, 1), yy + R(-1, 1)], [x + l + R(-3, 3), yy]], R(2, 3.6), mix(hex(pick(c)), hex('#2f6f94'), t * .75), 1); }
      for (let a = 0; a < 6.28; a += .52) stroke(q, [[x + Math.cos(a) * 3, y - 8 + Math.sin(a) * 3], [x + Math.cos(a) * R(6, 9), y - 8 + Math.sin(a) * R(6, 9)]], 2, hex(pick(c)), 1); line(q, [[x - 1, y - 8], [x + 1, y - 8]], 6, '#fffbe0');
    }
    for (const [cx, cy, r] of [[.03, .8, 58], [.2, .93, 44], [.98, .74, 50], [.88, .9, 62], [.02, .98, 60]]) for (let a = R(0, 1), z = a + 6; a < z; a += .07) { const X = w * cx, Y = h * cy; stroke(q, [[X, Y], [X + Math.cos(a) * r * .5, Y + Math.sin(a) * r * .19], [X + Math.cos(a) * r, Y + Math.sin(a) * r * .36]], 5, mix(hex(pick(['#1f5a56', '#2f7a62', '#174552'])), hex('#7fb890'), Math.max(0, -Math.sin(a)) * R(0, .5)), 1); }
  }
  const line = (q, p, w, c) => stroke(q, p, w, hex(c), 1);
  const glint = (x, y, r, a) => { g.globalAlpha = a; g.drawImage(gl, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
  const wake = (x, y, s, a) => { g.lineCap = 'round'; for (let k = 0; k < 6; k++) { const l = s * (34 - k * 4) * (.8 + .25 * Math.sin(T * 2.2 + k * 1.7 + x)), X = x + Math.sin(T * 1.6 + k * 1.1 + x) * s * 7; g.globalAlpha = a * (.75 - k * .1); g.strokeStyle = k % 2 ? '#ffb45c' : '#ffe08c'; g.lineWidth = Math.max(1.2, s * 7); g.beginPath(); g.moveTo(X - l, y + s * (12 + k * 15)); g.lineTo(X + l, y + s * (12 + k * 15)); g.stroke(); } g.globalAlpha = 1; };
  function draw(dt, still) {
    if (w0 !== W || h0 !== H) measure(); T += dt; g.setTransform(D, 0, 0, D, 0, 0); g.drawImage(base, 0, 0, W, H);
    const since = at < 0 ? -1 : T - at; g.lineCap = 'round';
    for (let i = 0; i < 70; i++) { const t = i / 70, y = HZ + 6 + (H - HZ) * t, x = ((i * .618 + T * .012 * (i % 2 ? 1 : -1)) % 1 + 1) % 1 * W, l = 8 + 34 * t; g.globalAlpha = .1 + .3 * Math.max(0, Math.sin(T * 1.4 + i * 2.1)); g.strokeStyle = i % 4 ? '#8cc4cc' : '#ffdf9a'; g.lineWidth = 1.4 + 2.4 * t; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 2 - 2 * t, x + l, y); g.stroke(); } g.globalAlpha = 1;
    for (const [sx, sy, r] of [[.86, .16, 26], [.13, .2, 28], [.5, .07, 18]]) glint((sx - .5) * Math.min(W, 620) + W / 2, sy * Math.min(W, 620), r * 2.4, .3 + .14 * Math.sin(T * 1.7 + sx * 9));
    if (since >= 0) { // sóng lan từ hoa đăng của em
      const r = box.getBoundingClientRect(), x = r.left + r.width / 2, y = r.bottom - r.height * .1; for (const t0 of [0, .5, 1.1]) { const k = (since - t0) / 3; if (k > 0 && k < 1) { g.globalAlpha = (1 - k) * .8; g.strokeStyle = '#ffe2a0'; g.lineWidth = 3.5 - 2 * k; g.beginPath(); g.ellipse(x, y, 60 + W * 1.1 * k, 14 + H * .3 * k, 0, 0, 7); g.stroke(); } } g.globalAlpha = 1;
    }
    for (const b of boats) {
      const s = .055 + .33 * b.u, y = HZ + 12 + (H * .96 - HZ) * Math.pow(b.u, 1.15) + Math.sin(T * 1.1 + b.p) * s * 9; b.x += dt * b.v * (.004 + .008 * b.u); if (b.x > 1.18) b.x = -.18; if (b.x < -.18) b.x = 1.18;
      let x = b.x * W; if (b.u > .3 && !still) { const c = W / 2, d = x - c, m = W * (.2 + .34 * b.u); if (Math.abs(d) < m) x = c + (d < 0 ? -1 : 1) * (m * .55 + Math.abs(d) * .45 + W * .12); }
      if (since >= 0 && !b.first) { const t0 = .5 + (1 - b.u) * 2.5; if (since > t0 && !b.on) { if (b.u > .25) ping.push(1); } b.on = Math.min(1, Math.max(0, (since - t0) / .7)); }
      if (b.on) wake(x, y, s, b.on); const p = small[b.k], w = 300 * s, h = 190 * s, a = Math.sin(T * .9 + b.p) * .05; g.save(); g.translate(x, y); g.rotate(a); g.drawImage(p[0], -w / 2, -h * .86, w, h); if (b.on) { g.globalAlpha = b.on; g.drawImage(p[1], -w / 2, -h * .86, w, h); } g.restore(); if (b.on) glint(x, y - h * .4, 230 * s, b.on * (.72 + .12 * Math.sin(T * 5 + b.p * 3)));
    }
    if (ping.length) { sound.step(); ping.length = 0; }
    if (still) return; // bóng hoa đăng của em
    const r = box.getBoundingClientRect(), x = r.left + r.width / 2, y = r.bottom - r.height * .13, k = Math.min(1, Math.max(0, since / 1.4)), s = r.width / 300; g.globalAlpha = .5; g.fillStyle = '#081536'; g.beginPath(); g.ellipse(x, y + 4 * s, 128 * s, 17 * s, 0, 0, 7); g.fill(); g.globalAlpha = 1; if (k) { wake(x, y, s * .95, k); glint(x, y - r.height * .4, 270 * s, k * .8); }
  }
  function frame(now) { if (cur !== 0 && !busy) { going = false; return; } const dt = Math.min(.08, (now - prev) / 1000 || 0); prev = now; draw(dt); requestAnimationFrame(frame); }
  const go = () => { if (going || !base) return; if (calm) return draw(0); going = true; prev = performance.now(); requestAnimationFrame(frame); };
  setInterval(() => { if (cur === 0 && $('#open').classList.contains('ready')) go(); }, 500);
  return {go, light() { at = calm ? T - 9 : T; if (calm) draw(0); }, still() { draw(0, true); return el; }, art() { if (w0 !== W || h0 !== H) measure(); return base; }, get hz() { return HZ / H; }};
})();

THEME.forEach((_, i) => { const e = document.createElement('canvas'); e.className = 'bg'; $('#bgs').append(e); bgs.push(e); $('#dabs').append(document.createElement('i')); });
const gold0 = document.createElement('canvas'); gold0.className = 'bg'; gold0.id = 'gold0'; bgs[0].after(gold0);
const jobs = [];
const ensure = i => {
  if (ready[i]) return; ready[i] = true;
  if (i) { const j = jobs[i] || painting(bgs[i], THEME[i]); jobs[i] = null; while (!j.next().done); return; }
  for (const e of [bgs[0], gold0]) { const a = river.art(); e.width = a.width; e.height = a.height; e.getContext('2d').drawImage(a, 0, 0); }
};
// Vẽ trước các trang sau, mỗi nhịp vài phần nghìn giây để không khựng hình; trang kế tiếp được vẽ trước
let preparing = 0;
function prepare() {
  ensure(cur); const me = ++preparing;
  (function step() {
    if (me !== preparing) return; if (busy) return void setTimeout(step, 120); if (!ready[cur]) ensure(cur);
    let i = cur + 1; while (i <= LAST && ready[i]) i++; if (i > LAST) for (i = 0; i <= LAST && ready[i]; i++); if (i > LAST) return;
    if (!i) ensure(0); else { const j = jobs[i] = jobs[i] || painting(bgs[i], THEME[i]), t0 = performance.now(); let d; do d = j.next().done; while (!d && performance.now() - t0 < 6); if (d) { ready[i] = true; jobs[i] = null; } }
    setTimeout(step, 12);
  })();
}
let auto = false, primed = false, busy = false, timers = [], seenW = innerWidth, seenH = innerHeight;

function mark() {
  document.querySelectorAll('#dabs i').forEach((e, i) => e.classList.toggle('now', i === cur));
  bgs.forEach((e, i) => e.classList.toggle('now', i === cur)); gold0.classList.toggle('now', cur === 0);
  $('#next').classList.toggle('show', cur > 0 && cur < LAST);
}
function enter() {
  const p = pages[cur]; dress(cur); p.classList.add('now'); p.inert = false;
  timers = [...p.querySelectorAll('.see')].map((e, i) => setTimeout(() => e.classList.add('on'), 60 + (cur === 2 ? i && 5800 + i * 420 : i * 260)));
  studio(cur === 3);
  if (cur === 1 && !calm) [[.2, .2], [.8, .16], [.5, .3], [.25, .7], [.8, .74]].forEach(([x, y], i) => timers.push(setTimeout(() => burst(W * x, H * y, {n: 70, power: 4.5}), 500 + i * 650)));
  if (cur === 2 && !calm) { timers.push(setTimeout(() => sound.wipe(), 500), setTimeout(() => sound.step(), 4200)); }
  if (p.id === 'tale') unsend();
  if (cur > 4 && !primed) { primed = true; setTimeout(readyRoad, 1500); }
  road(cur === ROAD); if (p.id === 'days') tally();
}
// Gõ được hai chữ rồi xoá
function unsend() {
  const e = $('#unsent span'), t = 'Em ơi, ', at = (ms, n) => timers.push(setTimeout(() => e.textContent = t.slice(0, n), ms));
  e.textContent = '';
  for (let k = 0; k < 3; k++) { const b = 11600 + k * 5200; for (let i = 1; i <= t.length; i++) { at(b + i * 210, i); at(b + 3000 + i * 110, t.length - i); } }
}
function turn(to) {
  if (busy || !lit || to < 0 || to > LAST || to === cur) return;
  busy = true; ensure(to); sound.wipe(); studio(false); road(false); timers.forEach(clearTimeout);
  const old = pages[cur], fwd = to > cur; old.classList.remove('now'); old.inert = true; $('#next').classList.remove('show');
  const done = () => {
    cur = to; lamps = []; bits = []; mark(); w.clearRect(0, 0, cw, ch);
    old.querySelectorAll('.see').forEach(e => e.classList.remove('on'));
    enter(); setTimeout(() => busy = false, 350);
  };
  const el = $('#wipe'), w = el.getContext('2d'), art = to === 0 ? gold0 : bgs[to], cw = el.width = art.width, ch = el.height = art.height;
  if (calm) return done();
  const rows = 7, rh = ch / rows, hairs = 22, sp = rh * 1.25 / hairs, reach = cw * 1.5, T = 1150;
  const comb = Array.from({length: rows}, () => Array.from({length: hairs}, () => ({lag: R(0, .24), wob: R(0, 6), x: null})));
  w.strokeStyle = w.createPattern(art, 'no-repeat'); w.lineCap = 'round'; w.lineWidth = sp * 1.9;
  let t0 = 0;
  requestAnimationFrame(function go(t) {
    t0 = t0 || t; const p = Math.min(1, (t - t0) / T);
    comb.forEach((hs, r) => {
      const q = Math.min(1, Math.max(0, (p * (1 + (rows - 1) * .13) - r * .13) / .95)), e = q < .5 ? 2 * q * q : 1 - (2 - 2 * q) ** 2 / 2;
      if (!q) return;
      const row = fwd ? rows - 1 - r : r, dir = r % 2 ? -1 : 1;
      hs.forEach((h, i) => {
        const x = e * reach - h.lag * cw - 40, from = h.x === null ? -60 : h.x; if (x <= from) return; h.x = x;
        const X = v => dir > 0 ? v : cw - v, Y = v => row * rh - rh * .1 + i * sp + Math.sin(v / cw * 5 + r) * rh * .09 + Math.sin(v / 60 + h.wob) * 2;
        w.beginPath(); w.moveTo(X(from), Y(from));
        for (let v = from + 24; v < x; v += 24) w.lineTo(X(v), Y(v));
        w.lineTo(X(x), Y(x)); w.stroke();
      });
    });
    p < 1 ? requestAnimationFrame(go) : done();
  });
}

const MEN = {"cw0":"assets/sprites/cw0.webp","cw1":"assets/sprites/cw1.webp","cw2":"assets/sprites/cw2.webp","cw3":"assets/sprites/cw3.webp","cw4":"assets/sprites/cw4.webp","cw5":"assets/sprites/cw5.webp","cw6":"assets/sprites/cw6.webp","cw7":"assets/sprites/cw7.webp","bp0":"assets/sprites/bp0.webp","bp1":"assets/sprites/bp1.webp","bp2":"assets/sprites/bp2.webp","bp3":"assets/sprites/bp3.webp","bp4":"assets/sprites/bp4.webp","bp5":"assets/sprites/bp5.webp","bp6":"assets/sprites/bp6.webp","bp7":"assets/sprites/bp7.webp","gp0":"assets/sprites/gp0.webp","gp1":"assets/sprites/gp1.webp","gp2":"assets/sprites/gp2.webp","gp3":"assets/sprites/gp3.webp","gp4":"assets/sprites/gp4.webp","gp5":"assets/sprites/gp5.webp","gp6":"assets/sprites/gp6.webp","gp7":"assets/sprites/gp7.webp","bs0":"assets/sprites/bs0.webp","bs1":"assets/sprites/bs1.webp","gs0":"assets/sprites/gs0.webp","gs1":"assets/sprites/gs1.webp","bt0":"assets/sprites/bt0.webp","bt1":"assets/sprites/bt1.webp","gt0":"assets/sprites/gt0.webp","gt1":"assets/sprites/gt1.webp","ki0":"assets/sprites/ki0.webp","ki1":"assets/sprites/ki1.webp","gg0":"assets/sprites/gg0.webp","gg1":"assets/sprites/gg1.webp","bb0":"assets/sprites/bb0.webp","tb0":"assets/sprites/tb0.webp","tb1":"assets/sprites/tb1.webp"};
// ---------- Hành trình của chúng ta ----------
// Xa nhau thì mỗi người một bức tranh, chỉ có tin nhắn qua lại. Gặp nhau mới có đường hoa
const ROAD = pages.findIndex(p => p.id === 'road');
let roadEnded = () => false, road = () => {}, readyRoad = () => {};
(function () {
  const el = $('#way'), g = el.getContext('2d'), when = $('#when'), what = $('#what'), chat = $('#chat'), head = $('#road .head');
  const BOX = {cw: [-62, 62], bp: [-34, 40], gp: [-34, 40], bs: [-34, 40], gs: [-34, 40], gg: [-50, 42], bb: [-34, 46], bt: [-26, 56, 142], gt: [-26, 56, 142], ki: [-44, 48], tb: [-34, 34, 78, 0]};
  const pics = {}, art = {}, clamp = v => Math.min(1, Math.max(0, v)), ease = v => { v = clamp(v); return v * v * (3 - 2 * v); }, out = v => 1 - (1 - clamp(v)) ** 3;
  const load = () => { if (pics.cw0) return; for (const k in BOX) for (let f = 0; f < ({cw: 8, bp: 8, gp: 8, bb: 1})[k] || f < 2 && !({cw: 1, bp: 1, gp: 1, bb: 1})[k]; f++) { const i = pics[k + f] = new Image(); i.src = MEN[k + f]; } };
  let U, K, FEET, HOR, TW, D, FX, FY, FW, FH;
  function measure() {
    D = Math.min(devicePixelRatio || 1, 2); el.width = W * D; el.height = H * D;
    U = Math.min(H * .27, W * .6, 260); K = U / 178; FEET = H * .775; HOR = H * .62; TW = Math.max(700, Math.min(W * 1.7, 1500));
    FW = Math.min(W * .455, 330); FH = H * .42; FY = H * .455; FX = [W / 2 - FW - W * .012, W / 2 + W * .012];
    for (const k in art) delete art[k];
  }

  // ----- Các mảng tranh, vẽ một lần rồi dùng lại -----
  const sheetOf = (w, h, f) => { const e = document.createElement('canvas'), q = e.getContext('2d'); e.width = w * D; e.height = h * D; q.scale(D, D); f(q, w, h); return e; };
  const SKY = {
    day: {stops: [[0, '#3f8fc0'], [.35, '#86bccd'], [.6, '#f3dfa6'], [1, '#f2c26a']], acc: ['#cfe4dc', '#f8e8b0', '#4a86b8'], land: 1.05, eddy: [[.18, .5, .3, 1], [.85, .9, .3, -1]]},
    dawn: {stops: [[0, '#7fa9c4'], [.3, '#f0c3a8'], [.55, '#fbdc9a'], [1, '#f4b877']], acc: ['#fff0cc', '#f09a86', '#a9c4d0'], land: 1.05, eddy: [[.2, .6, .3, 1]], sun: [.72, .66, .13]},
    dusk: {stops: [[0, '#38427e'], [.3, '#8a6aa0'], [.52, '#e59a7c'], [.7, '#f5c06a'], [1, '#d98a50']], acc: ['#f3b7a0', '#5a5a9a', '#f9da94'], land: 1.05, eddy: [[.2, .45, .3, -1], [.8, .9, .3, 1]]},
    night: {stops: [[0, '#0f2250'], [.35, '#1c4680'], [.6, '#2f6c94'], [1, '#274f74']], acc: ['#3f7fb4', '#132a5c', '#6aa6b8'], land: 1.05, eddy: [[.45, .75, .32, 1], [.9, 1.1, .3, -1]], stars: [[.85, .3, .12], [.12, .22, .08], [.5, .12, .06], [.15, .85, .07]]},
    grey: {stops: [[0, '#3d4a5c'], [.4, '#66727c'], [.7, '#8f948e'], [1, '#6f7672']], acc: ['#a3a9a4', '#2f3b4c', '#7d8890'], land: 1.05, eddy: [[.3, .6, .34, 1], [.8, 1, .3, -1]]},
  };
  // tô kín một mảng bằng nét cọ
  const slab = (q, x, y, w, h, cols, wd = 5, vert = 0) => {
    q.save(); q.beginPath(); q.rect(x, y, w, h); q.clip(); q.fillStyle = cols[0]; q.fillRect(x, y, w, h);
    const l = Math.min(26, (vert ? h : w) * .8 + 4), n = w * h / (wd * l) * 2.4;
    for (let i = 0; i < n; i++) { const a = R(x - l / 2, x + w), b = R(y - l / 2, y + h), j = R(-1.5, 1.5); stroke(q, vert ? [[a, b], [a + j, b + l]] : [[a, b], [a + l, b + j]], wd * R(.7, 1.2), mix(hex(pick(cols)), hex(pick(cols)), Math.random()), 1); }
    q.restore();
  };
  const line = (q, pts, wd, c) => stroke(q, pts, wd, hex(c), 1);
  const sign = (q, t, x, y, px, c, f = 'Charm') => { q.font = '700 ' + px + 'px ' + f + ',"Patrick Hand",serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = c; q.fillText(t, x, y); };
  const KIND = [['#f6c52f', '#eda321', '#fadb5e', '#6b3d1a', 9], ['#7a5cc0', '#5a48a8', '#a58be0', '#f0c452', 6], ['#e2553f', '#c93d34', '#f08a62', '#3a1f24', 5], ['#fffaf0', '#f6ead8', '#ffffff', '#e3a92f', 8], ['#f2a0b4', '#e67f9c', '#fbd0d6', '#e8b44a', 6]];
  const bloom = (q, x, y, r, k, sq = .72) => { const [a, b, c1, m, n] = KIND[k], o = R(0, 6); for (let i = 0; i < n; i++) { const t = o + i / n * 6.283; stroke(q, [[x + Math.cos(t) * r * .3, y + Math.sin(t) * r * .3 * sq], [x + Math.cos(t) * r, y + Math.sin(t) * r * sq]], r * (n > 6 ? .42 : .62), hex(pick([a, b, c1])), 1); } stroke(q, [[x - r * .08, y], [x + r * .08, y]], r * .55, hex(m), 1); };
  const wrap = (x, m, f) => { f(x); if (x < m) f(x + TW); if (x > TW - m) f(x - TW); };
  const school = (name, px) => sheetOf(340, 300, q => { // trường em
      slab(q, 20, 120, 300, 180, ['#d98a74', '#c9705f', '#e8a58c'], 7);
      for (let i = 0; i < 15; i++) { const e = 150 - i * 9.6; line(q, [[170 - 146 + e, 104 - 0 + (i - 14) * 4.4], [170 + 146 - e, 104 + (i - 14) * 4.4]], 7, pick(['#f4e6cc', '#fff6e2', '#e6d0a8'])); }
      slab(q, 14, 104, 312, 22, ['#fff6e2', '#f0dfbc', '#e0caa0'], 6); sign(q, name, 170, 115, px, '#a02c28');
      for (let i = 0; i < 6; i++) { const x = 26 + i * 54; if (i < 5) slab(q, x + 22, 176, 28, 124, i === 2 ? ['#5a2f28', '#7a3f30'] : ['#f6d27a', '#4a6a86', '#3a5470'], 6, 1); slab(q, x, 126, 17, 174, ['#fffaf0', '#f0e2c6', '#d9c8a4'], 5, 1); line(q, [[x - 3, 129], [x + 20, 129]], 6, '#fff6e2'); }
      for (let k = 0; k < 4; k++) line(q, [[10 - k * 2, 282 + k * 6], [330 + k * 2, 282 + k * 6]], 7, pick(['#e6d6b8', '#cdb890']));
  });
  const PA = {
    hills: () => sheetOf(TW, H * .2, (q, w, h) => { // đồi xa, bách và mái nhà
      for (let r = 0; r < 3; r++) for (let i = 0; i < 460; i++) { const x = R(0, w), t = Math.random(), top = h * (.36 + r * .2) + Math.sin(x / w * 6.283 * (2 + r) + r * 2) * h * .13, y = top + (h - top) * t, s = Math.cos(x / w * 6.283 * (2 + r) + r * 2) * .3; wrap(x, 40, X => stroke(q, [[X, y], [X + 13, y + 13 * s], [X + 26, y + 26 * s]], R(5, 8), mix(hex(['#5f8fa8', '#5f9a86', '#7fa857'][r]), hex(pick(['#8fc0b8', '#3f6f8c', '#c9d08a'])), R(0, .5)), 1)); }
      for (const [cx, k] of [[.12, 1], [.17, .7], [.63, .9]]) for (let i = 0; i < 90; i++) { const t = Math.sqrt(Math.random()), y = h * (1 - .85 * k) + h * .85 * k * t, x = w * cx + R(-1, 1) * 11 * k * t; stroke(q, [[x, y], [x + 2, y - 8], [x, y - 15]], R(3, 5), mix(hex('#1f4a3a'), hex('#5d8040'), R(0, .7)), 1); }
    }),
    ground: () => sheetOf(TW, H - HOR, (q, w, h) => {
      const r0 = H * .705 - HOR, r1 = H * .82 - HOR, gr = ['#4f8a45', '#7aa94f', '#386b3c', '#a9b04a'];
      slab(q, 0, 4, w, h, gr, 7);
      for (let i = 0; i < 620; i++) { const x = R(0, w), y = R(0, h), l = 7 + y * .08; wrap(x, 20, X => stroke(q, [[X, y + l], [X + 2, y]], 3, mix(hex(pick(gr)), hex('#e2cb7a'), R(0, .5)), 1)); }
      const n = 520; for (let i = 0; i < n; i++) { const t = i / n, y = 5 + (r0 - 8) * t, x = R(0, w), band = (Math.sin(x / w * 6.283 * 2 + t * 5) + 1) * 2.49 | 0; wrap(x, 20, X => bloom(q, X, y, 3 + 5.5 * t, Math.random() < .7 ? band : R(0, 5) | 0)); }
      // con đường
      for (let k = 0; k < 2; k++) for (let i = 0; i < w * (r1 - r0) / 85; i++) { const x = R(0, w), e = 4 * Math.sin(x / w * 6.283 * 3), y = R(r0, r1) + e, l = R(16, 40), c = mix(hex(pick(['#e6bd7c', '#d9a35f', '#f0d3a0', '#c98f5c'])), hex(pick(['#8fa0b8', '#fff2d0', '#b8784c'])), R(0, .42)); wrap(x, 60, X => stroke(q, [[X, y], [X + l / 2, y + R(-1.5, 1.5)], [X + l, y]], R(4, 8), c, 1)); }
      for (let i = 0; i < 190; i++) { const top = i % 2, x = R(0, w), y = (top ? r0 : r1) + 4 * Math.sin(x / w * 6.283 * 3) + R(-4, 4), l = top ? 9 : 16; wrap(x, 20, X => stroke(q, [[X, y + 3], [X + R(-4, 4), y - l]], 3.4, hex(pick(gr)), 1)); }
      for (let i = 0; i < 200; i++) { const t = i / 200, x = R(0, w), y = r1 + 8 + (h - r1) * t; wrap(x, 30, X => bloom(q, X, y, 7 + 6 * t, R(0, 5) | 0)); }
    }),
    front: () => sheetOf(TW, H * .22, (q, w, h) => { // hoa sát mắt, che chân đường
      for (let i = 0; i < 84; i++) { const x = (i + R(0, 1)) / 84 * w, y = h * R(.36, .8), k = R(0, 5) | 0, r = R(10, 17), lean = R(-8, 8); wrap(x, 40, X => { stroke(q, [[X, y], [X + lean * .4, y + (h - y) * .5], [X + lean, h + 6]], 3.6, hex(pick(['#386b3c', '#4f8a45', '#2f5a3c'])), 1); stroke(q, [[X + lean * .5, y + (h - y) * .55], [X + lean + 14 * (i % 2 ? 1 : -1), y + (h - y) * .35]], 5, hex('#6f9a48'), 1); bloom(q, X, y, r, k, .85); }); }
    }),
    // nhà nghỉ Lá
    home: () => sheetOf(300, 300, q => {
      slab(q, 40, 92, 220, 208, ['#e8c890', '#f3ddb0', '#d9ac74', '#f7e8c4'], 7); slab(q, 40, 186, 220, 9, ['#8a5a34', '#a8733f'], 4);
      for (let i = 0; i < 9; i++) for (let k = 0; k < 26; k++) { const y = 34 + i * 7, e = 84 - i * 10.5, x = e + (300 - 2 * e) * k / 25; line(q, [[x - 4, y], [x + 1, y + 11]], 7, pick(['#b0523a', '#c9694a', '#8f3f34', '#d98a5c'])); }
      for (const x of [66, 178]) { slab(q, x, 116, 56, 56, ['#5a3a24', '#6e4a2c'], 4); slab(q, x + 6, 122, 44, 44, ['#2f4a66', '#3f6480', '#24384f'], 5); line(q, [[x + 28, 122], [x + 28, 166]], 3, '#6e4a2c'); line(q, [[x + 6, 144], [x + 50, 144]], 3, '#6e4a2c'); }
      slab(q, 122, 212, 56, 88, ['#3f7f6a', '#5a9a80', '#2f6354'], 5, 1); line(q, [[166, 258], [166, 262]], 6, '#f0c452'); slab(q, 56, 222, 46, 40, ['#f6d27a', '#fbe6a4', '#eab85a'], 5); slab(q, 198, 222, 46, 40, ['#f6d27a', '#fbe6a4', '#eab85a'], 5);
      slab(q, 104, 196, 92, 24, ['#6b4527', '#7f5530'], 5); sign(q, 'Lá homestay', 150, 208, 16, '#fff0c8');
      for (let i = 0; i < 190; i++) { const s = i % 2, t = Math.random(), x = s ? 258 - 22 * t * Math.random() : 42 + 24 * t * Math.random(), y = 86 + 200 * Math.random(); stroke(q, [[x, y], [x + R(-7, 7), y + R(3, 9)]], 5, hex(pick(['#4f8a45', '#7aa94f', '#2f5a3c', '#a9c060'])), 1); }
    }),
    sai: () => sheetOf(560, 330, (q, w, h) => { // Sài Gòn
      const T = [[0, 150, 50], [44, 210, 42], [84, 120, 58], [138, 176, 40], [330, 150, 54], [380, 205, 44], [420, 128, 60], [474, 180, 46], [516, 110, 50]];
      for (const [x, t, b] of T) { slab(q, x, h - t, b, t, ['#4a6488', '#5f7ba0', '#3a4f74', '#7f8fae'], 6, 1); for (let i = 0; i < t / 7; i++) line(q, [[x + 7 + (R(0, (b - 14) / 8) | 0) * 8, h - t + 10 + (i * 7)], [x + 9 + (R(0, (b - 14) / 8) | 0) * 8, h - t + 10 + i * 7]].map((p, j, a) => [a[0][0] + j * 2, p[1]]), 3.6, pick(['#ffdf8a', '#ffd06a', '#fff0bc'])); }
      const [cx, b] = [250, 7]; for (let i = -4; i <= 4; i++) { const t = 316 - Math.abs(i) * 34 - (i % 2 ? 9 : 0); slab(q, cx + i * b * 1.9 - b, h - t, b * 1.9, t, ['#6f8fb8', '#8fb0cc', '#4f6f9c', '#a9c4d6'], 4, 1); for (let y = h - t + 8; y < h; y += 9) if (Math.random() < .6) line(q, [[cx + i * b * 1.9 - 2, y], [cx + i * b * 1.9 + 2, y]], 3, '#ffe29a'); } line(q, [[cx, h - 316], [cx, h - 329]], 3, '#cfe0e8');
      for (let i = 0; i < 150; i++) { const x = R(0, w), y = h - R(0, 26); stroke(q, [[x, y], [x + R(-8, 8), y + 7]], 8, hex(pick(['#2f5a4c', '#3f7050', '#24463f', '#5d8040'])), 1); }
    }),
    pho: () => sheetOf(300, 300, q => {
      slab(q, 34, 110, 232, 190, ['#c98a50', '#d9a468', '#b0703c'], 7); slab(q, 48, 142, 204, 92, ['#6b3f28', '#7f4c2e', '#8f5a34'], 6);
      for (let i = 0; i < 12; i++) for (let k = 0; k < 9; k++) line(q, [[22 + i * 21.5 + R(0, 4) - k * .8, 92 + k * 4], [40 + i * 21.5 - k * .8, 93 + k * 4]], 6, i % 2 ? pick(['#fff3d8', '#f6e2ba']) : pick(['#c9432f', '#b7352a', '#d9603f']));
      slab(q, 92, 40, 116, 46, ['#b7352a', '#c9432f', '#a22b26'], 6); sign(q, 'PHỞ', 150, 64, 36, '#ffe9a8');
      slab(q, 34, 222, 232, 12, ['#e6c08a', '#f0d3a0'], 5); slab(q, 62, 178, 50, 46, ['#9aa4a8', '#c4ccca', '#7f8a90'], 6); line(q, [[58, 178], [116, 178]], 6, '#dfe6e2');
      for (let i = 0; i < 5; i++) { line(q, [[140 + i * 20, 214], [152 + i * 20, 214]], 7, '#f4ead2'); line(q, [[142 + i * 20, 207], [150 + i * 20, 207]], 5, pick(['#6f9a48', '#e2553f', '#f4ead2'])); }
      for (let i = 0; i < 7; i++) { line(q, [[48 + i * 34, 134], [48 + i * 34, 142]], 2, '#4a2c1c'); line(q, [[46 + i * 34, 147], [50 + i * 34, 147]], 11, '#ffdf8a'); }
    }),
    uni: () => school('Lễ tốt nghiệp', 18), gtvt: () => school('Giao thông Vận tải', 18),
    bk: () => sheetOf(400, 300, q => { // trường anh, lên đèn lúc chiều muộn
      for (const [x, w, t] of [[0, 122, 78], [278, 122, 78], [116, 168, 34]]) {
        slab(q, x, t, w, 300 - t, x === 116 ? ['#e9c98e', '#f6e2b4', '#d8ae70'] : ['#c9a27a', '#dcb98c', '#a98468'], 7); slab(q, x - 3, t - 7, w + 6, 11, ['#4a5f86', '#6b83a8', '#38486e'], 5);
        for (let y = t + 20; y < 216; y += 36) for (let a = x + 11; a < x + w - 16; a += 27) { if (x === 116 && y < 92) continue; const on = Math.random() < .68; slab(q, a, y, 17, 22, on ? ['#ffd873', '#ffe9a4', '#f6b94a'] : ['#2f4a72', '#40608c', '#253a5c'], 4, 1); }
      }
      slab(q, 128, 48, 144, 38, ['#1f4a86', '#2c5f9e', '#183c70'], 6); sign(q, 'Bách Khoa', 200, 67, 27, '#fff3cf');
      for (let i = 0; i < 5; i++) slab(q, 130 + i * 32, 226, 12, 74, ['#fff3d8', '#ecd9b0', '#cdb588'], 4, 1); slab(q, 122, 218, 156, 11, ['#4a5f86', '#6b83a8'], 5); slab(q, 178, 236, 44, 64, ['#ffdf8a', '#f6b94a', '#fff0bc'], 5, 1);
      for (const cx of [14, 98, 302, 386]) for (let i = 0; i < 100; i++) { const a = R(0, 6.283), m = Math.sqrt(Math.random()) * 27; stroke(q, [[cx + Math.cos(a) * m, 236 + Math.sin(a) * m * 1.15], [cx + Math.cos(a) * m + 6, 243 + Math.sin(a) * m * 1.15]], 5.5, hex(pick(['#2f5a4c', '#4f7a48', '#24463f', '#8a9a4a'])), 1); }
      for (const cx of [14, 98, 302, 386]) line(q, [[cx, 262], [cx, 300]], 6, '#5a3a24');
    }),
    dark: () => sheetOf(TW, H * .2, (q, w, h) => { q.fillStyle = '#17224f'; q.beginPath(); q.moveTo(0, h); for (let x = 0; x <= w; x += 8) q.lineTo(x, h * .47 + Math.sin(x / w * 12.566) * h * .13); q.lineTo(w, h); q.fill(); q.drawImage(A('hills'), 0, 0, w, h); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(16,24,66,.74)'; q.fillRect(0, 0, w, h); }),
    moon: () => sheetOf(300, 300, q => { for (let m = 146; m > 0; m -= 6) for (let a = R(0, 1), z = a + 6.4; a < z; a += 11 / (m + 5)) stroke(q, [[150 + Math.cos(a) * m, 150 + Math.sin(a) * m], [150 + Math.cos(a + 9 / (m + 7)) * m, 150 + Math.sin(a + 9 / (m + 7)) * m]], 7, mix(hex(pick(['#fff3c0', '#ffe28a', '#fbd062'])), hex('#f0963e'), Math.max(0, m / 146 - .45) * R(.6, 1.3)), 1); }),
    room: () => sheetOf(W, H, (q, w, h) => { // góc học bài ban đêm
      slab(q, 0, 0, w, h, ['#1d2a4e', '#27386a', '#16203e', '#31457a'], 11); const x = w * .52, y = h * .36, a = w * .36, b = h * .2;
      slab(q, x - 9, y - 9, a + 18, b + 18, ['#8a5a34', '#a8733f'], 6); slab(q, x, y, a, b, ['#0f2250', '#1c4680', '#2f6c94'], 5); for (let i = 0; i < 9; i++) { const c = x + R(10, a - 10), d = y + R(8, b - 8); for (let k = 0; k < 7; k++) line(q, [[c + Math.cos(k * .9) * 5, d + Math.sin(k * .9) * 5], [c + Math.cos(k * .9 + .7) * 5, d + Math.sin(k * .9 + .7) * 5]], 2.5, '#f3d67a'); } line(q, [[x + a / 2, y], [x + a / 2, y + b]], 6, '#8a5a34');
      for (const [yy, n] of [[.4, 9], [.5, 8]]) { slab(q, 0, h * yy, w * .4, 7, ['#8a5a34', '#a8733f'], 5); for (let i = 0; i < n; i++) { const t = h * R(.045, .068); slab(q, 6 + i * w * .042, h * yy - t, w * .036, t, pick([['#b0523a', '#c9694a'], ['#d9ac4e', '#eccb78'], ['#3f7f6a', '#5a9a80'], ['#e6d6b8', '#cdb890'], ['#4a6a9a', '#6b8fb8']]), 4, 1); } }
      slab(q, 0, h * .755, w, h * .25, ['#4a3040', '#5f3f48', '#3a2638'], 9);
    }),
    palms: () => sheetOf(W, H, (q, w, h) => palms(q, w, h)),
    film: () => sheetOf(W, H, (q, w, h) => { // rạp phim, nhìn từ hàng ghế sau
      slab(q, 0, 0, w, h, ['#2a1626', '#3a1d30', '#1d1022', '#47243a'], 13, 1);
      for (const s of [0, 1]) for (let i = 0; i < 9; i++) { const x = s ? w - i * 7 : i * 7; for (let y = h * .22; y < h * .64; y += 26) line(q, [[x, y], [x + (s ? 2 : -2), y + 32]], 8, pick(i % 2 ? ['#7f2430', '#94303a'] : ['#b0404a', '#a03440'])); }
      for (let r = 0; r < 3; r++) { const y = h * (.7 + r * .1), n = 7 - r, sw = w / (n - .6); for (let i = 0; i < n; i++) { if (r === 1 && (i === 2 || i === 3)) continue; const x = (i - .3) * sw + (r % 2 ? sw * .1 : 0); for (let k = 0; k < 30; k++) { const a = R(0, 1), yy = y + a * h * .1; line(q, [[x + sw * .1 + R(0, 4), yy], [x + sw * .86, yy + R(-2, 2)]], 8, pick(['#6b1f2c', '#8a2c38', '#55182a', '#a23c46'])); } line(q, [[x + sw * .16, y - 3], [x + sw * .8, y - 3]], 8, '#c9606a'); } }
      sign(q, 'CGV', w / 2, h * .305, 24, '#ff8a7a');
    }),
  };
  const heads = () => sheetOf(220, 190, q => { // hai mái đầu nhìn từ sau
    for (const [x, c, s] of [[64, ['#241d20', '#3a3034', '#15101a'], 0], [152, ['#6b3f28', '#8a5636', '#4f2c1c'], 1]]) {
      slab(q, x - 46, 104, 92, 86, ['#efe8da', '#d9d0c0', '#fffaf0'], 7, 1); q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.moveTo(x - 48, 100); q.quadraticCurveTo(x - 44, 116, x - 18, 112); q.lineTo(x - 18, 100); q.fill(); q.beginPath(); q.moveTo(x + 48, 100); q.quadraticCurveTo(x + 44, 116, x + 18, 112); q.lineTo(x + 18, 100); q.fill(); q.globalCompositeOperation = 'source-over';
      line(q, [[x, 92], [x, 110]], 20, '#d9a07c');
      for (let i = 0; i < 260; i++) { const a = R(0, 6.283), r = Math.sqrt(Math.random()), X = x + Math.cos(a) * r * 27, Y = 62 + Math.sin(a) * r * 32; stroke(q, [[X, Y], [X + (X - x) * .12, Y + 11]], 5, hex(pick(c)), 1); }
      if (s) for (let i = 0; i < 230; i++) { const t = Math.random(), X = x + R(-1, 1) * (27 - 6 * t), Y = 66 + t * 84; stroke(q, [[X, Y], [X + Math.sin(Y / 11) * 3, Y + 14]], 5, mix(hex(pick(c)), hex('#b87c50'), t * .5), 1); }
      if (s) bloom(q, x - 20, 48, 8, 3, 1);
    }
    for (const x of [64, 152]) { slab(q, x - 43, 136, 86, 54, ['#8a2c38', '#a23c46', '#6b1f2c'], 7, 1); for (let i = 0; i < 6; i++) line(q, [[x - 41 + i * 13, 137], [x - 27 + i * 13, 136]], 9, pick(['#c9606a', '#b84c58'])); }
  });
  PA.heads = heads;
  // hai khung tranh: Sài Gòn bên anh, Bến Tre bên em
  const panel = (side, night) => () => sheetOf(FW, FH, (q, w, h) => {
    const cols = (night ? [[0, '#142a5c'], [.5, '#2a5c8c'], [1, '#456f8c']] : [[0, '#5fa6c4'], [.45, '#c9dcc0'], [1, '#f6d28a']]).map(([t, c]) => [t, hex(c)]), gy = h * .74;
    for (let i = 0; i < 900; i++) { let x = R(-10, w + 10), y = R(-6, gy + 8); const t = y / gy, col = t < .5 ? mix(cols[0][1], cols[1][1], t * 2) : mix(cols[1][1], cols[2][1], t * 2 - 1), P = [[x, y]], j = mix(col, hex(night ? pick(['#5fa0c4', '#12285a', '#f3d67a']) : pick(['#ffffff', '#4a8fb8', '#fbe39a'])), R(0, .32)); for (let k = 0; k < 4; k++) { const a = flow(x / w, y / w, false, [[.7, .35, .3, side ? -1 : 1], [.2, 1, .25, 1]]); x += Math.cos(a) * 5; y += Math.sin(a) * 5; P.push([x, y]); } stroke(q, P, 5, j, .95); }
    const mx = w * (side ? .22 : .76), my = h * .13; for (let r = 21; r > 0; r -= 4) for (let a = 0; a < 6.283; a += 5 / (r + 3)) stroke(q, [[mx + Math.cos(a) * r, my + Math.sin(a) * r], [mx + Math.cos(a + .3) * r, my + Math.sin(a + .3) * r]], 3.6, hex(r > 12 ? pick(night ? ['#8fc0c0', '#f3c650'] : ['#fbd98a', '#f8c060']) : '#fff3b4'), 1);
    if (!side) { const s = A('sai'); q.drawImage(s, s.width * .18, 0, s.width * .56, s.height, -4, gy - h * .5, w + 8, h * .52); slab(q, 0, gy, w, h - gy, night ? ['#4a5474', '#5f6888', '#8f7a68', '#3a4464'] : ['#b8a488', '#d6c2a0', '#9a8c80', '#e6d4b0'], 7); }
    else { for (let i = 0; i < 260; i++) { const y = R(gy - h * .1, gy + 4), x = R(-10, w); stroke(q, [[x, y], [x + 16, y + R(-1, 1)]], 4, hex(pick(night ? ['#2f6c94', '#1f4f78', '#f3d67a', '#3f86a4'] : ['#6fb0b8', '#8fcac4', '#fbe6b0', '#4f98a8'])), 1); } q.save(); q.beginPath(); q.rect(0, 0, w, h); q.clip(); palms(q, w, h * .98); q.restore(); slab(q, 0, gy, w, h - gy, night ? ['#2f5548', '#3f6a4c', '#5d6b3a', '#24463f'] : ['#6f9a48', '#8fb054', '#4f8a45', '#c9c060'], 7); }
    const F = ['#b8862f', '#d9ac4e', '#a06f22', '#eccb78', '#8a5c20']; // khung vàng
    for (const [o, wd] of [[3, 8], [9, 4]]) for (const [a, b, c1, d1] of [[o, o, w - o, o], [o, h - o, w - o, h - o], [o, o, o, h - o], [w - o, o, w - o, h - o]]) { const n = Math.ceil(Math.hypot(c1 - a, d1 - b) / 14); for (let i = 0; i < n; i++) line(q, [[a + (c1 - a) * i / n, b + (d1 - b) * i / n], [a + (c1 - a) * (i + 1.2) / n, b + (d1 - b) * (i + 1.2) / n]].map(([X, Y]) => [Math.min(w - o, X), Math.min(h - o, Y)]), wd, pick(F)); }
    slab(q, w / 2 - 38, h - 25, 76, 21, ['#d9ac4e', '#eccb78', '#c9973a'], 5); sign(q, side ? 'Bến Tre' : 'Sài Gòn', w / 2, h - 14, 16, '#4a2c12');
  });
  for (const n of ['d', 'n']) for (const s of [0, 1]) PA['p' + s + n] = panel(s, n === 'n');
  for (const k in SKY) PA['sky' + k] = () => { const e = document.createElement('canvas'); paint(e, SKY[k]); return e; };
  function A(k) { return art[k] || (art[k] = PA[k]()); }
  readyRoad = () => { load(); if (!U) measure(); const q = Object.keys(PA); (function step() { const k = q.shift(); if (!k) return; if (!document.hidden && !busy && !(on || pages[cur].id === 'open' && $('#open').classList.contains('ready'))) A(k); else q.unshift(k); setTimeout(step, 90); })(); };

  // ----- Nhân vật và đạo cụ -----
  const man = (n, x, o = {}) => {
    const i = pics[n], [a, b, t = 181, lo = -3] = BOX[n.slice(0, 2)], k = K * (o.s || 1), y = o.y === undefined ? FEET : o.y; if (!i || !i.width) return;
    g.save(); g.translate(x, y); if (!o.noShadow) { const w = (b - a) * .42 * k, r = g.createRadialGradient(0, 0, 2, 0, 0, w); r.addColorStop(0, 'rgba(40,30,60,.5)'); r.addColorStop(1, 'rgba(40,30,60,0)'); g.save(); g.scale(1, .16); g.fillStyle = r; g.globalAlpha = o.a === undefined ? 1 : o.a; g.beginPath(); g.arc(0, 0, w, 0, 7); g.fill(); g.restore(); }
    if (o.a !== undefined) g.globalAlpha = o.a; if (o.rot) g.rotate(o.rot); if (o.flip) g.scale(-1, 1); g.drawImage(i, a * k, -t * k, (b - a) * k, (t - lo) * k); g.restore();
  };
  const STEP = 116, foot = (d, o = 0) => (((d / (STEP * K) + o) % 1 + 1) % 1 * 8 | 0) % 8; // bước chân khớp với quãng đường
  const glow = (x, y, r, a, c = '255,214,120') => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const put = (k, x, base, h, a = 1) => { const e = A(k), w = h * e.width / e.height; g.globalAlpha = a; g.drawImage(e, x - w / 2, base - h, w, h); g.globalAlpha = 1; return [x - w / 2, base - h, h / (e.height / D)]; };
  const tile = (e, y, x) => { x = -((x % TW + TW) % TW); for (; x < W; x += TW) g.drawImage(e, x, y, TW, e.height / D); };

  let idx = 0, s = 0, camX = 0, c0 = 0, on = false, T = 0, prev = 0, sc, snap = null, said = 0, line0 = -1, flags = {}, ended = false;
  const drift = Array.from({length: 44}, () => ({x: R(0, 1), y: R(0, .6), t: R(0, 1), r: R(2, 4)})), petals = Array.from({length: 30}, () => ({x: R(0, 1), y: R(0, 1), p: R(0, 6), v: R(.6, 1.4), c: pick(['#ffd9de', '#fff3d8', '#f8c85a', '#f2a0b4'])}));
  const breeze = (sky, dt) => { // nét sơn trôi trên trời
    const T0 = SKY[sky], V = Math.min(W, 620), c1 = sky === 'night' ? ['#8fc0d0', '#f0d27a'] : sky === 'grey' ? ['#b8beb8', '#59646e'] : ['#fff6dc', '#fbd98a']; g.lineCap = 'round';
    drift.forEach((q, i) => { const a = flow((q.x * W - W / 2) / V + .5, q.y * H / V, T0.stars, T0.eddy); q.x += Math.cos(a) * 26 * dt / W; q.y += Math.sin(a) * 26 * dt / H; q.t += dt * .22; if (q.t > 1 || q.y > .62 || q.y < -.02) { q.t = 0; q.x = R(0, 1); q.y = R(0, .6); } g.globalAlpha = .55 * Math.sin(q.t * 3.14); g.strokeStyle = c1[i % 2]; g.lineWidth = q.r; g.beginPath(); g.moveTo(q.x * W, q.y * H); g.lineTo(q.x * W - Math.cos(a) * 14, q.y * H - Math.sin(a) * 14); g.stroke(); }); g.globalAlpha = 1;
  };
  const world = (back, mid) => { tile(A('hills'), HOR - H * .175, camX * .3); back && back(); tile(A('ground'), HOR - 4, camX); mid(); tile(A('front'), H * .8, camX * 1.2); };
  const shade = c1 => { if (!c1) return; g.globalCompositeOperation = 'multiply'; g.fillStyle = c1; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; };
  const NIGHTY = 'rgb(172,184,226)', DUSKY = 'rgb(255,218,190)', SAD = 'rgb(172,180,198)';
  const fall = dt => { for (const q of petals) { q.y += dt * .055 * q.v; q.x -= dt * .03 * q.v; if (q.y > 1.02) { q.y = -.03; q.x = R(0, 1.2); } const x = q.x * W + Math.sin(T * 1.3 + q.p) * 16, y = q.y * H, a = T * q.v + q.p; g.globalAlpha = .9; g.strokeStyle = q.c; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 5, y + Math.sin(a) * 3); g.stroke(); } g.globalAlpha = 1; };
  const steam = (x, y) => { g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const t = (T * .35 + i / 3) % 1; g.globalAlpha = .5 * Math.sin(t * 3.14); g.strokeStyle = '#fff6e6'; g.lineWidth = 5; g.beginPath(); for (let k = 0; k <= 6; k++) g.lineTo(x + Math.sin(k * .8 + T * 1.6 + i * 2) * 5, y - t * 34 - k * 4); g.stroke(); } g.globalAlpha = 1; };
  // khung tranh đôi. b, e: cách đứng của anh và em
  const frames = (night, b, e, gone = 0, join = 0) => {
    const n = night ? 'n' : 'd'; for (const k of [0, 1]) {
      const p = A('p' + k + n), x = FX[k] + (k ? -1 : 1) * join * W * .03, a = 1 - join; if (a <= 0) continue; g.save(); g.globalAlpha = a; g.shadowColor = '#14203a88'; g.shadowBlur = 18; g.shadowOffsetY = 8; g.drawImage(p, x, FY, FW, FH); g.restore();
      g.save(); g.beginPath(); g.rect(x + 11, FY + 11, FW - 22, FH - 37); g.clip(); g.globalAlpha = a; const cx = x + FW / 2, y = FY + FH * .875; (k ? e : b)(cx, y, a);
      if (night) { g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(165,178,222,.45)'; g.fillRect(x, FY + FH * .3, FW, FH); g.globalCompositeOperation = 'source-over'; }
      if (!k && gone) { g.fillStyle = `rgba(34,40,54,${.72 * gone})`; g.fillRect(x, FY, FW, FH); }
      g.restore();
      if (night && a === 1 && !(gone && !k)) glow(cx + (k ? -1 : 1) * 18 * K, y - 114 * K, 34 * K, .5, '190,225,255');
    }
  };
  const S1 = () => Math.min(1, FH * .74 / U);
  const texting = k => (x, y, a) => man((k ? 'gs' : 'bs') + 0, x, {y, a, flip: !!k, s: S1(), rot: Math.sin(T * 1.1 + k * 2) * .012});
  const mail = () => { for (let i = 0; i < 3; i++) { const t = (T * .3 + i / 3) % 1, d = i % 2, x = FX[0] + FW * .6 + (FX[1] + FW * .4 - FX[0] - FW * .6) * (d ? 1 - t : t), y = FY + 26 - Math.sin(t * 3.14) * H * .085, a = Math.sin(t * 3.14); glow(x, y, 24, .7 * a); g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(Math.sin(T * 2 + i) * .15); g.fillStyle = '#fffaf0'; g.fillRect(-13, -9, 26, 18); g.strokeStyle = '#c9605a'; g.lineWidth = 2; g.beginPath(); g.moveTo(-13, -9); g.lineTo(0, 3); g.lineTo(13, -9); g.stroke(); g.restore(); } };
  const once = (k, t, f) => { if (s >= t && !flags[k]) { flags[k] = 1; f(); } };
  const pop = (x, y, n = 60) => { if (!calm) burst(x, y, {n, power: 3.6, col: pick(['#ffdf9e', '#f5a65a'])}); };
  const pick2 = i => ['#fff3b4', '#bfe3ff', '#f3c650'][i % 3];
  const X = v => W / 2 + v * K; // toạ độ quanh giữa màn hình
  const stroll = D0 => { camX = c0 + D0 * K; return 'cw' + foot(camX); };
  const LB = () => HOR + H * .035, LH = () => H * .36;

  // ----- Máy quay cho phần giới thiệu nhân vật -----
  const cam = (z, x, y, f) => { g.save(); g.translate(W / 2, H * .53); g.scale(z, z); g.translate(-x, -y); f(); g.restore(); };
  const ink = (n, c) => { const k = n + c, i = pics[n]; if (!pics[k] && i && i.width) { const e = pics[k] = document.createElement('canvas'), q = e.getContext('2d'); e.width = i.width; e.height = i.height; q.drawImage(i, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = c; q.fillRect(0, 0, e.width, e.height); } return k; };
  const bars = v => { g.fillStyle = '#07070d'; g.fillRect(0, 0, W, H * .11 * v); g.fillRect(0, H * (1 - .11 * v), W, H * .11 * v); };
  const rays = (x, y, a, c = '255,226,140') => { if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(T * .07); for (let i = 0; i < 18; i++) { const m = H * (.34 + .1 * (i % 3)) * a, q = g.createLinearGradient(0, 0, m, 0); q.addColorStop(0, `rgba(${c},${.72 * a})`); q.addColorStop(1, `rgba(${c},0)`); g.rotate(6.283 / 18); g.fillStyle = q; g.beginPath(); g.moveTo(0, 0); g.lineTo(m, -m * .075); g.lineTo(m, m * .075); g.fill(); } g.restore(); };
  const blink = (t, a = .8) => { const v = 1 - (s - t) / .4; if (s < t || v <= 0) return; g.globalAlpha = v * a; g.fillStyle = '#fffdf2'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; };
  const caps = () => { for (let i = 0; i < 9; i++) { const t = s * .8 - i * .07, x = W * (.06 + i * .11) + Math.sin(i * 7) * 14, y = H * (1.02 - 1.25 * t + .42 * t * t) + (i % 3) * 34, k = 15 + i % 3 * 6; if (t < 0) continue; g.save(); g.translate(x, y); g.rotate(Math.sin(i * 5) + s * (i % 2 ? 1.9 : -1.6)); g.fillStyle = '#1c2340'; g.beginPath(); g.ellipse(0, k * .34, k * .56, k * .42, 0, 0, 7); g.fill(); g.fillStyle = '#2c3866'; g.beginPath(); g.moveTo(-k * 1.25, 0); g.lineTo(0, -k * .55); g.lineTo(k * 1.25, 0); g.lineTo(0, k * .55); g.fill(); g.strokeStyle = '#f0c452'; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(k * .95, k * .12); g.lineTo(k * 1.02, k * .8); g.stroke(); g.restore(); } };
  const laptop = () => { const poly = (c, ...p) => { g.fillStyle = c; g.beginPath(); p.forEach(([a, b]) => g.lineTo(X(a), FEET - b * K)); g.closePath(); g.fill(); }; poly('#8d99b8', [-35, 58], [-4, 58], [3, 68], [-25, 68]); poly('#c9d4ea', [-34, 60], [-4, 60], [3, 70], [-24, 70]); poly('#59658a', [-28, 62], [-8, 62], [-3, 68], [-21, 68]); poly('#8d99b8', [-5, 59], [3, 70], [13, 97], [6, 87]); poly('#d8f0ff', [-5, 62], [2, 71], [11, 94], [5, 85]); };
  // hai nửa màn hình cắt chéo, mỗi nửa một người
  const halves = p => { for (const k of [0, 1]) { g.save(); g.translate((k ? 1 : -1) * W * .75 * p, 0); g.beginPath(); if (k) { g.moveTo(W * .64, 0); g.lineTo(W * 2, 0); g.lineTo(W * 2, H); g.lineTo(W * .36, H); } else { g.moveTo(-W, 0); g.lineTo(W * .64, 0); g.lineTo(W * .36, H); g.lineTo(-W, H); } g.clip();
    g.drawImage(A(k ? 'skyday' : 'skydusk'), 0, 0, W, H); tile(A('ground'), HOR - 4, 60 + k * 200 + s * (k ? 9 : -9)); put(k ? 'gtvt' : 'bk', W * (k ? .86 : .14), LB(), LH()); man(k ? 'gg0' : 'bs0', W * (k ? .75 : .23), {s: 1.22, y: FEET + H * .05, rot: Math.sin(T + k) * .008}); tile(A('front'), H * .8, 90 + k * 160); if (!k) shade('rgb(214,186,214)'); g.restore(); } };
  const seam = a => { g.save(); g.globalAlpha = a; g.lineCap = 'round'; for (const [w, c] of [[26, 'rgba(255,214,120,.28)'], [12, 'rgba(255,226,150,.6)'], [5, '#fff6dc']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let i = 0; i <= 24; i++) g.lineTo(W * (.64 - .28 * i / 24) + Math.sin(i * 2.3 + T * 5) * 2.4, H * i / 24); g.stroke(); } g.restore(); };

  // ----- Kịch bản. a = anh, e = em -----
  const PLAY = [
    {d: 'Có hai người', w: [[.9, 'mỗi người một nơi']], n: 4.6, sky: 'night', go: () => { const p = ease((s - 3.9) / .7), z = 1.02 + s * .03 + p * 2.6; cam(z, W / 2 + X(-40) * p - W / 2 * p, H * .53 + (FEET - 120 * K - H * .53) * p, () => {
      const m = Math.min(W * .84, H * .44), y = H * .53; glow(W / 2, y, m * .95, .55); g.drawImage(A('moon'), W / 2 - m / 2, y - m / 2, m, m); tile(A('dark'), HOR - H * .175, 0); tile(A('ground'), HOR - 4, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(58,70,128)'; g.fillRect(-W, HOR + 1, W * 3, H); g.globalCompositeOperation = 'source-over';
      for (const [c, d] of [['#ffcf6a', 1.8], ['#0d1330', 0]]) { man(ink('bs0', c), X(-40) + d, {flip: 1, noShadow: 1, y: FEET - d}); man(ink('gs0', c), X(40) - d, {noShadow: 1, y: FEET - d}); } }); }},
    {d: '', w: [], n: 3, cut: 1, go: () => { cam(2.75 - s * .2, X(-44 + s * 4), FEET - (90 + s * 5) * K, () => { g.drawImage(A('room'), 0, 0, W, H); man('bt' + (s % 1.3 > .9 ? 1 : 0), X(-84), {rot: Math.sin(T * 1.6) * .008}); man('tb0', W / 2, {y: FEET + 7}); shade('rgb(150,166,214)'); laptop(); const y = FEET - 80 * K; glow(X(2), y, 80 * K, .5 + .05 * Math.sin(T * 5), '170,215,255'); glow(X(-46), FEET - 112 * K, 42 * K, .28, '190,225,255'); g.lineCap = 'round'; for (let i = 0; i < 16; i++) { const t = (T * .3 + i * .618) % 1, a = i * 2.4 + t * 2; g.globalAlpha = Math.sin(t * 3.14); g.strokeStyle = pick2(i); g.lineWidth = 1.7 * K; const x = X((i * 23 % 60) - 34 + Math.sin(a) * 7), Y = y - (t * 74 + i % 3 * 5) * K; g.beginPath(); g.moveTo(x, Y); g.quadraticCurveTo(x + 4 * K, Y - 5 * K, x + Math.cos(a) * 7 * K, Y - 8 * K); g.stroke(); } g.globalAlpha = 1; }); bars(1); }},
    {d: 'Nhật Linh', w: [[.7, 'Sinh viên năm 4 Bách khoa\nngành Khoa học máy tính']], n: 6.2, sky: 'dusk', cut: 1, go: () => { const p = out(s / 2.6), m = (1 - out(s / 2.8)) * 150 * K, z = 1.75 - .65 * p + s * .008, hit = clamp((s - 2.5) / .5); cam(z, W / 2 - m * .5, H * .53 + (1 - p) * H * .1, () => { world(() => { put('bk', W / 2, LB(), LH() * 1.06); rays(W / 2, FEET - 100 * K, hit); }, () => man(m > 3 ? 'bp' + foot(-m) : 'bs0', W / 2 - m, {s: 1 + .1 * ease(hit), rot: Math.sin(T) * .006})); shade('rgb(232,206,220)'); for (const x of [-60, 60]) glow(X(x), LB() - LH() * .4, 60 * K, .3); }); bars(1 - ease(s / .8)); once('a', 2.6, () => { sound.chime(); pop(W / 2, FEET - 150 * K, 110); }); }},
    {d: '', w: [], n: 3, sky: 'day', cut: 1, go: dt => { cam(3 - s * .2, W / 2, FEET - (78 + 58 * ease(s / 1.9)) * K, () => { world(() => put('gtvt', W / 2, LB(), LH()), () => man('gg' + (s > 1.7 ? 1 : 0), W / 2, {rot: Math.sin(T * 1.4) * .012})); }); caps(); fall(dt); bars(1); blink(1.7, .7); }},
    {d: 'Anh Thư', w: [[.7, 'Vừa tốt nghiệp\nĐại học Giao thông Vận tải']], n: 6.2, sky: 'day', cut: 1, go: dt => { const p = out(s / 2.4), hit = clamp((s - 2.1) / .5); cam(1.7 - .6 * p + s * .008, W / 2 + (1 - p) * W * .12, H * .53 + (1 - p) * H * .06, () => world(() => { put('gtvt', W / 2, LB(), LH() * 1.06); rays(W / 2, FEET - 100 * K, hit, '255,244,190'); }, () => man('gg' + (s % 3 > 1.6 ? 1 : 0), W / 2, {s: 1 + .1 * ease(hit), rot: Math.sin(T * 1.2) * .008}))); fall(dt); bars(1 - ease(s / .8)); blink(2.1); blink(3.7, .5); once('e', 2.2, () => { sound.chime(); pop(W / 2, FEET - 150 * K, 110); }); }},
    {d: 'Ba tháng trước', w: [[.8, 'hai người này còn chưa biết nhau là ai']], n: 5.2, go: () => { const p = (1 - out(s / .7)); g.fillStyle = '#12183a'; g.fillRect(0, 0, W, H); halves(p); seam(1 - p); once('hit', .45, () => { sound.boom(); }); const v = ease((s - 4.5) / .7); if (v > 0) { glow(W / 2, H / 2, H * (.2 + v), v, '255,246,214'); g.globalAlpha = v; g.fillStyle = '#fff6dc'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; } }},
    {d: 'Hành trình của chúng ta', w: [[0, 'Bắt đầu từ một câu “hé lo..”']], n: 5, sky: 'day', go: dt => { camX = c0 + s * 26; world(0, () => {}); fall(dt); }},
    {d: '29/9', w: [[0, 'Kẻ khờ lấy hết can đảm nhắn cho em']], sky: 'day', c: [['a', 'hé lo..'], ['e', 'Ai dạa', 1.2], ['a', 'dạ'], ['a', 'mình muốn làm quen hui..'], ['e', 'Dạa hii'], ['a', 'dc hong hic..'], ['a', 'mình thấy ảnh bạn ngồi mặc áo trắng'], ['a', 'dth quá hihi'], ['e', 'Àaa'], ['e', 'Tấm đèn hồng á hở'], ['a', 'tấm có cầm cái gì sáng sáng'], ['e', 'Àaa']], go: () => frames(0, texting(0), texting(1))},
    {d: '7/10', w: [[0, 'Khuya nào cũng ráng chúc em ngủ ngon']], sky: 'night', c: [['a', 'thư ngủ ngon'], ['a', 'Nlinh ngủ nha'], ['a', 'baii']], go: () => frames(1, texting(0), texting(1))},
    {d: '8/10', roll: [2026, 9, 8, 38, 5.5, 11.5], w: [[0, 'Rồi anh im lặng, biến mất luôn'], [6.2, 'Lúc đó việc làm với việc học dồn tới một lượt, anh không biết nói sao']], n: 13.5, sky: 'grey', c: [['e', 'Hqua Thư bận quá'], ['e', 'K onl mess luôn']],
      go: () => frames(0, (x, y, a) => { const m = Math.max(0, s - 1.2) * 44 * K; m < FW ? man(m ? 'bp' + foot(m) : 'bs0', x - m, {y, a, flip: m > 0, s: S1()}) : 0; }, texting(1), ease((s - 2.6) / 2.5))},
    {d: '15/11', w: [[0, 'Kẻ khờ quay lại']], sky: 'day', c: [['a', 'hello Thư'], ['e', 'À hii'], ['a', 'lâu quá k gặp'], ['a', 'nay thư có làm k'], ['e', 'Nay tui hong'], ['e', 'S nay có nhã hứng nhắn dạ'], ['a', 'mình k bt'], ['a', 'st thư nhiều nha'], ['e', 'Hở', 1]],
      go: () => { const m = (1 - out(s / 2.2)) * 95 * K; frames(0, (x, y, a) => man(m > 2 ? 'bp' + foot(-m) : 'bs0', x - m, {y, a, s: S1()}), texting(1), 1 - ease(s / 1.6)); }},
    {d: 'Từ hôm đó', w: [[0, 'Mình nhắn tin suốt'], [3.4, 'Anh ở Sài Gòn, em ở Bến Tre']], n: 7.5, sky: 'night', go: () => { frames(1, texting(0), texting(1)); mail(); }},
    {d: '5/12', w: [[0, '2 giờ sáng, em lên tới Sài Gòn'], [3.8, 'Mình gặp nhau ở homestay Lá, Bình Thạnh']], n: 8.5, sky: 'night', go: () => {
      const m = (1 - out(s / 4.4)) * 170 * K, hi = s > 4.2; world(() => put('home', W / 2, LB(), LH()), () => { man(m > 3 ? 'gp' + foot(-m) : hi && s < 6.6 ? 'gs1' : 'gs0', X(-46) - m, {rot: hi ? Math.sin(T * 6) * .012 : 0}); man('bs0', X(48), {flip: 1, rot: Math.sin(T) * .01}); }); shade(NIGHTY); lit4(1, 1); }},
    {d: '5/12', w: [[0, 'Ngồi tán gẫu hoài không hết chuyện']], n: 7, sky: 'night', go: () => { const a = Math.sin(T * 1.7) > 0; world(() => put('home', W / 2, LB(), LH()), () => { man('bt' + +a, X(-84), {rot: Math.sin(T * 1.3) * .01}); man('gt' + +!a, X(84), {flip: 1, rot: Math.sin(T * 1.1 + 2) * .012}); man('tb0', W / 2, {y: FEET + 7}); }); steam(X(-13), FEET - 60 * K); steam(X(13), FEET - 60 * K); shade(NIGHTY); lit4(1, 1); glow(W / 2, FEET - 60 * K, 130 * K, .3); chatter(a); }},
    {d: '5/12', w: [[0, 'Khuya quá, ngủ thôi'], [2.6, 'Ngủ riêng nha']], n: 7, sky: 'night', go: () => { let q; world(() => q = put('home', W / 2, LB(), LH()), () => {}); shade(NIGHTY); lit4(1 - ease((s - 1.6) * 3), 1 - ease((s - 2.8) * 3), 0); zzz(q); }},
    {d: 'Sáng hôm đó', w: [[0, 'Anh hôn em'], [4.2, 'Tới giờ vẫn còn ngượng']], n: 8.5, sky: 'dawn', go: dt => { const k = s > 2.1; world(() => put('home', W / 2, LB(), LH()), () => man('ki' + +k, W / 2)); shade('rgb(255,232,212)'); if (k) glow(W / 2, FEET - 150 * K, 110 * K, .5 + .15 * Math.sin(T * 2), '255,190,170'); fall(dt); once('kiss', 2.2, () => { sound.chime(); pop(W / 2, FEET - 170 * K, 90); }); }},
    {d: 'Trưa hôm đó', w: [[0, 'Em bận chút việc, xong mình đi xem phim ở CGV']], n: 7.5, go: () => { g.drawImage(A('film'), 0, 0, W, H); const x = W * .16, y = H * .335, w = W * .68, h = H * .24; for (let i = 0; i < 46; i++) { const t = (i * .618 + T * .05) % 1, yy = y + (i + .5) / 46 * h, c1 = mix(mix(hex('#2f6ea8'), hex('#f6c85a'), .5 + .5 * Math.sin(T * .7 + i * .16)), hex('#fff0cc'), .25 + .25 * Math.sin(i * 1.7 + T)); g.strokeStyle = rgb(c1); g.lineWidth = h / 40; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k <= 12; k++) g.lineTo(x + w * k / 12, yy + Math.sin(k * .7 + T * .8 + i * .22 + t) * 4); g.stroke(); } glow(W / 2, y + h / 2, W * .75, .2 + .05 * Math.sin(T * 3), '255,226,160'); const e = A('heads'), q = Math.min(W * .56, 260), hh = q * e.height / e.width; g.drawImage(e, W / 2 - q / 2, H * .84 - hh, q, hh); g.drawImage(A('film'), 0, H * .9 * D, W * D, H * .1 * D, 0, H * .84, W, H * .16); }},
    {d: 'Rồi em về', w: [[0, 'Em ở Bến Tre, anh ở Sài Gòn, mình lại nhắn tin tiếp']], n: 7, sky: 'dusk', go: () => { frames(1, texting(0), texting(1)); mail(); }},
    {d: '26/12', w: [[0, 'Chiều tối em lên, mình đi dạo Sài Gòn']], n: 8.5, sky: 'dusk', go: dt => { const f = stroll(s * 92); world(() => put('sai', W * .62 - s * 9, LB(), LH() * 1.02), () => man(f, W / 2)); shade('rgb(214,186,214)'); fall(dt); }},
    {d: '26/12', w: [[0, 'Đi ăn phở, em trả tiền'], [3.2, 'Anh nhớ đó nha']], n: 7.5, sky: 'night', go: () => { const a = Math.sin(T * 1.4) > 0; let q; world(() => q = put('pho', W / 2, LB(), LH()), () => { man('bt' + +a, X(-84), {rot: Math.sin(T * 1.3) * .01}); man('gt' + +!a, X(84), {flip: 1, rot: Math.sin(T * 1.1 + 2) * .012}); man('tb1', W / 2, {y: FEET + 7}); }); steam(X(-13), FEET - 64 * K); steam(X(13), FEET - 64 * K); shade('rgb(188,190,220)'); for (let i = 0; i < 7; i++) glow(q[0] + (48 + i * 34) * q[2], q[1] + 147 * q[2], 26 * q[2], .75 + .1 * Math.sin(T * 3 + i)); glow(W / 2, FEET - 60 * K, 150 * K, .3); }},
    {d: 'Gần 12 giờ khuya', w: [[0, 'Mẹ gọi, em phải về trước 12 giờ'], [4.4, 'Anh đứng đó, buồn thiu']], n: 9.5, sky: 'night', go: () => { const m = Math.max(0, s - 2.8) * 78 * K; world(() => put('sai', W * .4, LB(), LH()), () => { man(s > 3.4 ? 'bs1' : 'bs0', X(-44), {rot: Math.sin(T) * .008}); if (X(46) + m < W + 70) man(m ? 'gp' + foot(m) : 'gs1', X(46) + m, {flip: !m, rot: m ? 0 : Math.sin(T * 6) * .012}); }); shade('rgb(160,174,220)'); }},
    {d: '27/12', w: [[0, 'Em tốt nghiệp, chụp hình ở trường cả ngày'], [5, 'Chiều anh mang quà qua với em']], n: 10.5, sky: 'day', go: dt => {
      const m = (1 - out((s - 4.6) / 3.2)) * 190 * K, two = s > 4.6; world(() => put('uni', W / 2, LB(), LH()), () => { man('gg' + (s % 3 > 1.7 ? 1 : 0), X(two ? 34 : 34 * ease((s - 3.8) / .8)), {flip: 0}); if (two) man(m > 3 ? 'bp' + foot(-m) : 'bb0', X(-48) - m); }); shade(two ? DUSKY : 0);
      const f = s < 4.6 ? 1 - (s % 1.45) / .28 : 0; if (f > 0 && s > .6) { g.globalAlpha = f * .55; g.fillStyle = '#fffdf2'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; } fall(dt); once('gift', 7.9, () => pop(W / 2, FEET - 190 * K)); }},
    {d: 'Tối 27/12', w: [[0, 'Em nói không có nón bảo hiểm, vậy mà anh giận, làm ngơ em'], [5.2, 'Lỡ mất một buổi đi chơi với em']], n: 10, sky: 'grey', go: () => { const m = ease((s - 1) / 3) * 34 * K; world(() => put('uni', W / 2, LB(), LH()), () => { man('bs1', X(-46) - m, {flip: 1, rot: Math.sin(T) * .006}); man('gs0', X(50) + m * .2, {flip: 1, rot: Math.sin(T * .9) * .008}); }); shade(SAD); }},
    {d: '28/12', w: [[0, 'Hôm nay mình làm hoà rồi'], [4.6, 'Chiều em về lại Bến Tre']], n: 9.5, sky: 'day', go: dt => { const f = stroll(Math.max(0, s - .2) * 88); world(0, () => man(f, W / 2)); fall(dt); once('ok', .9, () => { sound.chime(); pop(W * .3, H * .36); pop(W * .72, H * .33); }); }},
    {d: 'Đường còn dài', w: [[0, 'Mình đi tiếp nha']], n: 9, sky: 'dusk', end: 1, go: dt => { const f = stroll(s * 88); world(() => { g.globalAlpha = .96; g.drawImage(A('palms'), 0, H * .02, W, H); g.globalAlpha = 1; }, () => man(f, W / 2)); shade(DUSKY); glow(W / 2, HOR, W * .6, .28); fall(dt); }},
  ];
  // đèn cửa sổ nhà nghỉ: a bên trái, b bên phải
  function lit4(a, b, low = 1) { const h = LH(), k = h / 300, x = W / 2 - 150 * k, y = LB() - h; for (const [wx, v] of [[66, a], [178, b]]) if (v > 0) { g.fillStyle = `rgba(255,214,120,${.62 * v})`; g.fillRect(x + (wx + 6) * k, y + 122 * k, 44 * k, 44 * k); glow(x + (wx + 28) * k, y + 144 * k, 62 * k, .5 * v); } if (low) for (const wx of [79, 221]) glow(x + wx * k, y + 242 * k, 48 * k, .5); glow(x + 150 * k, y + 208 * k, 60 * k, .3); }
  function zzz(q) { g.textAlign = 'center'; for (const [wx, t0] of [[94, 2.2], [206, 3.4]]) for (let i = 0; i < 3; i++) { const t = ((s - t0) * .4 + i / 3) % 1; if (s < t0 + i * .8) continue; g.globalAlpha = Math.sin(t * 3.14) * .95; g.fillStyle = '#fff3cf'; g.font = 13 + t * 13 + 'px "Patrick Hand"'; g.fillText('z', q[0] + (wx + Math.sin(t * 5 + i) * 7) * q[2], q[1] + (118 - t * 70) * q[2]); } g.globalAlpha = 1; }
  function chatter(a) { const x = X(a ? -70 : 70), y = FEET - 158 * K; g.save(); g.fillStyle = '#fffaf0'; g.beginPath(); g.ellipse(x, y, 27, 16, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 6, y + 12); g.lineTo(x + (a ? -8 : 8), y + 25); g.lineTo(x + 7, y + 12); g.fill(); g.fillStyle = '#b8604c'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x - 10 + i * 10, y + Math.sin(T * 8 - i) * 2.5, 3, 0, 7); g.fill(); } g.restore(); }

  // ----- Chạy từng cảnh -----
  for (const p of PLAY) { let t = 1.5; p.c = (p.c || []).map(([w, m, x = 0]) => { t += x + .75 + m.length * .03; const v = [w, m, t]; t += .55 + m.length * .018; return v; }); p.full = Math.max(p.c.length ? t : 0, ...p.w.map(v => v[0] + .4)); p.n = Math.max(p.n || 0, p.c.length ? t + 1.9 : 0); }
  function open(i, keep) {
    if (keep) { snap = document.createElement('canvas'); snap.width = el.width; snap.height = el.height; snap.getContext('2d').drawImage(el, 0, 0); } else snap = null;
    idx = i; sc = PLAY[i]; s = 0; said = 0; line0 = -1; flags = {}; c0 = camX; chat.innerHTML = ''; head.classList.remove('up'); what.classList.remove('up'); if (keep && sc.cut) sound.wipe(); $('#road').classList.toggle('duo', !!sc.c.length); ended = false;
  }
  function words() {
    if (s > .35) { if (when.textContent !== sc.d && !sc.roll) when.textContent = sc.d; head.classList.add('up'); }
    if (sc.roll && s > .35) { const [y, m, d, n, a, b] = sc.roll, k = new Date(y, m, d + Math.round(n * ease((s - a) / (b - a)))), t = k.getDate() + '/' + (k.getMonth() + 1); if (when.textContent !== t) { when.textContent = t; if (s > a) sound.step(); } }
    let j = -1; sc.w.forEach((v, i) => { if (s > v[0] + .35) j = i; });
    if (j !== line0 && j >= 0) { line0 = j; what.classList.remove('up'); setTimeout(() => { if (line0 === j) { what.textContent = sc.w[j][1]; what.classList.add('up'); } }, j ? 320 : 0); }
    while (said < sc.c.length && s >= sc.c[said][2]) { const [w, m] = sc.c[said++], b = document.createElement('p'); b.className = w; b.textContent = m; chat.querySelectorAll('.wait').forEach(e => e.remove()); chat.append(b); sound.step(); while (chat.children.length > (H < 700 ? 3 : 4)) chat.firstChild.remove(); }
    const nx = sc.c[said]; if (nx && s > nx[2] - .7 - nx[1].length * .02 && !chat.querySelector('.wait')) { const b = document.createElement('p'); b.className = nx[0] + ' wait'; b.innerHTML = '<i></i><i></i><i></i>'; chat.append(b); while (chat.children.length > (H < 700 ? 3 : 4)) chat.firstChild.remove(); }
  }
  function tick(t) {
    if (!on) return; const dt = Math.min(.1, (t - prev) / 1000 || 0); prev = t; T += dt; s += dt;
    if (calm) s = Math.max(s, sc.n - .2); roadEnded = () => ended;
    if (s >= sc.n + (calm ? 3.5 : 0) && !sc.end && (!calm || auto)) open(idx + 1, true); else if (sc.end && s > 3.2 && !ended) { ended = true; $('#next').classList.add('call'); }
    g.setTransform(D, 0, 0, D, 0, 0); if (sc.sky && !(sc.cut && snap && s < .5)) { g.drawImage(A('sky' + sc.sky), 0, 0, W, H); breeze(sc.sky, dt); }
    if (sc.cut && snap && s < .5) { // quét máy: cảnh cũ văng sang trái, cảnh mới ập vào
      const p = ease(s / .5); g.save(); g.translate(W * (1 - p), 0); g.beginPath(); g.rect(0, 0, W, H); g.clip(); if (sc.sky) g.drawImage(A('sky' + sc.sky), 0, 0, W, H); sc.go(dt); g.restore(); g.drawImage(snap, -W * p, 0, W, H);
      g.lineCap = 'round'; for (let i = 0; i < 46; i++) { const y = (i * .618 % 1) * H, l = W * (.3 + i % 5 * .14), x = W * (1.5 - 2.4 * p) + (i * .37 % 1 - .5) * W; g.globalAlpha = Math.sin(p * 3.14) * .6; g.strokeStyle = pick2(i); g.lineWidth = 2 + i % 4 * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y); g.stroke(); } g.globalAlpha = 1;
      words(); return requestAnimationFrame(tick);
    }
    if (sc.cut) snap = null;
    sc.go(dt); if (snap && s < 1) { g.globalAlpha = 1 - ease(s); g.drawImage(snap, 0, 0, W, H); g.globalAlpha = 1; } else snap = null;
    words(); requestAnimationFrame(tick);
  }
  $('#road').addEventListener('click', () => { if (!on || s < .5) return; $('#tap').classList.remove('up'); if (s < sc.full && !calm) s = sc.full; else if (!sc.end) open(idx + 1, true); });
  road = v => {
    if (v === on) return; on = v; $('#next').classList.remove('call'); if (!v) return;
    load(); if (!U || el.width !== Math.round(W * D)) measure(); if (ended || !sc) { camX = 0; open(0); } else open(idx);
    when.textContent = what.textContent = ''; $('#tap').classList.add('up'); setTimeout(() => $('#tap').classList.remove('up'), 6500); prev = performance.now(); requestAnimationFrame(tick);
  };
  addEventListener('resize', () => { if (U) { measure(); } });
})();

// ---------- Số ngày từ câu "hé lo.." đầu tiên ----------
function tally() {
  const now = new Date(Date.now() + 7 * 36e5), total = Math.max(90, Math.floor(now.getTime() / 864e5) - Date.UTC(2026, 8, 29) / 864e5), n = $('#num'), box = $('#days');
  box.classList.remove('done'); n.textContent = '0'; const T = 5200, t0 = performance.now() + 1100; let shown = 0;
  (function run() {
    if (pages[cur] !== box) return; const t = performance.now(), p = calm ? 1 : Math.min(1, Math.max(0, (t - t0) / T)), v = Math.round(total * (1 - (1 - p) ** 2.6));
    if (v !== shown) { shown = v; n.textContent = v; n.style.transform = 'scale(' + (1 + .05 * (v % 2)) + ')'; sound.step(); }
    if (p < 1) return requestAnimationFrame(run);
    n.style.transform = ''; box.classList.add('done'); sound.chime(); if (!calm) [[.5, .4], [.22, .26], [.78, .24]].forEach(([x, y], i) => timers.push(setTimeout(() => burst(W * x, H * y, {n: 110, power: 5.5}), i * 380)));
  })();
}

// Vuốt, lăn chuột, phím mũi tên
let y0 = null, x0 = 0, wheelAt = 0;
addEventListener('touchstart', e => { y0 = e.touches.length === 1 ? e.touches[0].clientY : null; x0 = e.touches[0].clientX; }, {passive: true});
addEventListener('touchmove', e => {
  if (y0 === null || busy || !lit) return;
  pages[cur].style.transform = 'translateY(' + (e.touches[0].clientY - y0) * .22 + 'px)';
}, {passive: true});
const settle = e => {
  const p = pages[cur]; p.style.transition = 'transform .4s ease,opacity .35s ease'; p.style.transform = '';
  setTimeout(() => p.style.transition = '', 420);
  if (y0 === null || e.type === 'touchcancel') return y0 = null;
  const dy = e.changedTouches[0].clientY - y0, dx = e.changedTouches[0].clientX - x0; y0 = null;
  if (Math.abs(dy) > 46 && Math.abs(dy) > Math.abs(dx)) turn(cur + (dy < 0 ? 1 : -1));
};
addEventListener('touchend', settle); addEventListener('touchcancel', settle);
addEventListener('wheel', e => { if (Math.abs(e.deltaY) > 12 && e.timeStamp - wheelAt > 1500) { wheelAt = e.timeStamp; turn(cur + Math.sign(e.deltaY)); } }, {passive: true});
addEventListener('keydown', e => { const k = {ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1}[e.key]; if (k) turn(cur + k); });
$('#next').addEventListener('click', () => turn(cur + 1));
$('#mute').addEventListener('click', e => { const v = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', v); sound.set(v); });
document.addEventListener('visibilitychange', () => sound.pause(document.hidden));
addEventListener('resize', () => {
  if (innerWidth === seenW && Math.abs(innerHeight - seenH) < 120) return;
  seenW = innerWidth; seenH = innerHeight; size(); ready.length = 0; jobs.length = 0; dressed.length = 0; prepare(); dress(cur);
});
pages.forEach((p, i) => p.inert = i > 0);
ensure(0); mark();

// ---------- Phim mở đầu: Budapest hoàng hôn, vào nhà thờ, hai người nắm tay lên cầu thang tới phòng tranh ----------
const film = $('#film');
// màn hình ngang (laptop) có bản phim ngang riêng
{ const n = innerWidth > innerHeight ? 'assets/media/intro-wide' : 'assets/media/intro'; film.poster = n + '.webp'; if (!calm) film.src = n + '.mp4'; }

// ---------- Phòng triển lãm: đi dọc hành lang tới bức tranh cuối phòng, tranh tràn ra ngoài rồi thành sông đêm ----------
const hall = (() => {
  const el = $('#hall'), open = $('#open'); let g, pr, U = {}, t = 0, prev = 0, on = false, litAt = -1, arrived = false, went = false, res = 1, slow = 0;
  const WALK = 6.2, FAR = 16.5, NEAR = 3;
  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;
uniform vec2 R;uniform float T,cz,cy,M,spill,warm,yaw;uniform sampler2D A,B;
const vec3 C=vec3(0.,.85,0.);const vec2 PH=vec2(.84,1.04);
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec2 mir(vec2 u){return 1.-abs(1.-mod(u,2.));}
vec2 swirl(vec2 u,float k){for(int i=0;i<3;i++){float s=float(i);u+=k*vec2(sin(u.y*(3.1+s*1.7)+T*.5+s),cos(u.x*(2.7+s*1.9)-T*.42+s*2.));}return u;}
vec3 warmL(){return vec3(1.,.86,.64);}
// khung vàng chạm: p là toạ độ tính từ tâm tranh, h là nửa cạnh tranh
vec3 framed(vec3 wall,vec2 p,vec2 h,vec3 pic,float lit){
  vec2 q=abs(p)-h;float d=max(q.x,q.y),W=.16;
  float sh=smoothstep(.34,.0,length(max(abs(p+vec2(0.,.13))-h-W+.05,0.)));
  vec3 c=wall*(1.-.72*sh);
  if(d<W){
    float s=d/W;vec2 n=q.x>q.y?vec2(sign(p.x),0.):vec2(0.,sign(p.y));
    float sl=cos(s*9.4)*.8+(s<.16?-1.:0.)+(s>.86?.9:0.);
    float along=q.x>q.y?p.y:p.x;
    float orn=sin(along*46.)*sin(s*15.)*.35*step(.25,s)*step(s,.8);
    float l=.52+.42*(dot(n,vec2(-.25,.97))*sl+orn);
    c=mix(vec3(.23,.11,.03),vec3(1.,.78,.36),clamp(l,0.,1.));c+=pow(clamp(l,0.,1.),9.)*vec3(.7,.6,.4);
    c*=(.9+.16*ns(p*60.))*(.1+lit);
    if(d<0.)c=pic*(.07+1.05*lit)*(1.-.35*smoothstep(-.07,0.,d));
  }
  return c;
}
float pool(vec2 p,float w){float r=exp(-dot(p*vec2(.62,.5),p*vec2(.62,.5))*1.15);float cone=smoothstep(.95,.1,abs(p.x)/(.32+(2.1-p.y)*.42))*smoothstep(2.2,-.4,p.y)*smoothstep(-2.6,.6,p.y);return (r*.75+cone*.55)*w;}
vec3 wallBase(vec2 q){
  float s=ns(q*vec2(5.,34.))*.5+ns(q*vec2(11.,70.)+9.)*.5;
  vec3 c=mix(vec3(.30,.055,.075),vec3(.47,.10,.115),s);
  float dm=sin(q.x*7.)*sin(q.y*7.)+.5*sin(q.x*14.+1.)*cos(q.y*14.);c*=1.+.10*smoothstep(.2,.5,dm);
  if(q.y<-.78){c=mix(vec3(.13,.045,.04),vec3(.21,.075,.055),s);float px=abs(fract(q.x*.8)-.5);float e=max(px-.40,abs(q.y+1.13)-.2);c*=1.+.7*smoothstep(.02,.0,abs(e))-.35*smoothstep(.0,-.05,e);}
  float m=abs(q.y+.78);if(m<.045)c=mix(vec3(.25,.13,.04),vec3(.95,.72,.34),.5+.5*cos(m*70.));
  if(q.y<-1.38)c=mix(vec3(.10,.035,.03),vec3(.35,.18,.08),smoothstep(-1.4,-1.38,q.y));
  return c;
}
vec3 wall(vec3 p,int id){
  vec3 c;
  if(id==0){
    vec2 q=p.xy;float L=pool(q-C.xy,M);vec3 b=wallBase(q)*(.05+L*1.5*warmL()+warm*.35*vec3(1.,.7,.4));
    vec2 u=(q-C.xy)/PH*.5+.5;u=swirl(u,.010+.02*warm);
    c=framed(b,q-C.xy,PH,texture2D(B,clamp(u,.004,.996)).rgb,.06+M*1.05);
  }else{
    float k=clamp(floor((p.z-4.2)/3.1+.5),0.,3.),z=4.2+3.1*k,l=smoothstep(z+8.6,z+7.4,cz);l*=.86+.14*step(.5,fract(sin(floor(max(0.,z+8.-cz)*9.)*12.9)*43.))*step(cz,z+8.);
    float si=id==1?1.:-1.;vec2 q=vec2(p.z,p.y),c0=vec2(z,.55),h=vec2(.92,1.0);
    vec3 b=wallBase(q)*(.05+pool(q-c0,l)*1.5*warmL()+warm*.3*vec3(1.,.7,.4));
    vec2 u=vec2(si*(q.x-z),q.y-.55)/h*.5+.5;u=clamp(u,.01,.99);
    c=framed(b,q-c0,h,texture2D(A,vec2((k+u.x)*.25,(id==1?.5:0.)+u.y*.5)).rgb,.05+l*1.05);
  }
  return c;
}
vec3 ceil_(vec3 p){vec3 c=vec3(.05,.022,.026);float s=abs(abs(p.x)-1.12);c+=vec3(1.,.78,.46)*(smoothstep(.035,.0,s)*1.5+.10*exp(-s*5.))*(.35+.65*smoothstep(p.z+9.,p.z+6.,cz));float r=abs(fract(p.z*.323+.15)-.5);c*=.75+.5*smoothstep(.02,.05,r);return c;}
int hit(vec3 o,vec3 d,out vec3 p){
  if(abs(d.y)<1e-4)d.y=1e-4;if(abs(d.x)<1e-4)d.x=1e-4;
  float tx=d.x>0.?(1.62-o.x)/d.x:(-1.62-o.x)/d.x,ty=d.y>0.?(2.75-o.y)/d.y:(-1.5-o.y)/d.y,tz=d.z<0.?-o.z/d.z:1e4;
  float m=min(tx,min(ty,tz));p=o+d*m;return m==tz?0:m==tx?(d.x<0.?1:2):(d.y<0.?3:4);
}
vec3 paintOver(vec3 c,vec3 p,int id){ // tranh tràn ra tường, sàn, trần
  if(spill<=0.)return c;vec2 q=id==0?p.xy:id<3?vec2(p.z*(id==1?-1.:1.)+p.x,p.y):vec2(p.x,p.z+p.y);
  float a=atan(p.y-C.y,p.x+(id==0?0.:p.z*.6)),d=distance(p,C);
  float e=spill-d+.75*(ns(vec2(a*3.+d*1.6,d*1.2-T*.6))-.5)+.35*sin(a*5.+d*2.2-T*1.5);
  if(e<=0.)return c+vec3(1.,.62,.2)*.5*exp(e*3.5);
  vec2 u=swirl((q-C.xy)/PH*.5*.62+.5,.055);vec3 k=texture2D(B,mir(u)).rgb*1.12;
  float st=ns(vec2(a*30.+d*7.,d*2.3-T*2.));k+=vec3(1.,.74,.28)*pow(st,5.)*1.1*exp(-e*.55);
  k+=vec3(1.,.70,.25)*1.9*exp(-e*4.);return mix(c,k,smoothstep(0.,.16,e));
}
vec3 look(vec3 p,int id){vec3 c=id<3?wall(p,id):ceil_(p);return paintOver(c,p,id);}
void main(){
  vec2 s=(gl_FragCoord.xy*2.-R)/R.y;vec3 o=vec3(0.,cy,cz),d=normalize(vec3(s,-1.2));
  float cs=cos(yaw),sn=sin(yaw);d.xz=mat2(cs,-sn,sn,cs)*d.xz;
  vec3 p;int id=hit(o,d,p);vec3 c;
  if(id==3){
    float pl=floor(p.x*4.5),z=p.z*.55+h1(vec2(pl,3.))*7.;float tone=h1(vec2(pl,floor(z)));
    vec3 w=mix(vec3(.15,.07,.035),vec3(.30,.155,.075),tone)*(.72+.5*ns(vec2(p.x*60.,p.z*3.+pl*5.)));
    w*=smoothstep(0.,.03,abs(fract(p.x*4.5)-.5)*-1.+.5)*smoothstep(0.,.012,.5-abs(fract(z)-.5));
    float k=clamp(floor((p.z-4.2)/3.1+.5),0.,3.),zz=4.2+3.1*k,l=smoothstep(zz+8.6,zz+7.4,cz)*exp(-pow((p.z-zz)*.8,2.));
    w*=.10+.9*l+1.1*M*exp(-p.z*p.z*.12)+warm*.5;
    vec3 r=reflect(d,normalize(vec3((ns(p.xz*vec2(26.,2.))-.5)*.012,1.,(ns(p.xz*vec2(22.,1.5)+4.)-.5)*.014))),q;int j=hit(p+vec3(0.,.001,0.),r,q);
    float f=.20+.62*pow(1.-max(0.,-d.y),3.);c=w+look(q,j)*f;c=paintOver(c,p,3);
  }else c=look(p,id);
  // luồng sáng từ đèn rọi và bụi bay
  vec2 m=(C.xy+vec2(0.,1.9)-vec2(0.,cy))*1.2/max(cz,.3),v=s-m;float cone=smoothstep(.30,.0,abs(v.x)/(.04+max(0.,-v.y)*.62))*smoothstep(0.,-.1,v.y)*exp(v.y*1.2);c+=vec3(1.,.84,.58)*cone*.13*M*smoothstep(1.2,3.,cz);
  for(int i=0;i<3;i++){float k=float(i),sc=5.+k*4.;vec2 u=s*sc+vec2(sin(T*.13+k)*1.2,-T*(.10+.05*k)+cz*(.5+k*.2)*s.y),g=floor(u);float r=h1(g+k*17.);vec2 f=fract(u)-.5-.32*vec2(sin(r*40.),cos(r*61.));c+=vec3(1.,.85,.55)*step(.72,r)*smoothstep(.055,.0,length(f))*(.35+.35*sin(T*1.6+r*30.))*(.25+M*.6);}
  c*=1.-.32*dot(s*vec2(.9,.55),s*vec2(.9,.55));c=c*(1.+c*.10);c=c/(1.+max(c-.8,0.)*.55);
  c+=(h1(gl_FragCoord.xy+T)-.5)*.018;gl_FragColor=vec4(pow(max(c,0.),vec3(.86)),1.);
}`;
  const tex = (n, src) => { g.activeTexture(g.TEXTURE0 + n); g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, src); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); };
  function setup() {
    g = el.getContext('webgl', {alpha: false, antialias: false, powerPreference: 'high-performance'}); if (!g) throw 0;
    pr = g.createProgram(); for (const [k, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]]) { const o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o)); g.attachShader(pr, o); }
    g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(pr)); g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); const a = g.getAttribLocation(pr, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    for (const n of ['R', 'T', 'cz', 'cy', 'M', 'spill', 'warm', 'yaw', 'A', 'B']) U[n] = g.getUniformLocation(pr, n);
    g.uniform1i(U.A, 0); g.uniform1i(U.B, 1);
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function hang() { // treo tranh: mượn chính những bức nền của các trang sau
    const at = document.createElement('canvas'), q = at.getContext('2d'); at.width = 2048; at.height = 1024;
    const PICK = [LAST, 4, 2, 5, 1, NIGHT, 8, LAST - 1];
    for (let i = 0; i < 8; i++) { ensure(PICK[i]); const b = bgs[PICK[i]], w = Math.min(b.width, b.height), y = (b.height - w) * [.25, .6, .1, .3, .75, .15, .8, .5][i]; q.drawImage(b, (b.width - w) / 2, y, w, w, (i % 4) * 512, i < 4 ? 0 : 512, 512, 512); await wait(30); }
    tex(0, at);
    const m = document.createElement('canvas'); m.width = 768; m.height = 951; const b = river.still(), w = Math.min(b.width, b.height * .8), hh = w / .8076; m.getContext('2d').drawImage(b, (b.width - w) / 2, Math.min(b.height - hh, Math.max(0, b.height * river.hz - hh * .44)), w, hh, 0, 0, 768, 951); tex(1, m);
  }
  const ease = v => { v = Math.min(1, Math.max(0, v)); return v * v * v * (v * (v * 6 - 15) + 10); };
  function arrive() { if (arrived) return; arrived = true; root.classList.add('inside'); open.classList.add('ready'); river.go(); if (!start.warm) setTimeout(prepare, 1400); }
  function end() { on = false; root.classList.add('inside'); try { g.getExtension('WEBGL_lose_context').loseContext(); } catch (e) {} el.remove(); }
  function frame(now) {
    if (!on) return; const dt = Math.min(.08, (now - prev) / 1000 || 0); prev = now;
    t += dt; if (dt > .024) { slow += dt > .04 ? 4 : 1; if (slow > 24 && res > .55) { res -= .12; slow = 0; } } else slow = Math.max(0, slow - .5); // máy yếu thì bớt điểm ảnh một chút để giữ nhịp
    const d = Math.min(Math.min(devicePixelRatio || 1, 2) * .8, Math.sqrt(1.05e6 / (innerWidth * innerHeight))) * res, w = Math.round(innerWidth * d), h = Math.round(innerHeight * d); if (el.width !== w || el.height !== h) { el.width = w; el.height = h; g.viewport(0, 0, w, h); }
    const p = ease(t / WALK); let z = FAR + (NEAR - FAR) * p, y = .02 * Math.sin(t * 5.2) * Math.sin(p * 3.14), sp = 0, wm = 0;
    if (litAt < 0 && t > WALK - .7) { litAt = t; el.style.pointerEvents = 'none'; }
    if (litAt >= 0) { const k = t - litAt; wm = Math.min(1, k / 1.2); sp = k > .5 ? .9 + 9 * ease((k - .5) / 2.6) : 0; const f = ease((k - 1.9) / 1.9); z = NEAR + (.5 - NEAR) * f; y = .85 * f; if (k > 3.05) el.style.opacity = Math.max(0, 1 - (k - 3.05) / .6); if (k > 2.7) arrive(); if (k > 3.7) return end(); }
    else z += .05 * Math.sin(t * .5) * p;
    g.uniform2f(U.R, w, h); g.uniform1f(U.T, t); g.uniform1f(U.cz, z); g.uniform1f(U.cy, y); g.uniform1f(U.M, Math.min(1, Math.max(0, (t - .5) / 1.4)) * (.55 + .45 * ease((t - WALK * .55) / 2))); g.uniform1f(U.spill, sp); g.uniform1f(U.warm, wm); g.uniform1f(U.yaw, litAt < 0 ? .05 * Math.sin(t * .75) * Math.sin(p * 3.14) : 0);
    g.drawArrays(g.TRIANGLES, 0, 3); requestAnimationFrame(frame);
  }
  // vẽ sẵn mọi thứ trong lúc phim chạy để lúc lật trang không phải vẽ nữa
  let hung;
  const heat = () => { start.warm = true; return hung || (hung = warm()); };
  async function warm() {
    try { setup(); await hang(); } catch (e) { console.warn('hall', e); g = null; }
    (async () => { prepare(); await wait(500); easel(); await wait(300); readyRoad(); })();
  }
  function walk() { // hết phim: đứng trong phòng tranh
    if (went) return; went = true; open.classList.add('walk'); film.classList.add('bye'); setTimeout(() => { film.pause(); film.removeAttribute('src'); film.load(); film.remove(); }, 1100);
    if (!g) { el.remove(); root.classList.add('inside'); return arrive(); }
    on = true; t = 1.1; prev = performance.now(); requestAnimationFrame(frame);
  }
  function still() { el.remove(); film.remove(); root.classList.add('inside'); open.classList.add('walk'); arrive(); }
  async function start() {
    if (calm) return still();
    await Promise.race([document.fonts.load('700 30px Charm').catch(() => {}), wait(1500)]);
    open.classList.add('city'); // ảnh đầu phim hiện ngay trong lúc chờ tải
    const early = () => { if (!hung) setTimeout(heat, 500); };
    const skip = async () => { if (went) return; await heat(); walk(); };
    // iPhone chỉ tải phim khi được lệnh phát, nên phát luôn rồi chờ hình
    const roll = () => { let ok = false; const p = film.play(); setTimeout(() => ok || film.readyState > 2 || open.classList.contains('hold') || skip(), 20000); return p.then(() => { ok = true; open.classList.remove('hold'); early(); }); };
    film.addEventListener('error', skip, {once: true});
    // máy đang tiết kiệm pin thì không tự phát, chờ một cái chạm
    roll().catch(e => { if (film.error || went) return skip(); open.classList.add('hold'); early(); const go = () => { open.removeEventListener('click', go); open.classList.remove('hold'); roll().catch(skip); }; open.addEventListener('click', go); });
    let was = 0, stuck = performance.now(), seenAt = stuck;
    (function watch() {
      if (went) return; const c = film.currentTime, n = performance.now(); if (c !== was || n - seenAt > 500 || open.classList.contains('hold')) { was = c; stuck = n; } seenAt = n;
      if (c > 3) open.classList.add('walk');
      if (film.paused && !film.ended && !document.hidden && n - stuck > 1200) { film.play().catch(() => {}); if (n - stuck > 12000) return void skip(); }
      if (c > 0 && n - stuck > 12000 || film.duration && c > film.duration - .95 && (g || film.ended)) return void skip();
      requestAnimationFrame(watch);
    })();
  }
  // chạm để lướt nhanh: tới đoạn vào nhà thờ, rồi tới phòng tranh
  open.addEventListener('click', () => { if (went) { if (on && litAt < 0 && t > .8) t = Math.max(t, WALK - 1.3); return; } if (film.paused || open.classList.contains('hold')) return; const c = film.currentTime; if (c < 1) return; if (c < 6.4) film.currentTime = 6.4; else if (c < 19.2) film.currentTime = 19.2; });
  return {start};
})();
hall.start();

$('#candle').addEventListener('click', e => {
  if (lit || !$('#open').classList.contains('ready')) return;
  lit = true;
  const r = e.currentTarget.getBoundingClientRect();
  root.classList.add('lit');
  sound.start(); river.light();
  if (!calm) setTimeout(() => { sound.boom(1); [[.5, .2], [.2, .27], [.82, .24], [.34, .13], [.68, .33]].forEach(([x, y], i) => setTimeout(() => burst(W * x, H * y, {n: i ? 90 : 170, power: i ? 5 : 7}), i * 300)); }, 2600);
  e.currentTarget.setAttribute('aria-label', 'Hoa đăng đã sáng');
  $('#ask').inert = false;
  if (!calm) for (let i = 0; i < 70; i++) setTimeout(() => {
    const a = R(0, Math.PI * 2), v = R(.3, 1.9);
    dust(r.left + r.width / 2, r.top + r.height * .24, Math.cos(a) * v, Math.sin(a) * v - .3);
  }, i * 22);
});
const zoom = $('#zoom');
document.querySelectorAll('.snap,.print').forEach(b => b.addEventListener('click', () => { if (busy) return; const i = b.querySelector('img'), z = zoom.firstChild; z.src = i.src; z.alt = i.alt; zoom.classList.add('up'); }));
zoom.addEventListener('click', () => zoom.classList.remove('up'));
for (const e of ['touchstart', 'touchmove', 'touchend', 'wheel', 'pointerdown', 'pointerup']) zoom.addEventListener(e, v => v.stopPropagation(), {passive: true});
addEventListener('keydown', e => { if (zoom.classList.contains('up')) { zoom.classList.remove('up'); e.stopImmediatePropagation(); } }, true);

// ---------- Tự cuộn: xem xong trang nào thì lật trang đó ----------
// Trang có hoạt cảnh thì đợi diễn xong, trang chữ thì đủ thời gian đọc (giây)
const STAY = {grad: 9, letter: 25, snaps: 9, pair: 9, shy: 11.5, tale: 17.5, fool: 9.5, sorry: 13};
const FINISH = [
  [() => pages[cur].querySelector('#studio'), () => $('#studio').classList.contains('gone'), 7],
  [() => cur === ROAD, () => roadEnded(), 4.5],
  [() => pages[cur].id === 'days', () => $('#days').classList.contains('done'), 5.5],
];
let since = 0, rest = 0, at = -1, awake = null;
const stayAwake = async () => { try { if (auto && !document.hidden) awake = await navigator.wakeLock.request('screen'); else if (!auto && awake) { awake.release(); awake = null; } } catch (e) {} };
const setAuto = v => { auto = v; root.classList.add('picked'); $('#auto').setAttribute('aria-pressed', v); since = rest = 0; stayAwake(); };
document.addEventListener('visibilitychange', stayAwake);
setInterval(() => {
  if (at !== cur) { at = cur; since = rest = 0; }
  if (!auto || busy || !lit || cur === 0 || cur === LAST || document.hidden || zoom.classList.contains('up') || y0 !== null) return;
  since += .25; const f = FINISH.find(f => f[0]());
  if (f) { if (since > 5 && f[1]()) rest += .25; if (rest >= f[2]) turn(cur + 1); }
  else if (since >= (STAY[pages[cur].id] || 8.5)) turn(cur + 1);
}, 250);
$('#yes').addEventListener('click', () => { setAuto(true); turn(1); });
$('#no').addEventListener('click', () => { setAuto(false); turn(1); });
$('#auto').addEventListener('click', () => { setAuto(!auto); if (auto && cur === 0) turn(1); });

$('#go').addEventListener('click', () => {
  if (show) return;
  show = true; sound.chime();
  // Không có track.mp3 thì đặt trình phát chính thức trên YouTube; bài hát chạy thì nhạc nền tự tắt
  if (!sound.hasSong()) {
  const f = document.createElement('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/GczyPW3vbrc?playsinline=1&rel=0&enablejsapi=1'; f.title = 'chờ chút... CONGB'; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.addEventListener('load', () => { const hey = () => f.contentWindow.postMessage('{"event":"listening","id":1}', 'https://www.youtube-nocookie.com'); hey(); setTimeout(hey, 1500); });
  addEventListener('message', e => { if (e.source !== f.contentWindow || typeof e.data !== 'string') return; try { const i = JSON.parse(e.data).info; if (i && i.playerState === 1) { $('#mute').setAttribute('aria-pressed', false); sound.set(false); } } catch (x) {} });
  $('#song').append(f);
  } else $('#end').classList.add('solo');
  $('#end').classList.add('go');
  if (calm) return;
  for (let i = 0; i < 16; i++) lamp(H + R(20, 420));
  const fire = (at, x, y, o) => setTimeout(() => rocket(W * x, H * y, o), at);
  for (let i = 0; i < 6; i++) fire(1800 + i * 800, R(.18, .82), R(.12, .38), {n: 100, power: R(4, 5.5)});
  for (let i = 0; i < 6; i++) fire(7000 + i * 170, .1 + i * .16, R(.14, .34), {n: 95, power: 5.5});
  fire(8900, .5, .26, {n: 260, power: 9, col: '#ffdf9e', fall: .024, slow: .0045});
  setTimeout(() => setInterval(() => document.hidden || rocket(R(W * .15, W * .85), R(H * .1, H * .38), {n: 85}), 2400), 11500);
});
