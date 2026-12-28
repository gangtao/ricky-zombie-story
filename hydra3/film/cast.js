// The cast, each as a function: pose in → list of soft shapes out (plus where the eyes, hands and mouths are)
import { cone, ball, box, col, place, gather, noise3 } from './clay.js';
import { clamp, lerp, hash, ss } from '/core/lib.js';
export const PINK = col('#ff7fab'), PINK2 = col('#ff5f98'), WHITE = col('#fff1ea'), SOIL = col('#a8604e'), DARK = col('#2a1a1e'), MOUTH = col('#8a1230'), TONGUE = col('#ff6a6a');
export const GRAY = col('#9a9ca6'), GRAY2 = col('#6a6c78'), GDARK = col('#3a3b45'), TOOTH = col('#f3ecd2');
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const nrm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };

// a hydra head: P where it sits, yaw / pitch where it looks, open jaw 0..1, s size
export function head(P, yaw, pitch, open, s, id, o = {}) {
  const f = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)], r = [Math.cos(yaw), 0, -Math.sin(yaw)], u = [f[1] * r[2] - f[2] * r[1], f[2] * r[0] - f[0] * r[2], f[0] * r[1] - f[1] * r[0]];
  const at = (x, y, z) => [0, 1, 2].map(i => P[i] + (r[i] * x + u[i] * y + f[i] * z) * s), R = v => v * s, ro = (x, y, z) => [x + id * 5, y + 20, z];
  const A = open * .62, jy = z => -.32 - Math.sin(A) * z, jz = z => Math.cos(A) * z, ps = [];
  const c1 = o.c1 || PINK, c2 = o.c2 || WHITE;
  ps.push(ball(P, R(.8), c1, { mb: .9, k: R(.4), r: ro(0, 0, 0) }), cone(at(0, .08, .2), at(0, .02, 1.25), R(.58), R(.44), c1, { mb: .9, k: R(.3), r: ro(0, 0, .2) }));
  ps.push(cone(at(0, -.3, .0), at(0, jy(1.2), jz(1.2)), R(.5), R(.27), c2, { k: R(.14), r: ro(0, -1, 0) })); for (const q of [-1, 1]) ps.push(cone(at(q * .38, -.05, .05), at(q * .36, jy(.35) + .05, jz(.35)), R(.32), R(.24), c1, { mb: .9, k: R(.2), r: ro(q, -.5, 0) }));
  if (open > .08) ps.push(cone(at(0, -.18 - A * .1, .35), at(0, -.2 - Math.sin(A * .5) * .8, Math.cos(A * .5) * .85), R(.36), R(.3), MOUTH, { k: .02, pri: 12 }), cone(at(0, -.3 - A * .15, .4), at(0, jy(.95) + .24, jz(.95)), R(.16), R(.13), TONGUE, { k: .02, pri: 20 }));
  for (const q of [-1, 1]) {
    ps.push(cone(at(q * .42, .5, -.15), at(q * .72, 1.18, -.5), R(.2), R(.05), WHITE, { k: R(.08), r: ro(q, 2, 0) }), cone(at(q * .28, .5, .32), at(q * .62, .74 - (o.mad || 0) * .0, .22), R(.13), R(.11), PINK2, { k: R(.05) }));
    ps.push(ball(at(q * .19, .3, 1.55), R(.075), DARK, { k: .01, pri: 30 }));
    if (open > .15) for (const z of [.75, 1.2]) ps.push(cone(at(q * .3, -.28, z), at(q * .3, -.55, z + .03), R(.1), R(.02), WHITE, { k: .02, pri: 2 }));
  }
  for (let i = 0; i < 3; i++) ps.push(cone(at(0, .72 - i * .32, -.25 - i * .28), at(0, 1.12 - i * .32, -.62 - i * .3), R(.2), R(.06), PINK2, { k: R(.1) }));
  const mood = o.mad || 0;
  const eyes = [-1, 1].map(q => ({ p: at(q * .45, .4, .52), r: R(.29), d: nrm(add(add(f, r, q * .45 + (o.lx || 0)), u, .12 + (o.ly || 0))), lid: o.blink ? .15 : 1, u, mood, q }));
  return { ps, eyes, mouth: at(0, -.2 - A * .3, 1.2), f, u, at };
}
export function neck(B, P, r0, r1, bend, tmax, id) {
  const M = add(mix(B, P, .5), bend), ps = [], n = 9; const pt = t => mix(mix(B, M, t), mix(M, P, t), t);
  for (let i = 0; i < n; i++) { const a = i / n * tmax, b = (i + 1) / n * tmax; ps.push(cone(pt(a), pt(b), lerp(r0, r1, a), lerp(r0, r1, b), PINK, { mb: 1, k: .3, r: [id * 5, 8 + i * .9, 0] }));
    if (i % 2 === 1 && a < .95) { const c = pt(a), d = nrm(add(pt(Math.min(1, a + .05)), c, -1)); ps.push(cone(add(c, [0, 0, -1], lerp(r0, r1, a) * .8), add(add(c, [0, 0, -1], lerp(r0, r1, a) * 1.5), d, .25), .17, .05, WHITE, { k: .1 })); } }
  return { ps, pt };
}
const arm = (S, H, r, side, c, bend = 1) => { const E = add(mix(S, H, .5), [side * .55 * bend, -.75 * bend, -.35 * bend]); return [cone(S, E, r * 1.1, r * .9, c, { mb: 1, r: [side * 9, 3, 3] }), cone(E, H, r * .9, r * .8, c, { mb: 1, r: [side * 9, 5, 3] }), ball(H, r * 1.15, WHITE, { k: .25, r: [side * 9, 7, 3] }), cone(add(H, [side * -.2, .25 * r, .5 * r]), add(H, [side * -.3, .7 * r, .9 * r]), r * .45, r * .35, WHITE, { k: .15 })]; };

// heads: [{ cut 0..1.2, open, yaw, pitch, dx, dy, dz }] ×5
export function hydra(t, p = {}) {
  const ps = [], eyes = [], mouths = [], br = Math.sin(t * 2.4) * .06, wk = p.walk || 0, lg = q => Math.max(0, Math.sin(wk * 6 + (q > 0 ? 0 : Math.PI))) * (wk ? .7 : 0);
  for (const q of [-1, 1]) { const l = lg(q); ps.push(cone([q * 1.15, 2.1, 0], [q * 1.45, .8 + l, .25 + l * .6], 1.0, .78, PINK, { mb: 1 }), cone([q * 1.45, .55 + l, .2 + l * .6], [q * 1.55, .45 + l, 1.15 + l * .6], .68, .55, SOIL, { mb: .7, k: .25 })); for (const j of [-1, 0, 1]) ps.push(cone([q * 1.55 + j * .34, .35 + l, 1.5 + l * .6], [q * 1.55 + j * .4, .22 + l, 1.95 + l * .6], .2, .07, WHITE, { k: .05 })); }
  ps.push(ball([0, 2.9 + br, 0], 2.05, PINK, { mb: 1, k: .6 }), cone([0, 3.3 + br, 0], [0, 4.7 + br, .05], 1.95, 1.45, PINK, { mb: 1, k: .6 }), cone([0, 2.6 + br, .85], [0, 4.3 + br, .75], 1.4, .95, WHITE, { k: .15 }));
  let a = [0, 2.0, -1.3]; for (let i = 0; i < 7; i++) { const w = Math.sin(t * 2 - i * .5) * .3 * i * .5, b = [w, Math.max(.55, 1.8 - i * .32), -1.9 - i * .72]; ps.push(cone(a, b, 1.15 - i * .14, 1.01 - i * .14, PINK, { mb: 1, r: [0, 2, -3 - i] })); if (i < 6) ps.push(cone([a[0], a[1] + .8 - i * .12, a[2]], [a[0], a[1] + 1.45 - i * .16, a[2] - .3], .24, .05, WHITE, { k: .1 })); a = b; }
  const hR = p.armR || [-2.5, 3.2, 1.5], hL = p.armL || [2.5, 3.2, 1.5]; ps.push(...arm([-1.5, 4.2, .4], hR, .5, -1, PINK), ...arm([1.5, 4.2, .4], hL, .5, 1, PINK));
  const hs = p.heads || [];
  for (let i = 0; i < 5; i++) { const h = { cut: 1, open: .05, ...(p.all || {}), ...(hs[i] || {}) }, j = i - 2, c = h.cut, sw = Math.sin(t * 1.9 + i * 1.7) * .28, sv = Math.sin(t * 2.7 + i * 2.3) * .16;
    const B = [j * .62, 5.0 - Math.abs(j) * .3, .1], P = [j * 1.95 + sw + (h.dx || 0), 8.5 - Math.abs(j) * .95 + sv + (h.dy || 0), 1.3 - Math.abs(j) * .15 + (h.dz || 0)], N = neck(B, P, .68, .48, [j * .65, -.35, -.9], .45 + .55 * Math.min(1, c), i); ps.push(...N.ps);
    if (c > .08) { const Q = N.pt(.45 + .55 * Math.min(1, c)), H = head(Q, (h.yaw ?? j * .22) + sw * .4, (h.pitch ?? -.05) + sv * .4, h.open, .98 * c, i, { mad: p.mad, blink: Math.sin(t * 1.3 + i * 2.1) > .985, lx: p.lx, ly: p.ly }); ps.push(...H.ps); eyes.push(...H.eyes); mouths.push(H); }
    else { const Q = N.pt(.45); ps.push(ball(Q, .5, WHITE, { k: .1 })); mouths.push(null); } }
  if (p.lei) { for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; ps.push(ball([Math.sin(a) * 1.75, 4.75 - Math.cos(a) * .45 + br, Math.cos(a) * 1.6 + .1], .38, col(['#ff5a8a', '#ffd23a', '#ffffff', '#ff8a2a', '#a06ae0'][i % 5]), { k: .04, pri: 6 })); } for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, sw = Math.sin(t * 7 + i) * .18; ps.push(cone([Math.sin(a) * 2.02, 2.7 + br, Math.cos(a) * 2.02], [Math.sin(a) * 2.6 + sw, 1.05, Math.cos(a) * 2.6], .3, .16, col(i % 2 ? '#9bd050' : '#74b43c'), { k: .05, pri: 4 })); } }
  if (p.sleep) eyes.forEach(e => { e.lid = .1; e.mood = 0; });
  return { ps, eyes, mouths, hands: [hR, hL], core: [0, 4.05 + br, 1.72], coreD: [0, .15, 1], c: [0, 3.2, 0] };
}
export function dino(t, p = {}) {
  const ps = [], eyes = [], mouths = [], br = Math.sin(t * 2) * .1, wk = p.walk || 0, L = p.lean || 0;
  for (const q of [-1, 1]) { const l = p.stomp && p.stomp[0] === q ? p.stomp[1] * 3 : wk ? Math.max(0, Math.sin(wk * 5 + (q > 0 ? 0 : 3.14))) * 1.2 : 0, z = l * .5;
    ps.push(cone([q * 1.9, 5.8, -.3], [q * 2.4, 3 + l, 1 + z], 2.0, 1.15, PINK, { mb: 1, k: .6 }), cone([q * 2.4, 3 + l, 1 + z], [q * 2.4, 1.1 + l, -.2 + z], 1.1, .85, PINK, { mb: 1 }), cone([q * 2.4, .75 + l, -.2 + z], [q * 2.5, .6 + l, 1.9 + z], .85, .68, SOIL, { mb: .7 }));
    for (const j of [-1, 0, 1]) ps.push(cone([q * 2.5 + j * .5, .5 + l, 2.3 + z], [q * 2.5 + j * .6, .28 + l, 3.1 + z], .3, .08, WHITE, { k: .06 }));
    const S = [q * 1.9, 8.3 + L, 4.0], H = [q * 1.7, 6.8 + L + Math.sin(t * 6 + q) * .2, 5.9]; ps.push(cone(S, [q * 2.4, 7 + L, 4.8], .62, .48, PINK, { mb: 1 }), cone([q * 2.4, 7 + L, 4.8], H, .46, .36, PINK, { mb: 1 })); for (const j of [-1, 1]) ps.push(cone(H, add(H, [j * .25, -.3, .5]), .2, .05, WHITE, { k: .05 })); }
  ps.push(ball([0, 6.1 + br, -.2], 2.95, PINK, { mb: 1, k: .8 }), cone([0, 6.5 + br, .3], [0, 8.9 + br + L, 3.2], 2.85, 2.25, PINK, { mb: 1, k: .8 }), cone([0, 5.6 + br, 1.3], [0, 8.2 + br + L, 4.2], 2.2, 1.6, WHITE, { k: .2 }));
  let a = [0, 6, -1.8]; for (let i = 0; i < 8; i++) { const w = Math.sin(t * 1.7 - i * .45) * .16 * i * i * .5, b = [w, Math.max(1.6, 5.9 - i * .5), -3.2 - i * 1.5]; ps.push(cone(a, b, 2.3 - i * .26, 2.04 - i * .26, PINK, { mb: 1, k: .5, r: [0, 6, -5 - i * 1.6] })); a = b; if (i < 7) ps.push(cone([a[0], a[1] + 1.6 - i * .22, a[2]], [a[0], a[1] + 2.9 - i * .32, a[2] - .5], .5, .08, WHITE, { k: .15 })); }
  for (let i = 0; i < 4; i++) ps.push(cone([0, 8.4 + i * 1.05 + L * i / 3, -.9 + i * .95], [0, 9.9 + i * 1.0 + L * i / 3, -2.0 + i * .85], .55, .08, WHITE, { k: .15 }));
  const hd = p.head || {}, P = [(hd.dx || 0) + Math.sin(t * 1.6) * .25, 12.3 + L + (hd.dy || 0) + br, 5.2 + (hd.dz || 0)], N = neck([0, 8.9 + L, 3.0], P, 2.0, 1.55, [0, .6, -.6], 1, 2); ps.push(...N.ps);
  const H = head(P, hd.yaw || 0, hd.pitch ?? -.08, hd.open ?? .1, 2.3, 2, { mad: p.mad, blink: Math.sin(t * 1.1) > .985 }); ps.push(...H.ps); eyes.push(...H.eyes); mouths.push(H);
  const sp = p.sprout || 0, C = [[-5.0, 11.2, 5.2], [5.0, 11.2, 5.2], [-3.9, 15.4, 3.2], [3.9, 15.4, 3.2]], BB = [[-1.9, 8.8, 2.8], [1.9, 8.8, 2.8], [-1.1, 9.9, 1.6], [1.1, 9.9, 1.6]];
  if (sp > .02) C.forEach((c, i) => { const h = { cut: 1, open: .1, ...(p.all || {}), ...((p.heads || [])[i] || {}) }, u = Math.min(1, sp) * h.cut, sw = Math.sin(t * 2 + i * 1.9) * .35, B = add(BB[i], [0, L, 0]), Q0 = add(add(mix(B, add(c, [sw, L + sw * .5, 0]), Math.min(1, sp)), [0, 0, 0]), [h.dx || 0, h.dy || 0, h.dz || 0]), tm = h.cut >= 1 ? 1 : .5 + .5 * h.cut, N = neck(B, Q0, .95 * Math.min(1, sp), .68 * Math.min(1, sp), [Math.sign(c[0]) * 1.0, -.6, -.7], tm, i + 5); ps.push(...N.ps);
    if (h.cut > .08) { const H = head(N.pt(tm), (h.yaw ?? Math.sign(c[0]) * .12) + sw * .3, h.pitch ?? -.1, h.open, 1.35 * u * (sp > 1 ? sp : 1), i + 5, { mad: p.mad }); ps.push(...H.ps); eyes.push(...H.eyes); mouths.push(H); } else { ps.push(ball(N.pt(tm), .72, WHITE, { k: .1 })); mouths.push(null); } });
  return { ps, eyes, mouths, hands: [[-1.7, 6.8, 5.9], [1.7, 6.8, 5.9]], core: [0, 7.6 + br + L, 5.35], coreD: [0, -.1, 1], c: [0, 5, 1] };
}
export function knight(t, p = {}) {
  const ps = [], eyes = [], mouths = [], br = Math.sin(t * 2.2) * .08, wk = p.walk || 0;
  for (const q of [-1, 1]) { const l = wk ? Math.max(0, Math.sin(wk * 6 + (q > 0 ? 0 : 3.14))) * .9 : 0; ps.push(cone([q * 1.35, 4.9, 0], [q * 1.7, 2 + l, .1 + l * .5], 1.35, 1.1, PINK, { mb: 1 }), cone([q * 1.7, 1.9 + l, .1 + l * .5], [q * 1.7, .9 + l, .1 + l * .5], 1.25, 1.2, WHITE, { k: .12 }), cone([q * 1.7, .7 + l, .1 + l * .5], [q * 1.8, .6 + l, 1.4 + l * .5], .85, .72, SOIL, { mb: .7, k: .15 }), ball([q * 1.7, 3.0 + l, .95], .62, WHITE, { k: .1 })); }
  for (const q of [-1, 1]) ps.push(cone([q * .7, 5.4 + br, 0], [q * 1.25, 8.6 + br, 0], 1.75, 2.05, PINK, { mb: 1, k: .7 }), cone([q * .55, 6.6 + br, 1.0], [q * .95, 8.4 + br, 1.05], 1.0, 1.25, WHITE, { k: .15 }), ball([q * 3.35, 9.2 + br, 0], 1.45, WHITE, { k: .15 }), cone([q * 3.5, 10.2 + br, 0], [q * 4.0, 11.7 + br, -.2], .5, .08, PINK2, { k: .12 }));
  ps.push(cone([-1.7, 5.1 + br, .15], [1.7, 5.1 + br, .15], .95, .95, SOIL, { mb: .4, k: .1 }), ball([0, 5.1 + br, 1.35], .62, WHITE, { k: .05 }));
  for (const x of [-2, -1, 0, 1, 2]) ps.push(cone([x * .95, 9.0, -1.9], [x * 1.35 + Math.sin(t * 3 + x) * .25, 2.0, -3.6 - Math.sin(t * 2.4 + x) * .35], .45, .7, PINK2, { k: .5 }));
  const hR = p.armR || [-4.2, 5.8, 2.2], hL = p.armL || [4.2, 5.8, 2.2]; ps.push(...arm([-3.2, 8.7, .3], hR, .92, -1, PINK, 1.3), ...arm([3.2, 8.7, .3], hL, .92, 1, PINK, 1.3));
  [[0, 13.0, .9, 1.35], [-2.5, 11.9, .8, 1.02], [2.5, 11.9, .8, 1.02]].forEach(([x, y, z, s], i) => { const sw = Math.sin(t * 1.8 + i * 2) * .15, P = [x + sw, y + br, z], h = { open: .05, ...(p.all || {}) }, N = neck([x * .35, 9.8, 0], P, .95, .7, [x * .1, 0, -.3], 1, i); ps.push(...N.ps); const H = head(P, (h.yaw || 0) + x * .06 + sw * .4, h.pitch ?? -.05, h.open, s, i, { mad: p.mad, blink: Math.sin(t * 1.3 + i * 2.1) > .985 }); ps.push(...H.ps); eyes.push(...H.eyes); mouths.push(H); if (!i) for (let k = 0; k < 4; k++) ps.push(cone(H.at(0, .7, .3 - k * .35), H.at(0, 1.75 - k * .12, -.1 - k * .55), .26, .1, WHITE, { k: .2 })); });
  return { ps, eyes, mouths, hands: [hR, hL], core: [0, 7.5 + br, 2.28], coreD: [0, 0, 1], c: [0, 6, 0] };
}
export function castle() {
  const ps = [box([0, 1.6, 0], [2.6, 1.7, 2.2], .2, PINK, { mb: 1 }), box([0, 1.2, 2.25], [.75, 1.2, .3], .2, SOIL, { k: .02 })];
  for (const [x, z] of [[-2.6, 1.9], [2.6, 1.9], [-2.6, -1.9], [2.6, -1.9]]) { ps.push(cone([x, .8, z], [x, 4.2, z], 1.1, .95, PINK, { mb: 1, k: .1 }), cone([x, 5.0, z], [x, 6.9, z], 1.15, .06, WHITE, { k: .05 })); }
  ps.push(cone([0, 3, -.3], [0, 6.4, -.3], 1.35, 1.2, PINK, { mb: 1, k: .15 }), cone([0, 7.4, -.3], [0, 9.6, -.3], 1.4, .06, WHITE, { k: .05 }));
  for (let i = -2; i <= 2; i++) ps.push(box([i * .8, 3.5, 2.0], [.25, .35, .22], .1, WHITE, { k: .05 }));
  return { ps, eyes: [], mouths: [], hands: [[0, 0, 0], [0, 0, 0]], core: [0, 3, 2.3], coreD: [0, 0, 1], c: [0, 3, 0] };
}
// s: size, squash, open mouth, arms: tentacles to local points, split 0..1 (cut in three), shield 0..1, hurt
export const PAL = { gray: { a: GRAY, b: GRAY2, d: GDARK }, white: { a: col('#f4f2ec'), b: col('#d3d9e2'), d: col('#333b50') }, wgray: { a: col('#c3c6cb'), b: col('#989ca6'), d: col('#454855') } };
export const palMix = (p, q, u) => ({ a: mix(p.a, q.a, u), b: mix(p.b, q.b, u), d: mix(p.d, q.d, u) });
export function infection(t, p = {}) {
  const { a: GRAY, b: GRAY2, d: GDARK } = p.pal || PAL.gray, fr = p.friend || 0, ps = [], eyes = [], sp = p.split || 0, sh = x => x + Math.sign(Math.abs(x) > .75 ? x : 0) * sp * 1.15, wob = p.wob ?? 1;
  const B = (x, y, z, r, c, o) => ps.push(ball([sh(x), y, z], r, c, { mb: .85, k: .5, ...o }));
  B(0, 1.75, 0, 1.75, GRAY); for (const q of [-1, 1]) B(q * 1.35, 1.3, .1, 1.25, GRAY); B(0, 3.0, -.1, 1.25, GRAY);
  for (let i = 0; i < 13; i++) { const a = i * 2.4 + .3, h = hash(i + 3), y = .5 + h * 2.9, R = 1.75 * Math.sqrt(Math.max(.1, 1 - Math.pow((y - 1.6) / 2.4, 2))), pu = Math.sin(t * 3.1 + i * 2.2) * .14 * wob; if (Math.cos(a) > .55 && y > 1 && y < 3.4) continue; B(Math.sin(a) * R * 1.2, y, Math.cos(a) * R, .5 + hash(i + 9) * .42 + pu, i % 3 ? GRAY : GRAY2); }
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .2, r = 2.3 + hash(i) * .7 + Math.sin(t * 2 + i) * .12 * wob; ps.push(cone([sh(Math.sin(a) * 1.5), .3, Math.cos(a) * 1.3], [sh(Math.sin(a) * r), .12, Math.cos(a) * r * .9], .55, .28, GRAY2, { mb: .6, k: .4 })); }
  for (let i = 0; i < 7; i++) { if (fr > .5 && i % 2) continue; const a = (i - 3) * .42, x = Math.sin(a) * 1.7, y = 1.9 + Math.cos(a) * 1.75; ps.push(cone([sh(x), y, -.35], [sh(x) + Math.sin(a) * .8, y + Math.cos(a) * 1.0 + Math.sin(t * 4 + i) * .08 * wob, -.7], .34, .05, GDARK, { k: .15 })); }
  const my = 1.75, op = p.open ?? .3;
  if (fr > .5) { const w = .16 + op * .28, dn = i => [-.95 + i * .38, 1.98 - Math.sin(i / 5 * Math.PI) * (.38 + op * .15), 1.95 - Math.abs(i - 2.5) * .04]; for (let i = 0; i < 5; i++) ps.push(cone(dn(i), dn(i + 1), w * (.55 + .45 * Math.sin((i + .2) / 5 * Math.PI)), w * (.55 + .45 * Math.sin((i + .8) / 5 * Math.PI)), col('#4a1420'), { sub: true, k: .06, pri: 60 })); if (op > .25) ps.push(ball([.05, 1.5 - op * .12, 1.72], .2 + op * .16, col('#ff7f8c'), { k: .03, pri: 90 })); for (const q of [-1, 1]) ps.push(ball([q * 1.32, 2.1, 1.42], .27, col('#ff9aa8'), { k: .12, pri: 3 })); }
  else {
  ps.push(cone([-.75, my, 1.95], [.75, my, 1.95], .22 + op * .5, .22 + op * .5, GDARK, { sub: true, k: .12, pri: 60 }));
  for (let i = 0; i < 5; i++) { const x = -.72 + i * .36, w = .22 + op * .5; ps.push(cone([x, my + w + .06, 1.66], [x + .03, my + w - .24, 1.8], .13, .03, TOOTH, { k: .02, pri: 90 })); if (i < 4) ps.push(cone([x + .18, my - w - .06, 1.7], [x + .18, my - w + .2, 1.84], .12, .03, TOOTH, { k: .02, pri: 90 })); }
  }
  if (p.lump) ps.push(ball(p.lump, p.lump[3], GRAY, { mb: .6, k: .3 }));
  for (const a of p.arms || []) { const S = a.from || [Math.sign(a.to[0]) * 1.3, 2.2, .6], M = add(mix(S, a.to, .5), [0, a.up ?? 1.1, 0]), pt = u => mix(mix(S, M, u), mix(M, a.to, u), u), r = a.r || .42; for (let i = 0; i < 7; i++) ps.push(cone(pt(i / 7), pt((i + 1) / 7), r * (1.15 - i * .07), r * (1.08 - i * .07), GRAY, { mb: .8, k: .3, r: [9, i, 0] })); if (a.blade) { const d = nrm(add(a.to, pt(.85), -1)); ps.push(cone(a.to, add(a.to, d, 1.5), .4, .06, GDARK, { k: .1 }), cone(add(a.to, [0, .3, 0]), add(add(a.to, d, 1.1), [0, .55, 0]), .22, .05, GDARK, { k: .1 })); } else ps.push(ball(a.to, r * 1.25, GRAY2, { mb: .5 })); }
  if (sp > .02) for (const q of [-1, 1]) ps.push(box([q * (.85 + sp * .5), 2.4, 0], [.05 + sp * .5, 3.4, 4], .02, GRAY2, { sub: true, k: .05 }));
  if (p.dent) for (const d of p.dent) ps.push(cone(d[0], d[1], d[2], d[2] * .7, GDARK, { sub: true, k: .1, pri: 20 }));
  const sd = p.shield || 0; if (sd > .02) for (let i = 0; i < 26; i++) { const row = Math.floor(i / 7), a = (i % 7 - 3) * .36 + (row % 2 ? .18 : 0), R = 2.75 - row * .28, y = (.35 + row * 1.12) * sd - (1 - sd) * 1.2, X = Math.sin(a), Zz = Math.cos(a); ps.push(cone([X * R, y + .55, Zz * R], [X * (R + .42), y - .1, Zz * (R + .42)], .42 * sd, .6 * sd, (i + row) % 3 ? GRAY2 : GDARK, { k: .03, mb: .5 }), cone([X * (R + .7), y + .05, Zz * (R + .7)], [X * (R + 1.25), y + .3, Zz * (R + 1.25)], .2 * sd, .04, GDARK, { k: .08 })); }
  const es = p.eye ?? 1, hu = p.hurt || 0; if (es > .05) for (const [x, y, z, r] of [[-.78, 2.85, 1.42, .52], [.66, 2.72, 1.5, .4], [.05, 3.72, 1.0, .27]]) eyes.push({ p: [sh(x), y, z], r: r * es * (1 + hu * .25), d: nrm([(p.lx || 0) + Math.sin(t * .9) * .1, (p.ly || 0), 1]), mood: hu || fr > .5 ? 0 : 1, q: x < 0 ? -1 : 1, bad: (p.eyeC === 3 ? 0 : p.eyeC || 1), lid: p.shut ? .12 : p.dizzy ? .6 : 1 });
  return { ps, eyes, mouth: [0, my, 2.0], c: [0, 1.6, 0] };
}
// a person. who: 'gang' | 'ricky'
export function person(t, who, p = {}) {
  const K = p.look || {}, g = who === 'gang', H = K.H || (g ? 1.32 : 1), sk = col(K.skin || '#f0b98c'), shirt = col(K.shirt || (g ? '#f08a24' : '#1668d8')), pants = col(K.pants || (g ? '#3f5a78' : '#33363c')), hair = col(K.hair || '#1f1916'), ps = [], bob = Math.abs(Math.sin(t * (p.jump ? 8 : 0))) * (p.jump || 0), y = bob, o = { k: .06 };
  for (const q of [-1, 1]) ps.push(cone([q * .3, .95 * H + y, 0], [q * .34, .3 + y, 0], .3, .27, pants, { k: .1 }), cone([q * .34, .2 + y, 0], [q * .36, .18 + y, .3], .24, .22, col(g ? '#7a4a2a' : '#c03a2a'), o));
  ps.push(cone([0, 1.15 * H + y, 0], [0, 1.95 * H + y, 0], .58, .48, shirt, { k: .12 }), cone([-.42, 1.02 * H + y, .02], [.42, 1.02 * H + y, .02], .3, .3, col(g ? '#8a5a34' : '#f2c230'), { k: .04 }));
  const aR = p.armR || [-.95, .95 * H, .25], aL = p.armL || [.95, .95 * H, .25]; [[-1, aR], [1, aL]].forEach(([q, a]) => { const S = [q * .48, 1.98 * H + y, 0], h = [a[0], a[1] + y, a[2]], E = add(mix(S, h, .5), [q * .14, -.1, 0]); ps.push(cone(S, E, .23, .21, shirt, { k: .1 }), cone(E, mix(E, h, .7), .2, .17, g ? sk : shirt, { k: .05 }), ball(h, .22, sk, o)); });
  const hy = 2.95 * H + y + (g ? -.1 : 0), tl = (p.yaw || 0), F = (x, Y, z) => [x * Math.cos(tl) + z * Math.sin(tl), hy + Y, -x * Math.sin(tl) + z * Math.cos(tl)];
  ps.push(cone([0, 2.2 * H + y, 0], [0, hy - .5, 0], .22, .22, sk, o), ball(F(0, 0, 0), .78, sk, { k: .1 }), ball(F(0, -.05, .78), .11, col('#e6a274'), { k: .06 }));
  for (const q of [-1, 1]) ps.push(ball(F(q * .78, -.05, 0), .17, sk, { k: .05 }), ball(F(q * .42, -.2, .62), .13, col('#ff9a86'), { k: .03 }), cone(F(q * .18, .3 + (p.wow ? .1 : 0), .74), F(q * .42, .33 + (p.wow ? .1 : 0), .66), .045, .045, hair, { k: .01, pri: 3 }));
  if (!p.armor) { ps.push(cone(F(-.35, .42, -.18), F(.35, .42, -.18), .62, .62, hair, { k: .1 }), cone(F(0, .1, -.35), F(0, -.2, -.38), .6, .5, hair, { k: .1 })); (g ? [-.4, -.1, .2, .45] : [-.45, -.15, .15, .45]).forEach((x, i) => ps.push(cone(F(x, .75, .3), F(x + (g ? .22 : -.12), .5 + (i % 2) * .06, .66), .22, .1, hair, { k: .08 })));
  } if (p.wow) ps.push(cone(F(0, -.36, .66), F(0, -.42, .64), .13, .15, MOUTH, { k: .01, pri: 4 })); else for (let i = 0; i < 4; i++) { const f = i2 => F(-.22 + i2 * .11, -.28 - Math.sin(i2 / 4 * 3.14) * .1, .69); ps.push(cone(f(i), f(i + 1), .045, .045, MOUTH, { k: .01, pri: 4 })); }
  if (p.hat) { const hc = col(p.hat === 1 ? '#e8c27a' : p.hat), hb = col(p.hat === 1 ? '#d8432e' : '#ffffff'); ps.push(...[...Array(12)].map((_, i) => { const f = i => { const a = i / 12 * 6.283; return F(Math.sin(a) * .95, .46, Math.cos(a) * .95); }; return cone(f(i), f(i + 1), .17, .17, hc, { k: .06, pri: 5 }); }), ball(F(0, .72, -.02), .72, hc, { k: .06, pri: 5 })); for (let i = 0; i < 10; i++) { const f = i => { const a = i / 10 * 6.283; return F(Math.sin(a) * .8, .74, Math.cos(a) * .8); }; ps.push(cone(f(i), f(i + 1), .12, .12, hb, { k: .02, pri: 8 })); } }
  if (p.armor) { const u = p.armor, si = col('#d5e0ee'), go = col('#ffc62e'), c = (a, b, ra, rb, cl, k = .04) => ps.push(cone(a, b, ra * u, rb * u, cl, { k, pri: 6 })); c([0, 1.3 * H + y, .06], [0, 1.85 * H + y, .06], .68, .62, si); ps.push(ball([0, 1.62 * H + y, .66], .2 * u, col('#ff5a8a'), { k: .02, pri: 20 })); for (const q of [-1, 1]) { c([q * .68, 2.12 * H + y, 0], [q * .8, 2.0 * H + y, 0], .36, .32, go); c([q * .34, .6 + y, .02], [q * .35, .35 + y, .05], .35, .33, si); } c([-.4, 1.0 * H + y, .05], [.4, 1.0 * H + y, .05], .36, .36, go);
    ps.push(cone(F(-.3, .4, -.16), F(.3, .4, -.16), .7, .7, go, { k: .1, pri: 4 }), cone(F(0, .2, -.32), F(0, -.3, -.34), .7, .62, go, { k: .1, pri: 4 })); for (let i = 0; i < 6; i++) { const f = i => { const a = (i / 6 - .5) * 2.6; return F(Math.sin(a) * .78, .42, Math.cos(a) * .76 - .02); }; ps.push(cone(f(i), f(i + 1), .13 * u, .13 * u, si, { k: .03, pri: 12 })); } for (const q of [-1, 1]) ps.push(cone(F(q * .74, .5, -.1), F(q * 1.15, 1.0, -.25), .2 * u, .05, si, { k: .05, pri: 8 })); ps.push(cone(F(0, .55, .7), F(0, 1.05, .6), .16 * u, .05 * u, col('#ff5a8a'), { k: .03, pri: 10 })); }
  if (p.lei) for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; ps.push(ball([Math.sin(a) * .62, 2.0 * H + y - Math.cos(a) * .22, Math.cos(a) * .5 + .08], .16, col(['#ff5a8a', '#ffd23a', '#ffffff', '#ff8a2a', '#a06ae0'][i % 5]), { k: .02, pri: 5 })); }
  if (p.ring) for (let i = 0; i < 14; i++) { const f = i => { const a = i / 14 * 6.283; return [Math.sin(a) * 1.02, 1.25 * H + y, Math.cos(a) * 1.02]; }; ps.push(cone(f(i), f(i + 1), .33, .33, col(i % 4 < 2 ? '#ff5a4a' : '#ffffff'), { k: .02, pri: 3 })); }
  if (p.sleep) for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { const f = i => F(q * .28 - .15 + i * .1, .06 - Math.sin(i / 3 * Math.PI) * .07, .74); ps.push(cone(f(i), f(i + 1), .035, .035, hair, { k: .01, pri: 6 })); }
  return { ps, eyes: p.sleep ? [] : [-1, 1].map(q => ({ p: F(q * .28, .1, .71), r: .115, d: [0, 0, 1], dot: 1, lid: Math.sin(t * 2.1 + (g ? 2.6 : 0)) > .985 ? .2 : 1 })), c: [0, 1.5, 0], hands: [aR, aL] };
}
// a stream of clay fire from a to b
export function fire(t, a, b, len, w = 1, seed = 0) {
  const ps = [], Y = col('#ffe04a'), O = col('#ff9a14'), R = col('#ff5a0c'), n = 13; if (len <= .02) return ps;
  for (let i = 0; i < n; i++) { const u = ((i + (t * 9 + seed) % 1) / n), v = u * len; if (v > len) continue; const j = Math.floor(t * 12) + i * 7 + seed * 31, sp = u * 1.15 * w, P = [0, 1, 2].map(k => lerp(a[k], b[k], v) + (hash(j + k * 13) - .5) * sp), r = (.2 + u * .85) * w * (.8 + hash(j) * .4); ps.push(ball(P, r, u < .3 ? Y : u < .68 ? O : R, { k: .35 })); if (i % 2) ps.push(cone(P, [P[0] + (hash(j + 5) - .5) * r * 2, P[1] + r * 1.9, P[2]], r * .6, .05, u < .5 ? O : R, { k: .2 })); ps.push(ball([0, 1, 2].map(k => lerp(a[k], b[k], v)), r * .55, Y, { k: .1 })); }
  return ps;
}
export function star(c, r, n, seed, cols) { const ps = []; for (let i = 0; i < n; i++) { const a = hash(i + seed) * 6.283, b = Math.asin(hash(i * 3 + seed) * 1.7 - .7), l = r * (.65 + hash(i * 7 + seed) * .6), d = [Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)]; ps.push(cone(c, add(c, d, l), r * .34, .04, cols[i % cols.length], { k: .15 })); } ps.push(ball(c, r * .5, cols[0], { k: .3 })); return ps; }
export { place, gather };

// a stretched infection from A to B, face in the middle; sag: how much it hangs
export function rope(t, A, B, o = {}) {
  const { a: G, b: G2, d: GD } = o.pal || PAL.wgray, ps = [], n = 16, L = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), r = o.r || Math.max(.55, 1.9 / Math.sqrt(1 + L * .16)), f = u => { const s = Math.sin(u * Math.PI); return [0, 1, 2].map(i => lerp(A[i], B[i], u) + (i === 1 ? -s * (o.sag || 0) : 0) + (i === 2 ? .0 : Math.sin(u * 9 + t * 9) * .12 * (o.wob || 0))); };
  for (let i = 0; i < n; i++) { const u = i / n, v = (i + 1) / n, R = x => r * (.62 + .55 * Math.pow(Math.abs(x - .5) * 2, 3) + .75 * Math.exp(-Math.pow((x - (o.at ?? .5)) * L * .32, 2))); ps.push(cone(f(u), f(v), R(u), R(v), i % 4 === 1 ? G2 : G, { mb: .8, k: .4, r: [i * .6, 3, 0] })); }
  const c = f(o.at ?? .5), fz = r * (1.37 + .55 * Math.pow(Math.abs((o.at ?? .5) - .5) * 2, 3)) * .96, up = o.up || 1; ps.push(cone([c[0] - .5 * up, c[1] - .35 * up, c[2] + fz], [c[0] + .5 * up, c[1] - .35 * up, c[2] + fz], .3 * up, .3 * up, GD, { sub: true, k: .08, pri: 60 }));
  for (let i = 0; i < 4; i++) ps.push(cone([c[0] + (-.45 + i * .3) * up, c[1] - .02 * up, c[2] + fz - .1], [c[0] + (-.45 + i * .3) * up, c[1] - .28 * up, c[2] + fz - .02], .11 * up, .03, TOOTH, { k: .02, pri: 90 }));
  return { ps, eyes: [[-.5, .5, .42], [.48, .45, .34]].map(([x, y, R]) => ({ p: [c[0] + x * up, c[1] + y * up, c[2] + fz * .85], r: R * up, d: nrm([Math.sin(t * 7) * .3, .1, 1]), lid: 1, mood: 0, q: x < 0 ? -1 : 1, bad: 2 })), c };
}
// a small loose piece of infection with its own eyes
export function mini(t, r, i, pal, o = {}) { const { a: G, b: G2 } = pal, s = 1 + Math.sin(t * 8 + i * 2) * .1, ps = [ball([0, r * .85 * s, 0], r, G, { mb: .8, k: .2 }), ball([r * .5, r * .5, .1], r * .6, G2, { mb: .6, k: .2 }), ball([-r * .55, r * .45, -.1], r * .55, G, { mb: .6, k: .2 }), cone([0, r * 1.7, -.1], [r * .15, r * 2.3, -.2], r * .22, .03, G2, { k: .08 })]; return { ps, eyes: [-1, 1].map(q => ({ p: [q * r * .36, r * 1.15, r * .8], r: r * (q > 0 ? .26 : .34), d: [q * .1 + Math.sin(t * 3 + i) * .3, 0, 1], lid: 1, mood: o.friend ? 0 : 1, q, bad: 2 })), c: [0, r, 0] }; }

// ---------- dinosaurs ----------
const YB = col('#ffd23a');
export const REX = { a: col('#dc6a2e'), b: col('#ffe2ae'), d: col('#8c3222'), claw: col('#fff4dc') }, SEAD = { a: col('#6a4fc4'), b: col('#d9d0ff'), d: col('#3d2a8c'), claw: col('#fff4dc') }, NECKC = { a: col('#58a89a'), b: col('#d8f0d0'), d: col('#2f7a78'), claw: col('#fff4dc') };
export function dhead(P, yaw, pitch, open, s, C, o = {}) {
  const f = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)], r = [Math.cos(yaw), 0, -Math.sin(yaw)], u = [f[1] * r[2] - f[2] * r[1], f[2] * r[0] - f[0] * r[2], f[0] * r[1] - f[1] * r[0]];
  const at = (x, y, z) => [0, 1, 2].map(i => P[i] + (r[i] * x + u[i] * y + f[i] * z) * s), R = v => v * s, ro = (x, y, z) => [x, y + 30, z], n = o.len || 1, A = open * .66, jy = z => -.42 - Math.sin(A) * z, jz = z => Math.cos(A) * z, ps = [], Z = 1.75 * n;
  ps.push(ball(P, R(.86), C.a, { mb: .7, k: R(.4), r: ro(0, 0, 0) }), cone(at(0, .12, .2), at(0, .0, Z), R(.68), R(.5), C.a, { mb: .7, k: R(.25), r: ro(0, 0, .3) }), cone(at(0, .42, .5), at(0, .34, Z - .1), R(.36), R(.28), C.a, { mb: .7, k: R(.2), r: ro(0, 1, .3) }));
  ps.push(cone(at(0, -.42, .05), at(0, jy(Z - .1), jz(Z - .1)), R(.52), R(.33), C.b, { k: R(.1), r: ro(0, -1, 0) }));
  for (const q of [-1, 1]) ps.push(cone(at(q * .42, -.08, .05), at(q * .4, jy(.4) + .08, jz(.4)), R(.38), R(.28), C.a, { mb: .7, k: R(.2), r: ro(q, -.5, 0) }), cone(at(q * .36, .72, .2), at(q * .42, .66, .85), R(.2), R(.13), C.d, { k: R(.08), pri: 3 }), ball(at(q * .22, .36, Z + .36), R(.085), DARK, { k: .01, pri: 30 }));
  if (open > .06) ps.push(cone(at(0, -.24 - A * .15, .4), at(0, -.24 - Math.sin(A * .5) * 1.1 * n, Math.cos(A * .5) * 1.25 * n), R(.42), R(.34), MOUTH, { k: .02, pri: 12 }), cone(at(0, -.32 - A * .2, .4), at(0, jy(1.3 * n) + .28 - (o.pant || 0) * .15, jz(1.3 * n) + (o.pant || 0) * .5), R(.22), R(.17), TONGUE, { k: .02, pri: 20 }));
  const tn = n > 1.15 ? 6 : 5, tl = .2 + Math.min(.16, open * .4); for (const q of [-1, 1]) { for (let i = 0; i < tn; i++) { const z = .55 + i / (tn - 1) * (Z - .5), x = q * lerp(.52, .34, i / (tn - 1)); ps.push(cone(at(x, -.3, z), at(x * 1.02, -.34 - tl, z + .02), R(.12), R(.02), TOOTH, { k: .015, pri: 14 })); if (open > .12 && i < tn - 1) { const zz = z + .1; ps.push(cone(at(x * .82, jy(zz) + .24, jz(zz)), at(x * .84, jy(zz) + .52, jz(zz)), R(.1), R(.02), TOOTH, { k: .015, pri: 14 })); } } ps.push(cone(at(q * .13, -.28, Z + .36), at(q * .13, -.32 - tl, Z + .38), R(.11), R(.02), TOOTH, { k: .015, pri: 14 })); }
  for (let i = 0; i < (o.spikes ?? 3); i++) ps.push(cone(at(0, .72 - i * .3, -.2 - i * .3), at(0, 1.18 - i * .32, -.62 - i * .34), R(.22), R(.05), C.d, { k: R(.1) }));
  if (o.friend) for (const q of [-1, 1]) ps.push(ball(at(q * .66, -.02, .75), R(.17), col('#ff9aa8'), { k: .05, pri: 6 }));
  return { ps, at, f, u, mouth: at(0, -.2 - A * .3, 1.4 * n), eyes: [-1, 1].map(q => ({ p: at(q * .53, .46, .52), r: R(.3) * (1 + (o.hurt || 0) * .2), d: nrm(add(add(f, r, q * .75 + (o.lx || 0)), u, .1 + (o.ly || 0))), lid: o.shut ? .12 : o.tired ? .55 : o.blink ? .15 : 1, mood: o.mad ? 1 : 0, q, bad: o.friend ? 0 : 1, brow: C.d })) };
}
// p: walk (phase), crouch 0..1, tail (side swing), head {yaw pitch open dx dy dz}, mad, friend, tired
export function trex(t, p = {}) {
  const C = p.pal || REX, ps = [], br = Math.sin(t * (p.tired ? 7 : 2.2)) * (p.tired ? .22 : .1), L = -(p.crouch || 0) * 2.6, w = p.walk;
  for (const q of [-1, 1]) { const ph = (w || 0) + (q > 0 ? Math.PI : 0), l = w === undefined ? 0 : Math.max(0, Math.sin(ph)) * 1.5, z = w === undefined ? q * .3 : Math.cos(ph) * 1.7;
    ps.push(cone([q * 1.75, 6.5 + L, -.5], [q * 2.35, 3.9 + L * .5 + l, 1.3 + z * .6], 2.05, 1.2, C.a, { mb: .7, k: .6 }), cone([q * 2.35, 3.9 + L * .5 + l, 1.3 + z * .6], [q * 2.25, 1.6 + l, -.5 + z], 1.15, .72, C.a, { mb: .7 }), cone([q * 2.25, 1.6 + l, -.5 + z], [q * 2.3, .7 + l, .6 + z], .72, .66, C.a, { mb: .7 }));
    for (const j of [-1, 0, 1]) ps.push(cone([q * 2.3 + j * .3, .6 + l, .7 + z], [q * 2.3 + j * .72, .45 + l, 2.1 + z], .5, .36, C.a, { k: .15 }), cone([q * 2.3 + j * .74, .42 + l, 2.25 + z], [q * 2.3 + j * .85, .22 + l, 2.95 + z], .26, .05, C.claw, { k: .04, pri: 4 }));
    const S = [q * 1.75, 8.0 + L, 3.9], H = [q * 1.5, 7.0 + L + Math.sin(t * 7 + q) * .25, 5.6]; ps.push(cone(S, [q * 2.15, 7.0 + L, 4.5], .5, .38, C.a, { mb: .7 }), cone([q * 2.15, 7.0 + L, 4.5], H, .36, .28, C.a, { mb: .7 })); for (const j of [-1, 1]) ps.push(cone(H, add(H, [j * .2, -.25, .5]), .17, .04, C.claw, { k: .04, pri: 4 })); }
  ps.push(ball([0, 6.9 + br + L, -.6], 2.65, C.a, { mb: .7, k: .8 }), cone([0, 7.1 + br + L, .2], [0, 8.6 + br + L, 3.0], 2.6, 2.15, C.a, { mb: .7, k: .8 }), cone([0, 6.0 + br + L, .9], [0, 7.7 + br + L, 3.9], 2.05, 1.6, C.b, { k: .2, pri: 1 }));
  const ts = p.tail ?? Math.sin(t * 1.7) * .5; let a = [0, 6.8 + L, -2]; const tail = [a]; for (let i = 0; i < 9; i++) { const b = [ts * i * i * .1 + Math.sin(t * 2 - i * .5) * .1 * i, Math.max(.8, 6.6 + L * (1 - i * .08) + Math.sin(i * .5) * .5 - (p.crouch || 0) * i * .3), -3.4 - i * 1.35]; ps.push(cone(a, b, 2.2 - i * .22, 1.98 - i * .22, C.a, { mb: .7, k: .5 })); a = b; tail.push(b); }
  for (let i = 0; i < 6; i++) { const z = 2.4 - i * 1.5, y = i < 4 ? 8.6 - i * .55 + L : 7.4 + L, c = tail[Math.max(0, i - 3)], X = i < 4 ? 0 : c[0], W = i < 4 ? 2.35 : 1.95 - (i - 4) * .3; for (const q of [-1, 1]) ps.push(cone([X + q * W * .75, y + W * .42 + br, z], [X + q * W * .98, y - .9 + br, z - .5], .42, .16, C.d, { k: .06, pri: 5 })); }
  for (let i = 0; i < 9; i++) { const c = i < 4 ? [0, 9.9 + (1.5 - i) * .55 + L + br, 3.0 - i * 1.5] : add(tail[i - 3], [0, 1.75 - (i - 4) * .22, 0]); ps.push(cone(c, add(c, [0, 1.15 - i * .07, -.55]), .46 - i * .03, .07, C.d, { k: .12 })); }
  const h = p.head || {}, P = [(h.dx || 0) + Math.sin(t * 1.5) * .15, 12.2 + L * 1.25 + br + (h.dy || 0), 5.0 + (h.dz || 0)]; ps.push(cone([0, 8.9 + L + br, 2.8], mix([0, 8.9 + L, 2.8], P, .55), 2.0, 1.65, C.a, { mb: .7, k: .7 }), cone(mix([0, 8.9 + L, 2.8], P, .55), P, 1.65, 1.5, C.a, { mb: .7, k: .6 }));
  const H = dhead(P, h.yaw || 0, h.pitch ?? -.06, h.open ?? .1, 2.25, C, { mad: p.mad, friend: p.friend, tired: p.tired, shut: p.shut, hurt: p.hurt, pant: p.tired ? .6 + .4 * Math.sin(t * 7) : 0, lx: p.lx, ly: p.ly, blink: Math.sin(t * 1.2) > .985 }); ps.push(...H.ps);
  return { ps, eyes: H.eyes, mouth: H.mouth, headP: P, tail, back: [0, 9.6 + L + br, .6], c: [0, 6, 0] };
}
// the giant from the sea. y = 0 is the water. p: flop 0..1 (lying on the beach), flap, head, tired
export function seadino(t, p = {}) {
  const C = p.pal || SEAD, ps = [], v = p.flop || 0, br = Math.sin(t * (p.tired ? 6 : 1.8)) * (p.tired ? .3 : .22), cr = (p.crouch || 0) * 3.2;
  const N = [[0, -6, -9.5], [0, -2.6, -5.4], [0, 3.2 - cr * .3, -1.6], [0, 8.6 - cr * .7 + br, -.6], [0, 12.6 - cr + br, 1.4]], F = [[0, .4, -12], [0, 1.9, -8], [0, 2.7, -3], [0, 2.4, 2], [0, 1.9, 5.8]], X = N.map((n, i) => add(mix(n, F[i], v), [Math.sin(t * 1.5 - i * .6) * .22 * (1 - v), 0, 0])), Rr = [2.3, 3.3, 3.5, 2.9, 2.05], bd = nrm(mix([0, 0, 1], [0, -1, .1], v)), up = nrm(mix([0, .15, -1], [0, 1, 0], v));
  for (let i = 0; i < 4; i++) ps.push(cone(X[i], X[i + 1], Rr[i], Rr[i + 1], C.a, { mb: .7, k: .9 })); for (let i = 1; i < 4; i++) ps.push(cone(add(X[i], bd, Rr[i] * .42), add(X[i + 1], bd, Rr[i + 1] * .42), Rr[i] * .74, Rr[i + 1] * .74, C.b, { k: .2, pri: 1 }));
  for (let i = 0; i < 4; i++) for (const u of [.2, .7]) { const c = mix(X[i], X[i + 1], u), R = lerp(Rr[i], Rr[i + 1], u); ps.push(cone(add(c, up, R * .85), add(add(c, up, R * 1.5), [0, .4, 0]), .7, .1, C.d, { k: .25 })); for (const q of [-1, 1]) ps.push(ball(add(add(c, [q, 0, 0], R * .9), up, R * .32), .42 + (i % 2) * .14, YB, { k: .06, pri: 5 })); }
  const fl = p.flap ?? Math.sin(t * 2.4) * .5; for (const q of [-1, 1]) { const S = add(X[2], [q * 2.7, .9, 1.0]), E = add(S, mix([q * 3.0, 1.0 + fl * 1.8 * (q > 0 ? 1 : .8), 1.4], [q * 3.4, -1.6, 1.2], v)), Q = add(E, mix([q * 2.7, .2 + fl * 3.0, .9], [q * 2.6, -.9, .5], v)); ps.push(cone(S, E, 1.35, 1.25, C.a, { mb: .7, k: .5 }), cone(E, Q, 1.25, .5, C.d, { mb: .4, k: .3 })); }
  const TL = [X[0], mix([0, -4, -13.5], [0, .9, -15], v), mix([0, .6 + br, -16], [Math.sin(t * 2) * .6, .9, -18], v), mix([0, 4.6 + br * 2, -16.8], [Math.sin(t * 2), 1.3, -20.6], v)]; for (let i = 0; i < 3; i++) ps.push(cone(TL[i], TL[i + 1], 2.1 - i * .55, 1.55 - i * .55, C.a, { mb: .7, k: .5 })); for (const q of [-1, 1]) ps.push(cone(TL[3], add(TL[3], [q * 2.6, 1.1, -.8]), .75, .25, C.d, { k: .3 }));
  const h = p.head || {}, P = add(add(X[4], mix([0, 1.5, 1.5], [0, .25, 1.9], v)), [h.dx || 0, h.dy || 0, h.dz || 0]); ps.push(cone(X[4], P, 2.0, 1.75, C.a, { mb: .7, k: .7 }));
  const H = dhead(P, h.yaw || 0, h.pitch ?? -.12, h.open ?? .12, 2.75, C, { len: 1.32, spikes: 4, mad: p.mad, friend: p.friend, tired: p.tired, shut: p.shut, hurt: p.hurt, pant: p.tired ? .6 + .4 * Math.sin(t * 6) : 0, lx: p.lx, ly: p.ly, blink: Math.sin(t * 1.35) > .985 }); ps.push(...H.ps);
  return { ps, eyes: H.eyes, mouth: H.mouth, headP: P, back: add(X[3], up, 2.9), c: [0, 6, 0] };
}
const LEG = (ps, x, z, h, r, c, claw) => { ps.push(cone([x, h, z], [x * 1.08, .6, z + .1], r, r * .78, c, { mb: .6, k: .4 })); for (const j of [-1, 0, 1]) ps.push(ball([x * 1.08 + j * r * .42, .28, z + r * .78], r * .24, claw, { k: .04, pri: 4 })); };
export function longneck(t, p = {}) {
  const C = p.pal || NECKC, ps = [], w = Math.sin(t * .9) * .5, e = p.eat || 0; for (const [x, z] of [[-1.7, 2.2], [1.7, 2.2], [-1.7, -2.4], [1.7, -2.4]]) LEG(ps, x, z, 4.2, 1.15, C.a, C.claw);
  ps.push(cone([0, 5.4, -2.2], [0, 5.7, 2.2], 2.7, 2.5, C.a, { mb: .6, k: .7 }), cone([0, 4.6, -1.6], [0, 4.8, 2.4], 2.2, 2.0, C.b, { k: .2, pri: 1 })); let a = [0, 5.4, -4]; for (let i = 0; i < 7; i++) { const b = [Math.sin(t * 1.3 - i * .5) * .12 * i, Math.max(.9, 5 - i * .75), -5.3 - i * 1.3]; ps.push(cone(a, b, 1.8 - i * .23, 1.57 - i * .23, C.a, { mb: .6, k: .5 })); a = b; }
  const B = [0, 6.6, 3.6], M = [0, 12, 5.4], P = [w * 1.4, 18.2 - e * 1.5, 6.6 + e * 1.4], pt = u => mix(mix(B, M, u), mix(M, P, u), u); for (let i = 0; i < 8; i++) ps.push(cone(pt(i / 8), pt((i + 1) / 8), 1.75 - i * .1, 1.65 - i * .1, C.a, { mb: .6, k: .5 })); for (let i = 1; i < 8; i++) ps.push(ball(add(pt(i / 8), [0, .35, -1.35 + i * .07]), .38, C.d, { k: .1, pri: 3 }));
  for (let i = 0; i < 9; i++) ps.push(ball([(i % 2 ? 1 : -1) * 2.2, 6.2 + hash(i) * 1.2, -2.6 + i * .65], .4 + hash(i + 4) * .22, C.d, { k: .08, pri: 5 }));
  const H = head(P, w * .3 + (p.yaw || 0), -.12, .12 + .25 * e * Math.abs(Math.sin(t * 5)), 1.25, 3, { c1: C.a, c2: C.b, blink: Math.sin(t * 1.4) > .98 }); ps.push(...H.ps); return { ps, eyes: H.eyes, c: [0, 5, 0], back: [0, 8.2, 0] };
}
// Ricky's own inventions. kind: 'rainbow' | 'flower' | 'three' | 'trike' | 'spot'
export const RAIN = ['#ff4a4a', '#ff9a2a', '#ffe04a', '#5ac850', '#3aa8f0', '#5a5ae0', '#b05ae0'].map(col);
export function newdino(t, kind, p = {}) {
  const ps = [], eyes = [], rb = kind === 'rainbow', c1 = { rainbow: RAIN[0], flower: col('#7cc860'), three: col('#3ab0c8'), trike: col('#f0a03a'), spot: col('#f07ab0') }[kind], c2 = col('#fff1dc'), CW = col('#fff4dc'), br = Math.sin(t * 2.6) * .06, wag = Math.sin(t * 5) * .5;
  for (const [x, z] of [[-1.05, 1.0], [1.05, 1.0], [-1.05, -1.2], [1.05, -1.2]]) LEG(ps, x, z, 1.9, .72, rb ? RAIN[z > 0 ? 2 : 4] : c1, CW);
  const SP = [[0, 4.4, 2.0, 1.0], [0, 3.6, 1.55, 1.35], [0, 3.0, .7, 1.65], [0, 2.8, -.4, 1.75], [0, 2.7, -1.5, 1.45], [wag * .3, 2.5, -2.6, 1.0], [wag * .7, 2.5, -3.6, .68], [wag * 1.2, 2.8, -4.5, .4], [wag * 1.7, 3.3, -5.1, .2]];
  for (let i = 0; i < 8; i++) { const a = SP[i], b = SP[i + 1]; ps.push(cone([a[0], a[1] + br, a[2]], [b[0], b[1] + br, b[2]], a[3], b[3], rb ? RAIN[i % 7] : c1, { mb: rb ? 0 : .35, k: rb ? .05 : .5 })); } if (!rb) ps.push(cone([0, 2.2 + br, -.8], [0, 3.0 + br, 1.6], 1.4, 1.15, c2, { k: .15, pri: 1 }));
  const hd = (P, yw, s, c, i) => { ps.push(cone([P[0] * .3, 4.0, 1.8], P, .85 * s, .72 * s, c, { k: .3 })); const H = head(P, yw, -.02 + Math.sin(t * 2 + i) * .06, .22 + .16 * Math.max(0, Math.sin(t * 4 + i * 2)), s, i, { c1: c, c2, blink: Math.sin(t * 1.3 + i * 2) > .98 }); H.ps.forEach(q => { q.mb = 0; }); ps.push(...H.ps); eyes.push(...H.eyes); return H; };
  if (kind === 'three') { [[0, 7.4, 2.6, 0, 1.15, '#3ab0c8'], [-2.5, 6.3, 2.8, -.3, 1.0, '#ff8a3a'], [2.5, 6.3, 2.8, .3, 1.0, '#a86ae0']].forEach(([x, y, z, yw, s, c], i) => hd([x + Math.sin(t * 2 + i * 2) * .18, y + br + Math.sin(t * 2.4 + i) * .1, z], yw, s, col(c), i)); }
  else { const P = [0, 5.9 + br, 2.7], H = hd(P, Math.sin(t * 1.1) * .2, 1.25, c1, 1);
    if (kind === 'flower') { const cl = ['#ff6aa0', '#ffffff'].map(col); for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283; ps.push(cone(H.at(Math.cos(a) * .75, Math.sin(a) * .75, -.25), H.at(Math.cos(a) * 1.5, Math.sin(a) * 1.5, -.1), .52, .55, cl[i % 2], { k: .05, pri: 3 })); } for (let i = 0; i < 4; i++) { const c = [(i % 2 ? .5 : -.5), 4.7 - i * .1, .6 - i * .9], F = ['#ffd23a', '#ff6aa0', '#ffffff', '#ff9a2a'].map(col); for (let k = 0; k < 5; k++) { const a = k * 1.257; ps.push(ball(add(c, [Math.cos(a) * .42, .1, Math.sin(a) * .42]), .28, F[i], { k: .03, pri: 4 })); } ps.push(ball(add(c, [0, .2, 0]), .24, i ? YB : cl[0], { k: .02, pri: 6 })); } }
    if (kind === 'trike') { for (let i = 0; i < 9; i++) { const a = -.5 + i / 8 * 4.14; ps.push(cone(H.at(Math.cos(a) * .4, Math.sin(a) * .5, -.35), H.at(Math.cos(a) * 1.55, Math.sin(a) * 1.55, -.6), .5, .42, i % 2 ? col('#d8542e') : c1, { k: .1 })); } for (const q of [-1, 1]) ps.push(cone(H.at(q * .4, .6, .4), H.at(q * .75, 1.6, 1.3), .3, .05, CW, { k: .05, pri: 4 })); ps.push(cone(H.at(0, .4, 1.4), H.at(0, 1.1, 1.8), .24, .04, CW, { k: .05, pri: 4 })); }
    if (kind === 'spot') for (let i = 0; i < 10; i++) ps.push(ball([(i % 2 ? 1 : -1) * 1.3, 3.0 + hash(i) * 1, 1.2 - i * .35], .34, i % 3 ? YB : CW, { k: .05, pri: 5 })); }
  return { ps, eyes, c: [0, 3, 0], back: [0, 4.6, -.4] };
}
// for things that are baked once: the eyes become part of the clay
export const still = c => [...c.ps, ...c.eyes.flatMap(e => e.dot ? [ball(e.p, e.r, DARK, { k: .01, pri: 40 })] : [ball(e.p, e.r, col('#ffffff'), { k: .02, pri: 40 }), ball(add(e.p, e.d, e.r * .62), e.r * .56, DARK, { k: .01, pri: 50 })])];
// a jet of water
export function water(t, a, b, len, w = 1) { const ps = [], C = ['#7fdcf0', '#45c0d8', '#f4fbff'].map(col), n = 14; if (len <= .02) return ps; for (let i = 0; i < n; i++) { const u = (i + (t * 9) % 1) / n; if (u > len) continue; const j = Math.floor(t * 12) + i * 7, P = [0, 1, 2].map(k => lerp(a[k], b[k], u) + (hash(j + k * 13) - .5) * u * 1.1 * w); P[1] += Math.sin(u * Math.PI) * 1.6; ps.push(ball(P, (.34 + u * .7) * w * (.8 + hash(j) * .4), C[i % 3], { k: .4 })); } return ps; }
