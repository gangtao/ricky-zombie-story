// Season 16 (The Server Challenge and the Three Mayor Tower) toys: the teams of the new servers,
// the dragon costume of the hackers, weapons, a water ball, the Three Mayor Tower.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { makeFig, glow } from './figs.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c)); m.castShadow = m.receiveShadow = true; return m; };

export const HEROES = [
  { skin: '#eac09b', shirt: '#2f9e44', shirt2: '#2f9e44', sleeves: '#2f9e44', pants: '#1b1b22', hair: '#1d1a19', eyes: 'dots', cape: '#6b3fa0', belt: '#f2cd37', shoes: '#6b3fa0', chest: '#f2cd37' },
  { skin: '#d9b08c', shirt: '#f2cd37', shirt2: '#f2cd37', sleeves: '#1b1b22', pants: '#1b1b22', hair: '#4a2f1d', eyes: 'dots', cape: '#1b1b22', belt: '#1b1b22', shoes: '#1b1b22' },
  { skin: '#c68c5c', shirt: '#e4731b', shirt2: '#e4731b', sleeves: '#e4731b', pants: '#2a2d31', hair: '#1d1a19', eyes: 'dots', cape: '#f4f4f1', belt: '#f4f4f1', shoes: '#2a2d31' },
  { skin: '#eac09b', shirt: '#a0a5a9', shirt2: '#a0a5a9', sleeves: '#a0a5a9', pants: '#55595c', hair: '#d9a31a', eyes: 'dots', cape: '#3ac4e8', belt: '#3ac4e8', shoes: '#3ac4e8' },
];
export const VILLAGER = { skin: '#d9b08c', shirt: '#7a5230', shirt2: '#7a5230', sleeves: '#7a5230', arms: '#7a5230', pants: '#7a5230', eyes: 'dots', shoes: '#4a2f1d', belt: '#4a2f1d' };
export const DRAGON = { skin: '#e4731b', hands: '#e4731b', shirt: '#c91a09', shirt2: '#f2cd37', sleeves: '#c91a09', arms: '#c91a09', pants: '#8a0f15', eyes: 'dots', shoes: '#8a0f15', belt: '#f2cd37' };
export const HACKER = { skin: '#eac09b', shirt: '#1b1b22', shirt2: '#1b1b22', sleeves: '#1b1b22', arms: '#1b1b22', pants: '#1b1b22', beanie: '#1b1b22', eyes: 'glasses', shoes: '#2fbf4a', belt: '#2fbf4a', chest: '#2fbf4a' };
export const WATER = { skin: '#9ad8ff', hands: '#9ad8ff', shirt: '#1d6fd6', shirt2: '#3ac4e8', sleeves: '#1d6fd6', arms: '#3ac4e8', pants: '#0a3f8a', eyes: 'dots', shoes: '#f4f4f1', belt: '#f4f4f1' };
export const FUSION = { skin: '#eac09b', shirt: '#a83fd0', shirt2: '#ff7a1a', sleeves: '#ff7a1a', arms: '#a83fd0', pants: '#3a2a5a', hair: '#f4f4f1', eyes: 'dots', shoes: '#ff7a1a', belt: '#f2cd37', chest: '#f2cd37' };

// villager nose, dragon horns and wings
export function addNose(f) { const n = box(.5, .9, .5, '#c99a6e'); n.position.set(0, .9, 1.1); f.head.add(n); return f; }
export function addHorns(f, col = '#f2cd37') {
  const g = new THREE.Group();
  for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.ConeGeometry(.3, 1.1, 6), plastic(col)); h.position.set(sx * .6, 2.6, -.1); h.rotation.z = -sx * .35; g.add(h); }
  f.head.add(g);
  const w = new THREE.Group();
  for (const sx of [-1, 1]) { const wg = box(.15, 1.8, 2.2, '#8a0f15'); wg.position.set(sx * 1.3, 4.6, -.9); wg.rotation.set(-.3, sx * .5, 0); w.add(wg); }
  f.body.add(w);
  return [sh(g), sh(w)];
}
// the hackers' dragon costume: a red suit over the black one (head shell, body shell, horns and wings)
export function addCostume(f) {
  const g = new THREE.Group(), R = plastic('#c91a09');
  const hs = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.3, 2.35), R); hs.position.y = 1.05; f.head.add(hs);
  const face = box(1.6, .5, .1, '#f4f4f1'); face.position.set(0, 1.2, 1.2); hs.add(face); face.position.set(0, .15, 1.18);
  for (const sx of [-1, 1]) { const e = box(.3, .3, .05, '#1b1b22'); e.position.set(sx * .45, .2, 1.24); hs.add(e); }
  const bs = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.6, 1.4), R); bs.position.y = 3.8; f.body.add(bs);
  const parts = [hs, bs, ...addHorns(f, '#f2cd37')];
  parts.forEach(sh);
  return { set: v => parts.forEach(p => p.visible = v) };
}
export function makeSword(col = '#7ff0ff') {
  const g = new THREE.Group();
  const grip = box(.3, 1.0, .3, '#3a3e43'); g.add(grip);
  const guard = box(1.2, .25, .4, '#f2cd37'); guard.position.y = .5; g.add(guard);
  const blade = new THREE.Mesh(new THREE.BoxGeometry(.4, 3.2, .15), glow(col, 1.2)); blade.position.y = 2.2; g.add(blade);
  return sh(g);
}
export function makeFork() {
  const g = new THREE.Group();
  const s = box(.22, 4.4, .22, '#8a5a33'); s.position.y = 1.2; g.add(s);
  const cr = box(1.2, .2, .2, '#a0a5a9'); cr.position.y = 3.4; g.add(cr);
  for (const x of [-.5, 0, .5]) { const p = box(.15, .9, .15, '#a0a5a9'); p.position.set(x, 3.9, 0); g.add(p); }
  return sh(g);
}
export function makeWaterBall(r = .8) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), new THREE.MeshStandardMaterial({ color: '#3ac4e8', emissive: '#1d8ac9', emissiveIntensity: .8, roughness: .1, transparent: true, opacity: .85 })));
  return g;
}
export function makeFuseBall(r = .8) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(r * .7, 1), glow('#ffd23a', 2)));
  g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), new THREE.MeshStandardMaterial({ color: '#a83fd0', emissive: '#a83fd0', emissiveIntensity: 1.4, transparent: true, opacity: .8, flatShading: true })));
  return g;
}
// the giant mayor hammer that comes down from the sky to ban someone
export function makeGiantHammer() {
  const g = new THREE.Group();
  const h = box(1.4, 16, 1.4, '#3a2a5a'); h.position.y = 8; g.add(h);
  const head = box(7, 6, 11, null, new THREE.MeshStandardMaterial({ color: '#f2cd37', metalness: .55, roughness: .3 })); head.position.y = 0; g.add(head);
  for (const sz of [-1, 1]) { const s = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, .2, 5), glow('#b35cff', 1.6)); s.rotation.x = Math.PI / 2; s.position.set(0, 0, sz * 5.55); g.add(s); }
  return sh(g);
}
// the Three Mayor Tower: three stacked storeys (one per mayor), a top deck with a round table and a map
export function makeTower() {
  const g = new THREE.Group(), floors = [], cols = ['#6b3fa0', '#1d6fd6', '#3ac4e8'], FH = 9;
  cols.forEach((c, i) => {
    const f = new THREE.Group(); f.position.y = i * FH; g.add(f);
    const b = brick(12, 12, c, { h: FH - PLATE }); f.add(b);
    const band = brick(12.4, 12.4, '#f2cd37', { h: PLATE }); band.position.y = FH - PLATE; f.add(band);
    for (const [x, z, r] of [[0, 6.02, 0], [6.02, 0, Math.PI / 2], [-6.02, 0, -Math.PI / 2]]) for (const k of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3, .15), glow('#ffe9a0', .9)); w.position.set(x + (r ? 0 : k * 2.8), FH / 2, z + (r ? k * 2.8 : 0)); w.rotation.y = r; f.add(w);
    }
    floors.push(f);
  });
  const deck = new THREE.Group(); deck.position.y = FH * 3; g.add(deck);
  const d = brick(16, 16, '#d8d2c4', { h: PLATE, tile: true }); deck.add(d);
  for (let a = 0; a < 16; a++) { const an = a / 16 * Math.PI * 2; const p = box(.4, 1.4, .4, '#d9a31a'); p.position.set(Math.cos(an) * 7.6, 1.1, Math.sin(an) * 7.6); deck.add(p); }
  const tbl = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, .5, 28), plastic('#8a5a33')); tbl.position.y = 2.4; deck.add(tbl);
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(.5, .7, 2.2, 12), plastic('#6b4a2a')); leg.position.y = 1.2; deck.add(leg);
  const map = new THREE.Mesh(new THREE.CircleGeometry(2.4, 28), new THREE.MeshStandardMaterial({ color: '#7ff0ff', emissive: '#3ac4e8', emissiveIntensity: .9 })); map.rotation.x = -Math.PI / 2; map.position.y = 2.7; deck.add(map);
  const isles = [];
  for (const [x, z, c] of [[-1, -.6, '#2fbf4a'], [.9, -.4, '#c91a09'], [0, 1.1, '#f2cd37'], [1.2, 1.0, '#a83fd0']]) { const s = box(.7, .3, .7, c); s.position.set(x, 2.9, z); deck.add(s); isles.push(s); }
  const flag = new THREE.Group(); flag.position.set(0, 0, -7); deck.add(flag);
  const pole = box(.4, 12, .4, '#d8d2c4'); pole.position.y = 6; flag.add(pole);
  const fl = box(5, 3, .15, '#f2cd37'); fl.position.set(2.6, 10.5, 0); flag.add(fl);
  for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .1, 5), glow(['#6b3fa0', '#1d6fd6', '#3ac4e8'][k], 1.2)); s.rotation.x = Math.PI / 2; s.position.set(1.2 + k * 1.4, 10.5, .1); flag.add(s); }
  sh(g);
  return { root: g, floors, deck, FH, top: FH * 3 + PLATE };
}
