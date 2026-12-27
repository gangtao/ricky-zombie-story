// Season 18 (The Pet Party) toys: Ricky's kitty, the guests' pets, Iron Man and Batman's bad pet (it comes apart in two halves),
// a pet with an amazing aura, donuts, money, steaks, a trophy, jungle vines and pet beds.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { glow } from './figs.js';
const PI = Math.PI;
const sh = g => { g.traverse(m => { if (m.isMesh && !m.userData.fx) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c));
const at = (par, m, x, y, z) => { m.position.set(x, y, z); par.add(m); return m; };

// a brick pet. o: { col, col2 (muzzle, paws), kind: kitty | puppy | bunny | piggy, eye, S, collar, horns, robot }
export function makePal(o) {
  const S = o.S ?? 1, c1 = o.col, c2 = o.col2 || '#f4f4f1';
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const b = brick(2, 3, c1, { h: 1.9 }); at(body, b, 0, .9, -.3);
  at(body, box(1.5, .5, 2.4, c2), 0, .95, -.3);
  const head = new THREE.Group(); head.position.set(0, 2.6, 1.5); body.add(head);
  const skull = brick(3, 2, c1, { h: 2.1 }); at(head, skull, 0, -.2, 0);
  at(head, box(1.5, .8, .35, c2), 0, .3, 1.1);
  const eyes = [];
  for (const sx of [-1, 1]) {
    const e = at(head, box(.55, .65, .08, o.eyeBg || '#f4f4f1'), sx * .8, 1.15, 1.02), p = at(head, box(.28, .5, .08, null, o.eye ? glow(o.eye, .5) : plastic('#141414')), sx * .75, 1.15, 1.08); eyes.push(e, p);
    let ear;
    if (o.kind === 'bunny') { ear = box(.6, 2.2, .4, c1); at(ear, box(.3, 1.6, .06, '#ff9ab0'), 0, 0, .22); at(head, ear, sx * .7, 3.0, -.2); ear.rotation.z = -sx * .12; }
    else if (o.kind === 'puppy') { ear = box(.6, 1.5, .8, o.ear || '#5a3a22'); at(head, ear, sx * 1.75, 1.0, -.1); ear.rotation.z = sx * .18; }
    else { ear = new THREE.Mesh(new THREE.ConeGeometry(.62, 1.1, 4), plastic(c1)); ear.rotation.y = PI / 4; at(head, ear, sx * .95, 2.45, -.1); const inn = new THREE.Mesh(new THREE.ConeGeometry(.36, .7, 4), plastic('#ff9ab0')); inn.rotation.y = PI / 4; at(head, inn, sx * .95, 2.36, .2); }
    if (o.kind === 'kitty') for (const k of [-1, 1]) { const w = at(head, box(1.0, .07, .07, '#3a3e43'), sx * 1.3, .55 + k * .14, 1.2); w.rotation.z = sx * k * .14; }
    if (o.horns) { const h = new THREE.Mesh(new THREE.ConeGeometry(.25, .9, 8), plastic('#f2cd37')); at(head, h, sx * .5, 2.4, .4); }
  }
  at(head, box(o.kind === 'piggy' ? 1.0 : .45, o.kind === 'piggy' ? .65 : .3, .25, o.kind === 'piggy' ? '#ff7a98' : o.kind === 'puppy' ? '#141414' : '#ff7a98'), 0, .62, 1.33);
  if (o.stripes) for (const k of [-1, 0, 1]) { at(head, box(.28, .08, .9, o.stripes), k * .55, 1.93, .4); at(body, box(2.04, .7, .3, o.stripes), 0, 2.45, -.4 + k * .85); }
  if (o.robot) { const a = at(head, box(.12, 1.0, .12, '#9aa3a8'), 0, 2.4, 0); at(head, new THREE.Mesh(new THREE.SphereGeometry(.25, 10, 8), glow('#3af0ff', 2)), 0, 3.0, 0); void a; }
  if (o.collar) { at(body, box(2.2, .4, .9, o.collar), 0, 2.45, .95); const s = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .12, 5), glow('#ffd23a', .8)); s.rotation.x = PI / 2; at(body, s, 0, 2.1, 1.5); }
  // sunglasses, a bandage and a sleep cap that come and go
  const shades = new THREE.Group(); head.add(shades); for (const sx of [-1, 1]) at(shades, box(1.0, .75, .12, '#141418'), sx * .72, 1.15, 1.18); at(shades, box(2.9, .16, .1, '#141418'), 0, 1.45, 1.16); shades.visible = false;
  const band = new THREE.Group(); head.add(band); const bb = at(band, box(1.5, .5, .1, '#f7f0e0'), .5, 1.75, 1.12); bb.rotation.z = -.5; const b2 = at(band, box(1.5, .5, .1, '#f7f0e0'), .5, 1.75, 1.14); b2.rotation.z = .5; band.visible = false;
  // tail in three joints
  const tail = new THREE.Group(); tail.position.set(0, 2.2, -1.8); body.add(tail);
  if (o.kind === 'kitty') { at(tail, box(.45, .45, 1.2, c1), 0, .2, -.5).rotation.x = .5; at(tail, box(.42, 1.3, .42, c1), 0, 1.0, -1.1); at(tail, box(.42, .5, .42, c2), 0, 1.85, -1.1); }
  else if (o.kind === 'bunny') at(tail, box(.8, .8, .6, '#f4f4f1'), 0, 0, -.2); else at(tail, box(.35, .35, 1.3, c1), 0, .3, -.5).rotation.x = .7;
  const legs = [[-.65, .9], [.65, .9], [-.65, -1.4], [.65, -1.4]].map(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 1.1, z); body.add(g); at(g, box(.7, .9, .7, c1), 0, -.4, 0); at(g, box(.74, .32, .85, c2), 0, -.94, .06); return g; });
  sh(root);
  function pose(p) {
    root.position.set(p.x, p.y ?? 0, p.z); root.rotation.y = p.ry ?? 0; root.visible = p.vis !== false; root.scale.setScalar(S * (p.scale ?? 1));
    const lie = p.lie ?? 0;
    body.position.y = (p.hop ?? 0) - lie * .75; body.rotation.set(p.lean ?? 0, 0, p.roll ?? 0);
    head.rotation.set((p.nod ?? 0) + lie * .25, p.look ?? 0, p.tilt ?? 0); head.position.y = 2.6 - lie * .7;
    tail.rotation.y = Math.sin((p.wag ?? 0) * 9) * .5;
    legs.forEach((l, i) => l.rotation.x = lie ? (i < 2 ? -1.35 : 1.35) * lie : p.run != null ? Math.sin(p.run * 15 + (i % 3 ? PI : 0)) * .8 : 0);
    if (p.paw) { legs[1].rotation.x = -p.paw; } if (p.paw2) legs[0].rotation.x = -p.paw2;
    if (p.fly) { legs[0].rotation.x = legs[1].rotation.x = -1.5; legs[2].rotation.x = legs[3].rotation.x = 1.3; }
    eyes.forEach(e => e.scale.y = p.blink || lie > .9 ? .12 : 1);
    shades.visible = !!p.shades; band.visible = !!p.hurt;
  }
  return { root, body, head, legs, pose, S };
}
export const KITTY = { col: '#ff9a2a', col2: '#fff4e0', kind: 'kitty', eye: '#2fbf4a', collar: '#1d6fd6', stripes: '#d9661a', S: 1.05 };

// the aura: a soft shell and turning rays around a pet or a person
export function makeAuraFx(col = '#7ff0ff', r = 3.6) {
  const g = new THREE.Group();
  const m = () => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const shell = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), m()); shell.userData.fx = 1; g.add(shell);
  const rings = [0, 1, 2].map(i => { const t = new THREE.Mesh(new THREE.TorusGeometry(r * (.9 + i * .16), .09, 8, 48), glow(i % 2 ? '#ffd23a' : col, 2.2)); g.add(t); return t; });
  g.set = (t, a) => { g.visible = a > .01; g.scale.setScalar(Math.max(a, .001) * (1 + .04 * Math.sin(t * 9))); rings.forEach((k, i) => { k.rotation.set(PI / 2 + Math.sin(t * 2 + i) * .35, Math.cos(t * 1.7 + i * 2) * .35, 0); k.position.y = Math.sin(t * 2.4 + i * 2.1) * r * .6; }); };
  return g;
}

// Iron Man and Batman's bad pet: red-and-gold left half, black-and-grey right half, bat ears, bat wings, dripping sauce
export function makeBadPet(S = 1.9) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body); root.scale.setScalar(S);
  const mats = [], M = (c, e, I) => { const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: .35, clearcoat: .5, emissive: e || '#000000', emissiveIntensity: e ? I : 0 }); m.userData = { c: new THREE.Color(c), eye: !!e }; mats.push(m); return m; };
  const heads = [], jaws = [], legs = [], wings = [];
  const halves = [-1, 1].map((sx, i) => {
    const g = new THREE.Group(); body.add(g);
    const A = M(i ? '#2a2d31' : '#b3121b'), B = M(i ? '#55595c' : '#d9a31a'), W = M('#f4f4f1'), E = M('#ff2a2a', '#ff2a2a', 2.6), S2 = M('#d0101a'), IN = M('#8f9497');
    const X = (w, h, d, m, x, y, z, par = g) => at(par, new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), sx * x, y, z);
    X(1.3, 2.2, 3.8, A, .65, 2.2, -.4); X(.04, 1.8, 3.4, IN, .0, 2.2, -.4); X(.5, .5, 3.9, B, 1.1, 2.6, -.4);
    const h = new THREE.Group(); h.position.set(0, 3.0, 1.7); g.add(h); heads.push(h);
    X(1.5, 2.0, 2.2, A, .75, .9, .3, h); X(.04, 1.7, 2.0, IN, 0, .9, .3, h);
    X(.8, .7, 1.1, B, .4, .6, 1.7, h);
    const jaw = new THREE.Group(); jaw.position.set(0, .15, .9); h.add(jaw); jaws.push(jaw); X(.85, .3, 1.4, A, .42, -.1, .6, jaw);
    for (const k of [0, 1, 2]) { const tt = at(h, new THREE.Mesh(new THREE.ConeGeometry(.13, .42, 4), W), sx * (.18 + k * .27), .12, 2.15 - k * .14); tt.rotation.x = PI; }
    X(.55, .28, .1, E, .75, 1.35, 1.42, h).rotation.z = sx * .35;
    X(.7, .16, .12, B, .72, 1.68, 1.42, h).rotation.z = sx * .35;
    const ear = at(h, new THREE.Mesh(new THREE.ConeGeometry(.45, 1.7, 4), A), sx * 1.0, 2.6, .1); ear.rotation.z = -sx * .15;
    for (const [x, l] of [[.25, .5], [.6, .9]]) X(.16, l, .1, S2, x, .3 - l / 2 + .15, 2.28, h);          // sauce drips
    for (const z of [.9, -1.7]) { const L = new THREE.Group(); L.position.set(sx * .85, 1.4, z); g.add(L); legs.push(L); at(L, new THREE.Mesh(new THREE.BoxGeometry(.85, 1.5, .9), A), 0, -.6, 0); at(L, new THREE.Mesh(new THREE.BoxGeometry(.95, .4, 1.2), B), 0, -1.2, .15); }
    const ws = new THREE.Shape(); ws.moveTo(0, 0); ws.lineTo(3, 1.5); ws.lineTo(2.7, -.2); ws.lineTo(1.9, .1); ws.lineTo(1.5, -.9); ws.lineTo(.8, -.4); ws.closePath();
    const wm = M('#1b1b22'); wm.side = THREE.DoubleSide; const w = new THREE.Mesh(new THREE.ExtrudeGeometry(ws, { depth: .12, bevelEnabled: false }), wm); w.scale.x = sx; const wp = new THREE.Group(); wp.position.set(sx * .9, 3.2, -.8); wp.add(w); g.add(wp); wings.push(wp);
    if (i) { X(.35, .35, 1.8, B, .18, 3.0, -2.9).rotation.x = .5; } else X(.35, .35, 1.8, A, .18, 3.0, -2.9).rotation.x = .5;
    return g;
  });
  sh(root);
  const char = new THREE.Color('#17130f'), hot = new THREE.Color('#ff5a10');
  function pose(p) {
    root.visible = p.vis !== false; root.position.set(p.x, p.y ?? 0, p.z); root.rotation.y = p.ry ?? 0;
    body.position.y = p.hop ?? 0; body.rotation.x = p.lean ?? 0; const sq = p.squash ?? 0; body.scale.set(1 + sq * .15, 1 - sq * .6, 1 + sq * .1);
    heads.forEach(h => h.rotation.set(p.nod ?? 0, p.look ?? 0, 0)); jaws.forEach(j => j.rotation.x = p.jaw ?? .1);
    legs.forEach((l, i) => l.rotation.x = p.run != null ? Math.sin(p.run * 13 + (i % 3 ? PI : 0)) * .7 : 0); wings.forEach((w, i) => w.rotation.y = (i ? 1 : -1) * (.3 + (p.flap ?? 0) * .7));
    const s = p.split ?? 0; halves.forEach((h, i) => { const sx = i ? 1 : -1; h.position.set(sx * s * 1.6, 0, 0); h.rotation.z = -sx * s * 1.25; h.position.y = s * .8; });
    const c = p.char ?? 0, f = p.heat ?? 0; mats.forEach(m => { m.color.copy(m.userData.c).lerp(char, c); if (!m.userData.eye) { m.emissive.copy(hot); m.emissiveIntensity = f * .7; } else m.emissiveIntensity = 2.6 * (1 - c); });
  }
  return { root, body, head: heads[0], pose };
}

export function makeDonut(col = '#ff7ab0') {
  const g = new THREE.Group();
  const d = new THREE.Mesh(new THREE.TorusGeometry(.62, .34, 12, 24), plastic('#d9964a')); g.add(d);
  const i = new THREE.Mesh(new THREE.TorusGeometry(.62, .3, 12, 24), plastic(col)); i.position.z = .1; g.add(i);
  const P = ['#f2cd37', '#3ac4e8', '#f4f4f1', '#2fbf4a']; for (let k = 0; k < 9; k++) { const a = k / 9 * PI * 2, s = box(.07, .22, .07, P[k % 4]); s.position.set(Math.cos(a) * .62, Math.sin(a) * .62, .41); s.rotation.z = a * 2; g.add(s); }
  return sh(g);
}
export function makeBill() { const g = new THREE.Group(); g.add(box(1.7, .1, .9, '#3aa64a')); const c = new THREE.Mesh(new THREE.CylinderGeometry(.27, .27, .13, 14), plastic('#d8f4c8')); g.add(c); return sh(g); }
export function makeCoin() { const c = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .16, 20), new THREE.MeshStandardMaterial({ color: '#f2cd37', metalness: .6, roughness: .3 })); c.castShadow = true; return c; }
export function makeSteak() { const g = new THREE.Group(); const a = new THREE.Mesh(new THREE.CylinderGeometry(.95, .95, .45, 20), plastic('#8a3a22')); a.scale.z = .7; g.add(a); const f = new THREE.Mesh(new THREE.TorusGeometry(.9, .14, 8, 24), plastic('#f0d8b8')); f.rotation.x = PI / 2; f.scale.y = .7; f.position.y = .1; g.add(f); at(g, box(.5, .2, .22, '#f7f0e0'), 0, .28, 0); return sh(g); }
export function makeFoodTable() {
  const g = new THREE.Group(); at(g, brick(12, 5, '#f4f4f1', { h: PLATE, tile: true }), 0, 2.6, 0); at(g, box(12.2, .9, 5.2, '#e4231b'), 0, 2.4, 0);
  for (const x of [-5, 5]) for (const z of [-1.8, 1.8]) at(g, brick(1, 1, '#8a5a33', { h: 2.5 }), x, 0, z);
  for (const x of [-4.4, -1.5, 1.5, 4.4]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.1, .15, 24), plastic('#d8ecff')); at(g, p, x, 3.12, .3); }
  return sh(g);
}
export function makeTrophy() {
  const g = new THREE.Group(), M = new THREE.MeshStandardMaterial({ color: '#f2cd37', metalness: .6, roughness: .25, emissive: '#7a5a00', emissiveIntensity: .4 });
  at(g, box(1.8, .7, 1.8, '#3a2a5a'), 0, .35, 0); at(g, new THREE.Mesh(new THREE.CylinderGeometry(.25, .5, 1, 12), M), 0, 1.2, 0);
  at(g, new THREE.Mesh(new THREE.CylinderGeometry(1.2, .6, 1.7, 20), M), 0, 2.4, 0); for (const sx of [-1, 1]) at(g, new THREE.Mesh(new THREE.TorusGeometry(.5, .13, 8, 18), M), sx * 1.25, 2.6, 0);
  // a paw print on the cup
  const w = plastic('#f4f4f1'); at(g, new THREE.Mesh(new THREE.SphereGeometry(.34, 12, 10), w), 0, 2.25, .92).scale.z = .3; for (const k of [-1, 0, 1]) at(g, new THREE.Mesh(new THREE.SphereGeometry(.15, 10, 8), w), k * .34, 2.72 + (k ? 0 : .1), 1.05).scale.z = .3;
  return sh(g);
}
// a hanging vine with leaves, top at y 0 going down
export function makeVine(len = 10, k = 0) {
  const g = new THREE.Group();
  for (let i = 0; i < len; i++) { const s = box(.3, 1.05, .3, i % 2 ? '#2f7a2a' : '#3a8a3a'); s.position.set(Math.sin(i * .6 + k) * .4, -i - .5, 0); g.add(s); if (i % 2 === 0) { const l = brick(1, 1, i % 4 ? '#5fb84a' : '#2fbf4a', { h: PLATE, tile: true }); l.position.set(Math.sin(i * .6 + k) * .4 + (i % 4 ? .6 : -.6), -i - .6, .1); l.rotation.z = i % 4 ? -.5 : .5; g.add(l); } }
  return sh(g);
}
// a pet bed with a blanket that can be pulled up
export function makePetBed(col, w = 5, d = 7) {
  const g = new THREE.Group();
  at(g, brick(w, d, '#8a5a33', { h: 1 }), 0, 0, 0); at(g, brick(w - 1, d - 1, '#f4f4f1', { h: .5, tile: true }), 0, 1, 0);
  at(g, brick(w, 1, '#8a5a33', { h: 3.4 }), 0, 0, -d / 2 + .5); at(g, box(w - 1.2, .5, 1.6, '#f7f5f0'), 0, 1.75, d / 2 - 1.3);
  const bl = new THREE.Group(); g.add(bl); at(bl, box(w - .4, 1.7, d * .5, col), 0, 2.4, -d / 2 + 1 + d * .25); at(bl, box(w - .3, 1.76, .7, '#f4f4f1'), 0, 2.4, -d / 2 + 1 + d * .5); g.blanket = bl;
  return sh(g);
}
