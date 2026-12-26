// Season 23 (The Perfect Ten) places and props: the mayors' hub, the Peace, City, Christmas, Dangerous and Obby
// server worlds, the pets' defenses, the giant hot tub room, the giant tower and the teleportation machine.
import * as THREE from 'three';
import { BRICK, PLATE, brick, plate, plastic } from './bricks.js';
import { glow } from './figs.js';
import { makeIsland, spiralTex } from './figs7.js';
import { makeTree } from './figs12.js';
import { makeFlag, makeTopHat } from './figs14m.js';
import { makeHouse, makeSmallTower, makeHotTub } from './figs17c.js';
import { makeFoodTable, makePetBed, makeTrophy } from './figs18.js';
import { makeGift, makeHoverCar } from './figs21.js';
import { makeSofa, makeCake } from './figs22.js';
const PI = Math.PI, H = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const sh = g => { g.traverse(m => { if (m.isMesh && !m.userData.fx) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c));
const cyl = (r, h, c, mat, n = 28) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, n), mat || plastic(c));
const cone = (r, h, c, mat, n = 20) => new THREE.Mesh(new THREE.ConeGeometry(r, h, n), mat || plastic(c));
const ball = (r, c, mat) => new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat || plastic(c));
const at = (par, m, x, y, z, ry = 0) => { m.position.set(x, y, z); if (ry) m.rotation.y = ry; par.add(m); return m; };
const flat = c => new THREE.MeshBasicMaterial({ color: c });
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const card = (w, h, tex) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: .6, side: THREE.DoubleSide }));
const label = (w, h, lines, bg = '#fff4d8', col = '#3a2a1a') => card(w, h, ctex(1024, Math.round(1024 * h / w), (x, W, HH) => { x.fillStyle = bg; x.fillRect(0, 0, W, HH); x.textAlign = 'center'; x.textBaseline = 'middle'; const n = lines.length, s = HH / n * .74; x.font = `700 ${s}px Fredoka`; x.fillStyle = col; lines.forEach((l, i) => x.fillText(l, W / 2, HH * (i + .5) / n + s * .05, W - 60)); }));
const signpost = (w, h, lines, bg, col) => { const g = new THREE.Group(); for (const s of [-1, 1]) at(g, box(.5, 3.4, .5, '#6b4a2a'), s * w * .36, 1.7, 0); at(g, box(w + .6, h + .6, .5, '#8a5a33'), 0, 3.2 + h / 2, 0); at(g, label(w, h, lines, bg, col), 0, 3.2 + h / 2, .28); return sh(g); };

// ---- the hub: three houses for three mayors on one island (floor top at y 0, 104 x 76, centre z -6)
export function makeHub() {
  const g = new THREE.Group(); at(g, makeIsland(104, 76, '#4f9a3a', '#3a3e43', '#f2cd37'), 0, 0, 0);
  [['#cfe0ff', '#1d6fd6'], ['#efe6d2', '#a0522d'], ['#d4f2f6', '#1f9fb8']].forEach(([w, r], i) => { const h = makeHouse(w, r); at(g, h, -40 + i * 19, 0, -24); h.scale.setScalar(1.25); const t = makeTopHat(); t.scale.setScalar(1.8); at(g, t, -40 + i * 19, 12.7, -24); });
  [[-49, -32, 9], [-30, -33, 8], [-11, -33, 9], [48, -33, 9], [-48, 10, 7], [48, 18, 7]].forEach(([x, z, h], i) => at(g, makeTree(h, i % 2 ? '#2f9e44' : '#2fbf4a'), x, 0, z).scale.setScalar(1.25));
  const flags = ['#1d6fd6', '#f2cd37', '#3ac4e8'].map((c, i) => at(g, makeFlag(c), -46 + i * 19, 0, -13)); return { root: g, flags };
}
// the very long name, on a very long board
export function makeLongSign() {
  const g = new THREE.Group(), w = 46, h = 13; at(g, box(w + 1.4, h + 1.4, .8, '#8a5a33'), 0, 0, 0);
  at(g, card(w, h, ctex(1840, 520, (x, W, HH) => { x.fillStyle = '#fff4d8'; x.fillRect(0, 0, W, HH); x.textAlign = 'center'; x.textBaseline = 'middle'; [['THE SERVER OF', 74, '#3a2a1a', 60], ['MAYOR RICKY,', 128, '#1d6fd6', 160], ['NORMAL MAYOR,', 128, '#a0522d', 280], ['AND THE CENTRAL MAYOR', 110, '#12849c', 392], ['SERVER WORLD', 74, '#3a2a1a', 476]].forEach(([s, f, c, y]) => { x.fillStyle = c; x.font = `700 ${f}px Fredoka`; x.fillText(s, W / 2, y, W - 80); }); })), 0, 0, .42);
  for (const s of [-1, 1]) at(g, box(1, 22, 1, '#6b4a2a'), s * (w / 2 + .2), -8, -.4); return sh(g);
}
// the old Nether server: a dark red block that squashes in from the side
export function makeNetherChunk() {
  const g = new THREE.Group(); at(g, makeIsland(40, 60, '#5a1a1a', '#2a0c0c', '#ff7a1a'), 0, 0, 0); const L = flat('#ff7a1a');
  [[-8, 14, 7, 5], [6, -4, 6, 8], [-10, -16, 8, 6], [10, 20, 6, 4]].forEach(([x, z, w, d]) => at(g, box(w, .2, d, null, L), x, .42, z)); for (const [x, z, h] of [[-12, -4, 16], [6, -22, 22], [13, 8, 11]]) { for (let y = 0, k = 0; y < h; y += BRICK * 2, k++) at(g, brick(8 - k % 2 * 2, 8 - k % 2 * 2, k % 2 ? '#3a1010' : '#4a1616', { h: BRICK * 2 }), x, y, z); at(g, box(2, 2, .3, null, L), x, h * .6, z + 4.1); } return sh(g);
}
// ---- Server World of Peace: a forest, a camp and a jungle
export function makePeace() {
  const g = new THREE.Group(); at(g, makeIsland(104, 76, '#7fc06a', '#5a7a4a', '#d8f0c0'), 0, 0, 0);
  at(g, plate(34, 60, '#3f8a3a'), -34, 0, -6); at(g, plate(34, 60, '#1f7a4a'), 34, 0, -6); at(g, plate(30, 34, '#cfae72'), 0, 0, -18);
  for (let i = 0; i < 17; i++) at(g, makeTree(6 + Math.floor(H(i) * 5), ['#2f9e44', '#3a8a3a', '#2f7a34'][i % 3]), -48 + (i % 5) * 7 + H(i + 3) * 3, PLATE, -34 + Math.floor(i / 5) * 9 + H(i + 9) * 3).scale.setScalar(1.1 + H(i + 20) * .35);
  // tents, a camp fire and logs
  [[-9, -25, '#e4731b', .3], [9, -26, '#1d6fd6', -.3], [0, -32, '#f2cd37', 0]].forEach(([x, z, c, r]) => { const t = new THREE.Group(); for (const s of [-1, 1]) { const w = box(.4, 8, 8, c); at(t, w, s * 2.4, 3, 0); w.rotation.z = s * .66; } at(t, box(4.4, 3.6, .3, '#2a2018'), 0, 1.8, 3.2).scale.set(.7, 1, 1); at(t, box(.3, 6.6, .3, '#f4f4f1'), 0, 3.3, 3.9); at(g, t, x, PLATE, z, r); });
  for (let k = 0; k < 8; k++) { const a = k / 8 * PI * 2; at(g, box(1.3, 1, 1.3, '#8a8f96'), Math.cos(a) * 2.7, .8, -14 + Math.sin(a) * 2.7); } const fl = [[1.5, 4.4, '#ff7a1a'], [1, 3.2, '#ffd23a']].map(([r, h, c], i) => { const m = cone(r, h, null, flat(c), 7); m.userData.fx = 1; return at(g, m, 0, h / 2 + .6, -14 + i * .6); });
  for (const s of [-1, 1]) { const l = cyl(.8, 6, '#6b4a2a'); at(g, l, s * 7, 1.2, -13); l.rotation.x = PI / 2; }
  // jungle: tall palms with big leaves, vines, a waterfall rock
  for (let i = 0; i < 9; i++) { const x = 21 + (i % 3) * 11 + H(i) * 3, z = -33 + Math.floor(i / 3) * 12 + H(i + 4) * 3, h = 13 + H(i + 7) * 7, t = new THREE.Group(); at(t, cyl(.75, h, '#6b4a2a', null, 12), 0, h / 2, 0); for (let k = 0; k < 7; k++) { const p = new THREE.Group(), l = box(6.4, .35, 2.1, k % 2 ? '#2fae4a' : '#1f8a3a'); at(p, l, 3, .1, 0); l.rotation.z = -.35; p.rotation.y = k / 7 * PI * 2 + i; at(t, p, 0, h, 0); } for (let k = 0; k < 2; k++) at(t, cyl(.14, 6, '#3aa64a', null, 6), 2.6 * (k ? -1 : 1), h - 3.8, 1.2); at(g, t, x, PLATE, z); }
  for (let y = 0; y < 5; y++) at(g, brick(12 - y * 2, 8 - y, '#7a7f86', { h: 3 }), 45, y * 3, -34); at(g, box(3, 14, .5, null, new THREE.MeshPhysicalMaterial({ color: '#6ad4ff', roughness: .1, clearcoat: 1 })), 44, 7, -29.6); at(g, box(8, .2, 6, null, new THREE.MeshPhysicalMaterial({ color: '#4ab8f0', roughness: .1, clearcoat: 1 })), 44, .55, -26);
  for (let i = 0; i < 16; i++) at(g, ball(.5, ['#ff9ab0', '#f2cd37', '#f4f4f1'][i % 3]), -46 + i * 6.2, .6, 18 + H(i) * 9);
  sh(g); g.set = t => fl.forEach((m, i) => { m.scale.set(1, 1 + .15 * Math.sin(t * (9 + i * 4)), 1); m.rotation.y = t * 2; }); return g;
}
// laser turrets and cannons
export function makeTurret(col = '#2ad4ff', laser = true) {
  const g = new THREE.Group(), h = new THREE.Group(); at(g, brick(5, 5, '#3a4260', { h: 3 }), 0, 0, 0); at(g, cyl(1.7, 1.4, '#55606a'), 0, 3.7, 0); at(g, h, 0, 5.6, 0); at(h, ball(1.9, laser ? '#c8d0dc' : '#3a3e43'), 0, 0, 0); for (const s of laser ? [-1, 1] : [0]) { const b = cyl(laser ? .45 : 1.1, laser ? 5 : 4.6, laser ? '#55606a' : '#26292c'); at(h, b, s * .9, .2, 2.4); b.rotation.x = PI / 2; const e = cyl(laser ? .5 : 1.25, .5, null, laser ? glow(col, 1.6) : plastic(col)); at(h, e, s * .9, .2, laser ? 4.9 : 4.5); e.rotation.x = PI / 2; } h.rotation.x = -.22; g.head = h; return sh(g);
}
// ---- City Server
export function makeCity() {
  const g = new THREE.Group(); at(g, makeIsland(104, 76, '#8a9098', '#4a4e55', '#f4f4f1'), 0, 0, 0); const RD = '#4a4e55';
  at(g, box(103, .2, 9, RD), 0, .45, 14); at(g, box(103, .2, 7, RD), 0, .45, -14); for (const x of [-26, 26]) at(g, box(8, .22, 75, RD), x, .46, 0); for (let x = -48; x < 50; x += 6) for (const z of [14, -14]) at(g, box(2.6, .05, .4, '#f2cd37'), x, .6, z);
  const tw = (x, z, w, h, c, k, far) => { const t = new THREE.Group(); at(t, box(w, h, w, c), 0, h / 2, 0); const n = Math.max(2, Math.floor(w / 3)), m = new THREE.InstancedMesh(new THREE.BoxGeometry(1.5, 1.6, .16), new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffe9a0', emissiveIntensity: .25, roughness: .3 }), n * Math.floor((h - 3) / 3)); const M = new THREE.Matrix4(), C = new THREE.Color(); let j = 0; for (let y = 0; y < Math.floor((h - 3) / 3); y++) for (let i = 0; i < n; i++) { M.makeTranslation((i - (n - 1) / 2) * (w - 1.6) / n, 3 + y * 3, w / 2 + .05); m.setMatrixAt(j, M); m.setColorAt(j++, C.set(H(j + k * 31) > .45 ? '#ffe9a0' : '#7ab0d8')); } t.add(m); at(t, box(w + .7, 1, w + .7, '#f4f4f1'), 0, h + .3, 0); if (k % 3 === 0) at(t, cyl(.2, 7, '#c8d0dc'), 0, h + 4, 0); if (k % 3 === 1) at(t, cyl(1.8, 3, '#a0522d'), w * .15, h + 2.2, 0); at(g, t, x, 0, z); };
  const C = ['#c8583a', '#d8b888', '#6a8ab0', '#b0b8c4', '#8a6a9a', '#5a9a8a', '#d08a4a']; let k = 0;
  for (const x of [-44, -13, 0, 13, 44]) { tw(x, -30, Math.abs(x) < 20 ? 11 : 13, 26 + H(k + 2) * 26, C[k % 7], k++); } for (const x of [-46, -38, -14, 0, 14, 39, 47]) { tw(x, -1.5, 8, 11 + H(k + 5) * 9, C[k % 7], k++); }
  for (let i = 0; i < 26; i++) { const a = -PI * .98 + i / 25 * PI * .96, r = 84 + (i % 3) * 22; tw(Math.cos(a) * r * 1.5, Math.sin(a) * r - 6, 14 + H(i) * 8, 30 + H(i + 6) * 52, C[(i * 3) % 7], k++); } at(g, box(420, 3, 150, '#5a5f66'), 0, -2.6, -116);
  for (const x of [-18, 18]) { at(g, box(.5, 9, .5, '#26292c'), x, 4.5, 8.4); at(g, box(1.4, 3.4, 1.2, '#26292c'), x, 9, 8.4); ['#e4231b', '#f2cd37', '#2fbf4a'].forEach((c, i) => at(g, ball(.42, null, glow(c, i === 2 ? 1.2 : .3)), x, 10.1 - i * 1.05, 9.1)); }
  const cars = ['#e4231b', '#f2cd37', '#2a6cff', '#f4f4f1'].map((c, i) => { const m = new THREE.Group(); at(m, box(8, 1.8, 3.8, c), 0, 1.6, 0); at(m, box(4.4, 1.6, 3.4, '#bfe6ff'), -.4, 3.2, 0); at(m, box(4.5, .3, 3.5, c), -.4, 4.1, 0); for (const x of [-2.5, 2.5]) for (const z of [-1.8, 1.8]) { const w = cyl(.95, .5, '#1b1b22'); at(m, w, x, .95, z); w.rotation.x = PI / 2; } g.add(m); return m; });
  // the only defense: one little fence
  const f = new THREE.Group(); for (let i = -2; i < 3; i++) at(f, box(.8, 3, .3, '#f4f4f1'), i * 1.3, 1.5, 0); for (const y of [1, 2.2]) at(f, box(6.6, .4, .3, '#f4f4f1'), 0, y, -.2); at(g, f, 16.5, 0, 24); g.fence = f;
  sh(g); g.set = t => cars.forEach((c, i) => { const d = i % 2 ? -1 : 1, u = (t * [.09, .12, .1, .08][i] + i * .27) % 1; c.position.set(lerp(-50, 50, u) * d, .4, i < 2 ? 14 + d * 2.1 : -14 + d * 1.8); c.rotation.y = d > 0 ? 0 : PI; }); return g;
}
const lerp = (a, b, u) => a + (b - a) * u;
// ---- Christmas Server World
export function makeXmas() {
  const g = new THREE.Group(); at(g, makeIsland(104, 76, '#eef4fa', '#b8c8d8', '#e4231b'), 0, 0, 0);
  [[-40, -26, '#a0522d'], [-23, -30, '#c91a09'], [24, -30, '#2f7a4a'], [41, -26, '#a0522d']].forEach(([x, z, c]) => { const h = makeHouse('#d8b088', c); h.scale.setScalar(1.3); at(g, h, x, 0, z); at(g, brick(12, 11, '#ffffff', { h: 1.1 }), x, 8.6, z); at(g, brick(6, 10, '#ffffff', { h: .9 }), x, 12.2, z); });
  const T = new THREE.Group(), bulbs = []; at(T, cyl(1.8, 5, '#6b4a2a'), 0, 2.5, 0); [[12, 9], [10, 8], [7.6, 7], [5, 6]].forEach(([r, h], i) => { const y = 5 + i * 5.4; at(T, cone(r, h, i % 2 ? '#1f7a3a' : '#2a8a44', null, 12), 0, y + h / 2, 0); at(T, cone(r * .5, h * .5, '#ffffff', null, 12), 0, y + h * .76, 0); for (let k = 0; k < 12 - i * 2; k++) { const a = k / (12 - i * 2) * PI * 2 + i; const b = at(T, ball(.75, null, glow(['#ff4f4f', '#f2cd37', '#3ac4e8', '#ff9ad0'][k % 4], .8)), Math.cos(a) * r * .9, y + .9, Math.sin(a) * r * .9); bulbs.push(b); } }); const st = new THREE.Group(); for (let k = 0; k < 5; k++) { const p = cone(.9, 3.4, null, glow('#ffd23a', 1.1), 4), q = new THREE.Group(); p.position.y = 1.4; q.rotation.z = k / 5 * PI * 2; q.add(p); st.add(q); } at(T, st, 0, 29, 0); at(g, T, 0, 0, -22);
  for (let i = 0; i < 15; i++) { const a = i / 15 * PI * 2; at(g, makeGift(...[['#e4231b', '#f2cd37'], ['#2fbf4a', '#e4231b'], ['#1d6fd6', '#f4f4f1'], ['#f4f4f1', '#e4231b'], ['#a83fd0', '#f2cd37']][i % 5], .9 + H(i) * .7), Math.cos(a) * (10 + H(i) * 5), .3, -19 + Math.sin(a) * 9, H(i + 4)); }
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const c = new THREE.Group(); for (let y = 0; y < 8; y++) at(c, cyl(.6, 1.05, y % 2 ? '#e4231b' : '#ffffff'), 0, .5 + y, 0); const h = new THREE.Mesh(new THREE.TorusGeometry(1.4, .58, 10, 18, PI), plastic('#e4231b')); at(c, h, -s * 1.4, 8.3, 0); at(g, c, s * (18 + k * 13), 0, 2 - k * 3); }
  const sm = new THREE.Group(); [[2.8, 2.5], [2.1, 6.4], [1.6, 9.4]].forEach(([r, y]) => at(sm, ball(r, '#ffffff'), 0, y, 0)); at(sm, cone(.3, 1.6, '#e4731b'), 0, 9.4, 2.1).rotation.x = PI / 2; for (const s of [-1, 1]) at(sm, ball(.24, '#1b1b22'), s * .6, 9.9, 1.4); at(sm, cyl(1.9, .3, '#1b1b22'), 0, 10.8, 0); at(sm, cyl(1.2, 2, '#1b1b22'), 0, 11.8, 0); at(g, sm, 34, 0, 10, -.4);
  sh(g); g.set = t => { bulbs.forEach((b, i) => b.scale.setScalar(1 + .18 * Math.sin(t * 5 + i * 1.7))); st.rotation.y = t; }; return g;
}
export function makeSantaHat() { const g = new THREE.Group(); at(g, cyl(1.28, .6, '#ffffff'), 0, 0, 0); const c = cone(1.15, 2.6, '#e4231b'); at(g, c, .2, 1.4, 0); c.rotation.z = -.2; at(g, ball(.45, '#ffffff'), .65, 2.75, 0); return sh(g); }
// ---- the pets' defenses: a wall with cannons and a big sign
export function makePetDefense() {
  const g = new THREE.Group(); for (const s of [-1, 1]) { for (let k = 0; k < 5; k++) { at(g, brick(4, 12, k % 2 ? '#c8a0e8' : '#ffb0d0', { h: 7 }), s * 49, 0, -36 + k * 12); if (k % 2 === 0) at(g, brick(4, 4, '#f2cd37', { h: 2 }), s * 49, 7, -36 + k * 12); } }
  const cs = [[-40, 6, .45], [40, -14, -.45], [-41, -16, .45], [41, 24, -.4]].map(([x, z, r], i) => at(g, makeTurret(['#ff4f8b', '#f2cd37', '#3ac4e8', '#2fbf4a'][i], i > 1), x, 0, z, r)); cs.forEach(c => c.scale.setScalar(1.15));
  for (const x of [-20, 20]) { const t = makeSmallTower('#ffe0ec', '#ff7a98', 19); at(g, t, x, 0, -38).scale.setScalar(1.15); } const s = signpost(12, 4.6, ['NO IRON MAN', 'ALLOWED!'], '#fff4d8', '#c91a09'); at(g, s, 19, 0, 6, -.3); s.scale.setScalar(1.05);
  sh(g); g.set = t => cs.forEach((c, i) => c.head.rotation.y = Math.sin(t * 1.4 + i * 2) * .6); return g;
}
// ---- Dangerous Server: grey, spiky, hot, and not cool at all
export function makeDanger() {
  const g = new THREE.Group(); at(g, makeIsland(104, 76, '#6a6258', '#3a342c', '#e4a01a'), 0, 0, 0); const L = flat('#ff6a10');
  [[-30, 6, 20, 9], [32, 4, 18, 12], [0, -12, 26, 7], [-26, -22, 14, 12], [30, -22, 16, 9]].forEach(([x, z, w, d]) => { at(g, box(w + 1.6, .5, d + 1.6, '#3a342c'), x, .4, z); at(g, box(w, .3, d, null, L), x, .6, z); });
  const V = (x, z, s) => { for (let k = 0; k < 7; k++) at(g, brick(Math.max(6, 24 - k * 3), Math.max(6, 20 - k * 2), k % 2 ? '#4a4038' : '#564a40', { h: 3 * s }), x, k * 3 * s, z); at(g, box(4, .6, 4, null, L), x, 21 * s + .2, z); at(g, box(2.4, 15 * s, .5, null, L), x + 1, 12 * s, z + 6.9).rotation.x = -.42; }; V(-32, -36, 1.15); V(6, -38, 1.5); V(38, -36, 1);
  for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, x = s * (10 + H(i) * 38), z = -28 + H(i + 5) * 52; if (Math.abs(x) < 17 && z > 2) continue; const h = 3 + H(i + 8) * 4; at(g, cone(1.1, h, '#b8b0a4', null, 6), x, h / 2 + .3, z); }
  const saws = [[-15, -2], [15, -3], [-40, 20], [42, 20]].map(([x, z], i) => { const s = new THREE.Group(), M = new THREE.MeshStandardMaterial({ color: '#c8d0d8', metalness: .7, roughness: .3 }); const d = cyl(3, .3, null, M); d.rotation.x = PI / 2; s.add(d); for (let k = 0; k < 14; k++) { const a = k / 14 * PI * 2, t = cone(.6, 1.5, null, M, 4); t.position.set(Math.cos(a) * 3.3, Math.sin(a) * 3.3, 0); t.rotation.z = a - PI / 2; s.add(t); } at(g, box(9, .6, 1.4, '#2a2622'), x, .3, z); s.userData = { x, i }; at(g, s, x, 2.6, z); return s; });
  for (const [x, z, r] of [[-20, 22, .3], [21, 21, -.3]]) at(g, signpost(9, 4, ['DANGER!'], '#f2cd37', '#1b1b22'), x, 0, z, r);
  sh(g); g.set = t => saws.forEach((s, i) => { s.rotation.z = -t * 9; s.position.x = s.userData.x + Math.sin(t * 1.8 + i) * 2.4; }); return g;
}
// ---- Obby Server World: a start pad, a maze with a house, parkour, a neo wall, and floating blocks forever
export const PARK = [[-17, 1.5, 6], [-23, 3, 2], [-29, 4.6, 6], [-35, 6.2, 1], [-41, 7.8, -4], [-45, 9.6, -11], [-41, 11.4, -18], [-46, 13.2, -25]];
export const NEO = [[17, 1, 8], [24, 2, 4], [31.6, 2.6, -4], [24, 3.6, -12], [33, 5.2, -18], [42, 7, -14]];
const RB = ['#e4231b', '#ff8a1a', '#f2cd37', '#2fbf4a', '#1d9fe0', '#5a4ae0', '#d04ad0'];
const MAZE = ['#########.#', '#...#.....#', '#.#.#.###.#', '#.#...#...#', '#.#####.#.#', '#.......#.#', '#####.#####'];
export function makeObby() {
  const g = new THREE.Group(), pad = (w, d, c, x, y, z, h = 2) => at(g, brick(w, d, c, { h }), x, y - h, z);
  pad(26, 14, '#f4f4f1', 0, 0, 10); for (let i = 0; i < 13; i++) for (const z of [3.6, 16.4]) at(g, box(2, .12, 1, i % 2 ? '#1b1b22' : '#2fbf4a'), -12 + i * 2, .45, z);
  // the maze
  const M = new THREE.Group(), S = 4.4; at(M, brick(50, 32, '#2a3a6a', { h: 2 }), 0, -2, 0); MAZE.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') at(M, box(S, 4.6, S, RB[(i + j) % 7]), (i - 5) * S, 2.3, (j - 3) * S); })); const h = makeHouse('#f4f4f1', '#e4231b'); at(M, h, 14, 0, -21.5); h.scale.setScalar(1.35); at(M, brick(16, 14, '#4f9a3a', { h: 2 }), 14, -2, -22); at(g, M, 0, 5, -27); pad(6, 6, '#f2cd37', 0, 2.2, -4); M.rotation.x = .12;
  PARK.forEach(([x, y, z], i) => { const c = RB[i % 7]; if (i % 3 === 1) { at(g, cyl(2.5, 2, c), x, y - 1, z); } else pad(i % 3 ? 4 : 5, i % 3 ? 6 : 5, c, x, y, z); }); at(g, makeFlag('#2fbf4a'), PARK[7][0] - 1, PARK[7][1], PARK[7][2] - 1);
  // neo: jump around a wall that is in the way
  NEO.forEach(([x, y, z], i) => pad(5, 5, RB[(i + 3) % 7], x, y, z)); at(g, box(3, 15, 9, '#3a4260'), 24, 5.5, -4); for (let y = 0; y < 5; y++) at(g, box(3.1, .5, 9.1, null, glow(RB[y], .7)), 24, y * 3 + .5, -4); const nl = label(6, 3, ['NEO'], '#ffffff', '#5a4ae0'); at(g, nl, 24, 11.4, .65);
  // checkpoints and killer bricks
  for (const [x, y, z] of [[-29, 4.6, 6], [31.6, 2.6, -4]]) at(g, box(1.4, .3, 1.4, null, glow('#3aff7a', 1)), x, y + .5, z);
  // it never ends
  const n = 420, far = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: .5 }), n), O = new THREE.Object3D(), C = new THREE.Color(); far.frustumCulled = false; for (let i = 0; i < n; i++) { const a = H(i) * PI * 2, r = 70 + H(i + 500) * 210, x = Math.cos(a) * r, z = Math.sin(a) * r - 10; O.position.set(x, -46 + H(i + 900) * 92, z > 50 ? -z : z); const s = 4 + H(i + 40) * 7; O.scale.set(s, 2, 4 + H(i + 41) * 5); O.updateMatrix(); far.setMatrixAt(i, O.matrix); far.setColorAt(i, C.set(RB[i % 7])); } g.add(far);
  return sh(g);
}
// a piece of the Obby Server World that docks at the hub, and its rainbow bridge
export function makeObbyDock() {
  const g = new THREE.Group(); at(g, brick(34, 30, '#2a3a6a', { h: 2 }), 0, -2, 0); for (let i = 0; i < 12; i++) at(g, box(4, 4, 4, RB[i % 7]), i < 6 ? -8 + i * 4 : 12 - (i - 6) * 8, 2, i < 6 ? -11 : -2 - (i % 2) * 5); const h = makeHouse('#f4f4f1', '#e4231b'); at(g, h, 6, 0, -2); [[-10, 6, 5, 0], [-4, 10, 0, 1], [2, 14, -5, 2], [8, 18, -9, 3], [14, 22, -12, 4]].forEach(([x, y, z, i]) => at(g, brick(5, 5, RB[i], { h: 1.6 }), x, y, z)); at(g, makeFlag('#2fbf4a'), 14, 23.6, -12); return sh(g);
}
export const makeBridge = () => { const g = new THREE.Group(), P = [...Array(7)].map((_, i) => at(g, brick(3, 12, RB[i], { h: 1 }), 1.5 + i * 3, -1, 0)); sh(g); g.parts = P; return g; };
// ---- a room that is one giant hot tub
export function makeTubRoom() {
  const g = new THREE.Group(), W = 76, D = 44, wt = new THREE.MeshPhysicalMaterial({ color: '#3ac8e0', emissive: '#12708a', emissiveIntensity: .35, roughness: .08, clearcoat: 1, transparent: true, opacity: .88 });
  at(g, box(W, 1, D, '#cfe8f0'), 0, -4, 0); const water = at(g, box(W - 2, .4, D - 2, null, wt), 0, 0, 0); at(g, box(W, 4.6, 2, '#d8d2c4'), 0, -1.6, D / 2); at(g, box(W + 1, .7, 2.8, '#f4f4f1'), 0, .9, D / 2);
  for (let i = 0; i < 19; i++) for (let y = 0; y < 6; y++) at(g, box(3.9, 3.9, 1, (i + y) % 2 ? '#ffd8a8' : '#ffc890'), -36 + i * 4, y * 4 - 1, -D / 2); for (const s of [-1, 1]) at(g, box(1.4, 24, D, '#f0b878'), s * (W / 2), 9, 0);
  at(g, label(38, 7, ['ONE GIANT HOT TUB ROOM'], '#e4231b', '#ffffff'), 0, 15.5, -D / 2 + .7); for (const x of [-26, 26]) { at(g, box(9, 7, .6, '#8a5a33'), x, 13, -D / 2 + .6); at(g, box(8, 6, .7, null, glow('#ffe0a0', .5)), x, 13, -D / 2 + .65); }
  // rubber rings, ducks and a slide
  const fl = [['#ff4f8b', -24, 5], ['#f2cd37', 25, 8], ['#2fbf4a', 13, -10]].map(([c, x, z]) => { const r = new THREE.Mesh(new THREE.TorusGeometry(2.6, .9, 12, 30), plastic(c)); r.rotation.x = PI / 2; const o = new THREE.Group(); o.add(r); return at(g, o, x, .5, z); }); [[-12, 12], [6, 14], [30, -4], [-30, -8]].forEach(([x, z], i) => { const d = new THREE.Group(); at(d, ball(1.3, '#f2cd37'), 0, .8, 0).scale.set(1, .8, 1.25); at(d, ball(.85, '#f2cd37'), 0, 2.2, .7); at(d, cone(.35, .8, '#ff7a1a'), 0, 2.1, 1.7).rotation.x = PI / 2; for (const s of [-1, 1]) at(d, ball(.14, '#1b1b22'), s * .4, 2.5, 1.35); at(g, d, x, .2, z, i * 1.3); fl.push(d); });
  sh(g); const bub = [...Array(60)].map((_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .2, depthWrite: false })); m.userData.fx = 1; g.add(m); return m; });
  g.set = t => { fl.forEach((f, i) => { f.position.y = .4 + Math.sin(t * 1.8 + i * 1.9) * .25; f.rotation.y = i + t * .25; }); bub.forEach((m, i) => { const small = i < 34, u = (t * (small ? .8 : .28) + H(i)) % 1; m.position.set(-34 + H(i + 2) * 68 + Math.sin(t + i) * .4, small ? .2 + u * .5 : .5 + u * 9, -18 + H(i + 9) * 36); m.scale.setScalar(small ? .2 + u * .45 : .5 + u * 1.6); m.material.opacity = (small ? .6 : .13) * Math.sin(u * PI); }); }; return g;
}
// ---- the giant tower: ten open-front floors with everything inside
export const TFH = 11;
export function makeGiantTower() {
  const g = new THREE.Group(), W = 24, D = 16, cols = ['#1d6fd6', '#f2cd37', '#3ac4e8', '#e4231b', '#6b3fa0', '#2fbf4a', '#ff8a1a', '#d04ad0', '#1f9fb8', '#c91a09'], floors = [];
  const F = [f => { at(f, box(6, 7, .4, '#6b4a2a'), 0, 3.5, -D / 2 + 1.4); const t = makeTopHat(); t.scale.setScalar(2); at(f, t, -7, 0, 0); at(f, makeTopHat(), 7, 0, 2).scale.setScalar(2); at(f, label(12, 2.6, ['WELCOME MAYORS!'], '#fff4d8', '#c91a09'), 0, 8.4, -D / 2 + 1.3); },
    f => { at(f, makeFoodTable(), 3, 0, 1).scale.setScalar(.95); const c = makeCake(); c.scale.setScalar(.32); at(f, c, 3, 3, 1); at(f, box(4, 7, 3, '#e8ecef'), -8.5, 3.5, -4); at(f, box(.3, 2, .3, '#55606a'), -7, 4.6, -2.4); },
    f => { const t = makeHotTub(); t.root.scale.setScalar(.95); at(f, t.root, 0, 0, 0); },
    f => { ['#e4231b', '#2fbf4a', '#1d6fd6', '#a83fd0'].forEach((c, i) => { const m = new THREE.Group(); at(m, box(3.4, 7, 3, c), 0, 3.5, 0); at(m, box(2.6, 2.2, .1, null, glow(['#7dff7a', '#ffd23a', '#ff7ad8', '#5fe0ff'][i], 1)), 0, 5, 1.56); at(m, box(3.2, .5, 1.4, '#1b1b22'), 0, 3, 1.9); at(m, ball(.3, '#ffd23a'), -.6, 3.6, 2); at(f, m, -8 + i * 5.3, 0, -3); }); },
    f => { at(f, box(15, 8, .4, '#1b1b22'), 0, 5.4, -D / 2 + 1.5); at(f, box(14, 7, .1, null, new THREE.MeshBasicMaterial({ map: ctex(560, 280, (x, w, h) => { x.fillStyle = '#ffdf7a'; x.fillRect(0, 0, w, h); x.fillStyle = '#e4231b'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 110px Fredoka'; x.fillText('MOVIE!', w / 2, h / 2); }) })), 0, 5.4, -D / 2 + 1.8); const s = makeSofa(); s.scale.setScalar(.5); s.rotation.y = PI; at(f, s, 0, 0, 2); },
    f => ['#1d6fd6', '#a0522d', '#3ac4e8'].forEach((c, i) => at(f, makePetBed(c, 5, 8), -7.2 + i * 7.2, 0, -1)),
    f => { [[-9, -3, 4], [-4.5, -5, 3], [9, -4, 4]].forEach(([x, z, h]) => at(f, makeTree(h, '#2fbf4a'), x, 0, z).scale.setScalar(.9)); const sl = box(3, .4, 11, '#ff9ad0'); at(f, sl, 3, 3.4, 0); sl.rotation.x = .6; at(f, box(4, 6.6, .6, '#f2cd37'), 3, 3.3, -5); },
    f => [-8, -4, 0, 4, 8].forEach((x, i) => { at(f, box(2.6, i % 2 ? 1.4 : 2.8, 2.6, '#f4f4f1'), x, i % 2 ? .7 : 1.4, -1); at(f, makeTrophy(), x, i % 2 ? 1.4 : 2.8, -1).scale.setScalar(1.1); }),
    f => { const c = makeHoverCar('#2a6cff'); at(f, c, -2, 2.6, 0); at(f, box(3, 5, 2, '#e4231b'), 9, 2.5, -4); },
    f => { const t = new THREE.Group(); const b = cyl(1.2, 8, '#f4f4f1'); t.add(b); t.rotation.set(.9, 0, 0); at(t, cyl(1.4, .6, '#d9a31a'), 0, 4, 0); at(f, t, 0, 5.4, 1); for (const a of [-.4, .4]) { const l = box(.4, 5.4, .4, '#6b4a2a'); at(f, l, a * 5, 2.5, 0); l.rotation.z = -a * .7; } at(f, ball(2, '#1d6fd6'), -8, 3, -2); at(f, box(1, 1.4, 1, '#8a5a33'), -8, .7, -2); }];
  F.forEach((fill, i) => { const f = new THREE.Group(), c = cols[i]; at(f, box(W, .9, D, '#f4f4f1'), 0, -.45, 0); at(f, box(W, TFH - .9, 1, c), 0, (TFH - .9) / 2, -D / 2 + .5); for (const s of [-1, 1]) { at(f, brick(1, D, c, { h: TFH - .9, tile: true }), s * (W / 2 - .5), 0, 0); at(f, box(.2, 3.4, 6, null, glow('#ffe9a0', .6)), s * (W / 2 + .02), 5.4, 0); } at(f, box(W + .6, .5, .6, '#d9a31a'), 0, -.2, D / 2); at(f, box(7, .3, 3, null, glow('#fff2d0', .9)), 0, TFH - 1.1, 0); fill(f); sh(f); f.userData.y = .9 + i * TFH; f.position.y = f.userData.y; g.add(f); floors.push(f); });
  const roof = new THREE.Group(); at(roof, brick(26, 18, '#d8d2c4', { h: 1.2 }), 0, -.5, 0); for (const [x, s] of [[-8.6, 2.4], [0, 3.4], [8.6, 2.4]]) { const t = makeTopHat(); t.scale.setScalar(s); at(roof, t, x, .7, 0); } const fl = makeFlag('#f2cd37'); at(roof, fl, 12, .7, -6); sh(roof); roof.userData.y = .9 + 10 * TFH; roof.position.y = roof.userData.y; g.add(roof); floors.push(roof); return { root: g, floors, H: 11 * TFH };
}
// ---- the teleportation machine
export function makeTeleporter() {
  const g = new THREE.Group(), R = 6; at(g, cyl(8, 1, '#3a4260', null, 44), 0, .5, 0); at(g, cyl(6.8, .5, '#c8d0dc', null, 44), 0, 1.2, 0); const pad = at(g, cyl(5.4, .16, null, glow('#5ae8ff', .8), 40), 0, 1.5, 0);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(R, .8, 14, 48), plastic('#c8d0dc')); at(g, ring, 0, 8.4, -2); const lamps = [...Array(8)].map((_, i) => { const a = i / 8 * PI * 2 + PI / 8; return at(g, ball(.72, null, glow(RB[i % 7], 1.2)), Math.cos(a) * R, 8.4 + Math.sin(a) * R, -1.2); });
  const disk = new THREE.Mesh(new THREE.CircleGeometry(R - .6, 44), new THREE.MeshBasicMaterial({ map: spiralTex, color: '#7ae8ff', transparent: true, depthWrite: false, side: THREE.DoubleSide })); disk.userData.fx = 1; at(g, disk, 0, 8.4, -2);
  for (const s of [-1, 1]) { at(g, brick(2, 4, '#55606a', { h: 6 }), s * 6.6, 1, -2); const c = cyl(.25, 4, '#f2cd37'); at(g, c, s * 7.6, 3, 1); }
  const con = new THREE.Group(); at(con, box(6, 3.4, 2, '#3a4260'), 0, 1.7, 0); const top = at(con, box(6.4, .5, 2.8, '#c8d0dc'), 0, 3.6, .1); top.rotation.x = .35; const btn = [...Array(7)].map((_, i) => { const b = cyl(.34, .4, null, glow(RB[i], .8), 14); at(con, b, -2.4 + i * .8, 4, .2 + (i % 2) * .5); return b; }); at(g, con, 9.4, 0, 6, .3);
  at(g, sh(label(13, 2.4, ['TELEPORTATION MACHINE'], '#1b1b22', '#5fe0ff')), 0, 16.6, -1.6); sh(g);
  g.set = (t, on) => { disk.rotation.z = -t * 3; disk.visible = on > .02; disk.scale.setScalar(Math.max(.01, on)); lamps.forEach((l, i) => l.scale.setScalar(1 + .3 * on * Math.max(0, Math.sin(t * 6 - i * .8)))); pad.scale.set(1, 1, 1); btn.forEach((b, i) => b.position.y = 4 - .12 * Math.max(0, Math.sin(t * 3 + i * 2))); }; return g;
}
