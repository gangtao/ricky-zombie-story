// Season 9 toys: Snaky the plush snake, a small Mr. Moo Moo plush that can lean and roll, brick fish,
// the fishing rod, a brick bed for Bed Wars, diamonds, the fighting ring and the nether owner.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { makeMomo, glow } from './figs.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const fuzz = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .95, sheen: 1, sheenRoughness: .5, sheenColor: new THREE.Color('#ffffff'), envMapIntensity: .6, ...o });

export const NETHER = { skin: '#7a2a20', hands: '#7a2a20', shirt: '#3a0d0d', shirt2: '#5a1410', sleeves: '#3a0d0d', pants: '#1b1b22', crown: true, cape: '#ff5a1a', eyes: 'dots', eyeCol: '#ffb020', belt: '#ff5a1a', shoes: '#1b1b22' };

// Snaky: a soft green plush snake made of round segments; the head is +z
export function makeSnake() {
  const root = new THREE.Group(), N = 13;
  const g1 = fuzz('#4fa83a'), g2 = fuzz('#7cc94f'), belly = fuzz('#f2d36b'), white = fuzz('#ffffff'), black = fuzz('#141414', { roughness: .4 }), red = fuzz('#e4231b');
  const segs = [];
  for (let i = 0; i < N; i++) {
    const r = i === 0 ? 1.25 : 1.05 - Math.max(0, i - 5) * .07;
    const s = new THREE.Group(); root.add(s);
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), i === 0 ? g2 : (i % 2 ? g1 : g2)); m.castShadow = m.receiveShadow = true; s.add(m);
    if (i > 0) { const b = new THREE.Mesh(new THREE.SphereGeometry(r * .8, 20, 14), belly); b.position.y = -r * .32; b.scale.set(1, .6, 1); s.add(b); }
    if (i === 0) {
      m.scale.set(1.05, .9, 1.25);
      for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.42, 20, 14), white); e.position.set(sx * .55, .55, .7); s.add(e); const p = new THREE.Mesh(new THREE.SphereGeometry(.22, 14, 10), black); p.position.set(sx * .6, .58, 1.02); s.add(p); }
      const tongue = new THREE.Group(); tongue.position.set(0, -.2, 1.5); s.add(tongue);
      for (const sx of [-1, 1]) { const t = new THREE.Mesh(new THREE.BoxGeometry(.12, .06, .7), red); t.position.set(sx * .12, 0, .3); t.rotation.y = sx * .35; tongue.add(t); }
      s.userData.tongue = tongue;
    }
    s.userData.r = r; segs.push(s);
  }
  sh(root);
  function pose(p) {
    root.position.set(p.x, p.y ?? 0, p.z); root.rotation.set(p.lean ?? 0, p.ry ?? 0, p.roll ?? 0);
    const coil = p.coil ?? 0, rise = p.rise ?? 0, ph = p.phase ?? 0, wig = p.wiggle ?? .9;
    segs.forEach((s, i) => {
      const d = i * 1.05;
      const ax = Math.sin(d * .8 + ph) * wig * (i / N + .2), az = -d;
      const an = i * .62 + .3, rr = 2.6 - i * .1;
      const cx = Math.cos(an) * rr, cz = Math.sin(an) * rr - 1, cy = i * .06;
      let x = lerp(ax, cx, coil), z = lerp(az, cz, coil), y = s.userData.r * .85 + lerp(0, cy, coil);
      if (i < 4) y += (4 - i) / 4 * rise * 2.6;
      if (i === 0 && p.lunge) z += p.lunge;
      s.position.set(x, y, z);
      if (i === 0) { s.rotation.set(-(p.nod ?? 0) - rise * .3, (p.look ?? 0) + coil * .9, 0); s.userData.tongue.visible = !!p.tongue; s.children[0].scale.y = .9; }
    });
    segs[0].children.filter(c => c.geometry?.parameters?.radius === .22).forEach(c => c.scale.y = p.blink ? .2 : 1);
    root.visible = p.vis !== false; root.scale.setScalar(p.scale ?? 1);
  }
  return { root, pose, head: segs[0] };
}
const lerp = (a, b, u) => a + (b - a) * u;

// Mr. Moo Moo as a small plush that can hop, lean and roll
export function makeMoo(S = .24) {
  const m = makeMomo(), pivot = new THREE.Group(), inner = new THREE.Group(); pivot.add(inner); inner.add(m.root); inner.scale.setScalar(S);
  function pose(p) {
    pivot.position.set(p.x, p.y ?? 0, p.z); pivot.rotation.set(0, p.ry ?? 0, 0);
    inner.rotation.set(p.lean ?? 0, 0, p.roll ?? 0); inner.scale.setScalar(S * (p.scale ?? 1));
    m.head.rotation.set(p.nod ?? 0, p.look ?? 0, p.tilt ?? 0);
    pivot.visible = p.vis !== false;
  }
  return { root: pivot, pose, head: m.head };
}

// a brick fish: body along x, tail at -x
export function makeFish(col, fin = '#ffffff') {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), plastic(col)); b.scale.set(1.6, .9, .55); g.add(b);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(.8, 1.2, 4), plastic(col)); tail.rotation.z = Math.PI / 2; tail.position.x = -1.9; tail.scale.z = .4; g.add(tail);
  const top = new THREE.Mesh(new THREE.ConeGeometry(.4, .8, 4), plastic(fin)); top.position.set(.1, .9, 0); top.scale.z = .3; g.add(top);
  for (const sz of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.2, 12, 8), plastic('#ffffff')); e.position.set(1.05, .25, sz * .42); g.add(e); const p = new THREE.Mesh(new THREE.SphereGeometry(.1, 8, 6), plastic('#141414')); p.position.set(1.15, .27, sz * .5); g.add(p); }
  return sh(g);
}
// a fishing rod held in a hand: pole along +y from the grip
export function makeRod() {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.07, .12, 7, 8), plastic('#6b4426')); pole.position.y = 3.5; g.add(pole);
  const reel = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .3, 12), plastic('#bfc3c8')); reel.rotation.z = Math.PI / 2; reel.position.set(.25, .8, 0); g.add(reel);
  const tip = new THREE.Object3D(); tip.position.y = 7; g.add(tip); g.userData.tip = tip;
  return sh(g);
}
// a fishing line drawn between two points (a thin box stretched each frame)
export function makeLine() {
  const m = new THREE.Mesh(new THREE.BoxGeometry(.05, .05, 1), new THREE.MeshBasicMaterial({ color: '#f4f4f1' }));
  m.update = (a, b) => { m.position.copy(a).lerp(b, .5); m.scale.z = a.distanceTo(b); m.lookAt(b); };
  return m;
}
export function makeBobber() {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.SphereGeometry(.35, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), plastic('#e4231b')); g.add(top);
  const bot = new THREE.Mesh(new THREE.SphereGeometry(.35, 16, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), plastic('#ffffff')); g.add(bot);
  return g;
}
// a Bed Wars bed: two-brick bed with a pillow, top at about 1.2
export function makeBed(col) {
  const g = new THREE.Group();
  const base = brick(3, 5, col); g.add(base);
  const pil = brick(3, 1, '#f4f4f1', { h: PLATE * 1.5 }); pil.position.set(0, BRICK, -1.9); g.add(pil);
  const sheet = plate(3, 4, col); sheet.position.set(0, BRICK, .5); g.add(sheet);
  return sh(g);
}
export function makeDiamond(s = 1) {
  const m = new THREE.Mesh(new THREE.OctahedronGeometry(.6 * s), new THREE.MeshPhysicalMaterial({ color: '#7ff0ff', emissive: '#2ad4ff', emissiveIntensity: .7, roughness: .05, metalness: .1, clearcoat: 1 }));
  m.scale.y = 1.3; m.castShadow = true; return m;
}
// the fighting ring: mat, apron, four posts and three ropes a side
export function makeRing(w = 22) {
  const g = new THREE.Group(), h = w / 2;
  const apron = brick(w + 2, w + 2, '#1b1b22', { h: BRICK }); g.add(apron);
  const mat = brick(w, w, '#1d6fd6', { h: PLATE, tile: true }); mat.position.y = BRICK; g.add(mat);
  const star = new THREE.Mesh(new THREE.CircleGeometry(4, 5), new THREE.MeshStandardMaterial({ color: '#f2cd37', roughness: .6 })); star.rotation.x = -Math.PI / 2; star.position.y = BRICK + PLATE + .02; g.add(star);
  const posts = [[-h, -h, '#e4231b'], [h, -h, '#1d6fd6'], [h, h, '#e4231b'], [-h, h, '#1d6fd6']];
  for (const [x, z, c] of posts) for (let k = 0; k < 5; k++) { const b = brick(1, 1, k === 4 ? '#f4f4f1' : c); b.position.set(x, BRICK + PLATE + k * BRICK, z); g.add(b); }
  const ropeM = plastic('#f4f4f1');
  for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) {
    const a = posts[i], b = posts[(i + 1) % 4], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const r = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, len, 8), k === 1 ? plastic('#e4231b') : ropeM);
    r.position.set((a[0] + b[0]) / 2, BRICK + PLATE + 1.6 + k * 1.3, (a[1] + b[1]) / 2); r.rotation.set(Math.PI / 2, 0, 0); r.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]); r.rotation.order = 'YXZ'; g.add(r);
  }
  g.userData.top = BRICK + PLATE;
  return sh(g);
}
// slime blobs for the obstacle course
export function makeSlime() {
  const g = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ color: '#7dff3a', transparent: true, opacity: .8, roughness: .1, clearcoat: 1, emissive: '#2a6a0a', emissiveIntensity: .3 });
  for (const [x, z, r] of [[-1, -2, 1.1], [.8, .5, 1.3], [-.6, 2.4, .9], [1.2, -3.2, .7]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 12), m); b.scale.y = .45; b.position.set(x, r * .2, z); g.add(b); }
  return g;
}
