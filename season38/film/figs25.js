// Season 25 (The Supreme CDO) toys and places: two worlds fused by a glitch, the Glitch Boss, the spinning prison, the relay course,
// the rank pyramid, the soccer field, the basketball court, four legends, the CDO's tower and office, the splitting weapon and three hammers.
import * as THREE from 'three';
import { BRICK, PLATE, brick, plastic } from './bricks.js';
import { makeFig, glow } from './figs.js';
import { makeIsland } from './figs7.js';
import { makeTree } from './figs12.js';
import { makeJail } from './figs13.js';
import { makeHouse } from './figs17c.js';
import { makeTopHat, makeFlag } from './figs14m.js';
import { makeFusion } from './figs24.js';
const PI = Math.PI, H = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); }, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sh = g => { g.traverse(m => { if (m.isMesh && !m.userData.fx) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c));
const cyl = (r, h, c, mat, n = 28) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, n), mat || plastic(c));
const cone = (r, h, c, mat, n = 20) => new THREE.Mesh(new THREE.ConeGeometry(r, h, n), mat || plastic(c));
const ball = (r, c, mat) => new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), mat || plastic(c));
const at = (par, m, x, y, z, ry = 0) => { m.position.set(x, y, z); if (ry) m.rotation.y = ry; par.add(m); return m; };
const metal = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .3, metalness: .45, clearcoat: .5, ...o });
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const card = (w, h, tex) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: .6, side: THREE.DoubleSide }));
const label = (w, h, txt, bg = '#fff4d8', col = '#3a2a1a') => card(w, h, ctex(1024, Math.round(1024 * h / w), (x, W, HH) => { x.fillStyle = bg; x.fillRect(0, 0, W, HH); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `700 ${HH * .76}px Fredoka`; x.fillStyle = col; x.fillText(txt, W / 2, HH * .54, W - 60); }));
const RB = ['#ff4f6a', '#ff9a2a', '#ffd83a', '#3fd05a', '#2a9aff', '#a85aff', '#ff6ad0'];
const inst = (g, geo, list, rough = .5) => { const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: rough }), list.length), O = new THREE.Object3D(), C = new THREE.Color(); list.forEach(([x, y, z, c, s = 1, r = 0], i) => { O.position.set(x, y, z); O.rotation.set(r, r * 2, 0); O.scale.setScalar(s); O.updateMatrix(); im.setMatrixAt(i, O.matrix); im.setColorAt(i, C.set(c)); }); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; g.add(im); return im; };

// ---- the fused world: a green cube land on the left and a rainbow obby land on the right. set(u): 0 = far apart, 1 = smashed together
export function makeGlitchWorld() {
  const g = new THREE.Group(), A = new THREE.Group(), B = new THREE.Group(); g.add(A, B); const L = [], R = [];
  for (let i = -15; i < 0; i++) for (let j = -10; j < 6; j++) { const e = H(i * 31 + j * 7), zig = i === -1 && e > .55; if (zig) continue; const hill = j < -6 ? Math.floor((-6 - j) * (.6 + H(i * 3) * 1.4)) : 0; for (let k = 0; k <= hill; k++) L.push([i * 4 + 2, -2 + k * 4, j * 4, k === hill ? (e > .5 ? '#5fae45' : '#6cbc50') : '#8a5f3c']); L.push([i * 4 + 2, -6, j * 4, e > .5 ? '#8a5f3c' : '#7a5232']); if (H(i * 13 + j) > .55) L.push([i * 4 + 2, -10, j * 4, '#8a8f98']); }
  for (let i = 0; i < 15; i++) for (let j = -10; j < 6; j++) { const e = H(i * 17 + j * 5); if (i === 0 && e > .55) continue; const up = j < -6 ? Math.floor((-6 - j) * (.4 + H(i * 5 + 2) * 1.5)) : 0; R.push([i * 4 + 2, -2 + up * 4, j * 4, RB[(i + j + 70) % 7]]); R.push([i * 4 + 2, -6, j * 4, '#e8ecf4']); if (e > .5) R.push([i * 4 + 2, -10, j * 4, '#b8c0d0']); }
  const cube = new THREE.BoxGeometry(3.94, 3.94, 3.94); inst(A, cube, L, .8); inst(B, cube, R, .3); const st = []; R.forEach(([x, y, z, c]) => { if (y > -3) for (const a of [-1, 1]) for (const b of [-1, 1]) st.push([x + a, y + 2.2, z + b, c]); }); inst(B, new THREE.CylinderGeometry(.6, .6, .5, 14), st, .3);
  [[-50, -14], [-34, 14], [-22, -18]].forEach(([x, z], i) => { const t = new THREE.Group(); for (let k = 0; k < 4; k++) at(t, box(2.4, 2.4, 2.4, '#6b4a2a'), 0, 1.2 + k * 2.4, 0); at(t, box(9, 5, 9, '#3f8f3a'), 0, 11, 0); at(t, box(5, 3, 5, '#4a9f44'), 0, 15, 0); at(A, t, x, i === 1 ? 0 : 0, z); });
  [[20, -20, 14], [38, -14, 20], [52, -4, 11]].forEach(([x, z, h], i) => { at(B, cyl(2.4, h, RB[i * 2 + 1]), x, h / 2, z); for (let k = 0; k < 6; k++) at(B, box(4, .8, 2.6, RB[(k + i) % 7]), x + Math.cos(k * 1.1) * 4.4, 1.6 + k * h / 7, z + Math.sin(k * 1.1) * 4.4, -k * 1.1); });
  const seam = [...Array(46)].map((_, i) => { const m = at(g, box(1.6, 1.6, 1.6, null, i % 3 ? glow(['#ff2aff', '#2affff'][i % 2], 1.6) : plastic('#111114')), 0, 0, 0); m.userData.fx = 1; return m; });
  const chunk = [...Array(26)].map((_, i) => { const s = 2.5 + H(i) * 5, m = at(g, box(s, s, s, i % 2 ? RB[i % 7] : ['#5fae45', '#8a5f3c', '#8a8f98'][i % 3]), 0, 0, 0); return m; });
  g.set = (t, u) => { const k = (1 - u) * 46; A.position.set(-k, 0, 0); A.rotation.z = (1 - u) * .12; B.position.set(k, 0, 0); B.rotation.z = -(1 - u) * .12; const fr = Math.floor(t * 10); seam.forEach((m, i) => { m.visible = u > .98 && H(i + fr * .31) > .3; m.position.set((H(i * 3 + fr) - .5) * 5, .4 + (i < 34 ? 0 : H(i) * 6), -38 + (i % 34) * 1.7); m.scale.setScalar(.4 + H(i + fr) * .9); }); chunk.forEach((m, i) => { const a = i * 2.4 + t * .06, r = 66 + H(i + 9) * 60; m.position.set(Math.cos(a) * r, 8 + H(i + 4) * 44, -44 - Math.abs(Math.sin(a)) * r * .5); m.rotation.set(t * .3 + i, t * .2 + i * 2, 0); }); }; return sh(g);
}
// ---- the Glitch Boss: a tall dark admin with flickering pixels
export function makeGlitchBoss() {
  const f = makeFig({ skin: '#2a1440', hands: '#ff2aff', shirt: '#17141f', shirt2: '#2a1440', sleeves: '#17141f', arms: '#2a1440', pants: '#17141f', shoes: '#ff2aff', eyes: 'dots', eyeCol: '#2affff', belt: '#ff2aff', cape: '#a01aa8', scale: 1.7 });
  const M = glow('#ff2aff', 1.8), C = glow('#2affff', 1.8); for (const s of [-1, 1]) { at(f.head, box(.5, .5, .1, null, C), s * .48, 1.08, 1.04); const h = at(f.head, cone(.35, 1.5, null, M, 4), s * .75, 2.6, 0); h.rotation.z = -s * .35; } at(f.head, box(1.2, .22, .1, null, M), 0, .42, 1.04); at(f.body, label(1.8, .6, 'ADMIN', '#ff2aff', '#17141f'), 0, 4.55, .56);
  const px = [...Array(22)].map((_, i) => { const m = box(.45, .45, .45, null, i % 3 ? M : C); m.userData.fx = 1; f.body.add(m); return m; }); sh(f.root); const p0 = f.pose; f.pose = p => { p0(p); const t = p.t ?? 0, fr = Math.floor(t * 9); px.forEach((m, i) => { const a = i * 2.4 + t * 1.4, r = 1.9 + H(i) * 1.5; m.position.set(Math.cos(a) * r, .6 + H(i + 5) * 8, Math.sin(a) * r); m.visible = H(i + fr) > .35; m.scale.setScalar(.4 + H(i * 2 + fr) * .9); }); }; return f;
}
// ---- the big green villain and the fused Hulkbuster: green, red and gold, glitch purple in the middle
export function makeHulkFig() {
  const f = makeFig({ skin: '#4f9a3a', hands: '#4f9a3a', shirt: '#4f9a3a', shirt2: '#5aa844', sleeves: '#4f9a3a', arms: '#4f9a3a', pants: '#5a3a8a', shoes: '#4f9a3a', hair: '#17201a', eyes: 'dots', eyeCol: '#14240f', scale: 2 });
  for (const s of [-1, 1]) { const b = at(f.head, box(.75, .2, .14, '#17201a'), s * .48, 1.52, 1.03); b.rotation.z = s * -.35 * -1; at(f.arms[s < 0 ? 0 : 1].g, box(1.5, 1.5, 1.4, '#5aa844'), s * .15, -.5, 0); at(f.arms[s < 0 ? 0 : 1].hand, box(1.4, 1.2, 1.4, '#4f9a3a'), 0, -.4, 0); } at(f.body, box(2.5, 1.5, 1.4, '#5aa844'), 0, 4.5, .05); at(f.head, box(.9, .26, .08, '#f4f4f1'), 0, .42, 1.05); sh(f.root); return f;
}
export function makeFusion2() {
  const h = makeFusion(), map = { '#b3121b': '#4a9a36', '#d9a31a': '#2f6a24', '#262a33': '#b3121b', '#6a7282': '#d9a31a', '#1d4fa8': '#3a1a5e', '#f0f2f4': '#a02ab8', '#7a0f16': '#5a3a8a', '#17191f': '#7a0f16' }, seen = new Set();
  h.root.traverse(m => { if (!m.isMesh || seen.has(m.material)) return; seen.add(m.material); const c = '#' + m.material.color.getHexString(); if (map[c] && !(m.material.emissiveIntensity > 1.2)) m.material.color.set(map[c]); });
  h.arms[0].children.filter(o => o.isGroup).forEach(o => o.scale.setScalar(.001)); h.head.children.forEach(o => { if (o.geometry?.type === 'ConeGeometry') o.scale.setScalar(.001); });
  for (const s of [-1, 1]) { const c = at(h.head, cone(.5, 1.8, null, glow('#ff2aff', 1.6), 4), s * .9, 2.9, 0); c.rotation.z = -s * .3; } return h;
}
// ---- the spinning obby prison: a ring of coloured blocks that turns around a cage
export function makePrison() {
  const g = new THREE.Group(), r = new THREE.Group(), r2 = new THREE.Group(), j = makeJail(12, 9, 9); at(g, brick(16, 14, '#3a1a5e', { h: 2 }), 0, 0, 0); at(g, j.root || j, 0, 2.6, 0); g.add(r, r2);
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; at(r, brick(4, 4, RB[i % 7], { h: 1.2 }), Math.cos(a) * 14.5, 2 + Math.sin(i * 1.57) * 2.4 + 2, Math.sin(a) * 14.5, -a); } for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; at(r2, box(3, .8, 3, null, glow(['#ff2aff', '#2affff', '#ffd83a'][i % 3], .8)), Math.cos(a) * 9.6, 14 + (i % 2) * 1.6, Math.sin(a) * 9.6, -a); }
  sh(g); g.set = (t, sp = 1) => { r.rotation.y = t * 1.5 * sp; r2.rotation.y = -t * 2.1 * sp; }; g.jail = j; return g;
}
// ---- the relay course: chunks of both worlds in a row along x; each one drops soon after it has been used
export const RSTEP = 7.5, RN = 26, relayY = i => Math.sin(i * 1.3) * 1.6;
export function makeRelay() {
  const g = new THREE.Group(), P = [...Array(RN)].map((_, i) => { const p = new THREE.Group(), left = i % 4 < 2; if (left) { at(p, box(6, 2, 8, '#5fae45'), 0, -1, 0); at(p, box(6, 3, 8, '#8a5f3c'), 0, -3.5, 0); } else { at(p, brick(6, 8, RB[i % 7], { h: 1.6 }), 0, -1.6, 0); at(p, box(4, 1.6, 6, '#e8ecf4'), 0, -2.4, 0); } at(g, p, i * RSTEP, relayY(i), 0); return p; });
  const bg = [...Array(70)].map((_, i) => { const s = 3 + H(i) * 8; return at(g, box(s, s, s, i % 2 ? RB[i % 7] : ['#5fae45', '#8a5f3c', '#8a8f98', '#ff2aff', '#2affff'][i % 5]), i * 3.4 - 30, -18 + H(i + 3) * 46, -26 - H(i + 6) * 60); });
  sh(g); g.set = (t, x) => { P.forEach((p, i) => { const d = Math.max(0, x - i * RSTEP - 9) / 20, sk = d > 0 && d < .1; p.position.set(i * RSTEP + (sk ? Math.sin(t * 60 + i) * .3 : 0), relayY(i) - d * d * 70, 0); p.rotation.set(d * 1.4 * (i % 2 ? 1 : -1), 0, d * .9); p.visible = d < 1.4; }); bg.forEach((m, i) => { m.rotation.set(t * .4 + i, t * .3 + i * 2, 0); m.position.y = -18 + H(i + 3) * 46 + Math.sin(t + i) * 1.6; }); }; return g;
}
// ---- who is above whom: five steps, normal people at the bottom, the CDO at the very top
export const RANK = [['NORMAL PEOPLE', '#8a92a0', 46], ['ADMINS', '#2fa84a', 37], ['OWNERS', '#6b3fa0', 28], ['MAYORS', '#1d6fd6', 19], ['CDO', '#f2b81a', 10]];
export function makeRank() {
  const g = new THREE.Group(); at(g, makeIsland(96, 70, '#4f9a3a', '#3a3e43', '#f2cd37'), 0, 0, 0);
  RANK.forEach(([n, c, w], i) => { const z = -i * 6; at(g, box(w, 6, 8, c), 0, i * 6 + 3, z); if (i) at(g, box(w, i * 6, 7.8, '#c8d0dc'), 0, i * 3, z - .1); at(g, box(w + .8, .5, 8.6, '#fff8f0'), 0, i * 6 + 6, z); at(g, label(Math.min(w - 2, 24), i === 4 ? 4.6 : 3.8, n, c, '#ffffff'), 0, i * 6 + 2.9, z + 4.06); });
  for (const s of [-1, 1]) at(g, makeTree(8), s * 38, 0, -10); return sh(g);
}
// ---- fans in the stands
export function makeFans(rows, cols, w) {
  const g = new THREE.Group(), n = rows * cols, bM = new THREE.InstancedMesh(new THREE.BoxGeometry(1.7, 2.4, 1.1), new THREE.MeshStandardMaterial({ roughness: .5 }), n), hM = new THREE.InstancedMesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), new THREE.MeshStandardMaterial({ roughness: .5 }), n), aM = new THREE.InstancedMesh(new THREE.BoxGeometry(.5, 2, .5), new THREE.MeshStandardMaterial({ roughness: .5 }), n * 2), O = new THREE.Object3D(), C = new THREE.Color();
  for (let r = 0; r < rows; r++) at(g, box(w + 4, 2.2 * (r + 1), 3, r % 2 ? '#8a92a0' : '#a0a8b4'), 0, 1.1 * (r + 1), -r * 3); for (let i = 0; i < n; i++) { const c = RB[Math.floor(H(i) * 7)], s = ['#eac09b', '#c99a6e', '#8a5a3a', '#f0c8a0', '#6b4530'][Math.floor(H(i + 50) * 5)]; bM.setColorAt(i, C.set(c)); hM.setColorAt(i, C.set(s)); aM.setColorAt(i * 2, C.set(s)); aM.setColorAt(i * 2 + 1, C.set(s)); }
  for (const m of [bM, hM, aM]) { m.frustumCulled = false; m.castShadow = true; g.add(m); } sh(g);
  g.set = (t, e) => { for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), k = i % cols, x = (k + .5 + (H(i) - .5) * .3 - cols / 2) * w / cols, y = 2.2 * (r + 1) + Math.abs(Math.sin(t * (5 + H(i) * 3) + i)) * (.15 + e * 1.3), z = -r * 3; O.rotation.set(0, 0, 0); O.scale.setScalar(1); O.position.set(x, y + 1.2, z); O.updateMatrix(); bM.setMatrixAt(i, O.matrix); O.position.y = y + 3.2; O.updateMatrix(); hM.setMatrixAt(i, O.matrix); for (const s of [0, 1]) { const u = e > .5 || H(i + 7) > .7; O.position.set(x + (s ? 1.1 : -1.1), y + (u ? 3.1 : 1.3), z); O.rotation.z = u ? (s ? -1 : 1) * (.25 + Math.sin(t * 9 + i) * .25) : 0; O.updateMatrix(); aM.setMatrixAt(i * 2 + s, O.matrix); } } bM.instanceMatrix.needsUpdate = hM.instanceMatrix.needsUpdate = aM.instanceMatrix.needsUpdate = true; }; return g;
}
const lines = (w, d, f) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: ctex(2048, Math.round(2048 * d / w), f), roughness: .7 })); m.rotation.x = -PI / 2; m.receiveShadow = true; return m; };
// ---- the soccer field: goal at the right end (x = 46), packed stands
export function makeSoccer() {
  const g = new THREE.Group(); at(g, makeIsland(124, 84, '#3a9a3f', '#3a3e43', '#f4f4f1'), 0, 0, 0);
  at(g, lines(104, 56, (x, W, HH) => { for (let i = 0; i < 13; i++) { x.fillStyle = i % 2 ? '#3fa845' : '#4bb852'; x.fillRect(i * W / 13, 0, W / 13 + 1, HH); } x.strokeStyle = '#fff'; x.lineWidth = 12; x.strokeRect(30, 30, W - 60, HH - 60); x.beginPath(); x.moveTo(W / 2, 30); x.lineTo(W / 2, HH - 30); x.stroke(); x.beginPath(); x.arc(W / 2, HH / 2, 150, 0, 7); x.stroke(); x.strokeRect(W - 330, HH / 2 - 280, 300, 560); x.strokeRect(30, HH / 2 - 280, 300, 560); }), 0, .62, 0);
  const net = new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true, transparent: true, opacity: .55 }); for (const s of [-1, 1]) { const o = new THREE.Group(); for (const z of [-9, 9]) at(o, cyl(.4, 11, '#ffffff'), 0, 5.5, z); const b = at(o, cyl(.4, 18.8, '#ffffff'), 0, 11, 0); b.rotation.x = PI / 2; const n1 = at(o, new THREE.Mesh(new THREE.PlaneGeometry(18, 11, 18, 11), net), s * 5, 5.5, 0); n1.rotation.y = PI / 2; for (const z of [-9, 9]) at(o, new THREE.Mesh(new THREE.PlaneGeometry(5, 11, 5, 11), net), s * 2.5, 5.5, z); const tp = at(o, new THREE.Mesh(new THREE.PlaneGeometry(5, 18, 5, 18), net), s * 2.5, 11, 0); tp.rotation.x = PI / 2; at(g, o, s * 46, .6, 0); }
  const f1 = at(g, makeFans(6, 44, 100), 0, 0, -33), f2 = at(g, makeFans(4, 18, 42), 60, 0, 0, -PI / 2), f3 = at(g, makeFans(4, 18, 42), -60, 0, 0, PI / 2); sh(g); g.traverse(m => { if (m.material === net) m.castShadow = false; }); g.set = (t, e) => { f1.set(t, e); f2.set(t + 3, e); f3.set(t + 5, e); }; return g;
}
export function makeSoccerBall(r = .95) { const g = new THREE.Group(); g.add(ball(r, '#ffffff')); for (let i = 0; i < 12; i++) { const p = Math.acos(1 - 2 * (i + .5) / 12), a = i * 2.4, d = new THREE.Vector3(Math.sin(p) * Math.cos(a), Math.cos(p), Math.sin(p) * Math.sin(a)), m = cyl(r * .3, .06, '#1b1b22', null, 5); m.position.copy(d).multiplyScalar(r * .98); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); g.add(m); } return sh(g); }
export function makeBasketball(r = .95) { const g = new THREE.Group(); g.add(ball(r, '#e4731b')); for (const e of [[0, 0, 0], [PI / 2, 0, 0], [0, PI / 2, 0]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, .05, 6, 36), plastic('#1b1b22')); t.rotation.set(...e); g.add(t); } return sh(g); }
// ---- the basketball court: hoop at the right end, rim at (HOOP.x, HOOP.y, 0), a clock above the stands
export const HOOP = { x: 31, y: 14 };
export function makeCourt() {
  const g = new THREE.Group(); at(g, makeIsland(104, 78, '#30456a', '#3a3e43', '#f2cd37'), 0, 0, 0);
  at(g, lines(80, 44, (x, W, HH) => { for (let i = 0; i < 40; i++) { x.fillStyle = ['#d89a5a', '#cf8f4e', '#e0a668'][i % 3]; x.fillRect(0, i * HH / 40, W, HH / 40 + 1); } x.strokeStyle = '#fff'; x.lineWidth = 12; x.strokeRect(24, 24, W - 48, HH - 48); x.beginPath(); x.moveTo(W / 2, 24); x.lineTo(W / 2, HH - 24); x.stroke(); x.beginPath(); x.arc(W / 2, HH / 2, 140, 0, 7); x.stroke(); for (const s of [0, 1]) { x.fillStyle = '#c0392bcc'; x.fillRect(s ? W - 440 : 24, HH / 2 - 180, 416, 360); x.strokeRect(s ? W - 440 : 24, HH / 2 - 180, 416, 360); x.beginPath(); x.arc(s ? W - 100 : 100, HH / 2, 480, 0, 7); x.stroke(); } }), 0, .62, 0);
  for (const s of [-1, 1]) { const o = new THREE.Group(); at(o, box(2, 16, 2, '#1d3f8a'), 8, 8, 0); at(o, box(6, 1.2, 1.2, '#1d3f8a'), 5.4, 15.6, 0); at(o, box(.5, 7.5, 12, null, new THREE.MeshPhysicalMaterial({ color: '#f4f8ff', roughness: .1, clearcoat: 1 })), 2.4, 16.8, 0); for (const [h, w, y, z] of [[.3, 4, 18, 0], [.3, 4, 15.2, 0], [3, .3, 16.6, 2], [3, .3, 16.6, -2]]) at(o, box(.1, h, w, '#e4231b'), 2.1, y, z); const rim = new THREE.Mesh(new THREE.TorusGeometry(1.75, .2, 10, 32), plastic('#ff5a1a')); rim.rotation.x = PI / 2; at(o, rim, 0, HOOP.y, 0); const net = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.1, 2.6, 14, 4, true), new THREE.MeshBasicMaterial({ color: '#fff', wireframe: true })); at(o, net, 0, HOOP.y - 1.4, 0); at(g, o, s * HOOP.x, 0, 0); if (s < 0) o.rotation.y = PI; }
  const f1 = at(g, makeFans(6, 36, 84), 0, 0, -28), f2 = at(g, makeFans(4, 14, 34), 50, 0, 0, -PI / 2), f3 = at(g, makeFans(4, 14, 34), -50, 0, 0, PI / 2);
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const x = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; at(g, box(20, 10.6, 1.4, '#1b1b22'), 0, 27, -45); const scr = at(g, new THREE.Mesh(new THREE.PlaneGeometry(19, 9.5), new THREE.MeshBasicMaterial({ map: tex })), 0, 27, -44.2); for (const s of [-1, 1]) at(g, box(1, 24, 1, '#1b1b22'), s * 8, 12, -45); let last = ''; sh(g); scr.castShadow = false;
  g.set = (t, e, a, b) => { f1.set(t, e); f2.set(t + 3, e); f3.set(t + 5, e); const k = a + b; if (k !== last) { last = k; x.fillStyle = '#0b0b12'; x.fillRect(0, 0, 512, 256); x.textAlign = 'center'; x.fillStyle = '#ff4a3a'; x.font = '700 128px Fredoka'; x.fillText(a, 256, 125); x.fillStyle = '#ffd23a'; x.font = '700 72px Fredoka'; x.fillText(b, 256, 220); tex.needsUpdate = true; } }; return g;
}
// ---- the four legends: friendly brick athletes in plain kits, with a gold star instead of any team badge
export function makeLegend(k) {
  const S = [{ skin: '#d9a67e', shirt: '#d8232a', sleeves: '#d8232a', arms: '#d9a67e', pants: '#f4f4f1', hair: '#1d1714', shoes: '#2fbf4a' }, { skin: '#eac09b', shirt: '#7ec8f0', shirt2: '#f4f4f1', sleeves: '#7ec8f0', arms: '#eac09b', pants: '#26366a', hair: '#5a3a22', beard: '#7a5232', shoes: '#ffd23a' }, { skin: '#7a4d32', shirt: '#6b3fa0', sleeves: '#7a4d32', arms: '#7a4d32', pants: '#f2b81a', hair: '#17130f', beard: '#17130f', shoes: '#f4f4f1', scale: 1.22 }, { skin: '#6b432c', shirt: '#c9201a', sleeves: '#6b432c', arms: '#6b432c', pants: '#1b1b22', shoes: '#c9201a', scale: 1.24 }][k];
  const f = makeFig({ eyes: 'dots', scale: 1.06, ...S }); f.legs.forEach(l => at(l, box(1.03, 1.15, 1.03, S.skin), 0, -1.75, 0)); const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + PI / 2, r = i % 2 ? .3 : .68; st[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } const m = new THREE.Mesh(new THREE.ExtrudeGeometry(st, { depth: .08, bevelEnabled: false }), metal('#f2c21a')); at(f.body, m, 0, 4.4, .53); if (k === 2) at(f.head, box(2.08, .34, 2.08, '#f4f4f1'), 0, 1.55, 0); sh(f.root); return f;
}
// ---- hats for CDOs: a white and gold crown with a glowing star
export function makeCdoCrown() {
  const g = new THREE.Group(), Y = metal('#f6c62a', { metalness: .6 }), W = metal('#f8fafc', { metalness: .15 }), S = glow('#5ae8ff', 1.8); at(g, box(2.3, .5, 2.3, null, Y), 0, .25, 0); at(g, box(1.9, 1.1, 1.9, null, W), 0, 1, 0); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) at(g, cone(.34, 1.7, null, Y, 4), x * .95, 1.2, z * .95); at(g, cone(.42, 2.2, null, Y, 4), 0, 2.4, 0); at(g, new THREE.Mesh(new THREE.OctahedronGeometry(.42), S), 0, 3.7, 0); at(g, label(1.7, .75, 'CDO', '#1d4fa8', '#ffffff'), 0, 1, 1.0); return sh(g);
}
export const NCDO = { skin: '#d9b08a', shirt: '#f4f6fa', shirt2: '#f4f6fa', pants: '#1d3f8a', shoes: '#f2c21a', hair: '#8a8f98', eyes: 'dots', belt: '#f2c21a', cape: '#1d4fa8', beard: '#a8adb6' };
// ---- the CDO's tower (front door towards +z) with giant letters
export function makeCdoTower() {
  const g = new THREE.Group(), GL = new THREE.MeshPhysicalMaterial({ color: '#2a6ad0', roughness: .08, metalness: .3, clearcoat: 1, emissive: '#1a4aa8', emissiveIntensity: .25 }), Y = metal('#f6c62a', { metalness: .6 }), W = '#eef2f8';
  let y = 0; [[24, 5, 1], [20, 13, 0], [21, 1.4, 2], [17, 13, 0], [18, 1.4, 2], [14, 11, 0], [15, 1.4, 2]].forEach(([w, h, k]) => { at(g, k === 2 ? box(w, h, w, null, Y) : box(w, h, w, k ? '#c8d0dc' : W), 0, y + h / 2, 0); if (!k) for (const s of [-1, 0, 1]) for (const f of [0, 1, 3]) { const p = new THREE.Group(); p.rotation.y = f * PI / 2; g.add(p); at(p, box(w * .24, h - 2.4, .5, null, GL), s * w * .31, y + h / 2, w / 2 + .1); } y += h; });
  at(g, box(5.4, 7, .8, '#6b3fa0'), 0, 3.5, 12); for (const s of [-1, 1]) at(g, cyl(.8, 9, null, Y), s * 4.4, 4.5, 12.6); at(g, box(12, 1.2, 3, null, Y), 0, 9.2, 12.6); const sg = new THREE.Group(); at(sg, box(21, 9.4, 1.2, '#1d3f8a'), 0, 0, 0); const face = at(sg, new THREE.Mesh(new THREE.PlaneGeometry(20, 8.4), new THREE.MeshBasicMaterial({ map: ctex(1024, 430, (x, w, h) => { x.fillStyle = '#1d3f8a'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffd84a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 390px Fredoka'; x.fillText('CDO', w / 2, h * .55); }) })), 0, 0, .65); at(g, sg, 0, 27, 10.6);
  at(g, cone(9, 9, null, Y, 4), 0, y + 4.5, 0, PI / 4); const star = at(g, new THREE.Mesh(new THREE.OctahedronGeometry(2.4), glow('#5ae8ff', 2)), 0, y + 12, 0); sh(g); face.castShadow = false; g.set = t => { star.rotation.y = t * 1.5; star.position.y = y + 12 + Math.sin(t * 2) * .6; }; g.H = y; return g;
}
// ---- the office at the top: thrones, a huge window, a round carpet
export function makeOffice() {
  const g = new THREE.Group(); at(g, box(76, 1, 50, '#d8dce8'), 0, .1, 0); for (let i = 0; i < 9; i++) at(g, box(.16, .04, 50, '#b8c0d0'), -34 + i * 8.5, .63, 0); at(g, box(76, 6, 1.4, '#eef2f8'), 0, 3, -25); at(g, box(76, 5, 1.4, '#eef2f8'), 0, 29.5, -25); for (let i = 0; i < 6; i++) at(g, box(2, 32, 2, null, metal('#f6c62a', { metalness: .6 })), -37.5 + i * 15, 16, -25); for (const s of [-1, 1]) at(g, box(1.4, 32, 50, '#dfe6f2'), s * 38, 16, 0);
  at(g, cyl(15, .3, '#1d4fa8', null, 56), 0, .7, 2); at(g, cyl(13.6, .34, '#f6c62a', null, 56), 0, .72, 2); at(g, cyl(12.8, .4, '#2a6ad0', null, 56), 0, .73, 2); at(g, box(34, 1.6, 9, '#f8fafc'), 0, 1.4, -17); [-10, 0, 10].forEach((x, i) => { const t = new THREE.Group(); at(t, box(5, 2.4, 4, '#6b3fa0'), 0, 1.2, 0); at(t, box(5, 9, 1.2, '#6b3fa0'), 0, 4.5, -2.2); at(t, box(5.6, .8, 1.4, null, metal('#f6c62a', { metalness: .6 })), 0, 9.3, -2.2); for (const s of [-1, 1]) at(t, box(.9, 3.6, 4, null, metal('#f6c62a', { metalness: .6 })), s * 2.8, 1.8, 0); at(t, new THREE.Mesh(new THREE.OctahedronGeometry(.8), glow(['#ff6ad0', '#5ae8ff', '#7dff7a'][i], 1.6)), 0, 10.6, -2.2); at(g, t, x, 2.2, -17); });
  const s = at(g, label(26, 4.4, "THE CDO'S TOWER", '#1d3f8a', '#ffd84a'), 0, 29.4, -24.1); void s; for (const k of [-1, 1]) at(g, makeTree(4), k * 30, .6, -16); return sh(g);
}
// ---- the two worlds stuck together in the sky. set(t, u): u 0..1 splits them apart
export function makeTwinWorlds(R = 11) {
  const g = new THREE.Group(), A = new THREE.Group(), B = new THREE.Group(); g.add(A, B); const s = 2, La = [], Lb = [], n = Math.ceil(R / s); for (let x = -n; x <= n; x++) for (let y = -n; y <= n; y++) for (let z = -n; z <= n; z++) { const d = Math.hypot(x, y, z) * s; if (d > R || d < R - 3.4) continue; const e = H(x * 7 + y * 13 + z * 29); La.push([x * s, y * s, z * s, y * s > R * .45 ? '#f4f8ff' : e > .62 ? '#2a7ad0' : e > .3 ? '#5fae45' : '#8a5f3c']); Lb.push([x * s, y * s, z * s, RB[(x + y + z + 70) % 7]]); }
  const c = new THREE.BoxGeometry(1.94, 1.94, 1.94); inst(A, c, La, .7); inst(B, c, Lb, .3); const px = [...Array(40)].map((_, i) => at(g, box(1.3, 1.3, 1.3, null, glow(['#ff2aff', '#2affff', '#ffffff'][i % 3], 1.8)), 0, 0, 0));
  g.set = (t, u) => { const e = u * u * (3 - 2 * u), d = R * .72 + e * R * 1.9; A.position.set(-d, 0, 0); B.position.set(d, 0, 0); A.rotation.y = t * .25; B.rotation.y = -t * .25; const w = u < .02 ? Math.sin(t * 13) * .25 : 0; A.position.y = w; B.position.y = -w; const fr = Math.floor(t * 10); px.forEach((m, i) => { const a = i / 40 * PI * 2, r = R * .72 * (.7 + H(i + fr) * .5) * (1 + e); m.visible = u < .9 && H(i * 3 + fr) > .25; m.position.set((H(i + fr * 2) - .5) * 5 * (1 + e * 4), Math.cos(a) * r, Math.sin(a) * r); m.scale.setScalar((.5 + H(i + fr)) * (1 - u * .8)); }); }; return g;
}
// ---- the weapon that splits everything: a two-coloured crystal blade. The grip is at the origin and the blade points to -y, like the other held things
export function makeSplitter() {
  const g = new THREE.Group(), h = new THREE.Group(); at(h, cyl(.32, 3, '#26292c'), 0, 0, 0); at(h, box(3.6, .7, 1, null, metal('#f6c62a', { metalness: .6 })), 0, -1.6, 0); const Mx = (c, e) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: e, roughness: .08, clearcoat: 1 }), m1 = Mx('#3fe07a', .9), m2 = Mx('#ff4ad8', .9), core = glow('#ffffff', 2.6); for (const [s, m] of [[-1, m1], [1, m2]]) { at(h, box(.8, 6, .5, null, m), s * .55, -5, 0); const t = at(h, cone(.62, 2.4, null, m, 4), s * .5, -9.1, 0); t.rotation.x = PI; const w = at(h, cone(.6, 2.4, null, m, 4), s * 1.6, -2.7, 0); w.rotation.z = s * 2.4; } at(h, box(.22, 7.6, .62, null, core), 0, -5.6, 0); at(h, new THREE.Mesh(new THREE.OctahedronGeometry(.7), core), 0, -1.6, 0); g.add(h); sh(g); g.tipY = -9.6; g.glow = k => { m1.emissiveIntensity = m2.emissiveIntensity = .6 + k; core.emissiveIntensity = 2 + k; }; return g;
}
// ---- three giant hammers: heads at the origin, handles up
export function makeTitleHammer(txt, c1, c2, tc = '#ffffff') {
  const g = new THREE.Group(); at(g, box(1.3, 15, 1.3, c2), 0, 9, 0); at(g, box(6.4, 5.6, 11, null, metal(c1, { metalness: .35 })), 0, 0, 0); for (const z of [-1, 1]) at(g, box(6.9, 6.1, 1.1, c2), 0, 0, z * 5); for (const k of [-1, 1]) { const l = label(8.4, 3.6, txt, c1, tc); at(g, l, k * 3.23, 0, 0); l.rotation.y = k * PI / 2; } return sh(g);
}
// ---- the ground around the tower
export function makeTowerPlaza() {
  const g = new THREE.Group(); at(g, makeIsland(130, 90, '#4f9a3a', '#3a3e43', '#f2cd37'), 0, 0, 0); at(g, box(70, .14, 36, '#e0dce8'), 0, .3, 14); for (let i = 0; i < 9; i++) at(g, box(.3, .16, 36, '#bcb4cc'), -32 + i * 8, .32, 14);
  [[50, -34, '#efe6d2', '#a0522d'], [28, -38, '#d4f2f6', '#1f9fb8'], [-54, -32, '#cfe0ff', '#1d6fd6']].forEach(([x, z, w, r]) => { const h = makeHouse(w, r); at(g, h, x, 0, z).scale.setScalar(1.25); }); [[-60, -8, 9], [60, -12, 9], [8, -41, 9], [40, -40, 8], [-60, 22, 7], [60, 22, 7]].forEach(([x, z, h], i) => at(g, makeTree(h, i % 2 ? '#2f9e44' : '#2fbf4a'), x, 0, z).scale.setScalar(1.25)); for (const s of [-1, 1]) at(g, makeFlag(s < 0 ? '#1d4fa8' : '#f2cd37'), s * 40, 0, -20); return sh(g);
}
