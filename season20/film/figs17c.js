// Season 17 (Iron Man's Invasion and the Big Party) toys: the Joker and Venom (generic brick versions), dark heroes,
// a space helmet, players for the game worlds, the hot tub, a trap, a straw dummy, new houses and towers, a slow-down dome.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { makeFig, glow } from './figs.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c)); m.castShadow = m.receiveShadow = true; return m; };

export const JOKER = { skin: '#f4f4f1', shirt: '#6b3fa0', shirt2: '#2f9e44', sleeves: '#6b3fa0', arms: '#6b3fa0', pants: '#6b3fa0', hair: '#2fbf4a', eyes: 'dots', shoes: '#e4731b', belt: '#e4731b', chest: '#e4731b' };
export function makeJoker() { const f = makeFig(JOKER); const m = box(1.2, .22, .08, '#c91a09'); m.position.set(0, .45, 1.05); f.head.add(m); return f; }
export const VENOM = { skin: '#141418', hands: '#141418', shirt: '#141418', shirt2: '#141418', sleeves: '#141418', arms: '#141418', pants: '#141418', shoes: '#141418', eyes: 'none', eyeCol: '#141418', belt: '#141418' };
export function makeVenom() {
  const f = makeFig({ ...VENOM, scale: 1.2 });
  for (const sx of [-1, 1]) { const e = box(.75, .5, .08, '#f4f4f1'); e.position.set(sx * .48, 1.3, 1.05); e.rotation.z = sx * .35; f.head.add(e); }
  const grin = box(1.5, .35, .08, '#f4f4f1'); grin.position.set(0, .5, 1.05); f.head.add(grin);
  for (let k = 0; k < 6; k++) { const tth = box(.06, .35, .1, '#141418'); tth.position.set(-.6 + k * .24, .5, 1.08); f.head.add(tth); }
  const chest = box(1.6, 1.2, .08, '#f4f4f1'); chest.position.set(0, 4.4, .72); chest.scale.set(1, 1, 1); f.body.add(chest);
  return f;
}
// a hero gone bad: darker suit and glowing red eyes
export function darken(spec) {
  const d = c => { if (!c || typeof c !== 'string' || c[0] !== '#') return c; const k = new THREE.Color(c); k.multiplyScalar(.45); return '#' + k.getHexString(); };
  const s = {}; for (const [k, v] of Object.entries(spec)) s[k] = ['skin', 'eyes', 'hair'].includes(k) ? v : d(v); s.eyes = 'none'; s.eyeCol = '#1b1b22'; return s;
}
export function makeDarkHero(spec) {
  const f = makeFig(darken(spec));
  for (const sx of [-1, 1]) { const e = box(.42, .22, .06, null, glow('#ff2a2a', 3)); e.position.set(sx * .45, 1.2, 1.06); e.rotation.z = -sx * .25; f.head.add(e); }
  const brow = box(1.4, .12, .06, '#1b1b22'); brow.position.set(0, 1.45, 1.06); f.head.add(brow);
  return f;
}
// a glass space helmet for the space game
export function addHelmet(f) {
  const helm = new THREE.Mesh(new THREE.SphereGeometry(1.75, 32, 20), new THREE.MeshPhysicalMaterial({ color: '#dff4ff', transparent: true, opacity: .22, roughness: .02, clearcoat: 1, depthWrite: false }));
  helm.position.y = 1.05; f.head.add(helm);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.3, .22, 10, 28), plastic('#bfc3c8')); ring.rotation.x = Math.PI / 2; ring.position.y = -.1; f.head.add(ring);
  const pack = brick(2, 1, '#bfc3c8', { h: BRICK * 2 }); pack.position.set(0, 2.9, -1.0); f.body.add(pack);
  return f;
}
// blocky game players (generic avatars)
export const PLAYERS = [
  { skin: '#f2cd37', hands: '#f2cd37', arms: '#f2cd37', shirt: '#1d6fd6', shirt2: '#1d6fd6', sleeves: '#1d6fd6', pants: '#4f9a2f', shoes: '#4f9a2f', eyes: 'dots' },
  { skin: '#d9b08c', shirt: '#e4231b', shirt2: '#e4231b', sleeves: '#e4231b', pants: '#1b1b22', hair: '#1d1a19', eyes: 'dots', shoes: '#1b1b22' },
  { skin: '#c68c5c', shirt: '#ff9ab0', shirt2: '#ff9ab0', sleeves: '#ff9ab0', pants: '#6b3fa0', hair: '#f2cd37', eyes: 'dots', shoes: '#f4f4f1' },
  { skin: '#eac09b', shirt: '#2fbf4a', shirt2: '#2fbf4a', sleeves: '#1b1b22', pants: '#1d6fd6', beanie: '#e4731b', eyes: 'dots', shoes: '#1b1b22' },
  { skin: '#8d5a3a', shirt: '#f4f4f1', shirt2: '#3ac4e8', sleeves: '#3ac4e8', pants: '#2a2d31', hair: '#1d1a19', eyes: 'dots', shoes: '#3ac4e8' },
  { skin: '#eac09b', shirt: '#a83fd0', shirt2: '#a83fd0', sleeves: '#a83fd0', pants: '#f2cd37', hair: '#c91a09', eyes: 'dots', shoes: '#a83fd0' },
];
// the hot tub: a brick tub with glowing water and steps
export function makeHotTub() {
  const g = new THREE.Group(), W = 12, D = 10, H = 3.6;
  const wall = (w, d, x, z) => { const b = brick(w, d, '#8a5a33', { h: H }); b.position.set(x, 0, z); g.add(b); };
  wall(W, 1, 0, -D / 2 + .5); wall(W, 1, 0, D / 2 - .5); wall(1, D - 2, -W / 2 + .5, 0); wall(1, D - 2, W / 2 - .5, 0);
  const rim = brick(W + .4, D + .4, '#d8d2c4', { h: PLATE, tile: true }); rim.position.y = H; rim.scale.set(1, 1, 1); g.add(rim);
  const inner = new THREE.Mesh(new THREE.BoxGeometry(W - 2, .2, D - 2), plastic('#d8d2c4')); inner.position.y = H - .1; g.add(inner); inner.visible = false;
  const water = new THREE.Mesh(new THREE.BoxGeometry(W - 2, .3, D - 2), new THREE.MeshStandardMaterial({ color: '#3ac4e8', emissive: '#1d8ac9', emissiveIntensity: .7, roughness: .1, transparent: true, opacity: .85 }));
  water.position.y = H - .5; g.add(water);
  const step = brick(4, 2, '#d8d2c4', { h: BRICK }); step.position.set(0, 0, D / 2 + 1); g.add(step);
  sh(g); return { root: g, water, H };
}
// a trap: a red pressure plate over a hole that opens
export function makeTrap() {
  const g = new THREE.Group();
  const frame = brick(6, 6, '#3a3e43', { h: PLATE }); g.add(frame);
  const hole = new THREE.Mesh(new THREE.BoxGeometry(4, .1, 4), new THREE.MeshBasicMaterial({ color: '#050507' })); hole.position.y = PLATE + .02; g.add(hole);
  const hinges = [];
  for (const sx of [-1, 1]) { const h = new THREE.Group(); h.position.set(sx * 2, PLATE + .1, 0); g.add(h); const d = box(2, .25, 4, '#c91a09'); d.position.x = -sx * 1; h.add(d); hinges.push([h, sx]); }
  sh(g); return { root: g, open: u => hinges.forEach(([h, sx]) => h.rotation.z = sx * -u * 1.6) };
}
export const DUMMY = { skin: '#e8cf8a', hands: '#e8cf8a', shirt: '#8a5a33', shirt2: '#8a5a33', sleeves: '#e8cf8a', arms: '#e8cf8a', pants: '#3a6ad0', eyes: 'dots', shoes: '#6b4a2a', beanie: '#c9a21a' };
// new homes and towers for the bigger server
export function makeHouse(wall = '#f4f4f1', roof = '#c91a09') {
  const g = new THREE.Group();
  const b = brick(8, 7, wall, { h: 6 }); g.add(b);
  for (let k = 0; k < 4; k++) { const r = brick(9 - k * 2.2, 8, roof, { h: BRICK * .9 }); r.position.y = 6 + k * BRICK * .9; g.add(r); }
  const door = box(1.8, 3, .2, '#6b4a2a'); door.position.set(0, 1.5, 3.55); g.add(door);
  for (const sx of [-1, 1]) { const w = box(1.4, 1.4, .2, null, glow('#ffe9a0', .8)); w.position.set(sx * 2.6, 3.6, 3.55); g.add(w); }
  return sh(g);
}
export function makeSmallTower(col = '#d8d2c4', top = '#1d6fd6', h = 16) {
  const g = new THREE.Group();
  const b = brick(6, 6, col, { h }); g.add(b);
  const c = brick(8, 8, top, { h: BRICK }); c.position.y = h; g.add(c);
  for (const [x, z] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) { const m = brick(2, 2, top, { h: BRICK }); m.position.set(x, h + BRICK, z); g.add(m); }
  for (let k = 1; k < 3; k++) { const w = box(1.2, 2, .2, null, glow('#ffe9a0', .8)); w.position.set(0, k * h / 3, 3.05); g.add(w); }
  return sh(g);
}
// the slow-down dome: a big see-through blue bubble
export function makeDome(r = 14) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 20, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#7ff0ff', emissive: '#3ac4e8', emissiveIntensity: .5, transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide }));
  return m;
}
// a string of party lights between two points
export function makeLights(n = 14) {
  const g = new THREE.Group(), cols = ['#ff4f4f', '#f2cd37', '#3aff7a', '#3ac4e8', '#b35cff'];
  const bulbs = [...Array(n)].map((_, i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(.35, 10, 8), glow(cols[i % cols.length], 2.2)); g.add(b); return b; });
  const wire = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1, 5), plastic('#1b1b22')); g.add(wire);
  g.set = (A, B) => { bulbs.forEach((b, i) => { const u = (i + .5) / n; b.position.copy(A).lerp(B, u); b.position.y -= Math.sin(u * Math.PI) * 2; }); const d = B.clone().sub(A); wire.position.copy(A).addScaledVector(d, .5).add(new THREE.Vector3(0, -1.3, 0)); wire.scale.set(1, d.length(), 1); wire.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
  return g;
}
