// Season 27 (The Hulkbuster Showdown) toys and places: the arena, the three power cores, the forged World Splitter,
// homing energy comets, the armor's cracks and sockets, the exit door, the spa complex, the big screen and the news studio.
import * as THREE from 'three';
import { BRICK, PLATE, brick, plastic } from './bricks.js';
import { glow } from './figs.js';
import { makeIsland } from './figs7.js';
import { makeTree } from './figs12.js';
import { makeFlag } from './figs14m.js';
const PI = Math.PI, H = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sh = g => { g.traverse(m => { if (m.isMesh && !m.userData.fx) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c));
const cyl = (r, h, c, mat, n = 28) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, n), mat || plastic(c));
const cone = (r, h, c, mat, n = 20) => new THREE.Mesh(new THREE.ConeGeometry(r, h, n), mat || plastic(c));
const ball = (r, c, mat) => new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat || plastic(c));
const at = (par, o, x, y, z, ry = 0) => { const m = o.root || o; m.position.set(x, y, z); if (ry) m.rotation.y = ry; par.add(m); return m; };
const metal = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .3, metalness: .45, clearcoat: .5, ...o });
const fx = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const label = (w, h, txt, bg, col) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: ctex(1024, Math.round(1024 * h / w), (x, W, HH) => { x.fillStyle = bg; x.fillRect(0, 0, W, HH); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `700 ${HH * .74}px Fredoka`; x.fillStyle = col; x.fillText(txt, W / 2, HH * .54, W - 60); }), roughness: .6, side: THREE.DoubleSide }));
const RB = ['#ff4f6a', '#ff9a2a', '#ffd83a', '#3fd05a', '#2a9aff', '#a85aff', '#ff6ad0'];

// ---- the arena: a round stone floor, stands for the fans at the back, two high walls that make a corner on the right
export const ROW = i => [-29 - i * 5, 3 + i * 3];
export function makeArena() {
  const g = new THREE.Group(); at(g, makeIsland(150, 96, '#c9a86e', '#6a5a4a', '#f2cd37'), 0, 0, 0);
  at(g, cyl(33, .3, '#5f6878', null, 64), 0, .12, 4).scale.x = 1.35; at(g, cyl(30, .34, '#949db0', null, 64), 0, .14, 4).scale.x = 1.38; at(g, cyl(13, .4, '#6b3fa0', null, 48), 0, .15, 4).scale.x = 1.3; at(g, cyl(11.4, .44, '#a79cc8', null, 48), 0, .16, 4).scale.x = 1.3;
  for (let i = 0; i < 40; i++) { const a = i / 40 * PI * 2; const m = at(g, box(2.4, .5, 1.6, i % 2 ? '#c91a09' : '#f4f4f1'), Math.cos(a) * 45, .3, 4 + Math.sin(a) * 33.6); m.rotation.y = -a; }
  for (let i = 0; i < 3; i++) { const [z, y] = ROW(i); at(g, box(86, y, 5, ['#4a5a8a', '#3f4d78', '#354166'][i]), -20, y / 2, z); for (let k = 0; k < 14; k++) at(g, box(4.4, .3, 3.4, RB[(k + i * 2) % 7]), -60 + k * 6.2, y + .15, z); }
  at(g, box(88, 24, 3, '#2f3a5c'), -20, 12, -46); for (let i = 0; i < 11; i++) at(g, box(3, 3, 3.4, '#2f3a5c'), -61 + i * 8.2, 25, -46); const bn = new THREE.Group(); at(bn, box(58, 7.4, .8, '#f2cd37'), 0, 0, 0); at(bn, label(56, 6, 'THE HULKBUSTER SHOWDOWN', '#6b1fa0', '#ffffff'), 0, 0, .45); at(g, bn, -20, 19.5, -44);
  // the corner
  const W = (w, h, d, x, z) => { for (let y = 0; y < h / 3; y++) { const n = Math.round(Math.max(w, d) / 5), lw = w > d; for (let k = 0; k < n; k++) { const u = (k + .5) / n - .5; at(g, box(lw ? w / n - .1 : w, 2.9, lw ? d : d / n - .1, (k + y) % 2 ? '#7d8494' : '#8f97a8'), x + (lw ? u * w : 0), 1.5 + y * 3, z + (lw ? 0 : u * d)); } } }; W(40, 24, 3, 45, -27); W(3, 24, 40, 66, -8);
  for (const [x, z] of [[24, -26], [66, 14]]) { at(g, box(5, 27, 5, '#6a7080'), x, 13.5, z); at(g, box(6, 1.6, 6, '#f2cd37'), x, 27.5, z); at(g, new THREE.Mesh(new THREE.OctahedronGeometry(1.8), glow('#ff8a2a', 2)), x, 30.6, z).userData.fx = 1; }
  for (const [x, c] of [[-66, '#1d6fd6'], [-66.5, '#6b3fa0']]) at(g, makeFlag(c), x, 0, c === '#1d6fd6' ? -20 : 10).scale.setScalar(1.3); [[-70, -36, 9], [-70, 34, 7], [70, 36, 7]].forEach(([x, z, h]) => at(g, makeTree(h), x, 0, z).scale.setScalar(1.2)); return sh(g);
}
// ---- a power core: a glowing ball in a metal cage. The unstable one has spikes of lightning that never sit still
export function makeCore(col, col2, wild = 0) {
  const g = new THREE.Group(), B = new THREE.Group(); g.add(B); const m = new THREE.MeshPhysicalMaterial({ color: col, emissive: col, emissiveIntensity: 1.5, roughness: .1, clearcoat: 1 }); const b = at(B, new THREE.Mesh(new THREE.IcosahedronGeometry(1, 4), m), 0, 0, 0), i = at(B, ball(.62, null, glow('#ffffff', 2.4)), 0, 0, 0); b.userData.fx = i.userData.fx = 1;
  const rings = [0, 1, 2].map(k => { const r = at(B, new THREE.Mesh(new THREE.TorusGeometry(1.28, .13, 10, 40), metal(wild ? '#f6c62a' : '#c8d0dc', { metalness: .6 })), 0, 0, 0); r.rotation.set(k === 1 ? PI / 2 : 0, k === 2 ? PI / 2 : 0, 0); return r; });
  const h = at(B, ball(1.9, null, fx(col2, .26)), 0, 0, 0), h2 = at(B, ball(2.4, null, fx(col2, .1)), 0, 0, 0); h.userData.fx = h2.userData.fx = 1;
  const sp = [...Array(wild ? 11 : 0)].map((_, k) => { const s = at(B, cone(.2, 1, null, glow(k % 2 ? '#7ff0ff' : '#ff7af0', 2.6), 5), 0, 0, 0); s.userData.fx = 1; const a = H(k) * 6.28, c = H(k + 40) * 2 - 1, r = Math.sqrt(1 - c * c); s.userData.d = V(Math.cos(a) * r, c, Math.sin(a) * r); return s; });
  sh(g); const Y = V(0, 1, 0); g.set = (t, w = 1) => { B.rotation.set(t * .9, t * 1.4, 0); rings[1].rotation.z = t * 2; const f = Math.floor(t * 12); h.scale.setScalar(1 + .12 * Math.sin(t * 11)); h2.scale.setScalar(1 + .15 * Math.sin(t * 7 + 1)); m.emissiveIntensity = 1.4 + .5 * Math.sin(t * 13); sp.forEach((s, k) => { const L = (.4 + H(k * 7 + f) * 2.2) * w; s.visible = w > .02; s.scale.set(1, Math.max(.01, L), 1); s.quaternion.setFromUnitVectors(Y, s.userData.d); s.position.copy(s.userData.d).multiplyScalar(1.1 + L / 2); }); };
  g.set(0); return g;
}
// ---- the World Splitter forged from the core: a huge two-sided blade of violet energy. Grip at the origin, blade towards -y
export function makeCoreSplitter() {
  const g = new THREE.Group(), gold = metal('#f6c62a', { metalness: .6 }), M = (c, e) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: e, roughness: .08, clearcoat: 1 }), a = M('#a83aff', 1.1), b = M('#ff5ac8', 1.1), w = glow('#ffffff', 2.6);
  at(g, cyl(.34, 3.4, '#1b1b3a'), 0, 0, 0); at(g, ball(.6, null, b), 0, 2, 0); at(g, box(3.8, .8, 1.1, null, gold), 0, -1.7, 0); at(g, new THREE.Mesh(new THREE.OctahedronGeometry(.95), w), 0, -1.7, .2);
  for (const [s, m] of [[-1, a], [1, b]]) { at(g, box(1.1, 7.6, .6, null, m), s * .7, -5.9, 0); const p = at(g, cone(.85, 3, null, m, 4), s * .62, -11.1, 0); p.rotation.x = PI; for (let k = 0; k < 3; k++) { const e = at(g, cone(.55, 2.2, null, m, 4), s * 1.9, -3.4 - k * 2.3, 0); e.rotation.z = s * 2.2; } }
  at(g, box(.3, 9.4, .74, null, w), 0, -6.6, 0); const h = at(g, new THREE.Mesh(new THREE.CapsuleGeometry(2.4, 7.4, 6, 20), fx('#c86aff', .17)), 0, -6.6, 0); h.userData.fx = 1; sh(g); g.set = t => { a.emissiveIntensity = 1 + .35 * Math.sin(t * 12); b.emissiveIntensity = 1 + .35 * Math.sin(t * 12 + 2); h.scale.set(1 + .1 * Math.sin(t * 9), 1, 1 + .1 * Math.sin(t * 9)); }; return g;
}
// ---- extra parts for the Hulkbuster's chest: the empty hole, two sockets, glowing cracks. They ride on its body (unscaled)
export function addSuitParts(h) {
  const g = new THREE.Group(); h.body.add(g); const hole = at(g, cyl(1.15, .3, '#0c0c12'), 0, 10.6, 2.86); hole.rotation.x = PI / 2; const rim = at(g, new THREE.Mesh(new THREE.TorusGeometry(1.2, .2, 8, 28), metal('#55595c')), 0, 10.6, 2.95); rim.userData.fx = 1;
  const sk = [-1, 1].map(s => at(g, new THREE.Mesh(new THREE.TorusGeometry(1.05, .22, 8, 28), metal('#c8d0dc')), s * 1.7, 10.6, 3.0));
  const m = glow('#ff9a2a', 2.4), dk = new THREE.MeshBasicMaterial({ color: '#160606' }), P = [[[.2, 12.9], [-.5, 11.8], [.5, 11], [-.3, 9.6], [.6, 8.6], [0, 7.6]], [[-3.7, 12.4], [-2.4, 11.9], [-1.9, 10.6], [-3.1, 9.5], [-2.2, 8.2]], [[3.7, 12], [2.6, 11.2], [3.2, 10], [2, 9], [2.7, 7.7]], [[-.4, 11.8], [-1.6, 12.6]], [[.5, 11], [2.6, 11.2]], [[-.3, 9.6], [-1.6, 9], [-3.1, 9.5]]];
  const cr = P.map((p, j) => { const q = new THREE.Group(); g.add(q); for (let i = 0; i < p.length - 1; i++) { const [x0, y0] = p[i], [x1, y1] = p[i + 1], L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); const z = Math.abs((x0 + x1) / 2) < 2.6 && (y0 + y1) / 2 > 9.05 && (y0 + y1) / 2 < 12.2 ? 2.8 : 2.56; for (const [w, mat, dz] of [[.42, dk, 0], [.2, m, .04]]) { const s = at(q, box(L + .1, w, .1, null, mat), (x0 + x1) / 2, (y0 + y1) / 2, z + dz); s.rotation.z = a; s.userData.fx = 1; } } return q; });
  const hz = [...Array(8)].map((_, i) => { const s = at(g, cone(.14, 1.3, null, glow('#ffe27a', 2.4), 5), 0, 10.6, 3.2); s.userData.fx = 1; return s; });
  return { g, set(t, o) { g.visible = !o.gone; hole.visible = rim.visible = !!o.hole; sk.forEach(s => s.visible = !!o.sockets); cr.forEach((c, i) => c.visible = i < (o.cracks || 0)); m.emissiveIntensity = 1.8 + .8 * Math.sin(t * 9); hz.forEach((s, i) => { const f = Math.floor(t * 12); s.visible = !!o.sparks && H(i * 3 + f) > .5; const a = H(i + f) * 6.28; s.position.set(Math.cos(a) * 1.3, 10.6 + Math.sin(a) * 1.3, 3.2); s.rotation.z = a - PI / 2; }); } };
}
// ---- an energy comet that follows a curved path. draw(path, u, len) shows it with the head at u (0..1)
export function makeComet(col = '#c86aff', r = 1, n = 34) {
  const g = new THREE.Group(), a = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), fx(col, .42), n), b = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.55, 2), glow('#ffffff', 3), n), O = new THREE.Object3D(); a.frustumCulled = b.frustumCulled = false; g.add(a, b); g.visible = false;
  g.draw = (path, u, len = .25, k = 1, t = 0) => { g.visible = k > .01; if (!g.visible) return; for (let i = 0; i < n; i++) { const f = i / (n - 1), w = u - f * len, s = w < 0 || w > 1 ? .0001 : r * k * (1 - f) ** .8 * (1 + .14 * Math.sin(t * 30 + i)); O.position.copy(path.getPoint(Math.max(0, Math.min(1, w)))); O.scale.setScalar(s * (i ? 1 : 1.5)); O.updateMatrix(); a.setMatrixAt(i, O.matrix); O.scale.setScalar(s); O.updateMatrix(); b.setMatrixAt(i, O.matrix); } a.instanceMatrix.needsUpdate = b.instanceMatrix.needsUpdate = true; }; return g;
}
export const curve = pts => new THREE.CatmullRomCurve3(pts, false, 'centripetal');
// ---- disco: coloured floor tiles that flash and a mirror ball
export function makeDisco() {
  const g = new THREE.Group(), T = []; for (let i = -5; i <= 5; i++) for (let j = -2; j <= 3; j++) { const m = at(g, box(5.6, .3, 5.6, null, new THREE.MeshStandardMaterial({ color: '#222', emissive: '#fff', emissiveIntensity: .8 })), i * 5.9, .5, j * 5.9); m.userData.k = i * 3 + j * 5 + 90; T.push(m); }
  const b = new THREE.Group(); at(g, b, 0, 33, -2); at(b, new THREE.Mesh(new THREE.IcosahedronGeometry(3, 2), new THREE.MeshStandardMaterial({ color: '#ffffff', metalness: .9, roughness: .12, flatShading: true, emissive: '#8a9ac8', emissiveIntensity: .35 })), 0, 0, 0); at(b, cyl(.12, 30, '#c8d0dc'), 0, 17, 0); const ray = [...Array(8)].map((_, i) => { const c = new THREE.Mesh(new THREE.ConeGeometry(3.6, 46, 18, 1, true), fx(RB[i % 7], .1)); c.geometry = c.geometry.clone(); c.geometry.translate(0, -23, 0); c.userData.fx = 1; at(g, c, 0, 33, -2); return c; });
  g.set = (t, k) => { const f = Math.floor(t * 3.6); T.forEach(m => { const c = RB[(m.userData.k + f * 3) % 7]; m.material.color.set(c); m.material.emissive.set(c); m.material.emissiveIntensity = (H(m.userData.k + f) > .45 ? .9 : .15) * k; m.scale.y = Math.max(.01, k); m.visible = k > .02; }); b.rotation.y = t * 1.4; b.position.y = 33 + (1 - k) * 24; ray.forEach((c, i) => { c.rotation.set(Math.sin(t * 1.3 + i * 2.1) * .75, 0, Math.cos(t * 1.1 + i * 1.7) * .95); c.material.opacity = .11 * k; }); }; return g;
}
// ---- the way out of the game
export function makeExitDoor() {
  const g = new THREE.Group(); at(g, box(1.6, 17, 2, '#8a0f15'), -5.8, 8.5, 0); at(g, box(1.6, 17, 2, '#8a0f15'), 5.8, 8.5, 0); at(g, box(13.2, 1.8, 2, '#8a0f15'), 0, 17.4, 0); at(g, box(13.6, 3.6, 1.6, '#1b1b22'), 0, 20.2, 0); at(g, label(12.8, 3, 'EXIT GAME', '#e4231b', '#ffffff'), 0, 20.2, .85); const hole = at(g, box(10, 16.4, .3, null, new THREE.MeshBasicMaterial({ color: '#05060c' })), 0, 8.2, -.7); hole.userData.fx = 1; const st = [...Array(14)].map((_, i) => { const s = at(g, ball(.14, null, glow('#ffffff', 2)), (H(i) - .5) * 9, 1 + H(i + 9) * 14, -.45); s.userData.fx = 1; return s; });
  const D = new THREE.Group(); at(g, D, -5, 0, .4); at(D, box(10, 16.4, .7, '#e4731b'), 5, 8.2, 0); for (const y of [4.6, 11.6]) at(D, box(7, 5, .3, '#f29a4a'), 5, y, .35); at(D, ball(.55, '#f2cd37'), 8.8, 8, .7); sh(g); g.open = k => { D.rotation.y = -k * 2.0; }; return g;
}
// ---- a normal guy
export const STARK = { skin: '#eac09b', shirt: '#9aa3ae', shirt2: '#9aa3ae', sleeves: '#9aa3ae', arms: '#eac09b', pants: '#3f5f9a', shoes: '#f4f4f1', hair: '#4a2f1d', eyes: 'dots', belt: '#4a2f1d' };
// ---- three pedestals among the stars for the three cores
export function makePedestals() {
  const g = new THREE.Group(), gold = metal('#f2b81a'); at(g, cyl(30, 1.6, '#2a2050', null, 64), 0, -.8, 0); at(g, cyl(30.6, .5, null, gold, 64), 0, -.4, 0); for (const [x, h, c] of [[-16, 6, '#1d6fd6'], [16, 6, '#c91a09'], [0, 9, '#6b3fa0']]) { at(g, cyl(5, h, c), x, h / 2, 0); at(g, cyl(5.6, .8, null, gold), x, h, 0); at(g, cyl(5.8, .8, null, gold), x, .4, 0); }
  for (const [x, t, w] of [[-16, '1', 3], [16, '3', 3], [0, '2', 3]]) at(g, label(w, w, t, '#ffffff', '#1b1b3a'), x, x ? 3.2 : 4.6, 5.06); return sh(g);
}
// ---- the spa complex: three giant rooms side by side, open to the front, each one a tub
export const SPA = [[-50, 'HOT TUB ROOM', '#e4231b', '#ffb08a', '#ff8a5a', '#ff9a6a'], [0, 'WARM TUB ROOM', '#e08a1a', '#ffe0a8', '#ffcf86', '#3ac8d8'], [50, 'COLD TUB ROOM', '#1d6fd6', '#cfe8ff', '#a8d4ff', '#2a6ae0']];
export const WY = 3.1;
export function makeSpa() {
  const g = new THREE.Group(); at(g, makeIsland(190, 22, '#4f9a3a', '#3a3e43', '#f2cd37'), 0, 0, 58); at(g, box(190, 1, 88, '#4f9a3a'), 0, -.45, 3); at(g, box(170, .2, 30, '#e8e0d0'), 0, .2, 34); const W = 48, D = 36, zc = -6, inst = [];
  SPA.forEach(([x, name, c, ta, tb, wc], r) => {
    at(g, box(W, .4, D, '#e8eef4'), x, .2, zc); for (let i = 0; i < 12; i++) for (let y = 0; y < 6; y++) at(g, box(3.92, 3.92, .8, (i + y) % 2 ? ta : tb), x - 22 + i * 4, 2 + y * 4, zc - D / 2);
    // the giant tub: rim, water
    const TW = 42, TD = 24, z = zc + 3; for (const s of [-1, 1]) { at(g, box(TW, 3.8, 1.8, '#f4f4f1'), x, 1.9, z + s * TD / 2); at(g, box(1.8, 3.8, TD, '#f4f4f1'), x + s * TW / 2, 1.9, z); at(g, box(TW + 2.4, .6, 2.8, c), x, 4, z + s * TD / 2); at(g, box(2.8, .6, TD, c), x + s * TW / 2, 4, z); }
    const wt = new THREE.MeshPhysicalMaterial({ color: wc, emissive: wc, emissiveIntensity: .28, roughness: .06, clearcoat: 1, transparent: true, opacity: .84 }), w = at(g, box(TW - 1, .3, TD - 1, null, wt), x, WY, z); w.userData.fx = 1;
    at(g, box(32, 6.6, .8, '#ffffff'), x, 19, zc - D / 2 + .8); at(g, label(30.6, 5.4, name, c, '#ffffff'), x, 19, zc - D / 2 + 1.3); for (const s of [-1, 1]) { const l = at(g, ball(1.4, null, glow(['#ff8a4a', '#ffe0a0', '#bfe8ff'][r], 1.2)), x + s * 20, 19, zc - D / 2 + 1.6); l.userData.fx = 1; }
    const n = r === 2 ? 16 : 40; for (let i = 0; i < n; i++) { const m = r === 2 ? box(1.7, 1.7, 1.7, null, new THREE.MeshPhysicalMaterial({ color: '#e4f8ff', roughness: .06, clearcoat: 1, transparent: true, opacity: .9 })) : new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .2, depthWrite: false })); m.userData = { fx: r !== 2, r, i, x, z, TW, TD }; g.add(m); inst.push(m); }
  });
  for (const x of [-75, -25, 25, 75]) at(g, box(2, 25, D, '#f2e8d8'), x, 12.5, zc); at(g, box(154, 1.6, D + 4, '#f4f4f1'), 0, 25.6, zc); at(g, box(156, 1.2, D + 5, '#2fa8c8'), 0, 26.9, zc); const sg = new THREE.Group(); at(sg, box(82, 12.5, 1.4, '#12708a'), 0, 0, 0); at(sg, label(79, 10.4, 'THE VICTORY SPA', '#1f9fb8', '#ffffff'), 0, 0, .75); at(g, sg, 0, 34, 8); for (const s of [-1, 1]) at(g, box(1.4, 7, 1.4, '#c8d0dc'), s * 30, 29, 7);
  // toys in the water
  const fl = [['#ff4f8b', -13, 2], ['#2fbf4a', 14, 1]].map(([c, x, z]) => { const r = new THREE.Mesh(new THREE.TorusGeometry(2, .7, 12, 30), plastic(c)); r.rotation.x = PI / 2; const o = new THREE.Group(); o.add(r); return at(g, o, x, WY, z - 8); }); [[-17, 5], [17, 6], [-60, 4], [62, 4]].forEach(([x, z], i) => { const d = new THREE.Group(); at(d, ball(1.2, '#f2cd37'), 0, .7, 0).scale.set(1, .8, 1.25); at(d, ball(.8, '#f2cd37'), 0, 2, .7); at(d, cone(.33, .8, '#ff7a1a'), 0, 1.9, 1.6).rotation.x = PI / 2; for (const s of [-1, 1]) at(d, ball(.14, '#1b1b22'), s * .38, 2.3, 1.3); at(g, d, x, WY, z, i * 1.3); fl.push(d); }); for (const s of [-1, 1]) at(g, makeTree(8), s * 84, 0, 10).scale.setScalar(1.3);
  sh(g); g.set = t => { fl.forEach((f, i) => { f.position.y = WY + .2 + Math.sin(t * 1.8 + i * 1.9) * .2; f.rotation.y = i + t * .25; }); inst.forEach(m => { const { r, i, x, z, TW, TD } = m.userData; if (r === 2) { m.position.set(x + (H(i) - .5) * (TW - 6), WY + .35 + Math.sin(t * 1.5 + i) * .2, z + (H(i + 9) - .5) * (TD - 6)); m.rotation.set(Math.sin(t + i) * .3, i, .2); return; } const sm = i < 22, u = (t * (sm ? .8 : r ? .2 : .34) + H(i)) % 1; m.position.set(x + (H(i + 2) - .5) * (TW - 4) + Math.sin(t + i) * .4, WY + (sm ? u * .5 : u * 11), z + (H(i + 9) - .5) * (TD - 4)); m.scale.setScalar(sm ? .2 + u * .4 : .6 + u * 1.9); m.material.opacity = (sm ? .6 : r ? .09 : .17) * Math.sin(u * PI); }); }; return g;
}
// ---- the picture on every screen: first the movie, then the news
export function makeShow() {
  const W = 640, HH = 360, c = document.createElement('canvas'); c.width = W; c.height = HH; const x = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
  const R = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h); }, txt = (s, px, py, f, col, mw = 610) => { x.font = `700 ${f}px Fredoka`; x.lineWidth = f * .16; x.strokeStyle = '#1b1030'; x.lineJoin = 'round'; x.strokeText(s, px, py, mw); x.fillStyle = col; x.fillText(s, px, py, mw); };
  const ricky = (px, py, k, a = .3) => { x.save(); x.translate(px, py); x.scale(k, k); R('#f2cd37', -26, -50, 52, 66); R('#1d3f8a', -20, 6, 18, 34); R('#1d3f8a', 2, 6, 18, 34); R('#1d6fd6', -22, -48, 44, 56); for (const s of [-1, 1]) { x.save(); x.translate(s * 28, -44); x.rotate(-s * a); R('#1d6fd6', -8, -4, 16, 26); R('#f0c8a0', -8, 22, 16, 14); x.restore(); } R('#f0c8a0', -23, -96, 46, 46); R('#5a3a22', -23, -96, 46, 11); R('#1b1b22', -13, -76, 7, 10); R('#1b1b22', 6, -76, 7, 10); R('#a03a2a', -10, -60, 20, 5); x.fillStyle = '#ffc81a'; x.beginPath(); x.moveTo(-24, -94); x.lineTo(-24, -118); x.lineTo(-12, -106); x.lineTo(0, -124); x.lineTo(12, -106); x.lineTo(24, -118); x.lineTo(24, -94); x.fill(); x.restore(); };
  const suit = (px, py, k, a, r = 0) => { x.save(); x.translate(px, py); x.rotate(r); x.scale(k, k); R('#b3121b', -34, 0, 26, 60); R('#b3121b', 8, 0, 26, 60); R('#d9a31a', -36, 34, 30, 28); R('#d9a31a', 6, 34, 30, 28); R('#b3121b', -44, -70, 88, 72); R('#d9a31a', -28, -58, 56, 36); x.fillStyle = '#bff4ff'; x.beginPath(); x.arc(0, -40, 10, 0, 7); x.fill(); for (const s of [-1, 1]) { x.save(); x.translate(s * 56, -62); x.rotate(-s * a); R('#d9a31a', -15, -10, 30, 26); R('#b3121b', -12, 16, 24, 26); R('#d9a31a', -15, 42, 30, 24); x.restore(); } R('#b3121b', -18, -100, 36, 30); R('#d9a31a', -13, -92, 26, 20); R('#c8f6ff', -10, -88, 20, 5); x.restore(); };
  const set = (t, T0, news, defeat, end) => { x.textAlign = 'center'; x.textBaseline = 'middle'; const e = t - T0;
    if (t < news) { if (e < 1.6) { R('#1a0f3a', 0, 0, W, HH); for (let k = 0; k < 16; k++) { x.fillStyle = k % 2 ? '#6b1fa0' : '#4a1480'; x.beginPath(); x.moveTo(W / 2, HH / 2); x.arc(W / 2, HH / 2, 480, k * PI / 8 + t * .4, (k + 1) * PI / 8 + t * .4); x.fill(); } txt('THE HULKBUSTER', W / 2, 130, 72, '#ffd23a'); txt('SHOWDOWN', W / 2, 212, 88, '#ffffff'); txt('the movie', W / 2, 290, 40, '#ff9ae8'); }
      else { const u = ((e - 1.6) % 2.2) / 2.2, hit = u > .5; R(hit ? '#ffd27a' : '#ff9a6a', 0, 0, W, HH); R('#c9a86e', 0, 292, W, 68); suit(450 + (hit ? (u - .5) * 190 : 0), 262 - (hit ? Math.sin((u - .5) * 6) * 40 : 0), 1.25, hit ? 2 : .5 + Math.sin(t * 9) * .3, hit ? (u - .5) * 1.6 : 0); const k = Math.min(1, u / .5); ricky(120 + k * 200, 264 - Math.sin(k * PI) * 90, 1.1, 1.8); if (hit) txt('POW!', W / 2, 78, 110, '#ffd23a'); } }
    else if (t < end) { R('#0f2a6a', 0, 0, W, HH); for (let i = 0; i < 9; i++) R(i % 2 ? '#14357f' : '#112f74', i * 72, 0, 72, HH); R('#ffffff', 372, 26, 236, 176); R('#ffb070', 380, 34, 220, 160); x.save(); x.beginPath(); x.rect(380, 34, 220, 160); x.clip(); if (t < defeat) suit(490, 150, .85, .5 + Math.sin(t * 8) * .4); else { suit(490, 168, .85, 2.4, 1.2); x.strokeStyle = '#e4231b'; x.lineWidth = 16; x.beginPath(); x.moveTo(400, 48); x.lineTo(580, 180); x.moveTo(580, 48); x.lineTo(400, 180); x.stroke(); } x.restore(); ricky(180, 232, 1.45, .3 + Math.abs(Math.sin(t * 5)) * .5); R('#8a5a33', 40, 236, 290, 40); R('#e4231b', 0, 268, W, 92); R('#ffffff', 0, 268, 190, 92); x.fillStyle = '#e4231b'; x.font = '700 40px Fredoka'; x.fillText('NEWS', 95, 316); x.fillStyle = '#ffffff'; x.font = '700 40px Fredoka'; x.fillText(t < defeat ? 'BREAKING NEWS!' : 'IRON MAN DEFEATED!', 414, 316, 420); }
    else { R('#6b1fa0', 0, 0, W, HH); for (let i = 0; i < 40; i++) { x.fillStyle = RB[i % 7]; x.fillRect(H(i) * W, (H(i + 50) * HH + t * 90) % HH, 12, 8); } txt('SEE YOU', W / 2, 130, 110, '#ffd23a'); txt('NEXT TIME!', W / 2, 245, 104, '#ffffff'); }
    tex.needsUpdate = true; };
  return { mat, set, screen(w) { const g = new THREE.Group(), h = w * 9 / 16; at(g, box(w * 1.035, h * 1.06, w * .02, '#1b1b22'), 0, 0, -w * .012); const s = at(g, new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat), 0, 0, 0); s.userData.fx = 1; for (const k of [-1, 1]) at(g, box(w * .025, h * .5, w * .025, '#26292c'), k * w * .4, -h * .74, -w * .015); return sh(g); } };
}
// ---- the news studio
export function makeStudio() {
  const g = new THREE.Group(); at(g, box(110, 1, 60, '#26305a'), 0, -.5, 0); at(g, cyl(17, .4, '#3a4a8a', null, 48), 0, .2, 4); at(g, box(110, 44, 1.4, '#132a6a'), 0, 21, -20); for (let i = 0; i < 12; i++) at(g, box(4, 44, .5, i % 2 ? '#1a3786' : '#16307a'), -52 + i * 9.4, 21, -19.2); for (let i = 0; i < 9; i++) { const m = at(g, box(108, .35, .3, null, glow(i % 2 ? '#ff4ad8' : '#3ad8ff', 1.1)), 0, 3 + i * 4.8, -18.8); m.userData.fx = 1; }
  const s = new THREE.Group(); at(s, box(27, 6.4, .8, '#ffffff'), 0, 0, 0); at(s, label(26, 5.4, 'SERVER NEWS', '#e4231b', '#ffffff'), 0, 0, .45); at(g, s, -15, 22, -17.6); at(g, brick(20, 5, '#f4f6fa', { h: 4.4, tile: true }), 0, 0, 8); at(g, brick(22, 6, '#1d6fd6', { h: .8, tile: true }), 0, 4.4, 8); const l = at(g, label(16, 3, 'NEWS', '#e4231b', '#ffffff'), 0, 2.2, 10.56); at(g, box(2.6, .14, 3.2, '#ffffff'), -3.4, 5.32, 8.4, .2); at(g, box(2.6, .14, 3.2, '#f4f0e0'), 3.6, 5.32, 8.6, -.15);
  const mic = new THREE.Group(); at(mic, cyl(.1, 2.6, '#26282d'), 0, 1.3, 0); at(mic, ball(.45, '#1b1b22'), 0, 2.8, 0); at(g, mic, 5.6, 5.2, 9.2); return sh(g);
}
