// Season 24 (The King Phantom) toys and places: phantoms and their king, the phantom ray, Spider-Man's flying machine,
// the sky deck, a wild new corner, the plaza, the golden statue, the fused Hulkbuster, the giant cake and the movie.
import * as THREE from 'three';
import { BRICK, PLATE, brick, plastic } from './bricks.js';
import { glow } from './figs.js';
import { makeIsland } from './figs7.js';
import { makeHulk } from './figs11.js';
import { makeTree } from './figs12.js';
import { makeFlag, makeTopHat } from './figs14m.js';
import { makeHouse } from './figs17c.js';
import { makeCake, makeBigShield } from './figs22.js';
const PI = Math.PI, H = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const sh = g => { g.traverse(m => { if (m.isMesh && !m.userData.fx) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c));
const cyl = (r, h, c, mat, n = 28) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, n), mat || plastic(c));
const cone = (r, h, c, mat, n = 20) => new THREE.Mesh(new THREE.ConeGeometry(r, h, n), mat || plastic(c));
const ball = (r, c, mat) => new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat || plastic(c));
const at = (par, m, x, y, z, ry = 0) => { m.position.set(x, y, z); if (ry) m.rotation.y = ry; par.add(m); return m; };
const metal = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .35, metalness: .4, clearcoat: .5, ...o });
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const card = (w, h, tex) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: .6, side: THREE.DoubleSide }));
const label = (w, h, lines, bg = '#fff4d8', col = '#3a2a1a') => card(w, h, ctex(1024, Math.round(1024 * h / w), (x, W, HH) => { x.fillStyle = bg; x.fillRect(0, 0, W, HH); x.textAlign = 'center'; x.textBaseline = 'middle'; const n = lines.length, s = HH / n * .74; x.font = `700 ${s}px Fredoka`; x.fillStyle = col; lines.forEach((l, i) => x.fillText(l, W / 2, HH * (i + .5) / n + s * .05, W - 60)); }));

// ---- a phantom: a blue brick sky ray with two-part wings and a long tail, nose towards +z. The king also gets a crown,
// thick armor plates, and (after the upgrade) spikes and wing cannons
export function makePhantom(king = false) {
  const root = new THREE.Group(), g = new THREE.Group(); root.add(g);
  const A = metal(king ? '#2b3a78' : '#3f62a8', { metalness: .1 }), B = metal(king ? '#4a5cb0' : '#6f93d4', { metalness: .1 }), eyeM = glow('#7dff5a', 2.2), P = metal('#8a92a0'), PD = metal('#5a6270'), up = glow('#c04cff', 1.5);
  at(g, box(4.2, 2.2, 7, null, A), 0, 0, 0); at(g, box(3, .5, 6, null, B), 0, -1.2, .2); at(g, box(3.2, 1.8, 2.6, null, A), 0, .1, 4.4); at(g, box(2.4, .5, .4, '#141826'), 0, -.45, 5.75);
  for (const s of [-1, 1]) { const e = at(g, box(.95, .5, .2, null, eyeM), s * .85, .45, 5.75); e.rotation.z = s * .35; at(g, box(.35, .6, .3, '#f4f4f1'), s * .7, -.85, 5.8); }
  const tail = []; { let par = g, z = -3.5; for (let i = 0; i < 4; i++) { const t = new THREE.Group(); at(par, t, 0, 0, z); at(t, box(1.9 - i * .38, .9 - i * .12, 3, null, i % 2 ? B : A), 0, 0, -1.4); tail.push(t); par = t; z = -2.8; } at(par, box(2.8, .3, 1.5, null, B), 0, 0, -3.2); }
  const armor = new THREE.Group(), spikes = new THREE.Group(); g.add(armor, spikes);
  const wings = [-1, 1].map(s => { const w = new THREE.Group(), w2 = new THREE.Group(); at(g, w, s * 2, .2, 0); at(w, box(5.6, .8, 6.2, null, A), s * 2.7, 0, -.1); at(w, box(5, .3, 1, null, B), s * 2.7, .3, 2.9); at(w, w2, s * 5.4, 0, 0); at(w2, box(5, .6, 4.4, null, B), s * 2.4, 0, -.7); at(w2, box(2.6, .5, 2.6, null, A), s * 5.6, 0, -1.4);
    if (king) { for (let i = 0; i < 2; i++) at(w, box(2.3, .5, 5.2, null, i ? PD : P), s * (1.5 + i * 2.5), .62, -.1); at(w2, box(3.4, .4, 3.4, null, P), s * 1.9, .5, -.7); w.userData.sp = [cone(.7, 3, null, up, 6), cone(.55, 2.4, null, up, 6), cyl(.62, 4, '#26292c')]; at(w, w.userData.sp[0], s * 1.6, 2.2, -.6); at(w, w.userData.sp[1], s * 4.1, 2, -.6); at(w, w.userData.sp[2], s * 3.2, -.9, 2.4).rotation.x = PI / 2; const mz = at(w.userData.sp[2], cyl(.72, .5, null, up), 0, 2, 0); void mz; }
    return [w, w2]; });
  let crown;
  if (king) {
    for (let i = 0; i < 3; i++) at(armor, box(4.8 - i * .3, .6, 2.1, null, i % 2 ? PD : P), 0, 1.35, 2 - i * 2.3); at(armor, box(3.6, .5, 2.2, null, P), 0, 1.2, 4.3); for (const s of [-1, 1]) at(armor, box(.5, 1.9, 6.2, null, PD), s * 2.35, 0, -.2);
    crown = new THREE.Group(); const Y = metal('#f2c21a', { metalness: .6 }); at(crown, cyl(1.35, .8, null, Y), 0, .4, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; at(crown, cone(.42, 1.4, null, Y, 5), Math.cos(a) * 1.05, 1.4, Math.sin(a) * 1.05); at(crown, ball(.2, null, glow(i % 2 ? '#ff3a5a' : '#5ae8ff', 1.4)), Math.cos(a) * 1.38, .42, Math.sin(a) * 1.38); } at(g, crown, 0, 1.4, 4.1); crown.rotation.x = .12;
    for (let i = 0; i < 4; i++) at(spikes, cone(.6 - i * .06, 2.8 - i * .4, null, up, 6), 0, 2.6 - i * .15, 1.6 - i * 1.7); at(spikes, box(.3, .3, 6, null, up), 2.62, .6, -.2); at(spikes, box(.3, .3, 6, null, up), -2.62, .6, -.2);
  }
  sh(root); const eg = eyeM.color.clone(), er = new THREE.Color('#ff3a4a');
  function pose(p) {
    root.visible = p.vis !== false; if (!root.visible) return; root.position.copy(p.pos); root.rotation.set(p.rx ?? 0, p.ry ?? 0, p.rz ?? 0, 'YXZ'); root.scale.setScalar(p.scale ?? 1);
    const f = p.flap ?? 0; wings.forEach(([w, w2], i) => { const s = i ? 1 : -1; w.rotation.z = s * f * .42; w2.rotation.z = s * (p.flap2 ?? f) * .55; }); const wg = p.wag ?? 0; tail.forEach((t, i) => t.rotation.set(Math.sin(wg - i * .7) * .16, Math.sin(wg * .8 - i * .8) * .16, 0));
    if (king) { const u = p.up ?? 0; spikes.visible = u > .01; spikes.scale.set(1, Math.max(.01, u), 1); wings.forEach(([w]) => w.userData.sp.forEach(m => { m.visible = u > .01; m.scale.setScalar(Math.max(.01, u)); })); up.emissiveIntensity = 1.3 + Math.sin((p.t ?? 0) * 7) * .4; eyeM.color.copy(eg).lerp(er, u); eyeM.emissive.copy(eg).lerp(er, u); }
  }
  return { root, body: g, pose, crown };
}
// ---- the phantom ray: a fat dish cannon on a swivel stand
export function makePhantomRay() {
  const g = new THREE.Group(), h = new THREE.Group(), C = glow('#7dffca', 2); at(g, brick(7, 7, '#3a4260', { h: 1.6 }), 0, 0, 0); at(g, cyl(1.5, 2.6, '#c8d0dc'), 0, 2.8, 0); at(g, h, 0, 5.2, 0);
  at(h, box(3.2, 3, 5, '#1d6fd6'), 0, 0, -.6); at(h, box(3.4, .6, 3, '#f2cd37'), 0, 1.6, -.8); const b = at(h, cyl(1, 5, '#55606a'), 0, 0, 3.6); b.rotation.x = PI / 2; for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.7 + i * .32, .22, 10, 32), C); at(h, r, 0, 0, 2.6 + i * 1.35); } const t = at(h, ball(.95, null, C), 0, 0, 6.4); for (const s of [-1, 1]) at(h, cyl(.7, 3, '#e4231b'), s * 1.9, 0, -1).rotation.x = PI / 2;
  sh(g); return { root: g, head: h, tip: t };
}
// ---- Spider-Man's flying machine: a red and blue drone to stand on, four rotors, and a giant claw underneath
export function makeCatcher() {
  const g = new THREE.Group(), R = metal('#d01a1a'), B = metal('#1c4fc0'), K = metal('#26292c'), W = glow('#f4f8ff', .7);
  at(g, box(9, 1.6, 9, null, R), 0, 0, 0); at(g, box(7, .5, 7, null, B), 0, 1, 0); at(g, box(9.3, .5, 2, null, B), 0, .1, 0); for (let i = 0; i < 4; i++) { const m = at(g, box(.18, .06, 6.6, null, W), 0, 1.3, 0); m.rotation.y = i * PI / 4; } for (const r of [1.2, 2.3, 3.2]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, .09, 6, 8), W); t.rotation.x = PI / 2; at(g, t, 0, 1.3, 0); }
  for (const s of [-1, 1]) { const e = at(g, box(1.9, .8, .2, null, W), s * 2.2, .1, 4.55); e.rotation.z = s * .3; }
  const rot = []; for (const x of [-1, 1]) for (const z of [-1, 1]) { const a = at(g, box(6.4, .7, .9, null, K), x * 6, .2, z * 6); a.rotation.y = -x * z * PI / 4; at(g, cyl(.6, 1.6, null, B), x * 8.4, .9, z * 8.4); const ring = new THREE.Mesh(new THREE.TorusGeometry(3.5, .28, 8, 32), R); ring.rotation.x = PI / 2; at(g, ring, x * 8.4, 1.6, z * 8.4); const p = new THREE.Group(); at(p, box(6.4, .16, .7, null, metal('#e8ecf0')), 0, 0, 0); at(p, box(.7, .16, 6.4, null, metal('#e8ecf0')), 0, 0, 0); at(g, p, x * 8.4, 1.8, z * 8.4); rot.push(p); }
  const cable = at(g, cyl(.55, 1, null, K), 0, 0, 0), claw = new THREE.Group(); g.add(claw); at(claw, cyl(2.6, 1.4, null, B), 0, 0, 0); at(claw, cyl(1.9, .8, null, R), 0, 1, 0);
  const fing = [...Array(4)].map((_, i) => { const p = new THREE.Group(); p.rotation.y = i * PI / 2 + PI / 4; claw.add(p); const f = new THREE.Group(); at(p, f, 2.2, 0, 0); at(f, box(5.4, .9, 1.3, null, R), 2.6, 0, 0); const k = new THREE.Group(); at(f, k, 5.2, 0, 0); at(k, box(.9, 6.4, 1.3, null, B), 0, -3.1, 0); at(k, box(2.6, .8, 1.2, null, K), -1, -6.2, 0); return [f, k]; });
  sh(g); const pose = p => { g.visible = p.vis !== false; if (!g.visible) return; g.position.copy(p.pos); g.rotation.set(p.rx ?? 0, p.ry ?? 0, p.rz ?? 0); g.scale.setScalar(p.scale ?? 1); const L = p.drop ?? 4; cable.scale.y = L; cable.position.y = -L / 2; claw.position.y = -L; const o = p.open ?? 0; fing.forEach(([f, k]) => { f.rotation.z = o * .55; k.rotation.z = o * .75; }); rot.forEach((r, i) => r.rotation.y = (p.t ?? 0) * (i % 2 ? 31 : -31) + i); };
  return { root: g, claw, pose };
}
// ---- the deck high in the sky, with clouds all around
export function makeSkyDeck() {
  const g = new THREE.Group(); at(g, makeIsland(84, 40, '#c8d0dc', '#5a6478', '#f2cd37'), 0, 0, 0); for (const s of [-1, 1]) { at(g, brick(12, 8, '#8a98b4', { h: 1.2 }), s * 33, 0, -13); at(g, makeFlag(s < 0 ? '#1d6fd6' : '#f2cd37'), s * 40, 0, 15); }
  const M = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#c8d8ff', emissiveIntensity: .18 }), im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), M, 360), O = new THREE.Object3D(); im.frustumCulled = false; let n = 0;
  for (let c = 0; c < 45; c++) { const a = H(c) * PI * 2, r = 62 + H(c + 60) * 170, x = Math.cos(a) * r, z = Math.sin(a) * r * .9 - 20, y = -26 - H(c + 20) * 22 + (c % 6 === 0 ? 42 : 0); if (z > 26 && y > -14) { continue; } const S = 7 + H(c + 90) * 8; for (let k = 0; k < 8; k++) { O.position.set(x + (H(c * 8 + k) - .5) * S * 3.4, y + (H(c * 8 + k + 3) - .3) * S * .7, z + (H(c * 8 + k + 5) - .5) * S * 1.4); O.scale.setScalar(S * (.5 + H(c * 8 + k + 7) * .6)); O.updateMatrix(); im.setMatrixAt(n++, O.matrix); } } im.count = n; g.add(sh(im) && im); im.castShadow = false; return g;
}
// ---- a wild new corner of the server: giant mushrooms, crystals, a candy slide and a jelly pond
export function makeCorner() {
  const g = new THREE.Group(); at(g, makeIsland(84, 60, '#5fbf6a', '#4a3a6a', '#ff7ad8'), 0, 0, 0);
  [[-28, -14, 17, 8, '#e4231b'], [-15, -20, 24, 9, '#a83fd0'], [26, -16, 20, 9, '#ff8a1a'], [36, -2, 11, 6, '#1d9fe0'], [-37, 2, 11, 6, '#ff4f8b'], [8, -23, 15, 7, '#2fbf4a']].forEach(([x, z, h, r, c], i) => { at(g, cyl(r * .22, h, '#fff4e0'), x, h / 2, z); const cap = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16, 0, PI * 2, 0, PI / 2), plastic(c)); at(g, cap, x, h - 1, z).scale.y = .75; at(g, cyl(r, .5, '#fff4e0', null, 32), x, h - 1, z); for (let k = 0; k < 7; k++) { const a = k * 2.4 + i, e = .35 + (k % 3) * .3; at(g, ball(r * .14, '#ffffff'), x + Math.cos(a) * Math.cos(e) * r, h - 1 + Math.sin(e) * r * .75, z + Math.sin(a) * Math.cos(e) * r); } });
  [[-4, -14, '#5fe0ff'], [18, -9, '#ff7ad8'], [-24, 1, '#b35cff'], [31, 9, '#7dff9a'], [-34, 14, '#ffd23a']].forEach(([x, z, c], i) => { for (let k = 0; k < 4; k++) { const m = at(g, new THREE.Mesh(new THREE.OctahedronGeometry(1.4), new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: .35, roughness: .1, clearcoat: 1 })), x + (H(i * 4 + k) - .5) * 4, 1.8 + H(k + i) * 1.6, z + (H(i * 4 + k + 9) - .5) * 3); m.scale.set(.8, 2 + H(i + k * 3) * 1.4, .8); m.rotation.z = (H(i * 7 + k) - .5) * .7; } });
  const arch = [...Array(15)].map((_, i) => { const a = i / 14 * PI; return at(g, box(4.2, 4.2, 5, ['#ff7ad8', '#ffffff'][i % 2]), -1 + Math.cos(a) * 17, Math.sin(a) * 22 + 1, -24); }); arch.forEach((m, i) => m.rotation.z = i / 14 * PI);
  const jelly = at(g, cyl(8, .5, null, new THREE.MeshPhysicalMaterial({ color: '#7a4ae0', emissive: '#4a1ab0', emissiveIntensity: .3, roughness: .05, clearcoat: 1 }), 40), 21, .2, 14); jelly.scale.z = .6; return sh(g);
}
// ---- the plaza, where the statue stands and everybody meets
export function makePlaza() {
  const g = new THREE.Group(); at(g, makeIsland(124, 84, '#4f9a3a', '#3a3e43', '#f2cd37'), 0, 0, 0); at(g, box(64, .14, 34, '#d8d2c4'), 0, .3, 14); for (let i = 0; i < 8; i++) at(g, box(.3, .16, 34, '#b8b0a0'), -28 + i * 8, .32, 14);
  [[-52, -32, '#cfe0ff', '#1d6fd6'], [50, -32, '#efe6d2', '#a0522d'], [31, -36, '#d4f2f6', '#1f9fb8']].forEach(([x, z, w, r]) => { const h = makeHouse(w, r); at(g, h, x, 0, z).scale.setScalar(1.25); const t = makeTopHat(); t.scale.setScalar(1.8); at(g, t, x, 12.7, z); });
  [[-58, -12, 9], [58, -14, 9], [-10, -39, 9], [10, -39, 8], [40, -38, 8], [-58, 20, 7], [58, 20, 7]].forEach(([x, z, h], i) => at(g, makeTree(h, i % 2 ? '#2f9e44' : '#2fbf4a'), x, 0, z).scale.setScalar(1.25)); return sh(g);
}
// ---- the magnificent statue: the King Phantom in the grip of the flying machine, all in gold
export function makeStatue() {
  const g = new THREE.Group(), G1 = new THREE.MeshPhysicalMaterial({ color: '#f0b420', metalness: .75, roughness: .25, clearcoat: .6 }), G2 = new THREE.MeshPhysicalMaterial({ color: '#ffe08a', metalness: .6, roughness: .25, clearcoat: .6 });
  at(g, brick(18, 14, '#8a92a0', { h: 2 }), 0, 0, 0); at(g, brick(14, 11, '#c8d0dc', { h: 4 }), 0, 2, 0); at(g, label(12.4, 2.9, ['WE BEAT THE', 'KING PHANTOM!'], '#6b3fa0', '#ffe08a'), 0, 4, 5.56); at(g, cyl(1, 5, null, G1), 0, 8, 0);
  const k = makePhantom(true); k.pose({ pos: new THREE.Vector3(0, 11.6, 0), flap: .35, flap2: -.5, up: 1, wag: 1, scale: .72, rx: -.1 }); k.root.traverse(m => { if (m.isMesh) m.material = G1; }); g.add(k.root);
  const c = makeCatcher(); c.pose({ pos: new THREE.Vector3(0, 21, 0), drop: 5.4, open: .1, scale: .72 }); c.root.traverse(m => { if (m.isMesh) m.material = G2; }); g.add(c.root); return sh(g);
}
// ---- Iron Man + Captain America + Batman: one towering Hulkbuster. Left red and gold, right black and grey, blue with stripes in between
export function makeFusion() {
  const h = makeHulk(), M = c => metal(c), RED = M('#b3121b'), GOLD = M('#d9a31a'), BLK = M('#262a33'), GRY = M('#6a7282'), BLU = M('#1d4fa8'), WHT = M('#f0f2f4'), eye = glow('#bff4ff', 2.6), v = new THREE.Vector3(); h.root.updateMatrixWorld(true);
  h.root.traverse(m => { if (!m.isMesh) return; const c = '#' + m.material.color.getHexString(); m.getWorldPosition(v); if (m.material.emissiveIntensity > 1.2) { m.material = eye; return; } const mid = Math.abs(v.x) < .5, L = v.x < 0; if (c === '#b3121b') m.material = mid ? BLU : L ? RED : BLK; else if (c === '#d9a31a') m.material = mid ? WHT : L ? GOLD : GRY; else m.material = mid ? BLU : L ? M('#7a0f16') : M('#17191f'); });
  for (const x of [-1.9, -.65, .65, 1.9]) at(h.body, box(.6, 2.3, .1, null, RED), x, 8.9, 2.62); const half = at(h.head, box(1.34, 2.24, 2.64, null, BLK), .66, 1.1, 0); void half; const half2 = at(h.head, box(1.3, 2.24, 2.64, null, RED), -.67, 1.1, 0); void half2; at(h.head, box(2, 1.4, .2, null, GOLD), 0, 1, 1.36); at(h.head, box(1.75, .28, .1, null, eye), 0, 1.3, 1.5);
  const ear = at(h.head, cone(.55, 2.2, null, BLK, 4), .85, 3.1, 0); ear.rotation.y = PI / 4; at(h.head, box(.5, 1.5, .5, null, GOLD), -.9, 2.8, 0); const shd = makeBigShield(2.7); at(h.arms[0], shd, -1.7, -5.2, .6); shd.rotation.y = -PI / 2; for (let i = 0; i < 3; i++) at(h.arms[1], cone(.4, 1.5, null, BLK, 5), 1.5, -4.4 - i * 1.1, 0).rotation.z = -PI / 2;
  for (const s of [-1, 1]) at(h.body, box(.6, 6, 4, null, s < 0 ? RED : BLK), s * 3.3, 10.4, -2.7).rotation.y = s * .5; sh(h.root);
  // glowing cracks on the chest
  const cr = new THREE.Group(), CM = glow('#ffd23a', 2.8); cr.userData.fx = 1; h.body.add(cr); const segs = []; [[[0, 10.6], [-1, 11.6], [-1.6, 11.2], [-2.7, 12.6]], [[0, 10.6], [1.2, 11.3], [1.7, 12.3], [3, 12.5]], [[0, 10.6], [-.9, 9.8], [-1.1, 8.9], [-2.8, 8.2]], [[0, 10.6], [.7, 9.6], [1.6, 9.3], [2.4, 7.9]], [[0, 10.6], [.2, 12], [-.3, 12.8]], [[0, 10.6], [-.2, 9], [.4, 7.8]], [[-1.6, 11.2], [-3.5, 11]], [[1.6, 9.3], [3.5, 10]]].forEach(L => L.slice(1).forEach((b, i) => { const a = L[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]), m = at(cr, box(d + .1, .26, .14, null, CM), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 2.86); m.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); m.userData = { k: Math.hypot(b[0], b[1] - 10.6) / 3.6, fx: 1 }; segs.push(m); }));
  // web ropes around the body, frost and flames
  const web = new THREE.Group(), WM = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: .35 }), loops = []; h.body.add(web); for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.TorusGeometry(1, .035, 6, 40), WM); at(web, m, 0, 1.6 + i * 1.35, 0); const w = i < 4 ? 4.4 : 6.6; m.scale.set(w, w * .62, 4); m.rotation.set(PI / 2 + (H(i) - .5) * .5, (H(i + 8) - .5) * .5, 0); m.userData = { i, s: m.scale.clone() }; loops.push(m); }
  const ice = [...Array(16)].map((_, i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.9), new THREE.MeshPhysicalMaterial({ color: '#bff0ff', emissive: '#5ac8ff', emissiveIntensity: .35, roughness: .05, clearcoat: 1 })); at(h.body, m, -1 - H(i) * 5, 2 + H(i + 4) * 11, 2.4 + H(i + 8) * .9); m.scale.set(1, 1.8, 1); m.rotation.z = (H(i + 3) - .5) * 1.6; return m; });
  const fire = [...Array(16)].map((_, i) => at(h.body, cone(.75, 2.4, null, glow(i % 2 ? '#ff7a1a' : '#ffc83a', 2), 7), 1 + H(i) * 5, 2.4 + H(i + 4) * 11, 2.4 + H(i + 8) * .9));
  const p0 = h.pose; h.pose = p => { p0(p); const c = p.crack ?? 0, b = (p.breakU ?? 0) > .01; segs.forEach(m => m.visible = !b && c > m.userData.k * .8); CM.emissiveIntensity = 2.4 + Math.sin((p.t ?? 0) * 14) * .7; const w = p.web ?? 0; loops.forEach(m => { const u = Math.min(1, Math.max(0, w * 9 - m.userData.i)); m.visible = !b && u > .01; m.scale.copy(m.userData.s).multiplyScalar(1 + (1 - u) * .8); }); const f = p.ice ?? 0; ice.forEach((m, i) => { const u = Math.min(1, Math.max(0, f * 2 - i / 16)); m.visible = !b && u > .02; m.scale.set(u, 1.8 * u, u); }); const q = p.fire ?? 0; fire.forEach((m, i) => { const u = Math.min(1, Math.max(0, q * 2 - i / 16)); m.visible = !b && u > .02; const k = .8 + .3 * Math.sin((p.t ?? 0) * 17 + i * 2); m.scale.set(u, u * k, u); });
    [half, half2, ear, shd, web].forEach(m => m.visible = !b); h.body.children.forEach(m => { if (m.isMesh && m.geometry.parameters.height && [2.3, 6].includes(m.geometry.parameters.height)) m.visible = !b; }); }; return h;
}
// ---- Ricky's cake: the biggest cake ever, with his own name and a number 8
export function makeGiantCake() {
  const g = new THREE.Group(); at(g, cyl(17, 1, '#f4f4f1', null, 56), 0, .5, 0); at(g, cyl(15, 6, '#7ab8ff', null, 56), 0, 4, 0); at(g, cyl(15.4, 1.1, '#fff8f0', null, 56), 0, 6.9, 0); for (let i = 0; i < 40; i++) { const a = i / 40 * PI * 2; at(g, ball(.85, '#fff8f0'), Math.cos(a) * 15.1, 6.2 - (i % 2) * .8, Math.sin(a) * 15.1); at(g, ball(.7, ['#e4231b', '#f2cd37', '#2fbf4a', '#a83fd0'][i % 4]), Math.cos(a) * 15.1, 2, Math.sin(a) * 15.1); }
  const c = makeCake(); at(g, c, 0, 7.2, 0); c.scale.setScalar(1.75); const s = new THREE.Group(); at(s, box(14, 4.4, .6, '#a83fd0'), 0, 0, 0); at(s, label(13.2, 3.7, ['HAPPY BIRTHDAY RICKY!'], '#fff8f0', '#e4231b'), 0, 0, .32); at(g, sh(s), 0, 4.1, 15.4); sh(g); g.set = c.set; return g;
}
export function makeSmallCake() { const g = new THREE.Group(), c = makeCake(); c.scale.setScalar(.62); g.add(c); at(g, label(9, 1.7, ["NORMAL MAYOR'S CAKE"], '#fff4d8', '#6b3fa0'), 0, 1.2, 5.6); g.set = c.set; return sh(g); }
// ---- the movie: a block hero in a block land
export function makeMovie() {
  const g = new THREE.Group(), W = 640, HH = 360, c = document.createElement('canvas'); c.width = W; c.height = HH; const x = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  at(g, box(41.4, 23.8, .8, '#1b1b22'), 0, 0, -.5); const s = new THREE.Mesh(new THREE.PlaneGeometry(40, 22.5), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); at(g, s, 0, 0, 0); for (const k of [-1, 1]) at(g, box(1, 8, 1, '#26292c'), k * 16, -14.5, -.6); sh(g); s.castShadow = false;
  const R = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h); }, land = t => { R('#8ad0ff', 0, 0, W, HH); R('#fff6c0', 520, 34, 56, 56); for (let i = 0; i < 3; i++) R('#ffffff', (60 + i * 230 + t * 14) % 760 - 100, 50 + i * 22, 110, 24); for (let i = 0; i < 16; i++) { const h = 60 + Math.floor(H(i) * 4) * 22; R('#5a9a4a', i * 40, 300 - h, 40, 20); R('#7a5a3a', i * 40, 320 - h, 40, h); } R('#63b04a', 0, 290, W, 26); R('#8a5f3c', 0, 316, W, 44); };
  // the hero: an all-square cartoon man with a teal shirt
  const man = (px, py, k, arm) => { x.save(); x.translate(px, py); x.scale(k, k); R('#2f3f8f', -22, 0, 20, 46); R('#2f3f8f', 2, 0, 20, 46); R('#1f8f8a', -26, -56, 52, 58); R('#1f8f8a', -44, -56, 18, 26); R('#c99a6e', -44, -30, 18, 26); x.save(); x.translate(35, -48); x.rotate(-arm); R('#1f8f8a', -9, -4, 18, 26); R('#c99a6e', -9, 22, 18, 26); x.restore(); R('#c99a6e', -27, -112, 54, 56); R('#4a2f1d', -27, -112, 54, 15); R('#ffffff', -19, -88, 13, 9); R('#ffffff', 6, -88, 13, 9); R('#3d4fa8', -12, -88, 6, 9); R('#3d4fa8', 6, -88, 6, 9); R('#4a2f1d', -11, -70, 22, 7); x.restore(); };
  g.set = (t, tSteve, tEnd) => { x.textAlign = 'center'; x.textBaseline = 'middle';
    if (t < tSteve - 1.2) { land(t); R('rgba(20,30,60,.35)', 0, 90, W, 150); x.fillStyle = '#ffffff'; x.font = '700 82px Fredoka'; x.fillText('THE BLOCK MOVIE', W / 2, 150, 600); x.fillStyle = '#ffd23a'; x.font = '600 40px Fredoka'; x.fillText('starring Steve', W / 2, 212); }
    else if (t < tSteve + 3.4) { land(t); const u = Math.min(1, (t - tSteve + 1.2) / .8), k = 1.2 + u * .9; man(W / 2 - (t > tSteve ? 130 : 0), 300 + (1 - u) * 220, t > tSteve ? 2.1 : k, t > tSteve ? 2.5 + Math.sin(t * 9) * .25 : .1); if (t > tSteve) { const p = Math.min(1, (t - tSteve) / .2); x.save(); x.translate(455, 130); x.scale(p, p); x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(-170, -78, 340, 156, 26); x.fill(); x.beginPath(); x.moveTo(-160, 20); x.lineTo(-212, 60); x.lineTo(-140, 58); x.fill(); x.fillStyle = '#1b1b22'; x.font = '700 58px Fredoka'; x.fillText('I AM', 0, -34); x.fillStyle = '#12807c'; x.font = '700 92px Fredoka'; x.fillText('STEVE!', 0, 34, 310); x.restore(); } }
    else if (t < tEnd) { land(t); const n = 5; for (let i = 0; i < n; i++) R(['#d8b88a', '#a0a5a9'][i % 2], 400 + i * 34, 256 - (i % 2) * 34, 34, 34); man(180 + (t * 60) % 180, 262 - Math.abs(Math.sin(t * 7)) * 30, 1.1, 1.4 + Math.sin(t * 14) * .8); }
    else { R('#0f1636', 0, 0, W, HH); for (let i = 0; i < 40; i++) R('#ffffff', H(i) * W, H(i + 50) * 250, 3, 3); R('#fff6c0', 500, 40, 60, 60); x.fillStyle = '#ffffff'; x.font = '700 110px Fredoka'; x.fillText('THE END', W / 2, HH / 2); }
    tex.needsUpdate = true; }; return g;
}
