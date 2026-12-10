// Generator for c-stained-glass.html (static SVG output)
const fs = require('fs');
let seed = 11;
function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
const R = (a, b) => a + (b - a) * rnd();
const LEAD = '#2a2431';
const LW = 7;
let defs = [];
let gid = 0;
const f1 = n => Number(n).toFixed(1);
function hsl(h, s, l) {
  return `hsl(${f1(((h % 360) + 360) % 360)},${f1(Math.max(0, Math.min(100, s)))}%,${f1(Math.max(0, Math.min(100, l)))}%)`;
}
// per-pane radial gradient: bright, slightly off-centre core => lit-from-behind, uneven glass
function grad(h, s, l, opt = {}) {
  const id = 'p' + (gid++);
  const cx = opt.cx ?? R(0.3, 0.62), cy = opt.cy ?? R(0.28, 0.55);
  const up = opt.up ?? 13, dn = opt.dn ?? 13;
  defs.push(`<radialGradient id="${id}" cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="0.78"><stop offset="0" stop-color="${hsl(h, s - 4, l + up)}"/><stop offset="0.5" stop-color="${hsl(h, s, l)}"/><stop offset="1" stop-color="${hsl(h + 4, s + 6, l - dn)}"/></radialGradient>`);
  return `url(#${id})`;
}
const jit = (h, s, l, a = 1) => [h + R(-6, 6) * a, s + R(-6, 6) * a, l + R(-5, 5) * a];
function poly(pts) { return 'M' + pts.map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L') + ' Z'; }
function pane(d, [h, s, l], o = {}) {
  return `<path d="${d}" fill="${grad(h, s, l, o)}" stroke="${LEAD}" stroke-width="${o.sw ?? LW}" stroke-linejoin="round"${o.attr ? ' ' + o.attr : ''}/>`;
}
function circ(cx, cy, r, c, o = {}) {
  return `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${grad(...c, o)}" stroke="${LEAD}" stroke-width="${o.sw ?? LW}"/>`;
}
function ell(cx, cy, rx, ry, c, o = {}) {
  const rot = o.rot ? ` transform="rotate(${o.rot} ${f1(cx)} ${f1(cy)})"` : '';
  return `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${grad(...c, o)}" stroke="${LEAD}" stroke-width="${o.sw ?? LW}"${rot}/>`;
}
const centroid = pts => [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
let glints = [];
function maybeGlint(pts, prob = 0.16) {
  if (rnd() > prob) return;
  const [cx, cy] = centroid(pts);
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const s = Math.min(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  if (s < 40) return;
  const k = s * 0.22;
  glints.push(`<path d="M${f1(cx - k)} ${f1(cy + k * 0.35)} L${f1(cx - k * 0.2)} ${f1(cy - k * 0.45)} M${f1(cx - k * 0.75)} ${f1(cy + k * 0.6)} L${f1(cx - k * 0.55)} ${f1(cy + k * 0.4)}" />`);
}

// ---------- jittered grid panes clipped to a region ----------
function gridPanes(x0, y0, x1, y1, dx, dy, j, colorFn, glintProb = 0.14) {
  const nx = Math.ceil((x1 - x0) / dx), ny = Math.ceil((y1 - y0) / dy);
  const P = [];
  for (let i = 0; i <= nx; i++) {
    P[i] = [];
    for (let k = 0; k <= ny; k++) {
      const edge = i === 0 || i === nx || k === 0 || k === ny;
      // rows drift with a gentle wave so panes feel hand-cut, not tiled
      const wave = Math.sin(i * 0.9 + k) * dy * 0.18;
      P[i][k] = [x0 + i * dx + (edge && (i === 0 || i === nx) ? 0 : R(-j, j)), y0 + k * dy + wave + (k === 0 || k === ny ? 0 : R(-j, j) * 0.7)];
    }
  }
  let out = [];
  for (let i = 0; i < nx; i++) for (let k = 0; k < ny; k++) {
    const q = [P[i][k], P[i + 1][k], P[i + 1][k + 1], P[i][k + 1]];
    if (rnd() < 0.25) {
      // split diagonally
      const a = [q[0], q[1], q[2]], b = [q[0], q[2], q[3]];
      for (const t of [a, b]) { out.push(pane(poly(t), colorFn(...centroid(t)))); maybeGlint(t, glintProb); }
    } else { out.push(pane(poly(q), colorFn(...centroid(q)))); maybeGlint(q, glintProb); }
  }
  return out.join('\n');
}

// ---------- SKY: polar panes radiating from the sun ----------
const SX = 1250, SY = 235;
const SKYSTOPS = [[0, 50, 100, 82], [250, 46, 98, 74], [340, 36, 94, 72], [430, 120, 55, 80], [540, 176, 60, 72], [700, 192, 66, 62], [900, 204, 66, 53], [1150, 216, 62, 45], [1450, 234, 56, 36], [2200, 242, 55, 28]];
function skyColor(x, y) {
  const d = Math.hypot(x - SX, y - SY);
  let i = 0; while (i < SKYSTOPS.length - 2 && d > SKYSTOPS[i + 1][0]) i++;
  const a = SKYSTOPS[i], b = SKYSTOPS[i + 1];
  const u = Math.max(0, Math.min(1, (d - a[0]) / (b[0] - a[0])));
  const c = [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u];
  const night = Math.max(0, Math.min(1, (900 - x) / 900 + (300 - y) / 900));
  if (d > 700) { c[0] += night * 22; c[2] -= night * 8; }
  return [c[0] + R(-8, 8), c[1] + R(-6, 6), c[2] + R(-5, 5)];
}
function sky() {
  const rings = [140, 255, 380, 530, 700, 890, 1100, 1350, 1650, 2100];
  const N = 22;
  const V = rings.map((r, ri) => {
    const row = [];
    for (let a = 0; a < N; a++) {
      const ang = (a / N) * Math.PI * 2 + (ri % 2 ? 0.07 : 0) + (ri ? R(-0.05, 0.05) : 0);
      const rr = r + (ri ? R(-r * 0.05, r * 0.05) : 0);
      row.push([ang, rr]);
    }
    return row;
  });
  const pt = ([a, r]) => [SX + Math.cos(a) * r, SY + Math.sin(a) * r];
  const arc = (p, q, n = 4) => {
    let a0 = p[0], a1 = q[0];
    if (a1 < a0) a1 += Math.PI * 2;
    const out = [];
    for (let t = 0; t <= n; t++) { const u = t / n; out.push(pt([a0 + (a1 - a0) * u, p[1] + (q[1] - p[1]) * u])); }
    return out;
  };
  let out = [];
  for (let ri = 0; ri < rings.length - 1; ri++) {
    // outer rings get fewer, bigger panes via merging sectors pairwise near the top-left? keep uniform
    for (let a = 0; a < N; a++) {
      const b = (a + 1) % N;
      const inner = arc(V[ri][a], V[ri][b], 4);
      const outer = arc(V[ri + 1][a], V[ri + 1][b], 4);
      const cells = [];
      if (ri >= 3) {
        // outer rings: split each cell in two with a slightly skewed radial lead
        const om = [outer[2][0] + R(-14, 14), outer[2][1] + R(-14, 14)];
        cells.push(inner.slice(0, 3).concat([om, outer[1], outer[0]]));
        cells.push(inner.slice(2).concat([outer[4], outer[3], om]));
      } else cells.push(inner.concat(outer.slice().reverse()));
      for (const pts of cells) {
        const [cx, cy] = centroid(pts);
        if (cy > 1100 || cx < -400 || cx > 2300 || cy < -500) continue;
        out.push(pane(poly(pts), skyColor(cx, cy)));
        if (cy < 800) maybeGlint(pts, 0.12);
      }
    }
  }
  return out.join('\n');
}

// ---------- SUN ----------
function sun() {
  let out = [];
  const n = 16;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, da = Math.PI / n;
    const r0 = 104, r1 = i % 2 ? 160 : 182;
    const pts = [
      [SX + Math.cos(a - da) * r0, SY + Math.sin(a - da) * r0],
      [SX + Math.cos(a) * r1, SY + Math.sin(a) * r1],
      [SX + Math.cos(a + da) * r0, SY + Math.sin(a + da) * r0],
    ];
    out.push(pane(poly(pts), i % 2 ? [32, 98, 62] : [44, 100, 64], { up: 18 }));
  }
  // core split into a ring and a centre so it still reads as glass
  out.push(circ(SX, SY, 106, [48, 100, 70], { cx: 0.45, cy: 0.4, up: 22 }));
  out.push(circ(SX, SY, 64, [52, 100, 84], { cx: 0.45, cy: 0.42, up: 14, dn: 8 }));
  return out.join('\n');
}

// ---------- STARS ----------
function star(x, y, r, op) {
  const k = r * 0.32;
  const d = `M${x} ${y - r} Q${x + k * 0.5} ${y - k * 0.5} ${x + r} ${y} Q${x + k * 0.5} ${y + k * 0.5} ${x} ${y + r} Q${x - k * 0.5} ${y + k * 0.5} ${x - r} ${y} Q${x - k * 0.5} ${y - k * 0.5} ${x} ${y - r} Z`;
  return `<g opacity="${op}"><circle cx="${x}" cy="${y}" r="${r * 1.6}" fill="#fff6c8" opacity="0.35" filter="url(#soft)"/><path d="${d}" fill="${grad(50, 100, 84, { up: 12, dn: 10 })}" stroke="${LEAD}" stroke-width="5" stroke-linejoin="round"/></g>`;
}

// ---------- HILLS ----------
const FAR = 'M-20 640 C 180 560, 380 556, 560 600 C 690 632, 790 612, 900 596 C 1040 578, 1160 622, 1310 606 C 1500 584, 1700 560, 1940 596 L1940 1100 L-20 1100 Z';
const MID = 'M-20 790 C 220 728, 470 722, 700 758 C 820 776, 900 778, 980 762 C 1150 730, 1310 688, 1500 684 C 1690 682, 1830 706, 1940 716 L1940 1100 L-20 1100 Z';

function cubicSampler(x0, y0, segs) {
  const pts = []; let px = x0, py = y0;
  for (const [c1, c2, e] of segs) {
    for (let t = 0; t <= 1; t += 0.01) {
      const m = 1 - t;
      pts.push([m * m * m * px + 3 * m * m * t * c1[0] + 3 * m * t * t * c2[0] + t * t * t * e[0], m * m * m * py + 3 * m * m * t * c1[1] + 3 * m * t * t * c2[1] + t * t * t * e[1]]);
    }
    px = e[0]; py = e[1];
  }
  pts.sort((a, b) => a[0] - b[0]);
  return x => { let i = 0; while (i < pts.length - 2 && pts[i + 1][0] < x) i++; const a = pts[i], b = pts[i + 1]; const u = (x - a[0]) / ((b[0] - a[0]) || 1); return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, u)); };
}
const farTop = cubicSampler(-20, 640, [[[180, 560], [380, 556], [560, 600]], [[690, 632], [790, 612], [900, 596]], [[1040, 578], [1160, 622], [1310, 606]], [[1500, 584], [1700, 560], [1940, 596]]]);
const midTop = cubicSampler(-20, 790, [[[220, 728], [470, 722], [700, 758]], [[820, 776], [900, 778], [980, 762]], [[1150, 730], [1310, 688], [1500, 684]], [[1690, 682], [1830, 706], [1940, 716]]]);
// panes as bands that follow the hill's own contour, each band cut at its own slanted breaks
function bandPanes(top, offs, colW, colorFn, glintProb, calmFn) {
  const rows = offs.map((o, k) => { const ph = R(0, 6), amp = k === 0 ? 0 : R(4, 12); return x => top(x) + o + Math.sin(x * 0.006 + ph) * amp; });
  const out = [];
  for (let k = 0; k < rows.length - 1; k++) {
    const breaks = [-40]; let x = -40;
    while (x < 1960) { const calm = calmFn && calmFn(x, top(x) + offs[k]); x += colW(k) * (calm ? 1.6 : 1) * R(0.7, 1.3); breaks.push(Math.min(1980, x)); }
    const skew = breaks.map(() => R(-colW(k) * 0.22, colW(k) * 0.22));
    for (let i = 0; i < breaks.length - 1; i++) {
      const a = breaks[i], b = breaks[i + 1];
      const at = a + skew[i], bt = b + skew[i + 1]; // bottom ends shifted -> slanted leads
      const pts = [];
      for (let t = 0; t <= 1.0001; t += 0.125) { const xx = a + (b - a) * t; pts.push([xx, rows[k](xx)]); }
      for (let t = 1; t >= -0.0001; t -= 0.125) { const xx = at + (bt - at) * t; pts.push([xx, rows[k + 1](xx)]); }
      const [cx, cy] = centroid(pts);
      out.push(pane(poly(pts), colorFn(cx, cy, k, calmFn && calmFn(cx, cy))));
      maybeGlint(pts, glintProb);
    }
  }
  return out.join('\n');
}
function farColor(x, y, k) { const hues = [158, 168, 148, 176]; return [hues[Math.floor(R(0, 4))] + R(-5, 5), 40 + R(-6, 6), 47 - k * 3 + R(-5, 5)]; }
function midColor(x, y, k, calm) {
  if (calm) return [108 + R(-5, 5), 50 + R(-3, 3), 52 - k * 2.5 + R(-2, 2)];
  const hues = [96, 112, 128, 84, 138];
  return [hues[Math.floor(R(0, 5))] + R(-6, 6), 60 + R(-8, 8), 58 - k * 5 + R(-6, 6)];
}
// ---------- STREAM ----------
function streamPath() {
  const C = [[905, 596, 6], [935, 640, 16], [915, 690, 30], [948, 748, 50], [1010, 820, 76], [995, 900, 110], [960, 980, 150], [985, 1100, 210]];
  // catmull-rom resample
  const pts = [];
  for (let i = 0; i < C.length - 1; i++) {
    const p0 = C[Math.max(0, i - 1)], p1 = C[i], p2 = C[i + 1], p3 = C[Math.min(C.length - 1, i + 2)];
    for (let t = 0; t < 1; t += 0.1) {
      const t2 = t * t, t3 = t2 * t;
      const f = k => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
      pts.push([f(0), f(1), f(2)]);
    }
  }
  pts.push(C[C.length - 1]);
  const L = [], Rr = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0];
    const m = Math.hypot(nx, ny) || 1; nx /= m; ny /= m;
    const w = pts[i][2] / 2;
    L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]);
    Rr.push([pts[i][0] - nx * w, pts[i][1] - ny * w]);
  }
  return { d: poly(L.concat(Rr.reverse())), center: pts };
}

// ---------- TREE ----------
function tree() {
  let out = [];
  const tx = 1650;
  // trunk: two panes + a little branch
  out.push(pane(poly([[tx - 38, 772], [tx - 4, 772], [tx - 2, 520], [tx - 24, 520]]), [24, 52, 36]));
  out.push(pane(poly([[tx - 4, 772], [tx + 36, 772], [tx + 22, 520], [tx - 2, 520]]), [22, 48, 30]));
  out.push(pane(poly([[tx + 14, 610], [tx + 70, 560], [tx + 82, 574], [tx + 20, 640]]), [24, 50, 34]));
  // roots flare
  out.push(pane(poly([[tx - 38, 772], [tx - 70, 790], [tx - 30, 790], [tx - 18, 760]]), [24, 50, 32]));
  out.push(pane(poly([[tx + 36, 772], [tx + 72, 790], [tx + 30, 790], [tx + 18, 760]]), [22, 50, 30]));
  const crown = [[1660, 300, 92], [1560, 350, 84], [1760, 352, 86], [1500, 440, 74], [1820, 446, 72], [1590, 470, 96], [1730, 470, 94], [1660, 400, 104], [1660, 528, 76]];
  for (const [x, y, r] of crown) out.push(circ(x, y, r, jit(110 + R(-14, 14), 58, 44 + (540 - y) / 26, 0.6), { cx: 0.38, cy: 0.32, up: 16 }));
  // leaf vein leads inside a few bubbles
  const fruit = [[1600, 330], [1712, 300], [1540, 430], [1650, 452], [1770, 410], [1700, 532], [1600, 515], [1830, 470], [1660, 370]];
  for (const [x, y] of fruit) {
    out.push(circ(x, y, 21, [R(352, 368), 82, 52], { cx: 0.35, cy: 0.3, up: 22, sw: 6 }));
    out.push(`<path d="M${x} ${y - 21} q4 -10 12 -12" stroke="${LEAD}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
    out.push(`<circle cx="${x - 7}" cy="${y - 7}" r="5" fill="#fff" opacity="0.75"/>`);
  }
  return out.join('\n');
}

// ---------- ANIMALS ----------
function eye(x, y, s = 1) {
  return `<ellipse cx="${x}" cy="${y}" rx="${10 * s}" ry="${13 * s}" fill="${LEAD}"/><circle cx="${x - 3 * s}" cy="${y - 5 * s}" r="${4 * s}" fill="#fff"/><circle cx="${x + 3 * s}" cy="${y + 4 * s}" r="${1.8 * s}" fill="#fff" opacity="0.8"/>`;
}
function lion() {
  const x = 1252, y = 792;
  let o = [];
  // tail curling left
  o.push(`<path d="M${x - 60} 980 C ${x - 150} 990, ${x - 175} 930, ${x - 140} 900" fill="none" stroke="${LEAD}" stroke-width="30" stroke-linecap="round"/>`);
  o.push(`<path d="M${x - 60} 980 C ${x - 150} 990, ${x - 175} 930, ${x - 140} 900" fill="none" stroke="hsl(40,85%,60%)" stroke-width="16" stroke-linecap="round"/>`);
  o.push(circ(x - 140, 896, 20, [24, 85, 50]));
  // body
  o.push(pane(`M${x - 85} 1000 C ${x - 100} 920, ${x - 60} 860, ${x + 10} 862 C ${x + 85} 864, ${x + 115} 930, ${x + 100} 1000 Z`, [40, 88, 60], { cx: 0.4, cy: 0.35 }));
  o.push(pane(`M${x - 30} 1000 C ${x - 34} 940, ${x - 10} 905, ${x + 20} 905 C ${x + 50} 905, ${x + 62} 950, ${x + 56} 1000 Z`, [44, 80, 76]));
  // paws
  o.push(ell(x - 48, 996, 34, 22, [42, 85, 66]));
  o.push(ell(x + 62, 996, 34, 22, [42, 85, 66]));
  for (const px of [x - 56, x - 40, x + 54, x + 70]) o.push(`<path d="M${px} 988 v12" stroke="${LEAD}" stroke-width="4" stroke-linecap="round"/>`);
  // mane petals
  const n = 14;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.11, da = Math.PI / n * 1.02;
    const r0 = 70, r1 = 132;
    const p = (ang, r) => `${f1(x + Math.cos(ang) * r)} ${f1(y + Math.sin(ang) * r)}`;
    const d = `M${p(a - da, r0)} Q ${p(a - da * 1.1, r1 * 0.95)} ${p(a, r1)} Q ${p(a + da * 1.1, r1 * 0.95)} ${p(a + da, r0)} Z`;
    o.push(pane(d, i % 2 ? [22, 86, 50] : [32, 92, 56], { cx: 0.5, cy: 0.5 }));
  }
  // ears
  o.push(circ(x - 56, y - 64, 24, [40, 88, 62]));
  o.push(circ(x + 56, y - 64, 24, [40, 88, 62]));
  o.push(circ(x - 56, y - 64, 11, [350, 70, 78], { sw: 5 }));
  o.push(circ(x + 56, y - 64, 11, [350, 70, 78], { sw: 5 }));
  // face
  o.push(circ(x, y, 80, [45, 92, 66], { cx: 0.42, cy: 0.36, up: 16 }));
  o.push(ell(x, y + 30, 46, 32, [44, 70, 88]));
  // cheeks
  o.push(`<ellipse cx="${x - 50}" cy="${y + 22}" rx="15" ry="10" fill="#ff8a8a" opacity="0.55"/><ellipse cx="${x + 50}" cy="${y + 22}" rx="15" ry="10" fill="#ff8a8a" opacity="0.55"/>`);
  o.push(eye(x - 30, y - 8), eye(x + 30, y - 8));
  o.push(`<path d="M${x - 14} ${y + 12} Q ${x} ${y + 6} ${x + 14} ${y + 12} Q ${x + 6} ${y + 26} ${x} ${y + 26} Q ${x - 6} ${y + 26} ${x - 14} ${y + 12} Z" fill="hsl(12,45%,36%)" stroke="${LEAD}" stroke-width="4" stroke-linejoin="round"/>`);
  o.push(`<path d="M${x} ${y + 26} v8 M${x - 18} ${y + 38} Q ${x - 9} ${y + 48} ${x} ${y + 34} Q ${x + 9} ${y + 48} ${x + 18} ${y + 38}" fill="none" stroke="${LEAD}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
  return o.join('\n');
}
function lamb() {
  const x = 1545, y = 905;
  let o = [];
  for (const lx of [x - 48, x - 22, x + 30, x + 56]) o.push(`<rect x="${lx - 11}" y="${y + 30}" width="22" height="${lx < x ? 78 : 72}" rx="11" fill="${grad(280, 18, 34)}" stroke="${LEAD}" stroke-width="6"/>`);
  const puffs = [[x - 55, y - 10, 40], [x - 10, y - 38, 44], [x + 42, y - 30, 42], [x + 78, y + 8, 38], [x + 50, y + 44, 40], [x - 2, y + 52, 42], [x - 50, y + 36, 38], [x + 10, y + 6, 54]];
  for (const [px, py, r] of puffs) o.push(circ(px, py, r, jit(42, 50, 92, 0.4), { cx: 0.4, cy: 0.32, up: 6, dn: 14 }));
  // tail
  o.push(circ(x + 112, y - 2, 16, [42, 50, 92]));
  // ears behind face
  o.push(ell(x - 132, y - 30, 26, 12, [20, 40, 70], { rot: 24 }));
  o.push(ell(x - 56, y - 34, 26, 12, [20, 40, 70], { rot: -24 }));
  // face
  o.push(ell(x - 94, y - 14, 42, 50, [24, 42, 80], { cx: 0.42, cy: 0.35 }));
  // tuft
  o.push(circ(x - 112, y - 62, 17, [42, 50, 93]), circ(x - 92, y - 70, 19, [42, 50, 93]), circ(x - 74, y - 60, 16, [42, 50, 93]));
  o.push(`<ellipse cx="${x - 122}" cy="${y + 8}" rx="11" ry="7" fill="#ff8a9a" opacity="0.55"/><ellipse cx="${x - 66}" cy="${y + 8}" rx="11" ry="7" fill="#ff8a9a" opacity="0.55"/>`);
  o.push(eye(x - 112, y - 14, 0.85), eye(x - 78, y - 14, 0.85));
  o.push(`<path d="M${x - 101} ${y + 14} Q ${x - 94} ${y + 10} ${x - 87} ${y + 14} Q ${x - 94} ${y + 22} ${x - 101} ${y + 14} Z" fill="hsl(345,45%,55%)" stroke="${LEAD}" stroke-width="3"/>`);
  o.push(`<path d="M${x - 94} ${y + 20} v5 M${x - 104} ${y + 28} Q ${x - 99} ${y + 34} ${x - 94} ${y + 25} Q ${x - 89} ${y + 34} ${x - 84} ${y + 28}" fill="none" stroke="${LEAD}" stroke-width="4" stroke-linecap="round"/>`);
  return o.join('\n');
}
function rabbit() {
  const x = 1790, y = 972;
  let o = [];
  o.push(ell(x - 30, y - 118, 15, 46, [268, 22, 78], { rot: -14 }));
  o.push(ell(x + 6, y - 122, 15, 46, [268, 22, 78], { rot: 12 }));
  o.push(ell(x - 30, y - 114, 6, 30, [345, 70, 80], { rot: -14, sw: 4 }));
  o.push(ell(x + 6, y - 118, 6, 30, [345, 70, 80], { rot: 12, sw: 4 }));
  o.push(ell(x + 18, y, 58, 46, [266, 20, 74], { cx: 0.4, cy: 0.32 }));
  o.push(circ(x + 76, y + 6, 17, [40, 30, 96]));
  o.push(ell(x + 6, y + 14, 26, 24, [266, 18, 86]));
  o.push(circ(x - 14, y - 58, 40, [268, 22, 78], { cx: 0.42, cy: 0.35 }));
  o.push(ell(x - 34, y + 38, 18, 10, [266, 20, 80]));
  o.push(`<ellipse cx="${x - 38}" cy="${y - 44}" rx="9" ry="6" fill="#ff8aa8" opacity="0.6"/><ellipse cx="${x + 10}" cy="${y - 44}" rx="9" ry="6" fill="#ff8aa8" opacity="0.6"/>`);
  o.push(eye(x - 28, y - 62, 0.8), eye(x + 2, y - 62, 0.8));
  o.push(`<path d="M${x - 18} ${y - 46} l8 0 l-4 5 Z" fill="hsl(345,70%,65%)" stroke="${LEAD}" stroke-width="3" stroke-linejoin="round"/>`);
  o.push(`<path d="M${x - 14} ${y - 41} v4 M${x - 22} ${y - 34} Q ${x - 18} ${y - 30} ${x - 14} ${y - 37} Q ${x - 10} ${y - 30} ${x - 6} ${y - 34}" fill="none" stroke="${LEAD}" stroke-width="3.5" stroke-linecap="round"/>`);
  return o.join('\n');
}
function bird(x, y, s, body, wing, flip = false) {
  let o = [];
  const tf = `transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"`;
  o.push(`<g ${tf}>`);
  o.push(pane('M-34 4 L-70 -12 L-62 14 Z', wing, { sw: 6 }));
  o.push(ell(0, 4, 40, 26, body, { sw: 6, cx: 0.45, cy: 0.35 }));
  o.push(circ(32, -14, 20, body, { sw: 6, cx: 0.4, cy: 0.35 }));
  o.push(pane('M50 -18 L70 -11 L50 -4 Z', [44, 100, 58], { sw: 5 }));
  o.push(pane('M-24 -2 C -10 -52, 22 -54, 18 -4 Z', wing, { sw: 6 }));
  o.push(`<circle cx="38" cy="-18" r="5" fill="${LEAD}"/><circle cx="36.5" cy="-20" r="1.8" fill="#fff"/>`);
  o.push('</g>');
  return o.join('\n');
}
function flower(x, y, h, s = 1) {
  let o = [`<g transform="translate(${x} ${y}) scale(${s})">`, `<path d="M0 0 v38" stroke="${LEAD}" stroke-width="9" stroke-linecap="round"/><path d="M0 0 v38" stroke="hsl(110,50%,40%)" stroke-width="4" stroke-linecap="round"/>`];
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2 - Math.PI / 2;
    o.push(circ(Math.cos(a) * 13, Math.sin(a) * 13, 11, [h, 80, 70], { sw: 5 }));
  }
  o.push(circ(0, 0, 8, [46, 100, 60], { sw: 5 }));
  o.push('</g>');
  return o.join('\n');
}

// ---------- FRAME ----------
function frame() {
  let o = [`<path fill-rule="evenodd" fill="#1e1a24" d="M0 0 H1920 V1080 H0 Z M52 96 Q52 52 96 52 H1824 Q1868 52 1868 96 V984 Q1868 1028 1824 1028 H96 Q52 1028 52 984 Z"/>`];
  const cols = [[350, 70, 44], [218, 72, 46], [150, 55, 38], [40, 92, 56]];
  let ci = 0;
  const band = (x, y, w, h) => { o.push(`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="3" fill="${grad(...cols[ci++ % 4], { up: 14 })}" stroke="${LEAD}" stroke-width="5"/>`); };
  const B0 = 12, B1 = 42;
  const nH = 15, segW = (1920 - 2 * B1) / nH;
  for (let i = 0; i < nH; i++) { band(B1 + i * segW, B0, segW, B1 - B0); }
  ci = 2; for (let i = 0; i < nH; i++) { band(B1 + i * segW, 1080 - B1, segW, B1 - B0); }
  const nV = 8, segH = (1080 - 2 * B1) / nV;
  ci = 1; for (let i = 0; i < nV; i++) band(B0, B1 + i * segH, B1 - B0, segH);
  ci = 3; for (let i = 0; i < nV; i++) band(1920 - B1, B1 + i * segH, B1 - B0, segH);
  for (const [x, y] of [[B0, B0], [1920 - B1, B0], [B0, 1080 - B1], [1920 - B1, 1080 - B1]]) {
    o.push(`<rect x="${x}" y="${y}" width="${B1 - B0}" height="${B1 - B0}" fill="${grad(218, 70, 40)}" stroke="${LEAD}" stroke-width="5"/>`);
    o.push(`<circle cx="${x + (B1 - B0) / 2}" cy="${y + (B1 - B0) / 2}" r="8" fill="${grad(44, 100, 62)}" stroke="${LEAD}" stroke-width="4"/>`);
  }
  o.push(`<path fill="none" stroke="${LEAD}" stroke-width="12" d="M52 96 Q52 52 96 52 H1824 Q1868 52 1868 96 V984 Q1868 1028 1824 1028 H96 Q52 1028 52 984 Z"/>`);
  return o.join('\n');
}

// ---------- ASSEMBLE ----------
const skySvg = sky();
const sunSvg = sun();
const farSvg = bandPanes(farTop, [-30, 52, 120, 200, 290], k => 170 + k * 30, farColor, 0.05);
const midSvg = bandPanes(midTop, [-30, 62, 150, 260, 400], k => 150 + k * 50, midColor, 0.06, (x, y) => x < 820 && y > 790);
const st = streamPath();
const streamSvg = gridPanes(840, 590, 1120, 1100, 70, 56, 16, (x, y) => jit(192 - (y - 600) / 40, 72, 66 - (y - 600) / 40, 0.8), 0.2);
const ripples = [];
for (let i = 8; i < st.center.length - 4; i += 6) {
  const [cx, cy, w] = st.center[i];
  ripples.push(`<path d="M${f1(cx - w * 0.28)} ${f1(cy)} q${f1(w * 0.14)} -${f1(w * 0.08 + 3)} ${f1(w * 0.28)} 0 t${f1(w * 0.28)} 0" />`);
}
const starsSvg = [star(150, 150, 22, 0.9), star(330, 100, 15, 0.75), star(250, 268, 13, 0.6), star(470, 150, 11, 0.5), star(105, 360, 11, 0.45), star(620, 110, 9, 0.35)].join('\n');

const birdsSvg = bird(600, 360, 0.95, [6, 80, 58], [356, 72, 44]) + bird(760, 280, 0.8, [46, 96, 62], [30, 90, 52]);
const flowersSvg = flower(1095, 1010, 200, 0.85)+flower(1420, 1010, 50, 0.9)+flower(860, 990, 270, 0.85)+flower(1080, 790, 50, 0.7);
const treeSvg=tree(), lionSvg=lion(), lambSvg=lamb(), rabbitSvg=rabbit(), frameSvg=frame();
const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Creation Day 6 - Living Stained Glass</title>
<style>html,body{margin:0;padding:0;background:#1e1a24;overflow:hidden}svg{display:block}</style></head>
<body>
<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
<defs>
<clipPath id="win"><path d="M52 96 Q52 52 96 52 H1824 Q1868 52 1868 96 V984 Q1868 1028 1824 1028 H96 Q52 1028 52 984 Z"/></clipPath>
<clipPath id="farClip"><path d="${FAR}"/></clipPath>
<clipPath id="midClip"><path d="${MID}"/></clipPath>
<clipPath id="streamClip"><path d="${st.d}"/></clipPath>
<filter id="soft" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="bloomBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26"/></filter>
<filter id="rayBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="18"/></filter>
<filter id="mottle" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.011 0.017" numOctaves="3" seed="4"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="9"/><feColorMatrix type="saturate" values="0"/></filter>
<radialGradient id="sunBloom" cx="${SX}" cy="${SY}" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffbe6" stop-opacity="0.95"/><stop offset="0.25" stop-color="#ffe9a0" stop-opacity="0.55"/><stop offset="0.6" stop-color="#ffd27a" stop-opacity="0.16"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d0" stop-opacity="0.55"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></linearGradient>
<radialGradient id="vignette" cx="0.55" cy="0.4" r="0.85"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#140f22" stop-opacity="0.5"/></radialGradient>
${defs.join('\n')}
</defs>

<g id="window" clip-path="url(#win)">
  <g id="sky">${skySvg}</g>
  <g id="stars">${starsSvg}</g>
  <g id="light-rays" style="mix-blend-mode:screen" filter="url(#rayBlur)" opacity="0.75">
    <path d="M${SX - 40} ${SY + 60} L 520 1080 L 760 1080 Z" fill="url(#ray)"/>
    <path d="M${SX} ${SY + 80} L 1040 1080 L 1220 1080 Z" fill="url(#ray)" opacity="0.8"/>
    <path d="M${SX + 40} ${SY + 70} L 1480 1080 L 1600 1080 Z" fill="url(#ray)" opacity="0.6"/>
  </g>
  <g id="birds">${birdsSvg}</g>
  <g id="hills-far"><g clip-path="url(#farClip)">${farSvg}</g><path d="${FAR}" fill="none" stroke="${LEAD}" stroke-width="10" stroke-linejoin="round"/></g>
  <g id="hills-mid"><g clip-path="url(#midClip)">${midSvg}</g><path d="${MID}" fill="none" stroke="${LEAD}" stroke-width="10" stroke-linejoin="round"/></g>
  <g id="stream"><g clip-path="url(#streamClip)">${streamSvg}<g fill="none" stroke="#f4feff" stroke-width="5" stroke-linecap="round" opacity="0.7">${ripples.join('')}</g></g><path d="${st.d}" fill="none" stroke="${LEAD}" stroke-width="10" stroke-linejoin="round"/></g>
  <g id="flowers">${flowersSvg}</g>
  <g id="tree" transform="translate(-40 0)">${treeSvg}</g>
  <g id="lion">${lionSvg}</g>
  <g id="lamb">${lambSvg}</g>
  <g id="rabbit" transform="translate(-40 0)">${rabbitSvg}</g>
  <g id="sun">${sunSvg}</g>
  <g id="glints" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.26">${glints.join('')}</g>
  <g id="glass-texture">
    <rect x="0" y="0" width="1920" height="1080" filter="url(#mottle)" opacity="0.16" style="mix-blend-mode:overlay"/>
    <rect x="0" y="0" width="1920" height="1080" filter="url(#grain)" opacity="0.07" style="mix-blend-mode:overlay"/>
  </g>
  <g id="sun-bloom" style="mix-blend-mode:screen">
    <circle cx="${SX}" cy="${SY}" r="520" fill="url(#sunBloom)"/>
    <circle cx="${SX}" cy="${SY}" r="120" fill="#fff4c0" opacity="0.6" filter="url(#bloomBlur)"/>
  </g>
  <rect id="vignette" x="0" y="0" width="1920" height="1080" fill="url(#vignette)"/>
</g>
<g id="frame">${frameSvg}</g>
</svg>
</body></html>`;
fs.writeFileSync('/Users/chinoyoung/Code/creator/pips-bible-stories/design/style-frames/c-stained-glass.html', html);
console.log('ok', html.length, 'gradients', gid);
