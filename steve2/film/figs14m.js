// Season 14 (The Mayor's Tournament) toys: the mayor, Batman, the soldier, the teams of the other servers,
// the mayor's giant boxes, his balcony tower, flags, a top hat and a sash.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { makeFig, glow } from './figs.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c)); m.castShadow = m.receiveShadow = true; return m; };

export const TOPHAT = [['#1b1b22', BRICK], ['#d9a31a', PLATE * 2], ['#1b1b22', BRICK]];
export const MAYOR = { skin: '#eac09b', shirt: '#6b3fa0', shirt2: '#6b3fa0', sleeves: '#6b3fa0', pants: '#2a2d31', eyes: 'dots', beard: '#f4f4f1', tophat: TOPHAT, belt: '#d9a31a', shoes: '#1b1b22', cape: '#a2262e', scale: 1.15 };
export function makeMayor() { const f = makeFig(MAYOR); f.body.add(makeSash()); return f; }
// a gold sash across the chest
export function makeSash() {
  const s = box(.5, 3.4, 1.12, null, new THREE.MeshStandardMaterial({ color: '#f2cd37', metalness: .5, roughness: .3 }));
  s.position.set(0, 2.8 + 1.2, 0); s.rotation.z = .62; s.scale.x = 1; return s;
}
export function makeTopHat() {
  const g = new THREE.Group(); let y = 0;
  for (const [c, h] of TOPHAT) { const b = mesh(roundGeo(.75, h), c); b.position.y = y; g.add(b); y += h; }
  const brim = plate(3, 3, TOPHAT[0][0]); g.add(brim); return sh(g);
}
export const BATMAN = { skin: '#2a2d31', hands: '#1b1b22', shirt: '#55595c', shirt2: '#55595c', sleeves: '#55595c', arms: '#55595c', pants: '#2a2d31', shoes: '#1b1b22', belt: '#f2cd37', chest: '#f2cd37', cape: '#1b1b22', eyes: 'dots', eyeCol: '#f4f4f1' };
export function makeBatman() {
  const f = makeFig(BATMAN);
  for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.28, .9, 4), plastic('#2a2d31')); e.position.set(sx * .65, 2.45, 0); f.head.add(e); }
  const jaw = box(1.3, .7, .1, '#eac09b'); jaw.position.set(0, .4, 1.03); f.head.add(jaw);
  return sh(f.root), f;
}
export const SOLDIER = { skin: '#e8c39a', shirt: '#4f6b3a', shirt2: '#5d7a45', sleeves: '#4f6b3a', pants: '#3d5230', beanie: '#3d5230', eyes: 'dots', belt: '#2a2d31', shoes: '#1b1b22', chest: '#2a2d31' };
export const MINER = { skin: '#d9b08c', shirt: '#6b4a2a', shirt2: '#8a5a33', pants: '#3a3e43', beanie: '#f2cd37', eyes: 'dots', shoes: '#26292c', belt: '#3a2a1a' };
export const MINERKING = { ...MINER, beanie: null, crown: true, cape: '#6b4a2a', scale: 1.1 };
export const NATURE = { skin: '#d9b08c', shirt: '#3a8a3a', shirt2: '#3a8a3a', sleeves: '#3a8a3a', pants: '#2f5a2a', beanie: '#5fb84a', eyes: 'dots', shoes: '#6b4a2a', belt: '#6b4a2a' };
export const PRO = { skin: '#e8c39a', shirt: '#1b1b22', shirt2: '#1b1b22', sleeves: '#1b1b22', pants: '#1b1b22', hair: '#f2cd37', eyes: 'glasses', chest: '#f2cd37', shoes: '#e4231b', belt: '#e4231b' };
export const NOOB = { skin: '#f2cd37', hands: '#f2cd37', arms: '#f2cd37', shirt: '#1d6fd6', shirt2: '#1d6fd6', sleeves: '#1d6fd6', pants: '#4f9a2f', shoes: '#4f9a2f', eyes: 'dots' };
// armor plates that can glow hot and fall off
export function addArmor(f) {
  const mat = new THREE.MeshStandardMaterial({ color: '#9aa0a6', metalness: .6, roughness: .35, emissive: new THREE.Color('#ff5a10'), emissiveIntensity: 0 });
  const parts = [];
  const add = (par, w, h, d, x, y, z) => { const m = box(w, h, d, null, mat); m.position.set(x, y, z); par.add(m); parts.push({ m, par, p: m.position.clone() }); };
  add(f.body, 2.3, 2.1, 1.3, 0, 4.0, 0);
  add(f.head, 2.3, .7, 2.3, 0, 2.15, 0);
  f.arms.forEach(a => add(a.g, 1.15, .9, 1.15, 0, -.1, 0));
  return { mat, parts };
}
// the mayor's giant box with a lid hinged at the back
export function makeBox(col) {
  const g = new THREE.Group(), W = 9, D = 9, H = 7.2;
  const wall = (w, d, x, z) => { const b = brick(w, d, col, { h: H }); b.position.set(x, 0, z); g.add(b); };
  wall(W, 1, 0, -D / 2 + .5); wall(W, 1, 0, D / 2 - .5); wall(1, D - 2, -W / 2 + .5, 0); wall(1, D - 2, W / 2 - .5, 0);
  const fl = plate(W - 2, D - 2, '#2a2d31'); g.add(fl);
  const star = new THREE.Mesh(new THREE.CircleGeometry(2.2, 5), new THREE.MeshStandardMaterial({ color: '#f2cd37', roughness: .5 })); star.position.set(0, H / 2, D / 2 + .02); star.rotation.z = Math.PI / 2 * .2; g.add(star);
  const band = box(W + .1, .8, D + .1, '#f4f4f1'); band.position.y = H - .9; g.add(band);
  const hinge = new THREE.Group(); hinge.position.set(0, H, -D / 2); g.add(hinge);
  const lid = brick(W + .4, D + .4, col, { h: PLATE * 2 }); lid.position.set(0, 0, D / 2); hinge.add(lid);
  const bow = box(1.2, .8, D + .5, '#f4f4f1'); bow.position.set(0, PLATE * 2 + .2, D / 2); hinge.add(bow);
  const bow2 = box(W + .5, .8, 1.2, '#f4f4f1'); bow2.position.set(0, PLATE * 2 + .2, D / 2); hinge.add(bow2);
  sh(g); return { root: g, hinge, H };
}
// the mayor's balcony tower
export function makeBalcony() {
  const g = new THREE.Group(), H = 12;
  const t = brick(12, 8, '#d8d2c4', { h: H }); g.add(t);
  for (let k = 0; k < 3; k++) { const w = box(1.6, 3, .2, '#3a6ad0'); w.position.set(-4 + k * 4, 6, 4.05); g.add(w); }
  const door = box(3, 4.6, .2, '#6b4a2a'); door.position.set(0, 2.3, 4.05); g.add(door);
  const top = brick(14, 10, '#a2262e', { h: PLATE, tile: true }); top.position.y = H; g.add(top);
  for (let x = -6.5; x <= 6.5; x += 1) { const p = box(.4, 1.4, .4, '#d9a31a'); p.position.set(x, H + 1.1, 4.8); g.add(p); }
  const rail = box(13.6, .35, .5, '#d9a31a'); rail.position.set(0, H + 1.9, 4.8); g.add(rail);
  const sign = box(9, 1.8, .3, '#1b1b22'); sign.position.set(0, H - 1.6, 4.1); g.add(sign);
  for (const sx of [-1, 1]) { const pole = box(.3, 9, .3, '#d8d2c4'); pole.position.set(sx * 6.4, H + 4.5, -4); g.add(pole); const fl = box(.1, 2.4, 3.6, sx > 0 ? '#1d6fd6' : '#e4231b'); fl.position.set(sx * 6.4, H + 7.6, -2.1); g.add(fl); }
  sh(g); return { root: g, H: H + PLATE };
}
// a festive flag on a pole
export function makeFlag(col) {
  const g = new THREE.Group(); const p = box(.35, 10, .35, '#d8d2c4'); p.position.y = 5; g.add(p);
  const f = box(.12, 2.4, 3.6, col); f.position.set(0, 8.6, 1.9); g.add(f); g.userData.flag = f; return sh(g);
}
export function makeDirt() { const b = brick(1, 1, '#7a5230'); return sh(b); }
// a thin white web line from a to b
export function makeWeb() {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 1, 6), new THREE.MeshStandardMaterial({ color: '#f4f4f1', emissive: '#ffffff', emissiveIntensity: .4 }));
  m.update = (a, b, on) => { m.visible = on; if (!on) return; const d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, .5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
  return m;
}
// a glowing golden power orb
export function makeOrb(r = 1.1) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), glow('#ffd23a', 2.4)));
  const halo = new THREE.Mesh(new THREE.SphereGeometry(r * 1.7, 20, 14), new THREE.MeshBasicMaterial({ color: '#ffd23a', transparent: true, opacity: .25, depthWrite: false, blending: THREE.AdditiveBlending })); g.add(halo);
  return g;
}
