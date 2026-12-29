// Season 13 toys: security guards with flashlights, a barred cage with a door, a key, the secret robot
// factory (walls, an air vent shown cut open, grates, crates, warning lamps), old Hulkbuster armor parts
// that can melt into a puddle, and Ricky's melt ray.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { makeFig, glow } from './figs.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const PM = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .4, metalness: .35, clearcoat: .4 });
const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);

// a security guard: navy uniform and cap, gold badge, a flashlight with a soft cone of light
export const GUARD = { skin: '#e8c39a', shirt: '#1d2f5a', shirt2: '#1d2f5a', sleeves: '#1d2f5a', pants: '#26292c', beanie: '#1d2f5a', eyes: 'dots', eyeCol: '#1b1b22', belt: '#1b1b22', chest: '#d9a31a', shoes: '#1b1b22' };
const CONE = new THREE.MeshBasicMaterial({ color: '#fff2b0', transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
export function makeGuard(skin) {
  const f = makeFig({ ...GUARD, skin: skin || GUARD.skin });
  const brim = box(2.2, .18, .9, plastic('#14203f')); brim.position.set(0, 2.25, 1.35); f.head.add(brim);
  const torch = new THREE.Group(); f.arms[1].hand.add(torch);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.28, .22, 1.4, 12), plastic('#26292c')); body.position.y = -.6; torch.add(body);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .1, 12), glow('#fff6c8', 3)); lens.position.y = -1.32; torch.add(lens);
  const L = 15, cg = new THREE.ConeGeometry(3.2, L, 24, 1, true); cg.translate(0, -L / 2, 0); cg.rotateX(Math.PI);
  const cone = new THREE.Mesh(cg, CONE); cone.position.y = -1.35; cone.rotation.x = Math.PI; torch.add(cone);
  cone.castShadow = cone.receiveShadow = false;
  f.torch = torch; f.cone = cone;
  return f;
}

// a barred cage with a door in the front (+z) that swings open; top at h
export function makeJail(w = 14, d = 10, h = 9) {
  const root = new THREE.Group(), bar = plastic('#2c2f33');
  const B = (x, z, par = root) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, h, 10), bar); b.position.set(x, h / 2, z); par.add(b); return b; };
  const DW = 4.5;
  for (let x = -w / 2; x <= w / 2 + .01; x += 1.5) { B(x, -d / 2); if (Math.abs(x) > DW / 2 + .2) B(x, d / 2); }
  for (let z = -d / 2 + 1.5; z < d / 2 - .01; z += 1.5) for (const sx of [-1, 1]) B(sx * w / 2, z);
  const roof = brick(w + 1, d + 1, '#3c4045', { h: PLATE }); roof.position.y = h; root.add(roof);
  const base = brick(w + 1, d + 1, '#3c4045', { h: PLATE }); base.position.y = -PLATE * .5; root.add(base);
  for (const y of [h * .35, h * .75]) for (const [px, pz, pw, pd] of [[0, -d / 2, w, .3], [w / 2, 0, .3, d], [-w / 2, 0, .3, d]]) { const r = box(pw, .3, pd, bar); r.position.set(px, y, pz); root.add(r); }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, .25, 8, 20), plastic('#55595c')); ring.position.y = h + 1.2; root.add(ring);
  // the door: hinged at its left edge
  const door = new THREE.Group(); door.position.set(-DW / 2, 0, d / 2); root.add(door);
  for (let x = .3; x <= DW; x += 1.05) B(x, 0, door);
  for (const y of [h * .35, h * .75]) { const r = box(DW, .3, .3, bar); r.position.set(DW / 2, y, 0); door.add(r); }
  const lock = brick(1, 1, COL.yellow, { tile: true }); lock.position.set(DW - .5, 3.0, .4); door.add(lock);
  const hole = box(.18, .5, .05, plastic('#1b1b22')); hole.position.set(DW - .5, 3.6, .93); door.add(hole);
  sh(root);
  return { root, door, lockAt: new THREE.Vector3(w * 0 + DW / 2 - .5, 3.6, d / 2 + 1.0) };
}

// a big gold key
export function makeKey() {
  const g = new THREE.Group(), m = PM('#f2c230');
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.5, .16, 8, 20), m); ring.position.x = -.9; g.add(ring);
  const shaft = box(1.6, .22, .22, m); shaft.position.x = .3; g.add(shaft);
  for (const x of [.7, 1.0]) { const t = box(.18, .45, .2, m); t.position.set(x, -.3, 0); g.add(t); }
  return sh(g);
}

// one chunk of old Hulkbuster armor that fits in the vent (kind 0 helmet, 1 forearm, 2 chest plate)
export function makeArmorPart(kind) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const R = PM('#b3121b'), G = PM('#d9a31a'), D = PM('#3a3e43');
  const mats = [R, G, D];
  mats.forEach(m => { m.emissive = new THREE.Color('#ff4a08'); m.emissiveIntensity = 0; });
  const B = (w, h, d, mat, x, y, z) => { const b = box(w, h, d, mat); b.position.set(x, y, z); body.add(b); return b; };
  if (kind === 0) { B(3.6, 3.8, 4.6, R, 0, 1.9, 0); B(.3, 2.4, 3.4, G, -1.9, 2.0, 0); B(.12, .3, 2.6, D, -2.06, 2.6, 0); B(1.6, .5, 1.6, R, 0, 4.0, 0); }
  if (kind === 1) { B(4.6, 2.2, 4.2, G, 0, 1.1, 0); B(3.6, 1.8, 3.6, R, .3, 3.1, 0); B(1.2, 1.2, 4.4, D, -2.0, 2.4, 0); B(.6, 1.4, 1.2, G, -2.6, 3.4, 1.2); B(.6, 1.4, 1.2, G, -2.6, 3.4, -1.2); }
  if (kind === 2) { B(2.4, 4.0, 5.0, R, 0, 2.0, 0); B(.3, 2.6, 3.4, G, -1.3, 2.2, 0); const c = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, .2, 20), D); c.rotation.z = Math.PI / 2; c.position.set(-1.5, 2.2, 0); body.add(c); }
  sh(g);
  const pud = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, .25, 28), new THREE.MeshStandardMaterial({ color: '#7a1a0d', emissive: '#ff6a10', emissiveIntensity: 1.6, roughness: .3 }));
  pud.position.y = .14; pud.visible = false; g.add(pud);
  // melt: 0 solid, 0..1 glowing and sagging, 1 a puddle that cools
  g.melt = (u, cool = 0) => {
    const glowU = Math.min(1, u * 3);
    mats.forEach(m => { m.emissiveIntensity = glowU * 1.8; m.color.set(m === R ? '#b3121b' : m === G ? '#d9a31a' : '#3a3e43').lerp(new THREE.Color('#ff7a2a'), glowU * .5); });
    const s = Math.max(0, (u - .25) / .75);
    body.scale.set(1 + s * .35, Math.max(.02, 1 - s * s * .98), 1 + s * .2); body.position.y = 0; body.visible = s < .98;
    pud.visible = s > .2; const r = 1.2 + s * 1.6; pud.scale.set(r, 1, r * .9);
    pud.material.emissiveIntensity = 1.8 * (1 - cool); pud.material.color.set('#7a1a0d').lerp(new THREE.Color('#3a3e43'), cool);
  };
  return g;
}

// Ricky's melt ray: a chunky orange-and-grey blaster with a glowing tip; the barrel points along -y of the hand
export function makeRay() {
  const g = new THREE.Group();
  const b = box(.9, 1.0, 1.3, plastic('#e4731b')); b.position.set(0, -.3, .2); g.add(b);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(.32, .38, 1.8, 14), plastic('#55595c')); bar.position.set(0, -1.4, .3); g.add(bar);
  for (const y of [-1.0, -1.6]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.4, .08, 6, 16), glow('#ffb52a', 1.6)); r.rotation.x = Math.PI / 2; r.position.set(0, y, .3); g.add(r); }
  const tip = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 10), glow('#ffd23a', 3)); tip.position.set(0, -2.35, .3); g.add(tip);
  g.tip = tip; return sh(g);
}

// a night sky dome
export function makeNightSky(R = 170) {
  const c = document.createElement('canvas'); c.width = 16; c.height = 256; const x = c.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#060a18'); gr.addColorStop(.5, '#16234a'); gr.addColorStop(1, '#2c3a66'); x.fillStyle = gr; x.fillRect(0, 0, 16, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.SphereGeometry(R, 32, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false })));
  const sm = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  for (let i = 0; i < 140; i++) { const a = i * 2.39996, y = .15 + ((i * .618) % 1) * .8, r = Math.sqrt(1 - y * y); const s = new THREE.Mesh(new THREE.SphereGeometry(.35 + (i % 3) * .2, 6, 4), sm); s.position.set(Math.cos(a) * r * R * .95, y * R * .95, Math.sin(a) * r * R * .95); g.add(s); }
  return g;
}

// the secret robot factory. Floor at y 0. The air vent runs along the back wall, shown cut open at the front.
export const DUCT = { y0: 11, y1: 16, z0: -24, z1: -17, x0: -20, x1: 66, zc: -20.5, entry: -14, grate: [12, 17] };
export function makeFactory() {
  const g = new THREE.Group();
  const WALL = '#5e6369', STEEL = '#a0a5a9', DARK = '#3a3e43';
  // back wall and left wall, with hazard stripes and pipes
  const bw = brick(118, 2, WALL, { h: 24 }); bw.position.set(3, 0, -25); g.add(bw);
  const lw = brick(2, 34, WALL, { h: 24 }); lw.position.set(-56, 0, -9); g.add(lw);
  for (let x = -54; x < 62; x += 4) { const s = box(2, 1.2, .2, plastic(((x / 4) & 1) ? COL.yellow : '#1b1b22')); s.position.set(x + 1, .6, -23.9); g.add(s); }
  for (const [y, c] of [[20, '#7a8087'], [21.6, '#c47a2a']]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, 116, 12), plastic(c)); p.rotation.z = Math.PI / 2; p.position.set(3, y, -23.2); g.add(p); }
  // the vent: floor, ceiling, back is the wall, front open (with a lip and ribs)
  const D = DUCT, dz = D.z1 - D.z0;
  const floorA = brick(D.grate[0] - D.x0, dz, STEEL, { h: .6 }); floorA.position.set((D.x0 + D.grate[0]) / 2, D.y0 - .6, D.zc); g.add(floorA);
  const floorB = brick(D.x1 - D.grate[1], dz, STEEL, { h: .6 }); floorB.position.set((D.grate[1] + D.x1) / 2, D.y0 - .6, D.zc); g.add(floorB);
  const ceil = box(D.x1 - D.x0, .6, dz, plastic(STEEL)); ceil.position.set((D.x0 + D.x1) / 2, D.y1 + .3, D.zc); g.add(ceil);
  const back = box(D.x1 - D.x0, D.y1 - D.y0, .3, plastic('#4a4f55')); back.position.set((D.x0 + D.x1) / 2, (D.y0 + D.y1) / 2, D.z0 + .2); g.add(back);
  const capL = box(.6, D.y1 - D.y0 + 1.2, dz, plastic(STEEL)); capL.position.set(D.x0 - .3, (D.y0 + D.y1) / 2, D.zc); g.add(capL);
  const lipMat = plastic('#8a9096');
  const lip = (xa, xb, y) => { const m = box(xb - xa, .7, .5, lipMat); m.position.set((xa + xb) / 2, y, D.z1); g.add(m); };
  for (const y of [D.y0 - .2, D.y1 + .1]) { lip(D.x0, D.entry - 2.6, y); lip(D.entry + 2.6, D.x1, y); }
  lip(D.entry - 2.6, D.entry + 2.6, D.y1 + .1);
  for (let x = D.x0; x <= D.x1; x += 8) { if (Math.abs(x - D.entry) < 3.5) continue; const r = box(.4, D.y1 - D.y0 + 1, .5, lipMat); r.position.set(x, (D.y0 + D.y1) / 2, D.z1); g.add(r); }
  // the floor grate (to peek at the guards)
  for (let x = D.grate[0] + .5; x < D.grate[1]; x += 1) { const s = box(.3, .3, dz, plastic('#26292c')); s.position.set(x, D.y0 - .3, D.zc); g.add(s); }
  const gf = box(D.grate[1] - D.grate[0], .3, .4, plastic('#26292c')); gf.position.set((D.grate[0] + D.grate[1]) / 2, D.y0 - .3, D.z1 - .2); g.add(gf);
  // warning lamps, a workbench with a spare helmet, crates and barrels, the key post, floor lines
  const lamps = [-34, 4, 40].map(x => { const b = brick(2, 1, DARK); b.position.set(x, 18, -23.5); g.add(b); const l = new THREE.Mesh(new THREE.SphereGeometry(.8, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), glow('#ff2a1a', 2)); l.position.set(x, 18 + BRICK, -23.5); g.add(l); return l; });
  const bench = brick(8, 4, '#6b4a2a', { h: 3.2 }); bench.position.set(-2, 0, 14); g.add(bench);
  const hel = makeArmorPart(0); hel.position.set(-2, 3.2, 14); hel.rotation.y = -Math.PI / 2; hel.scale.setScalar(.7); g.add(hel);
  const arm = makeArmorPart(1); arm.position.set(10, 0, 16); arm.rotation.y = .6; g.add(arm);
  const crates = [];
  for (const [x, z, y, c] of [[52, 18, 0, '#8a5a33'], [56.5, 19, 0, '#9a6a3a'], [54, 22.5, 0, '#8a5a33'], [54.2, 19.2, 4, '#9a6a3a'], [60, 14, 0, '#8a5a33']]) { const b = brick(4, 4, c, { h: 4 }); b.position.set(x, y, z); g.add(b); crates.push(b); }
  for (const [x, z] of [[47, 22], [49, 25], [61, 20]]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 3.6, 16), plastic('#c91a09')); b.position.set(x, 1.8, z); g.add(b); const r = new THREE.Mesh(new THREE.TorusGeometry(1.32, .12, 6, 20), plastic(COL.yellow)); r.rotation.x = Math.PI / 2; r.position.set(x, 2.6, z); g.add(r); }
  const post = brick(1, 1, '#55595c', { h: 5 }); post.position.set(-5.5, 0, -1); g.add(post);
  const hook = box(.7, .15, .15, plastic('#a0a5a9')); hook.position.set(-6.1, 4.2, -1); g.add(hook);
  for (const [x, z, w, d] of [[-26, -3.6, 18, .3], [-35.2, -10, .3, 12.6], [-16.8, -10, .3, 12.6], [20, 4, 80, .3]]) { const l = box(w, .05, d, plastic(COL.yellow)); l.position.set(x, .03, z); g.add(l); }
  // the end grate of the vent (it gets kicked off) and the entry grate (it pops off)
  const endGrate = new THREE.Group(); endGrate.position.set(D.x1 + .2, (D.y0 + D.y1) / 2, D.zc);
  for (let z = -dz / 2 + .6; z < dz / 2; z += 1) { const s = box(.25, D.y1 - D.y0, .25, plastic('#3a3e43')); s.position.z = z; endGrate.add(s); }
  const ef = box(.4, D.y1 - D.y0 + .6, dz + .4, new THREE.MeshStandardMaterial({ color: '#55595c', transparent: true, opacity: 0 })); endGrate.add(ef);
  for (const y of [-(D.y1 - D.y0) / 2, (D.y1 - D.y0) / 2]) { const f = box(.4, .4, dz, plastic('#55595c')); f.position.y = y; endGrate.add(f); }
  g.add(endGrate);
  const entryGrate = new THREE.Group(); entryGrate.position.set(D.entry, (D.y0 + D.y1) / 2, D.z1 + .1);
  for (let x = -2.2; x <= 2.2; x += .8) { const s = box(.25, D.y1 - D.y0, .25, plastic('#3a3e43')); s.position.x = x; entryGrate.add(s); }
  for (const y of [-(D.y1 - D.y0) / 2, (D.y1 - D.y0) / 2]) { const f = box(5.2, .4, .4, plastic('#55595c')); f.position.y = y; entryGrate.add(f); }
  g.add(entryGrate);
  sh(g);
  [endGrate, entryGrate].forEach(o => o.traverse(m => { if (m.isMesh) m.castShadow = true; }));
  return { root: g, lamps, crates, endGrate, entryGrate };
}
