// Season 19 (The Galaxy Hulkbuster) toys: Chill Bro and Mr. Wolfy (plush), the Hulkbuster with a galaxy skin,
// the pet hospital (outside and inside), poison spit and a hundred mega hammers.
import * as THREE from 'three';
import { BRICK, PLATE, brick, plate, plastic } from './bricks.js';
import { glow } from './figs.js';
import { makeHulk } from './figs11.js';
import { makePetBed } from './figs18.js';
const PI = Math.PI;
const sh = g => { g.traverse(m => { if (m.isMesh && !m.userData.fx) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c));
const at = (par, m, x, y, z) => { m.position.set(x, y, z); par.add(m); return m; };
const fuzz = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .95, sheen: 1, sheenRoughness: .5, sheenColor: new THREE.Color('#ffffff'), envMapIntensity: .6, ...o });

// a plush toy about 7.6 high. kind: 'bear' (Chill Bro) or 'wolf' (Mr. Wolfy)
export function makePlush(o) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const A = fuzz(o.col), B = fuzz(o.belly), D = fuzz(o.dark), W = fuzz('#f7f5f0'), K = fuzz('#141414', { roughness: .35 }), E = fuzz(o.eye, { roughness: .5 });
  const ball = (par, r, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 26), mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); par.add(m); return m; };
  const wolf = o.kind === 'wolf', cat = o.kind === 'cat';
  ball(body, 1.75, A, 0, 3.0, 0, wolf ? .92 : 1.12, 1.25, .95); ball(body, 1.35, B, 0, 2.85, .66, .95, 1.1, .6);
  const legs = [-.9, .9].map(x => { const g = new THREE.Group(); g.position.set(x, 1.4, .1); body.add(g); ball(g, .78, A, 0, -.55, 0, 1, 1.1, 1); ball(g, .66, wolf ? D : B, 0, -1.12, .45, 1, .58, 1.3); return g; });
  const arms = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(sx * 1.6, 4.0, .2); body.add(g); ball(g, .58, A, 0, -.8, 0, 1, 1.75, 1); const hand = ball(g, .68, wolf ? D : A, 0, -2.0, .05); return { g, hand }; });
  const tail = new THREE.Group(); tail.position.set(0, 1.9, -1.4); body.add(tail);
  if (wolf) { ball(tail, .6, A, 0, .1, -.7, .9, .9, 1.7); ball(tail, .55, W, 0, .35, -1.9, .85, .85, 1.3); } else if (cat) for (let i = 0; i < 26; i++) { const v = i / 3; ball(tail, .36 - v * .012, Math.floor(v) % 3 === 2 ? D : A, Math.sin(v * .5) * .35, -.5 + v * v * .06, -.3 - v * .3); } else ball(tail, .5, A, 0, 0, -.2);
  const head = new THREE.Group(); head.position.set(0, 5.0, .2); body.add(head);
  ball(head, 1.55, A, 0, 1.2, -.1, 1.05, 1, 1);
  if (wolf) { ball(head, .95, W, 0, .75, 1.1, .85, .68, 1.35); ball(head, .3, K, 0, 1.05, 2.35, 1.1, .8, .8); for (const k of [-1, 1]) ball(head, .8, W, k * .85, .7, .55, .9, .75, .8); } else { ball(head, .85, B, 0, .7, 1.25, 1.1, .8, .9); ball(head, .3, cat ? fuzz('#ff7a98') : K, 0, 1.0, 1.98, cat ? 1 : 1.3, .85, .7); if (cat) for (const k of [-1, 1]) for (const j of [-1, 0, 1]) at(head, box(1.3, .06, .06, '#3a3e43'), k * 1.35, .72 + j * .2, 1.75).rotation.z = k * j * .18; }
  const jaw = new THREE.Group(); jaw.position.set(0, .45, .7); head.add(jaw); ball(jaw, .6, wolf ? W : B, 0, -.1, .7, .8, .35, wolf ? 1.2 : .9);
  const eyes = [], pupils = [];
  for (const k of [-1, 1]) {
    eyes.push(ball(head, .4, W, k * .64, 1.62, 1.16, 1, 1.1, .5)); pupils.push(ball(head, .22, E, k * .64, 1.6, 1.36, 1, 1.15, .4), ball(head, .11, K, k * .64, 1.6, 1.45, 1, 1.15, .4));
    if (wolf || cat) { const e = new THREE.Mesh(new THREE.ConeGeometry(.62, cat ? 1.35 : 1.5, 4), A); e.position.set(k * .9, 2.8, -.2); e.rotation.set(-.1, PI / 4, -k * .16); head.add(e); const i = new THREE.Mesh(new THREE.ConeGeometry(.34, .95, 4), fuzz('#e8a8b0')); i.position.set(k * .88, 2.68, .12); i.rotation.copy(e.rotation); head.add(i); if (wolf) ball(head, .5, D, k * .5, 2.25, .6, 1, .25, .5); else ball(head, .5, D, k * .35, 2.5, .45, .3, .25, 1.3); }
    else { ball(head, .55, A, k * 1.2, 2.35, -.2, 1, 1, .6); ball(head, .34, B, k * 1.2, 2.35, .08, 1, 1, .5); }
  }
  const shades = new THREE.Group(); head.add(shades);
  if (o.shades) { for (const k of [-1, 1]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .14, 28), new THREE.MeshPhysicalMaterial({ color: '#101014', roughness: .12, clearcoat: 1 })); l.rotation.x = PI / 2; at(shades, l, k * .68, 1.62, 1.55); } at(shades, box(2.7, .16, .12, '#101014'), 0, 1.86, 1.5); for (const k of [-1, 1]) at(shades, box(.12, .14, 1.6, '#101014'), k * 1.42, 1.84, .75); }
  if (o.scarf) { const s = new THREE.Mesh(new THREE.TorusGeometry(1.15, .34, 12, 32), fuzz(o.scarf)); s.rotation.x = PI / 2; s.position.set(0, 4.75, .15); s.scale.set(1, 1, 1.1); body.add(s); at(body, new THREE.Mesh(new THREE.BoxGeometry(.7, 1.9, .28), fuzz(o.scarf)), .8, 3.7, 1.5).rotation.z = -.12; }
  const band = new THREE.Group(); head.add(band); for (const r of [-.5, .5]) { const b = at(band, box(1.3, .42, .1, '#ffe9c0'), .75, 2.3, 1.05); b.rotation.set(-.5, .3, r); } band.visible = false;
  sh(root);
  function pose(p) {
    root.visible = p.vis !== false; root.position.set(p.x, p.y ?? 0, p.z); root.rotation.y = p.ry ?? 0; root.scale.setScalar(p.scale ?? 1);
    body.position.y = p.bob ?? 0; body.rotation.set(p.lean ?? 0, p.twist ?? 0, p.roll ?? 0);
    legs[0].rotation.x = p.legs?.[0] ?? 0; legs[1].rotation.x = p.legs?.[1] ?? 0;
    const L = p.armL ?? [0, .15], R = p.armR ?? [0, .15]; arms[0].g.rotation.set(L[0], 0, -L[1]); arms[1].g.rotation.set(R[0], 0, R[1]);
    const f = p.fist ?? 0; arms[1].g.scale.set(1 + f * .3, 1 + f * .8, 1 + f * .3);
    head.rotation.set(p.nod ?? 0, p.look ?? 0, p.tilt ?? 0); jaw.rotation.x = p.jaw ?? 0;
    eyes.forEach(e => e.scale.y = p.blink ? .15 : 1.1); pupils.forEach(e => e.visible = !p.blink);
    tail.rotation.y = Math.sin((p.wag ?? 0) * 8) * .45; band.visible = !!p.hurt; shades.visible = !!o.shades;
  }
  return { root, body, head, arms, legs, pose };
}
export const CHILL = { kind: 'cat', col: '#a87443', belly: '#e8cfa6', dark: '#7a5230', eye: '#5a3a22', shades: true, scarf: '#2fa8c8' };
export const WOLFY = { kind: 'wolf', col: '#6f7f95', belly: '#e4e8ee', dark: '#46526a', eye: '#f2b62a' };

function galaxyTex() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  g.fillStyle = '#120a34'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 26; i++) { const x = R() * 512, y = R() * 512, r = 60 + R() * 120, gr = g.createRadialGradient(x, y, 0, x, y, r), k = ['176,60,220', '40,110,240', '240,70,170', '40,200,230'][i % 4]; gr.addColorStop(0, `rgba(${k},.55)`); gr.addColorStop(1, `rgba(${k},0)`); g.fillStyle = gr; g.fillRect(0, 0, 512, 512); }
  for (let i = 0; i < 240; i++) { g.fillStyle = `rgba(255,255,255,${.5 + R() * .5})`; g.beginPath(); g.arc(R() * 512, R() * 512, .8 + R() * 2.4, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
// the season 11 Hulkbuster with a galaxy skin that can be switched on, plus orbiting stars
export function makeGalaxyHulk() {
  const h = makeHulk(), tex = galaxyTex(), list = [];
  const gal = [0, 1].map(i => new THREE.MeshPhysicalMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color(i ? '#9ab8ff' : '#ffffff'), emissiveIntensity: .55, roughness: .22, metalness: .1, clearcoat: 1, color: i ? '#a8b8ff' : '#ffffff' }));
  h.root.traverse(m => { if (m.isMesh && !(m.material.emissiveIntensity > 1.2)) list.push({ m, a: m.material, b: gal[list.length % 2] }); });
  const stars = new THREE.Group(); h.root.add(stars);
  for (let i = 0; i < 26; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.18 + (i % 4) * .08), glow(['#ffffff', '#ffd23a', '#7ff0ff', '#ff8ae8'][i % 4], 1.8)); s.userData = { fx: 1, a: i * 2.4, r: 7.5 + (i % 5) * .7, y: 1 + (i * 3.7) % 15, v: .6 + (i % 3) * .25 }; stars.add(s); }
  const pose0 = h.pose;
  h.pose = p => {
    pose0(p); const g = p.gal ?? 0; list.forEach(({ m, a, b }) => m.material = g > .5 ? b : a);
    gal.forEach(m => m.emissiveIntensity = .5 + (p.flash ?? 0) * .9); tex.offset.set((p.t ?? 0) * .02, (p.t ?? 0) * .03);
    stars.visible = g > .5 && !(p.breakU > .3); stars.children.forEach(s => { const u = s.userData, an = u.a + (p.t ?? 0) * u.v; s.position.set(Math.cos(an) * u.r, u.y, Math.sin(an) * u.r); s.rotation.set(an * 2, an * 3, 0); });
  };
  return h;
}

// a green plus on a white round plate
function plusSign(r = 2) {
  const g = new THREE.Group(); const d = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .3, 32), plastic('#ffffff')); d.rotation.x = PI / 2; g.add(d);
  at(g, box(r * 1.2, r * .4, .2, null, glow('#22b45a', .45)), 0, 0, .22); at(g, box(r * .4, r * 1.2, .2, null, glow('#22b45a', .45)), 0, 0, .22); return g;
}
export function makeHospital() {   // door on the south side (z +5)
  const g = new THREE.Group();
  for (let k = 0; k < 9; k++) at(g, brick(16, 10, k === 4 ? '#22b45a' : '#f4f4f1', { h: BRICK, tile: true }), 0, k * BRICK, 0);
  at(g, brick(17, 11, '#d8d2c4', { h: PLATE * 2 }), 0, 9 * BRICK, 0);
  at(g, box(4.6, 6.2, .3, '#2a3a4a'), 0, 3.1, 5.05); at(g, box(.2, 6.2, .34, '#f4f4f1'), 0, 3.1, 5.07);
  for (const x of [-5.4, 5.4]) for (const y of [2.6, 7.6]) { at(g, box(2.8, 2.2, .3, '#8fd4f0'), x, y, 5.05); at(g, box(3.2, .3, .5, '#d8d2c4'), x, y - 1.2, 5.1); }
  at(g, plusSign(2.4), 0, 9 * BRICK + 3.4, 3.2); return sh(g);
}
export const WARD = ['snaky', 'kitty', 'chill', 'moo', 'pet_fus', 'pet_drag', 'pet_pl0'];
export const wardX = i => -21 + i * 7;
export function makeWard() {   // hospital room, floor top at y 0, open to the south
  const g = new THREE.Group();
  at(g, brick(56, 30, '#cfe4e8', { h: PLATE, tile: true }), 0, -PLATE, 0);
  at(g, box(56, 18, 1, '#eef4f2'), 0, 9, -11); at(g, box(56, 1.2, 1.1, '#22b45a'), 0, 8.6, -10.95);
  at(g, box(1, 18, 26, '#e2ecea'), -28, 9, 2); at(g, box(1, 18, 26, '#e2ecea'), 28, 9, 2);
  for (const x of [-15, 15]) { at(g, box(8, 5, .4, null, glow('#5a4aa8', .5)), x, 13.4, -10.5); at(g, box(8.6, .4, .8, '#ffffff'), x, 10.7, -10.4); at(g, box(.3, 5, .5, '#ffffff'), x, 13.4, -10.4); }
  at(g, plusSign(2), 0, 13.4, -10.3);
  const beds = WARD.map((n, i) => { const b = makePetBed(['#7fc8a0', '#8fd4f0'][i % 2], 5.6, 7); b.position.set(wardX(i), 0, -4); b.blanket.visible = false; g.add(b); return b; });
  WARD.forEach((n, i) => { const p = new THREE.Group(); at(p, box(.16, 7, .16, '#9aa3a8'), 0, 3.5, 0); at(p, box(1, 1.4, .5, null, glow(['#ff8ab0', '#7ff0ff', '#a8f06a'][i % 3], .5)), 0, 6.6, .3); p.position.set(wardX(i) + 3.3, 0, -6.6); g.add(p); });
  return Object.assign(sh(g), { beds });
}
export function makeBlobs(scene, n = 100) {
  const m = new THREE.MeshPhysicalMaterial({ color: '#7fdc2a', roughness: .15, clearcoat: 1, emissive: '#3a9a10', emissiveIntensity: .35 });
  return [...Array(n)].map((_, i) => { const s = new THREE.Mesh(new THREE.SphereGeometry(.5 + (i % 3) * .13, 16, 12), m); s.visible = false; scene.add(s); return s; });
}
// a hundred mega hammers as two instanced meshes; set(i, pos, euler, scale)
export function makeHammers(scene, n = 100) {
  const head = new THREE.InstancedMesh(new THREE.BoxGeometry(3.4, 3.0, 5.4), new THREE.MeshStandardMaterial({ color: '#f2cd37', metalness: .5, roughness: .32 }), n);
  const cap = new THREE.InstancedMesh(new THREE.BoxGeometry(3.7, 3.3, .8), plastic('#6b3fa0'), n * 2), han = new THREE.InstancedMesh(new THREE.BoxGeometry(.8, 7.6, .8), plastic('#5a3a22'), n);
  for (const m of [head, cap, han]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); }
  const M = new THREE.Matrix4(), O = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3();
  return { set(i, p, e, s) { M.compose(p, Q.setFromEuler(e), S.setScalar(Math.max(s, .0001))); head.setMatrixAt(i, M); han.setMatrixAt(i, O.makeTranslation(0, 4.8, 0).premultiply(M)); [-1, 1].forEach((k, j) => cap.setMatrixAt(i * 2 + j, O.makeTranslation(0, 0, k * 2.6).premultiply(M))); },
    done(on) { for (const m of [head, cap, han]) { m.visible = on; m.instanceMatrix.needsUpdate = true; } } };
}
export function makeMoon(r = 11) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#f4ecc8'; g.fillRect(0, 0, 512, 256); g.fillStyle = 'rgba(200,186,140,.55)'; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc((i * 137) % 512, 40 + (i * 61) % 180, 6 + (i * 7) % 18, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), new THREE.MeshBasicMaterial({ map: t }));
}
