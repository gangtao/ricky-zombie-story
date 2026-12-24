// Season 26 (The Unmatched Champion) toys and places: the Nether, the joined realm, the titans, the energy barriers,
// the drain machine, the Aura Sword, the champion's crown and belt, and the stage among the stars.
import * as THREE from 'three';
import { BRICK, PLATE, brick, plastic } from './bricks.js';
import { glow } from './figs.js';
import { makeIsland } from './figs7.js';
import { makeNetherFort, makeLava, makeFarm, makeFireTower } from './figs10.js';
import { makeTree } from './figs12.js';
import { makeHouse } from './figs17c.js';
import { makeNetherChunk } from './figs23.js';
const PI = Math.PI, H = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const sh = g => { g.traverse(m => { if (m.isMesh && !m.userData.fx) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c));
const cyl = (r, h, c, mat, n = 28) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, n), mat || plastic(c));
const cone = (r, h, c, mat, n = 20) => new THREE.Mesh(new THREE.ConeGeometry(r, h, n), mat || plastic(c));
const at = (par, o, x, y, z, ry = 0) => { const m = o.root || o; m.position.set(x, y, z); if (ry) m.rotation.y = ry; par.add(m); return m; };
const metal = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .3, metalness: .45, clearcoat: .5, ...o });
const fx = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
const label = (w, h, txt, bg, col) => { const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w); const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, 1024, c.height); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `700 ${c.height * .74}px Fredoka`; x.fillStyle = col; x.fillText(txt, 512, c.height * .54, 960); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: .6, side: THREE.DoubleSide })); };
const RB = ['#ff4f6a', '#ff9a2a', '#ffd83a', '#3fd05a', '#2a9aff', '#a85aff', '#ff6ad0'];

// ---- the Nether server: dark red ground, a fortress, a farm full of fireballs, lava all around
export function makeNether() {
  const g = new THREE.Group(); at(g, makeIsland(124, 64, '#5a1c18', '#2a0c0c', '#ff7a1a'), 0, 0, 0);
  const lava = makeLava(420, 420); at(g, lava, 0, -13, 0); for (const [x, z, w, d] of [[-8, -20, 16, 10], [52, 14, 14, 12], [-54, 20, 12, 10]]) at(g, makeLava(w, d), x, .12, z);
  const fort = makeNetherFort(); at(g, fort.root, 24, 0, -15); fort.root.scale.setScalar(1.15);
  const farm = makeFarm(); at(g, farm, -34, 0, -10); farm.scale.setScalar(1.35);
  for (const [x, z, h] of [[-54, -16, 14], [54, -8, 12], [-14, -26, 10]]) at(g, makeFireTower(h), x, 0, z);
  return { root: g, fort: fort.root, lava };
}
// ---- two worlds that slide together: set(1) = far apart, set(0) = one realm
export function makeRealm() {
  const g = new THREE.Group(), A = new THREE.Group(), B = new THREE.Group(); g.add(A, B);
  at(A, makeIsland(64, 60, '#4f9a3a', '#3a3e43', '#f2cd37'), -32, 0, 0); at(A, makeHouse('#cfe0ff', '#1d6fd6'), -46, 0, -20).scale.setScalar(1.2); at(A, makeHouse('#efe6d2', '#a0522d'), -24, 0, -21).scale.setScalar(1.2);
  [[-58, -10, 8], [-10, -25, 8], [-58, 18, 7]].forEach(([x, z, h]) => at(A, makeTree(h), x, 0, z)); at(B, makeNetherChunk(), 20, 0, 0); at(B, makeNetherChunk(), 60, 0, 0).rotation.y = PI;
  const seam = [...Array(15)].map((_, i) => { const m = at(g, box(1.6, .6, 3.6, null, glow(i % 2 ? '#ffd23a' : '#7ff0ff', 1.8)), 0, .4, -28 + i * 4); m.userData.fx = 1; return m; });
  g.set = (t, u, lit) => { A.position.x = -u * 34; B.position.x = u * 34; A.position.y = Math.sin(t * 1.3) * u * 1.5; B.position.y = -Math.sin(t * 1.3 + 1) * u * 1.5; seam.forEach((m, i) => { m.visible = lit > .01; m.scale.set(1, 1 + Math.abs(Math.sin(t * 6 + i)) * lit * 2, 1); }); };
  sh(g); seam.forEach(m => { m.castShadow = false; }); return g;
}
// ---- a titan as tall as a house. kind 0: round studs in every colour; kind 1: big square cubes of grass, earth and stone
export function makeTitan(kind = 0, seed = 0) {
  const root = new THREE.Group(), body = new THREE.Group(), parts = []; root.add(body); let k = seed;
  const C = kind ? ['#5fae45', '#8a5f3c', '#8a8f98', '#4a9f44'] : RB, next = () => C[k++ % C.length];
  const P = (par, w, h, d, x, y, z, c = next()) => { const p = new THREE.Group(); at(p, box(w - .08, h - .08, d - .08, c), 0, 0, 0); if (!kind) for (const sx of w > 3 ? [-1, 1] : [0]) at(p, cyl(.75, .5, c), sx * w / 4, h / 2 + .2, 0); else for (let i = 0; i < 5; i++) at(p, box(w * .24, h * .22, .12, C[(k + i) % 4]), (H(k * 7 + i) - .5) * w * .7, (H(k * 3 + i) - .5) * h * .7, d / 2); at(par, p, x, y, z); parts.push(p); return p; };
  P(body, 8, 3.4, 5, 0, 7.6, 0); P(body, 9.4, 3.4, 5.6, 0, 10.9, 0); P(body, 10.4, 3.2, 5.8, 0, 14.1, 0);
  const head = new THREE.Group(); at(body, head, 0, 18.6, .3); P(head, 5.8, 5.6, 5.4, 0, 0, 0, kind ? '#5fae45' : '#ffd83a'); const eg = glow(kind ? '#7dff7a' : '#ff3a8a', 2.4);
  for (const s of [-1, 1]) { const e = at(head, box(1.3, kind ? 1.3 : 1.7, .3, null, eg), s * 1.35, .6, 2.8); e.rotation.z = kind ? 0 : s * .25; e.userData.fx = 1; } at(head, box(2.9, .8, .3, '#1b1b22'), 0, -1.5, 2.8); if (!kind) for (const s of [-1, 1]) at(head, cone(.9, 2.4, null, metal('#f2cd37'), 4), s * 2, 3.8, 0); else at(head, box(6.4, 1.2, 6, '#3f8f3a'), 0, 3, 0);
  const legs = [-1, 1].map(s => { const g = new THREE.Group(); at(root, g, s * 2.4, 6, 0); P(g, 3.6, 3, 4, 0, -1.4, 0); P(g, 4, 3, 5, 0, -4.4, .4); return g; });
  const arms = [-1, 1].map(s => { const g = new THREE.Group(); at(body, g, s * 6.9, 14.6, 0); P(g, 3.6, 3.4, 4, 0, 0, 0); P(g, 3, 3.4, 3.4, 0, -3.4, 0); P(g, 4.2, 3.8, 4.4, 0, -7, 0); return g; });
  sh(root); const base = parts.map((m, i) => ({ m, p: m.position.clone(), d: new THREE.Vector3(H(i + seed) * 2 - 1, .6 + H(i * 3) * .9, H(i * 5 + 1) * 1.6 - .4).normalize() }));
  function pose(p) {
    root.visible = p.vis !== false; if (!root.visible) return; root.position.set(p.x, p.y ?? 0, p.z); root.rotation.y = p.ry ?? 0; root.scale.setScalar(p.scale ?? 1); body.rotation.set(p.lean ?? 0, 0, p.roll ?? 0); body.position.y = p.bob ?? 0; head.rotation.set(p.nod ?? 0, p.look ?? 0, 0);
    const w = p.walk ?? 0; legs[0].rotation.x = Math.sin(w) * .4; legs[1].rotation.x = -Math.sin(w) * .4; const f = a => Array.isArray(a) ? a : [a ?? 0, .1]; const aL = f(p.armL), aR = f(p.armR); arms[0].rotation.set(aL[0], 0, -aL[1]); arms[1].rotation.set(aR[0], 0, aR[1]);
    const b = p.breakU ?? 0; base.forEach(({ m, p: q, d }, i) => { m.position.copy(q); m.rotation.set(0, 0, 0); if (b > 0) { m.position.addScaledVector(d, b * 18); m.position.y -= b * b * 20; m.rotation.set(b * 5 * d.z, 0, b * 5 * d.x); } m.scale.setScalar(1 - Math.max(0, b - .6) * 2.4); }); head.children.forEach((m, i) => { if (i) m.visible = b < .02; });
  }
  return { root, body, head, arms, pose };
}
// ---- a wall of light that can be cut along a slant. It stands across the x axis
export function makeBarrier(col) {
  const g = new THREE.Group(), W = 11, h0 = 5, h1 = 11, T = 18, up = new THREE.Group(), dn = new THREE.Group(); g.add(up, dn);
  const shp = pts => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); return s; };
  const m = new THREE.MeshPhysicalMaterial({ color: col, emissive: col, emissiveIntensity: .55, transparent: true, opacity: .62, roughness: .15, side: THREE.DoubleSide }), e = glow('#ffffff', 1.6);
  for (const [G, pts] of [[dn, [[-W, 0], [W, 0], [W, h1], [-W, h0]]], [up, [[-W, h0], [W, h1], [W, T], [-W, T]]]]) { const s = new THREE.Mesh(new THREE.ExtrudeGeometry(shp(pts), { depth: 1, bevelEnabled: false }), m); s.rotation.y = PI / 2; s.position.x = -.5; s.userData.fx = 1; G.add(s); }
  for (let i = -2; i <= 2; i++) for (const [G, y, h] of [[dn, 0, h0 + (-i / 2 + 1) * 3], [up, h0 + (-i / 2 + 1) * 3, 0]]) { const H2 = G === dn ? h : T - y, b = at(G, box(1.2, H2, .3, null, e), 0, y + H2 / 2, i * (W / 2.05)); b.userData.fx = 1; }
  for (const s of [-1, 1]) at(g, brick(2, 2, '#26282d', { h: 19 }), 0, 0, s * (W + 1));
  g.cut = u => { up.position.set(u * 2, u * 1.5 - u * u * 7, u * 13); up.rotation.x = u * .9; up.visible = u < .98; dn.scale.y = Math.max(.02, 1 - Math.max(0, u - .4) * 1.65); dn.visible = u < .98; m.opacity = .62 * (1 - u * .7); m.emissiveIntensity = .55 + (u > 0 ? 1.4 * (1 - u) : 0); }; return g;
}
// ---- a shiny heart
export function makeHeart(r = 1, col = '#ff4a7a') {
  const s = new THREE.Shape(); s.moveTo(0, -1.1); s.bezierCurveTo(-2.2, .4, -1.3, 1.7, 0, .75); s.bezierCurveTo(1.3, 1.7, 2.2, .4, 0, -1.1);
  const geo = new THREE.ExtrudeGeometry(s, { depth: .4, bevelEnabled: true, bevelSize: .15, bevelThickness: .15, bevelSegments: 4, curveSegments: 20 }); geo.translate(0, 0, -.2);
  const g = new THREE.Group(), m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: col, emissive: col, emissiveIntensity: .8, roughness: .15, clearcoat: 1 })); m.scale.setScalar(r); g.add(m); return g;
}
// ---- the infinity sign
export function makeInfinity(R = 3.4) {
  const pts = [...Array(80)].map((_, i) => { const a = i / 80 * PI * 2, d = 1 + Math.sin(a) ** 2; return new THREE.Vector3(R * 1.35 * Math.cos(a) / d, R * 1.35 * Math.sin(a) * Math.cos(a) / d, Math.sin(a) * .5); });
  const c = new THREE.CatmullRomCurve3(pts, true), g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 160, .34, 12, true), glow('#ffe27a', 2.4))); const o = new THREE.Mesh(new THREE.TubeGeometry(c, 160, .7, 12, true), fx('#5ae8ff', .3)); g.add(o); const b = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.62, 16, 12), glow('#ffffff', 3)); g.add(m); return m; });
  g.set = t => b.forEach((m, i) => m.position.copy(c.getPointAt((t * .35 + i / 3) % 1))); return g;
}
// ---- the drain machine: it wants to suck out all the energy
export function makeDrain() {
  const g = new THREE.Group(), B = new THREE.Group(); g.add(B); at(B, box(9, 8, 7, '#3a3e58'), 0, 4.4, 0); at(B, box(9.8, 1, 7.8, '#1b1b22'), 0, .5, 0); at(B, box(9.8, .8, 7.8, '#a01aa8'), 0, 8.8, 0); at(B, label(7.4, 1.9, 'DRAIN-O-MATIC', '#1b1b22', '#ff8af0'), 0, 7, 3.56);
  const tank = at(B, cyl(2.3, 5, null, new THREE.MeshPhysicalMaterial({ color: '#c8e8ff', transparent: true, opacity: .35, roughness: .05 })), 0, 11.6, 0), liq = at(B, cyl(2, 1, null, glow('#ffd23a', 1.8)), 0, 9.2, 0); tank.userData.fx = 1; const dial = at(B, cyl(1.7, .3, '#f8fafc'), 0, 3.6, 3.6); dial.rotation.x = PI / 2; const nd = new THREE.Group(); at(B, nd, 0, 3.6, 3.85); at(nd, box(.24, 1.5, .12, '#e4231b'), 0, .6, 0);
  const hose = new THREE.CatmullRomCurve3([[-4.4, 5, 0], [-7, 7.5, .6], [-9.4, 7.4, 1], [-11.4, 5.4, 1.4]].map(p => new THREE.Vector3(...p))); B.add(new THREE.Mesh(new THREE.TubeGeometry(hose, 40, .6, 12), plastic('#26282d'))); const n = at(B, cone(1.5, 2.6, null, metal('#c84ad8')), -12, 4.7, 1.5); n.rotation.z = -.6;
  sh(g); g.set = (t, u, sw) => { nd.rotation.z = 1.9 - u * 3.8 + Math.sin(t * 40) * u * .15; liq.scale.y = .1 + u * 4.8; liq.position.y = 9.2 + u * 2.4; const s = 1 + sw * .35 + Math.sin(t * 38) * .03 * (u > .05 ? 1 : 0); B.scale.set(s, 1 + sw * .2, s); B.rotation.z = Math.sin(t * 46) * .03 * u; }; g.nozzle = new THREE.Vector3(-12.6, 4, 1.6); return g;
}
// ---- the Aura Sword: a blade of pure energy. The grip is at the origin and the blade points to -y, like the other held things
export function makeAuraSword() {
  const g = new THREE.Group(), gold = metal('#f6c62a', { metalness: .6 }), core = glow('#ffffff', 2.6), m1 = new THREE.MeshPhysicalMaterial({ color: '#ffd84a', emissive: '#ffb81a', emissiveIntensity: 1.1, transparent: true, opacity: .85, roughness: .08, clearcoat: 1 });
  at(g, cyl(.32, 2.8, '#2a2050'), 0, 0, 0); at(g, new THREE.Mesh(new THREE.OctahedronGeometry(.62), glow('#5ae8ff', 2)), 0, 1.8, 0); at(g, box(3.4, .7, 1, null, gold), 0, -1.6, 0); for (const s of [-1, 1]) { const w = at(g, cone(.55, 2.2, null, gold, 4), s * 2.2, -1.9, 0); w.rotation.z = s * 2.0; } at(g, new THREE.Mesh(new THREE.OctahedronGeometry(.75), glow('#5ae8ff', 2.2)), 0, -1.6, .4);
  const bl = new THREE.Group(); at(g, bl, 0, -1.9, 0); at(bl, box(1.5, 7.6, .5, null, m1), 0, -3.8, 0); const tp = at(bl, cone(1.06, 2.6, null, m1, 4), 0, -8.9, 0); tp.rotation.set(PI, PI / 4, 0); tp.scale.z = 1; at(bl, box(.4, 8.6, .66, null, core), 0, -4.2, 0);
  const h1 = at(bl, new THREE.Mesh(new THREE.CapsuleGeometry(1.35, 8, 6, 20), fx('#ffd23a', .22)), 0, -4.7, 0), h2 = at(bl, new THREE.Mesh(new THREE.CapsuleGeometry(2, 8.4, 6, 20), fx('#5ae8ff', .13)), 0, -4.7, 0); [h1, h2].forEach(m => m.userData.fx = 1);
  const rg = [0, 1, 2].map(i => { const t = at(bl, new THREE.Mesh(new THREE.TorusGeometry(1.5, .12, 8, 32), glow(i % 2 ? '#ffd23a' : '#5ae8ff', 2.2)), 0, -2, 0); t.rotation.x = PI / 2; t.userData.fx = 1; return t; });
  sh(g); g.tipY = -12.1; g.set = (t, k = 1) => { bl.scale.set(Math.max(.01, Math.min(1, k * 1.4)), Math.max(.01, k), Math.max(.01, Math.min(1, k * 1.4))); h1.scale.set(1 + .12 * Math.sin(t * 13), 1, 1 + .12 * Math.sin(t * 13)); h2.scale.set(1 + .15 * Math.sin(t * 9 + 1), 1, 1 + .15 * Math.sin(t * 9 + 1)); rg.forEach((r, i) => { const u = (t * .7 + i / 3) % 1; r.position.y = -.6 - u * 8; r.scale.setScalar(1.05 - u * .45); }); m1.emissiveIntensity = 1 + .3 * Math.sin(t * 11); }; return g;
}
// ---- the light that flies off the blade: a bright crescent, open towards -x
export function makeSlash(col = '#ffd23a') {
  const g = new THREE.Group(), cr = (r, c, o) => { const s = new THREE.Shape(); s.absarc(0, 0, r, -1.25, 1.25, false); s.absarc(-r * .42, 0, r * 1.02, 1.13, -1.13, true); const m = new THREE.Mesh(new THREE.ShapeGeometry(s, 40), fx(c, o)); m.userData.fx = 1; g.add(m); return m; }; const a = [cr(10, col, .75), cr(10.6, '#5ae8ff', .4), cr(9.4, '#ffffff', .7)];
  a[1].position.z = -.1; a[2].position.z = .1; g.fade = k => { g.visible = k > .01; a.forEach((m, i) => m.material.opacity = [.75, .4, .7][i] * k); }; return g;
}
// ---- the round stage among the stars
export function makeStage() {
  const g = new THREE.Group(), gold = metal('#f2b81a'); at(g, cyl(35, 2, '#2a2050', null, 64), 0, -1, 0); at(g, cyl(35.6, .7, null, gold, 64), 0, -.55, 0); at(g, cyl(30, .3, '#f4f0ff', null, 64), 0, .1, 0); at(g, cyl(12, .34, '#6b3fa0', null, 48), 0, .13, 0); for (let k = 0; k < 4; k++) at(g, cyl(29 - k * 6.5, 3, k % 2 ? '#3a3e58' : '#4a3a7a', null, 40), 0, -3.5 - k * 3, 0);
  const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 4.4 : 10, a = i * PI / 5 + PI / 2; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const st = at(g, new THREE.Mesh(new THREE.ShapeGeometry(s), gold), 0, .34, 0); st.rotation.x = -PI / 2; st.rotation.z = PI;
  for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; at(g, cyl(.9, .7, null, glow(RB[i % 7], 1.3)), Math.cos(a) * 32.6, .3, Math.sin(a) * 32.6).userData.fx = 1; } return sh(g);
}
// ---- the champion's crown and belt
export function makeChampCrown() {
  const g = new THREE.Group(), Y = metal('#ffc81a', { metalness: .65 }); at(g, box(2.5, .8, 2.5, null, Y), 0, .4, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, big = i % 2 === 0; at(g, cone(.42, big ? 2.6 : 1.8, null, Y, 4), Math.cos(a) * 1.15, big ? 1.9 : 1.5, Math.sin(a) * 1.15); at(g, new THREE.Mesh(new THREE.SphereGeometry(big ? .26 : .18, 14, 10), glow(RB[i % 7], 1.6)), Math.cos(a) * 1.15, big ? 3.3 : 2.5, Math.sin(a) * 1.15); }
  const inf = makeInfinity(3.4); inf.scale.setScalar(.27); at(g, inf, 0, 1.0, 1.5); inf.set(0); return sh(g);
}
export function makeBelt() { const g = new THREE.Group(); at(g, box(2.9, .62, 1.75, '#1b1b22'), 0, 0, 0); at(g, new THREE.Mesh(new THREE.CylinderGeometry(.72, .72, .25, 24), metal('#ffc81a', { metalness: .65 })), 0, 0, .95).rotation.x = PI / 2; at(g, new THREE.Mesh(new THREE.OctahedronGeometry(.32), glow('#5ae8ff', 1.8)), 0, 0, 1.1); return sh(g); }
export function makeAntiBlock() { const g = new THREE.Group(); at(g, box(7, 6, 7, '#1b1b3a'), 0, 3, 0); at(g, box(7.8, .5, 7.8, null, glow('#5ae8ff', 1.4)), 0, 6, 0); at(g, label(6.8, 2.2, 'ANTI-CDO', '#1b1b3a', '#7ff0ff'), 0, 3, 3.56); return sh(g); }
