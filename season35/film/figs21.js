// Season 21 (The Great Server Tour) places and props: the Miner, Pet, Cool and Normal servers, the snowy night,
// neon glasses, scarves, a pickaxe, a campfire, prizes and a flying car.
import * as THREE from 'three';
import { BRICK, PLATE, brick, plate, plastic } from './bricks.js';
import { glow } from './figs.js';
import { makeIsland } from './figs7.js';
import { makeDiamond } from './figs9.js';
import { makeTree } from './figs12.js';
import { makeFlag } from './figs14m.js';
import { makeHouse } from './figs17c.js';
import { makeTrophy } from './figs18.js';
const PI = Math.PI, H = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const sh = g => { g.traverse(m => { if (m.isMesh && !m.userData.fx) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c));
const cyl = (r, h, c, mat, n = 24) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, n), mat || plastic(c));
const at = (par, m, x, y, z, ry = 0) => { m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const B = (g, w, d, c, x, y, z, hh, o = {}) => at(g, brick(w, d, c, { h: hh, ...o }), x, y, z);

// ---- places (floor top at y 0, 104 x 76)
export function makeMine() {
  const g = new THREE.Group(); at(g, makeIsland(104, 76, '#a08a6c', '#4a3a2a', '#e4731b'), 0, 0, 0);
  // the mountain, with a cave
  const C = ['#7a7f86', '#6a6f76', '#8a8f96'];
  for (const [w, d, x, z, h] of [[20, 14, -30, -28, 14], [16, 14, -13, -29, 20], [10, 14, 12, -29, 20], [22, 14, 28, -28, 15], [14, 14, 0, -30, 26], [12, 10, 42, -27, 8]]) for (let y = 0, k = 0; y < h; y += BRICK * 2, k++) { if (x === 0 && y < 9) continue; const s = Math.max(4, w - Math.floor(k / 2) * 2); B(g, s, Math.max(4, d - Math.floor(k / 3) * 2), C[(k + Math.abs(x)) % 3], x, y, z, BRICK * 2); }
  at(g, box(9, 10, 1, '#120e0a'), 0, 5, -26); for (const sx of [-1, 1]) at(g, box(1.2, 10, 1.4, '#6b4a2a'), sx * 4.8, 5, -22.4); at(g, box(11.4, 1.3, 1.6, '#6b4a2a'), 0, 10.4, -22.4);
  // rails and carts
  for (let z = -22; z < 34; z += 2.4) at(g, box(5, .25, .8, '#5a3a22'), 0, .15, z); for (const sx of [-1, 1]) at(g, box(.35, .35, 57, '#b8bec4'), sx * 1.6, .45, 6);
  const carts = [0, 1].map(i => { const c = new THREE.Group(); at(c, box(3.8, 2.2, 5, '#55595c'), 0, 2, 0); at(c, box(3.2, .3, 4.4, '#26292c'), 0, 3.1, 0); for (const sx of [-1, 1]) for (const z of [-1.5, 1.5]) { const w = cyl(.7, .3, '#26292c'); w.rotation.z = PI / 2; at(c, w, sx * 1.7, .9, z).rotation.z = PI / 2; } for (let k = 0; k < 7; k++) at(c, makeDiamond(1.3), (H(k + i * 9) - .5) * 2.4, 3.6 + H(k) * .5, (H(k + 4) - .5) * 3.4, k); g.add(c); return c; });
  for (let i = 0; i < 16; i++) { const x = (i % 2 ? 1 : -1) * (9 + H(i) * 34), z = -20 + H(i + 8) * 3; at(g, makeDiamond(1.4 + H(i + 3)), x, 1 + H(i + 30) * 9, z, i); }
  for (const [x, z] of [[-10, -17], [11, -17], [-34, 8], [38, 6]]) { at(g, box(.5, 8, .5, '#5a3a22'), x, 4, z); at(g, box(1.2, 1.5, 1.2, null, glow('#ffb84a', 1.5)), x, 8.4, z); }
  for (const [x, z, s] of [[-42, 14, 3], [44, 20, 3.4], [-38, 24, 2.4], [40, -10, 3]]) { B(g, 4, 3, '#7a7f86', x, 0, z, s); B(g, 2, 2, '#8a8f96', x + .5, s, z, 1.2); }
  return Object.assign(sh(g), { carts });
}
export function makePetLand() {
  const g = new THREE.Group(); at(g, makeIsland(104, 76, '#8fd48a', '#5a7a5a', '#ff9ab0'), 0, 0, 0);
  const hs = [['#ffd0dc', '#ff7a98'], ['#cfe8ff', '#3a8af0'], ['#fff0c0', '#f2a53a'], ['#e0d0ff', '#8a5ae0'], ['#d4f5d0', '#2fbf4a']];
  hs.forEach(([a, b], i) => { const h = new THREE.Group(); B(h, 8, 7, a, 0, 0, 0, 5.4); for (let k = 0; k < 4; k++) B(h, 9 - k * 2.2, 8, b, 0, 5.4 + k * 1.05, 0, 1.05); at(h, box(3.6, 3.6, .3, '#3a2a22'), 0, 1.8, 3.5); const c = cyl(1.8, .3, '#3a2a22'); c.rotation.x = PI / 2; h.add(c); c.position.set(0, 3.5, 3.5); const bone = new THREE.Group(); at(bone, box(2.2, .5, .3, '#fffaf0'), 0, 0, 0); for (const sx of [-1, 1]) for (const sy of [-1, 1]) at(bone, new THREE.Mesh(new THREE.SphereGeometry(.38, 12, 10), plastic('#fffaf0')), sx * 1.15, sy * .28, 0); at(h, bone, 0, 7.2, 4.15); at(g, h, -30 + i * 15, 0, -27 + Math.abs(i - 2) * 2, (2 - i) * .12); });
  // a paddling pool, a slide, balls, bowls
  const pool = new THREE.Group(); const rim = new THREE.Mesh(new THREE.TorusGeometry(6, .9, 12, 40), plastic('#ff9ab0')); rim.rotation.x = PI / 2; at(pool, rim, 0, .8, 0).rotation.x = PI / 2; at(pool, cyl(5.8, .8, null, new THREE.MeshPhysicalMaterial({ color: '#5ad0ff', roughness: .1, clearcoat: 1 })), 0, .5, 0); at(g, pool, 30, 0, -4);
  const sl = new THREE.Group(); for (const sx of [-1, 1]) at(sl, box(.5, 8, .5, '#f2cd37'), sx * 1.6, 4, -4); at(sl, box(4, .5, 3, '#e4231b'), 0, 8, -4); const ram = box(3.4, .4, 11, '#3ac4e8'); at(sl, ram, 0, 4.2, 2.2); ram.rotation.x = .72; for (let k = 0; k < 6; k++) at(sl, box(3, .3, .4, '#f2cd37'), 0, 1 + k * 1.2, -5.4); at(g, sl, -36, 0, 0, .5);
  [[-22, 14, 1.4, '#e4231b'], [20, 16, 1.8, '#1d6fd6'], [38, 18, 1.3, '#f2cd37'], [-40, 22, 1.7, '#a83fd0']].forEach(([x, z, r, c]) => at(g, new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), new THREE.MeshPhysicalMaterial({ color: c, roughness: .3, clearcoat: .6 })), x, r, z));
  [[8, -12, '#e4231b'], [12, -12, '#1d6fd6'], [16, -12, '#f2cd37']].forEach(([x, z, c]) => { at(g, new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, .9, 20), plastic(c)), x, .45, z); at(g, cyl(.9, .2, '#8a5a33'), x, .95, z); });
  [[-46, -26, 8, '#ff9ad0'], [46, -26, 9, '#ff9ad0'], [47, 10, 7, '#8ae08a'], [-47, 8, 7, '#ffd08a']].forEach(([x, z, h, c]) => at(g, makeTree(h, c), x, 0, z).scale.setScalar(1.25));
  return sh(g);
}
export function makeCoolLand() {
  const g = new THREE.Group(); at(g, makeIsland(104, 76, '#262c3e', '#12151f', '#3ae0ff'), 0, 0, 0);
  const cy = glow('#2ad4ff', 1.5), pk = glow('#ff4ad8', 1.4), gr = glow('#5aff9a', 1.3), P3 = [cy, pk, gr];
  for (let k = -3; k <= 3; k++) { at(g, box(.35, .12, 74, null, k % 2 ? pk : cy), k * 14, .42, 0); } for (const z of [-24, -8, 24]) at(g, box(102, .12, .35, null, cy), 0, .42, z);
  const tow = (x, z, w, h, m, k) => { const t = new THREE.Group(); B(t, w, w, ['#1b2030', '#2a3148', '#323a56'][k % 3], 0, 0, 0, h, { tile: true }); for (let y = 2; y < h - 1; y += 2.4) for (const sx of [-1, 1]) at(t, box(w * .32, 1.1, .1, null, P3[(k + Math.floor(y)) % 3]), sx * w * .23, y, w / 2 + .05); at(t, box(w + .5, .4, w + .5, null, m), 0, h + .2, 0); const s = cyl(.2, 5, '#c8d0dc'); at(t, s, 0, h + 2.6, 0); at(t, new THREE.Mesh(new THREE.SphereGeometry(.5, 12, 10), m), 0, h + 5.2, 0); at(g, t, x, 0, z); };
  [[-40, -26, 10, 22], [-26, -30, 8, 15], [-12, -29, 10, 27], [4, -31, 8, 18], [18, -28, 10, 24], [32, -30, 8, 14], [43, -25, 9, 29]].forEach(([x, z, w, h], i) => tow(x, z, w, h, P3[i % 3], i));
  // the pillar somebody hides behind, a hologram table, glasses shop
  at(g, cyl(2.2, 11, '#3a4260', null, 28), 22, 5.5, -7); for (const y of [2, 5.5, 9]) { const r = new THREE.Mesh(new THREE.TorusGeometry(2.3, .16, 8, 36), pk); r.rotation.x = PI / 2; r.position.set(22, y, -7); g.add(r); } at(g, cyl(2.8, .8, '#1b2030'), 22, 11.2, -7);
  const holo = new THREE.Group(); at(g, cyl(3.2, 1.4, '#1b2030'), -26, .7, 9); at(g, cyl(2.8, .15, null, cy), -26, 1.5, 9); const globe = new THREE.Mesh(new THREE.IcosahedronGeometry(2.6, 2), new THREE.MeshBasicMaterial({ color: '#5ae8ff', wireframe: true, transparent: true, opacity: .8 })); globe.userData.fx = 1; holo.add(globe); at(g, holo, -26, 6, 9);
  return Object.assign(sh(g), { holo });
}
export function makeNormalLand() {
  const g = new THREE.Group(); at(g, makeIsland(104, 76, '#6aa84f', '#5a4a3a', '#d8d2c4'), 0, 0, 0);
  for (let i = 0; i < 4; i++) { at(g, makeHouse('#efe6d2', '#a0522d'), -27 + i * 18, 0, -18).scale.setScalar(1.25); at(g, box(3, .16, 14, '#cfc8b8'), -27 + i * 18, .44, -6.5); at(g, box(.35, 2.6, .35, '#6b4a2a'), -22.6 + i * 18, 1.3, -1); at(g, box(1.6, 1.1, 1, '#1d6fd6'), -22.6 + i * 18, 2.9, -1); }
  at(g, box(100, .16, 6, '#9aa0a6'), 0, .44, 2.6); for (let x = -46; x < 48; x += 7) at(g, box(3, .05, .4, '#f4f4f1'), x, .55, 2.6);
  [[-46, -24, 8], [46, -24, 8], [-44, 18, 7], [45, 20, 7]].forEach(([x, z, h]) => at(g, makeTree(h, '#3a8a3a'), x, 0, z).scale.setScalar(1.25));
  for (const x of [-18, 18]) { at(g, box(.5, 9, .5, '#3a3e43'), x, 4.5, -2.4); at(g, box(1.4, 1.2, 1.4, null, glow('#fff0c0', .9)), x, 9.4, -2.4); }
  const be = new THREE.Group(); at(be, box(7, .5, 2, '#8a5a33'), 0, 2, 0); at(be, box(7, 2, .4, '#8a5a33'), 0, 3.6, -1); for (const sx of [-1, 1]) at(be, box(.5, 2, 1.8, '#3a3e43'), sx * 2.8, 1, 0); at(g, be, 28, 0, 14, -.4);
  return sh(g);
}
export const NORMAL = [
  { skin: '#eac09b', shirt: '#9aa0a6', shirt2: '#9aa0a6', pants: '#3a5a8a', hair: '#5a3a22', eyes: 'dots', shoes: '#3a2a1a' },
  { skin: '#d9b08c', shirt: '#b8a888', shirt2: '#b8a888', pants: '#55595c', hair: '#3a2a1a', eyes: 'dots', shoes: '#3a2a1a' },
  { skin: '#8d5a3a', shirt: '#8aa0b8', shirt2: '#8aa0b8', pants: '#4a4a4a', hair: '#1d1a19', eyes: 'dots', shoes: '#3a2a1a' },
  { skin: '#eac09b', shirt: '#a8b89a', shirt2: '#a8b89a', pants: '#6b5a4a', hair: '#8a5a33', eyes: 'dots', shoes: '#3a2a1a' },
];
export const COOL = [
  { skin: '#eac09b', shirt: '#1b1b28', shirt2: '#1b1b28', sleeves: '#2ad4ff', pants: '#1b1b28', hair: '#2ad4ff', eyes: 'dots', shoes: '#f4f4f1', belt: '#2ad4ff', chest: '#2ad4ff' },
  { skin: '#c68c5c', shirt: '#f4f4f1', shirt2: '#f4f4f1', sleeves: '#ff4ad8', pants: '#2a2d41', hair: '#ff4ad8', eyes: 'dots', shoes: '#ff4ad8', belt: '#ff4ad8', chest: '#ff4ad8' },
  { skin: '#8d5a3a', shirt: '#2a2d41', shirt2: '#5aff9a', sleeves: '#5aff9a', pants: '#1b1b28', hair: '#f4f4f1', eyes: 'dots', shoes: '#5aff9a', belt: '#5aff9a' },
  { skin: '#d9b08c', shirt: '#6b3fa0', shirt2: '#2a2d41', sleeves: '#6b3fa0', pants: '#1b1b28', hair: '#ffd23a', eyes: 'dots', shoes: '#ffd23a', belt: '#ffd23a', chest: '#ffd23a' },
  { skin: '#eac09b', shirt: '#c8d0dc', shirt2: '#c8d0dc', sleeves: '#3a4260', pants: '#3a4260', hair: '#1d1a19', eyes: 'dots', shoes: '#2ad4ff', belt: '#ff4ad8' },
];
// neon glasses: w wide, sits on the front of a head
export function makeVisor(col = '#2ad4ff', w = 2.2, dz = 1.12) {
  const g = new THREE.Group(), F = plastic('#101014'), L = glow(col, .9);
  for (const sx of [-1, 1]) { at(g, box(w * .46, .74, .14, null, F), sx * w * .25, 0, dz); at(g, box(w * .38, .52, .08, null, L), sx * w * .25, 0, dz + .08); at(g, box(.1, .16, dz + .5, null, F), sx * w * .5, .18, dz / 2 - .2); } at(g, box(w, .14, .16, null, F), 0, .3, dz); return sh(g);
}
export function makeScarf(col, rx = 1.18, rz = .85) {
  const g = new THREE.Group(), M = new THREE.MeshPhysicalMaterial({ color: col, roughness: .95, sheen: 1, sheenColor: new THREE.Color('#ffffff') });
  const t = new THREE.Mesh(new THREE.TorusGeometry(1, .34, 12, 32), M); t.rotation.x = PI / 2; t.scale.set(rx, rz, 1); g.add(t); const e = at(g, box(.62, 1.9, .24, null, M), rx * .45, -.95, rz + .12); e.rotation.z = -.1; at(g, box(.64, .25, .26, '#fff4e0'), rx * .5 - .08, -1.6, rz + .12).rotation.z = -.1; return sh(g);
}
export function makePick() { const g = new THREE.Group(); at(g, box(.3, 4, .3, '#8a5a33'), 0, -1.2, 0); for (const s of [-1, 1]) { const h = box(.42, .42, 1.7, '#8fd4e0'); at(g, h, 0, -3.1, s * .8); h.rotation.x = s * .3; } return sh(g); }
export function makeCampfire() {
  const g = new THREE.Group(); for (let i = 0; i < 6; i++) { const l = cyl(.6, 6, i % 2 ? '#6b4a2a' : '#8a5a33', null, 14); l.rotation.set(PI / 2 - .25, 0, 0); const h = new THREE.Group(); h.add(l); l.position.y = 1; h.rotation.y = i / 6 * PI; g.add(h); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; at(g, brick(2, 2, i % 2 ? '#8a8f96' : '#6a6f76', { h: BRICK }), Math.cos(a) * 5, 0, Math.sin(a) * 5, a); }
  const fl = [['#ff5a1a', 2.6, 7, 0], ['#ff8a1a', 2.0, 6, .5], ['#ffd23a', 1.3, 4.4, 1]].map(([c, r, h, z]) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), new THREE.MeshBasicMaterial({ color: c })); m.userData = { fx: 1, h }; at(g, m, 0, 1.4 + h / 2, z); return m; });
  const side = [...Array(7)].map((_, i) => { const m = new THREE.Mesh(new THREE.ConeGeometry(.8, 3, 6), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ff7a10' : '#ffb020' })); m.userData = { fx: 1, a: i / 7 * PI * 2 }; g.add(m); return m; });
  sh(g); g.set = (t, on) => { fl.forEach((m, i) => { const k = on * (1 + .12 * Math.sin(t * (9 + i * 3) + i)); m.visible = on > .01; m.scale.set(on, k, on); m.position.y = 1.2 + m.userData.h / 2 * k; m.rotation.y = t * (1 + i); }); side.forEach((m, i) => { const k = on * (.8 + .4 * Math.sin(t * 11 + i * 2)); m.visible = on > .01; m.scale.set(on, Math.max(.01, k), on); m.position.set(Math.cos(m.userData.a) * 2, 1.2 + 1.5 * k, Math.sin(m.userData.a) * 2); }); }; return g;
}
export function makeGift(c1, c2, s = 1) { const g = new THREE.Group(); at(g, box(2.6 * s, 2.2 * s, 2.6 * s, c1), 0, 1.1 * s, 0); at(g, box(2.64 * s, 2.24 * s, .5 * s, c2), 0, 1.1 * s, 0); at(g, box(.5 * s, 2.24 * s, 2.64 * s, c2), 0, 1.1 * s, 0); for (const k of [-1, 1]) { const b = new THREE.Mesh(new THREE.TorusGeometry(.45 * s, .16 * s, 8, 16), plastic(c2)); at(g, b, k * .45 * s, 2.6 * s, 0); } return sh(g); }
// the prize pile: list of { m, x, y, z } around (0, 0)
export function makePrizes() {
  const C = [['#e4231b', '#f2cd37'], ['#1d6fd6', '#f4f4f1'], ['#2fbf4a', '#f2cd37'], ['#a83fd0', '#ff9ab0'], ['#ff7a1a', '#f4f4f1'], ['#3ac4e8', '#6b3fa0']], L = [];
  const pos = [[-5, 0, -1], [-1.8, 0, -2], [1.6, 0, -2], [4.8, 0, -1], [-3.4, 2.4, -1.6], [0, 2.4, -2.2], [3.2, 2.4, -1.6], [-1.6, 4.8, -2], [1.6, 4.8, -2]];
  pos.forEach(([x, y, z], i) => { const m = i === 5 ? makeTrophy() : makeGift(...C[i % 6]); if (i === 5) m.scale.setScalar(.95); L.push({ m, x, y, z }); });
  const top = makeTrophy(); top.scale.setScalar(1.3); L.push({ m: top, x: 0, y: 7.2, z: -2 }); for (const s of [-1, 1]) { const t = makeTrophy(); L.push({ m: t, x: s * 7.8, y: 0, z: .5 }); } return L;
}
export function makeHoverCar(c = '#ff4ad8') { const g = new THREE.Group(); at(g, box(9, 1.5, 4.4, c), 0, 0, 0); at(g, box(4.6, 1.4, 3.8, null, new THREE.MeshPhysicalMaterial({ color: '#9ae8ff', roughness: .08, clearcoat: 1 })), -.4, 1.4, 0); at(g, box(.3, .5, 3.6, null, glow('#fff8d0', 2)), 4.55, .1, 0); at(g, box(.3, .5, 3.6, null, glow('#ff3a3a', 1.6)), -4.55, .1, 0); for (const x of [-2.8, 2.8]) for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.TorusGeometry(.8, .25, 8, 20), glow('#2ad4ff', 1.6)); w.rotation.x = PI / 2; at(g, w, x, -1, s * 1.7).rotation.x = PI / 2; } return sh(g); }
export function makeSnow(scene, n = 260) {
  const m = new THREE.InstancedMesh(new THREE.SphereGeometry(.17, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' }), n); m.frustumCulled = false; scene.add(m); const M = new THREE.Matrix4();
  return { update(t, on, C, W = 120, D = 70, HH = 44) { m.visible = on; if (!on) return; for (let i = 0; i < n; i++) { const ph = (t * (.07 + H(i * 3.3) * .05) + H(i)) % 1; M.makeTranslation(C.x - W / 2 + H(i * 5.1) * W + Math.sin(t * 1.3 + i) * .8, C.y + HH * (1 - ph), C.z - D / 2 + H(i * 7.7) * D); m.setMatrixAt(i, M); } m.instanceMatrix.needsUpdate = true; } };
}
// a painted sky ball: gradient stops, blocky clouds, optional stars
export function makeSky(R, stops, cloud = 0, stars = 0) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 512); stops.forEach(([o, k]) => gr.addColorStop(o, k)); x.fillStyle = gr; x.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < stars; i++) { x.fillStyle = `rgba(255,255,255,${.4 + H(i) * .6})`; x.fillRect(H(i + 9) * 1024, H(i + 77) * 230, 2, 2); }
  for (let i = 0; i < cloud; i++) { const cx = H(i + 5) * 1024, cy = 95 + H(i + 40) * 125; x.fillStyle = 'rgba(255,255,255,.88)'; for (let k = 0; k < 5; k++) x.fillRect(cx + k * 15 - 34, cy - (k % 2) * 9 - (k === 2 ? 6 : 0), 24, 14 + (k % 2) * 9); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false }));
}
