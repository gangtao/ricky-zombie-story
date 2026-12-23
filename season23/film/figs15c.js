// Season 15 (The Great Cage Escape) toys: the mayor hammer, the multi-ray, a punching bag, Gohan, a melted-robot puddle.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { makeFig, glow } from './figs.js';
import { makeGoku } from './figs10.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c)); m.castShadow = m.receiveShadow = true; return m; };

// the mayor hammer: a big gold head with a purple star, a dark handle (held in the hand, head below)
export function makeHammer() {
  const g = new THREE.Group();
  const h = box(.45, 3.6, .45, '#3a2a5a'); h.position.y = -1.6; g.add(h);
  const head = box(1.8, 1.6, 3.0, null, new THREE.MeshStandardMaterial({ color: '#f2cd37', metalness: .55, roughness: .3 })); head.position.y = -3.6; g.add(head);
  for (const sz of [-1, 1]) { const s = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .1, 5), glow('#b35cff', 1.6)); s.rotation.x = Math.PI / 2; s.position.set(0, -3.6, sz * 1.52); g.add(s); }
  g.head = head; return sh(g);
}
// the multi-ray: three glowing barrels in a fan
export function makeMultiRay() {
  const g = new THREE.Group(); g.tips = [];
  const b = box(1.6, 1.2, 1.6, '#1d6fd6'); b.position.y = -.2; g.add(b);
  [-1, 0, 1].forEach(k => {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(.3, .38, 2.6, 12), plastic('#55595c')); bar.position.set(k * .6, -1.8, .2); bar.rotation.z = k * .25; g.add(bar);
    const r = new THREE.Mesh(new THREE.TorusGeometry(.42, .1, 6, 14), glow('#7ff0ff', 2)); r.rotation.x = Math.PI / 2; r.position.set(k * .8, -2.4, .2); g.add(r);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(.36, 12, 8), glow('#7ff0ff', 3)); tip.position.set(k * .95, -3.2, .2); g.add(tip); g.tips.push(tip);
  });
  return sh(g);
}
// a punching bag on a frame
export function makeBag() {
  const g = new THREE.Group();
  for (const sx of [-1, 1]) { const p = brick(1, 1, '#3a3e43', { h: 11 }); p.position.set(sx * 3.5, 0, 0); g.add(p); }
  const top = box(8, .8, 1.2, '#3a3e43'); top.position.y = 11.2; g.add(top);
  const piv = new THREE.Group(); piv.position.y = 10.8; g.add(piv);
  const ch = box(.15, 1.6, .15, '#a0a5a9'); ch.position.y = -.8; piv.add(ch);
  const bag = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 5, 18), plastic('#c91a09')); bag.position.y = -4.1; piv.add(bag);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, .5, 18), plastic('#1b1b22')); band.position.y = -2.4; piv.add(band);
  g.piv = piv; return sh(g);
}
// Gohan: Goku's son, smaller, in purple
export function makeGohan() {
  const f = makeGoku(), P = plastic('#6b3fa0'), R = plastic('#c91a09');
  f.root.traverse(m => { if (!m.isMesh) return; const c = '#' + m.material.color.getHexString(); if (c === '#ff7a1a') m.material = P; if (c === '#1d4fa0') m.material = R; });
  f.root.scale.setScalar(.8);
  return f;
}
// a melted-robot puddle
export function makePuddle() {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, .25, 20), new THREE.MeshStandardMaterial({ color: '#8a0f15', emissive: '#ff5a10', emissiveIntensity: .8, roughness: .3 }));
  m.receiveShadow = true; return m;
}
