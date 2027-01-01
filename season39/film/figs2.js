// Season 2 additions: the giant raptor, the helmeted villain, the pet cow's collar, Steve's pickaxe, grass blocks, the Owner's ban sign
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, mesh, brickGeo, roundGeo, plastic } from './bricks.js';
import { glow } from './figs.js';

const sh = o => { o.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return o; };
const box = (w, h, d, c, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c)); m.castShadow = true; return m; };

// —— giant raptor (brick-built, bipedal). Origin at the feet; it faces +z ——
export function makeRaptor() {
  const C = { body: '#d9771f', stripe: '#6b3412', belly: '#efd7a2', claw: '#f4f4f1', mouth: '#7a1f1f' };
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const HIP = 8; body.position.y = HIP;
  // torso (slightly nose-up) + belly
  const torso = new THREE.Group(); torso.rotation.x = -.18; body.add(torso);
  const t1 = mesh(brickGeo(4, 8, BRICK * 3), C.body); t1.position.set(0, -1.6, .5); torso.add(t1);
  const t2 = mesh(brickGeo(3, 6, BRICK), C.body); t2.position.set(0, 2.0, .5); torso.add(t2);
  const bel = box(3.2, 2.2, 6, C.belly); bel.position.set(0, -1.2, .8); bel.scale.y = .9; bel.position.y = -1.25; torso.add(bel);
  for (const z of [-2, 0, 2]) { const s = box(4.06, .5, .7, C.stripe); s.position.set(0, 1.0, z); torso.add(s); const s2 = box(3.06, .4, .7, C.stripe); s2.position.set(0, 2.6, z + .4); torso.add(s2); }
  // tail: tapering segments that sway
  const tail = new THREE.Group(); tail.position.set(0, .3, -3.4); torso.add(tail);
  const tsegs = []; let parent = tail;
  [[3, 2.6], [2, 2.0], [2, 1.4], [1, 1.0]].forEach(([w, h], i) => {
    const g = new THREE.Group(); g.position.z = i === 0 ? 0 : -2.6; parent.add(g);
    const m = mesh(brickGeo(w, 3, h), i % 2 ? C.stripe : C.body); m.position.set(0, -h / 2, -1.3); g.add(m);
    tsegs.push(g); parent = g;
  });
  // neck + head with a jaw that opens
  const neck = new THREE.Group(); neck.position.set(0, 1.2, 4.2); torso.add(neck);
  const nk = mesh(brickGeo(2, 2, BRICK * 3), C.body); nk.rotation.x = .55; nk.position.set(0, -.6, 0); neck.add(nk);
  const head = new THREE.Group(); head.position.set(0, 3.2, 1.6); neck.add(head);
  const skull = mesh(brickGeo(3, 3, BRICK * 1.6), C.body); skull.position.set(0, 0, 0); head.add(skull);
  const snout = mesh(brickGeo(2, 3, BRICK), C.body); snout.position.set(0, .4, 2.8); head.add(snout);
  const ridge = box(.6, .5, 4.6, C.stripe); ridge.position.set(0, BRICK * 1.6 + .2, .6); head.add(ridge);
  for (const sx of [-1, 1]) {
    const e = box(.1, .55, .6, null, glow('#ffd21a', 1.2)); e.position.set(sx * 1.52, 1.35, .6); head.add(e);
    const p = box(.12, .5, .18, COL.black); p.position.set(sx * 1.56, 1.35, .7); head.add(p);
    for (let k = 0; k < 4; k++) { const tooth = new THREE.Mesh(new THREE.ConeGeometry(.16, .55, 4), plastic(C.claw)); tooth.rotation.x = Math.PI; tooth.position.set(sx * .8, .2, 1.6 + k * .7); head.add(tooth); }
  }
  const mouthIn = box(1.8, .1, 3, C.mouth); mouthIn.position.set(0, .35, 2.4); head.add(mouthIn);
  const jaw = new THREE.Group(); jaw.position.set(0, .3, .2); head.add(jaw);
  const jb = mesh(brickGeo(2, 4, PLATE * 2), C.belly); jb.position.set(0, -.85, 2.0); jaw.add(jb);
  for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { const tooth = new THREE.Mesh(new THREE.ConeGeometry(.15, .5, 4), plastic(C.claw)); tooth.position.set(sx * .7, .1, 1.4 + k * .8); jaw.add(tooth); }
  // tiny arms
  const arms = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(sx * 2.1, -.2, 3.0); torso.add(g); const a = mesh(brickGeo(1, 1, BRICK * 1.6), C.body); a.rotation.x = -.9; a.position.set(0, -1.6, .6); g.add(a); const c = new THREE.Mesh(new THREE.ConeGeometry(.2, .6, 4), plastic(C.claw)); c.position.set(0, -2.0, 1.8); c.rotation.x = 2.2; g.add(c); return g; });
  // legs: thigh, shin, foot with claws
  const legs = [-1, 1].map(sx => {
    const hip = new THREE.Group(); hip.position.set(sx * 2.2, -.5, -.2); body.add(hip);
    const th = mesh(brickGeo(2, 3, BRICK * 3), C.body); th.position.set(0, -3.6, .3); hip.add(th);
    const knee = new THREE.Group(); knee.position.set(0, -3.6, -.6); hip.add(knee);
    const sn = mesh(brickGeo(1, 1, BRICK * 3), C.stripe); sn.position.set(0, -3.6, 0); sn.rotation.x = .25; knee.add(sn);
    const foot = mesh(brickGeo(2, 3, PLATE * 2), C.body); foot.position.set(0, -4.4, 1.6); knee.add(foot);
    for (const cx of [-.6, 0, .6]) { const c = new THREE.Mesh(new THREE.ConeGeometry(.18, .7, 4), plastic(C.claw)); c.rotation.x = Math.PI / 2; c.position.set(cx, -4.0, 3.4); knee.add(c); }
    return { hip, knee };
  });
  sh(root);
  root.scale.setScalar(1.15);
  function pose(p) {
    root.position.set(p.x, p.y ?? 0, p.z); root.rotation.set(0, p.ry ?? 0, 0); root.visible = p.vis !== false;
    const g = p.gait ?? 0, a = p.moving ? .55 : 0;
    legs[0].hip.rotation.x = Math.sin(g) * a; legs[1].hip.rotation.x = -Math.sin(g) * a;
    legs[0].knee.rotation.x = Math.max(0, -Math.sin(g)) * a * 1.2; legs[1].knee.rotation.x = Math.max(0, Math.sin(g)) * a * 1.2;
    body.position.y = HIP + (p.moving ? Math.abs(Math.cos(g)) * .5 : 0) + (p.bob ?? 0);
    body.rotation.set(p.pitch ?? 0, 0, p.roll ?? 0);
    neck.rotation.set(-(p.headUp ?? 0), p.look ?? 0, 0);
    jaw.rotation.x = p.jaw ?? 0;
    tsegs.forEach((s, i) => { s.rotation.y = Math.sin((p.tailT ?? 0) * 3 - i * .7) * .12 * (i + 1) * .5; s.rotation.x = (p.tailLift ?? 0) * .15; });
    arms.forEach((a, i) => a.rotation.x = Math.sin((p.tailT ?? 0) * 6 + i) * .2);
    if (p.fallen) { legs.forEach(l => { l.hip.rotation.x = -.6; l.knee.rotation.x = .3; }); }
  }
  return { root, body, head, jaw, pose };
}

// —— the new villain's spiky helmet: two halves that split apart. Add to fig.head ——
export function makeHelmet() {
  const g = new THREE.Group(), halves = [];
  const steel = '#2e3238', trim = '#8a52c9';
  for (const sx of [-1, 1]) {
    const h = new THREE.Group(); g.add(h); halves.push(h);
    const shell = box(1.25, 2.5, 2.5, steel); shell.position.set(sx * .62, 1.15, -.05); h.add(shell);
    const brow = box(1.25, .35, .3, trim); brow.position.set(sx * .62, 1.55, 1.25); h.add(brow);
    const cheek = box(.55, 1.2, .3, steel); cheek.position.set(sx * .95, .45, 1.25); h.add(cheek);
    for (const [z, hgt] of [[.6, 1.5], [-.5, 1.1]]) { const s = new THREE.Mesh(new THREE.ConeGeometry(.3, hgt, 4), plastic(trim)); s.position.set(sx * .55, 2.4 + hgt / 2, z); h.add(s); }
    const horn = new THREE.Mesh(new THREE.ConeGeometry(.28, 1.6, 8), plastic('#d9d2c0')); horn.position.set(sx * 1.55, 2.0, 0); horn.rotation.z = -sx * 1.0; h.add(horn);
  }
  const visor = box(1.7, .32, .1, null, glow('#c06bff', 2.2)); visor.position.set(0, 1.12, 1.27); halves[0].add(visor);
  sh(g); return { root: g, halves, visor };
}
export function makeStaff() {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, 7, 10), plastic('#3a2f4a')); pole.position.y = 1.5; g.add(pole);
  const cl = brick(1, 1, '#2e3238', { h: PLATE * 2, tile: true }); cl.position.y = 4.8; g.add(cl);
  const orb = new THREE.Mesh(new THREE.SphereGeometry(.7, 24, 16), glow('#c06bff', 1.8)); orb.position.y = 5.9; g.add(orb);
  sh(g); orb.castShadow = false; return { root: g, orb };
}
// pet cow collar: red band + gold bell, add to the cow's neck group
export function addCollar(cow) {
  const neck = cow.head.parent;
  const band = box(2.4, .5, 1.4, '#c8332b'); band.position.set(0, -.1, .4); neck.add(band);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(.42, 16, 12), new THREE.MeshStandardMaterial({ color: '#d9a62a', metalness: .9, roughness: .25 })); bell.position.set(0, -.55, 1.15); bell.castShadow = true; neck.add(bell);
}
export function makePickaxe() {
  const g = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.BoxGeometry(.35, 4.2, .35), plastic('#7a4b25')); handle.position.y = 1.6; g.add(handle);
  const headM = plastic('#7fe0e6');
  const hd = new THREE.Mesh(new THREE.BoxGeometry(3.4, .55, .45), headM); hd.position.y = 3.6; g.add(hd);
  for (const sx of [-1, 1]) { const t = new THREE.Mesh(new THREE.BoxGeometry(.8, .5, .45), headM); t.position.set(sx * 1.85, 3.3, 0); t.rotation.z = sx * .5; g.add(t); }
  sh(g); return g;
}
// a grass block (2×2 dirt brick ×2 + green plate)
export function makeBlock() {
  const g = new THREE.Group();
  const a = brick(2, 2, '#8a5a33'); g.add(a); const b = brick(2, 2, '#8a5a33'); b.position.y = BRICK; g.add(b);
  const t = plate(2, 2, '#5fae3e'); t.position.y = BRICK * 2; g.add(t);
  return sh(g);
}
export const BLOCK_H = BRICK * 2 + PLATE;
// the Owner's ban sign: a glowing red ring with a slash
export function makeBan() {
  const g = new THREE.Group(), mat = glow('#ff2a2a', 2.4);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, .28, 12, 40), mat); g.add(ring);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(3.0, .5, .3), mat); bar.rotation.z = Math.PI / 4; g.add(bar);
  return g;
}
// soft green aura that grows around a zombie
export function makeAura() {
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(1.8, 4.5, 6, 16), new THREE.MeshBasicMaterial({ color: '#8dff3a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.position.y = 4; return m;
}
// dizzy stars that circle the fallen raptor
export function makeStars() {
  const g = new THREE.Group();
  for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.6), glow('#ffe14a', 1.6)); s.position.set(Math.cos(i * Math.PI / 2) * 2.2, 0, Math.sin(i * Math.PI / 2) * 2.2); g.add(s); }
  return g;
}
