// Season 8 toys: the police officer, the mayor, Owner One in red, a red-shirt player, a spider mask that
// fits any brick head, the round meeting table with its big red button, task consoles, the reactor,
// the spaceship deck and the sniper towers.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { makeFig, glow, HIP } from './figs.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c)); m.castShadow = m.receiveShadow = true; return m; };
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

export const OWNER_RED = { skin: '#e8c39a', shirt: '#c91a09', shirt2: '#c91a09', sleeves: '#c91a09', pants: '#5a1a14', crown: true, cape: '#7a0f0a', eyes: 'dots', belt: COL.yellow };
export const RED_PLAYER = { skin: '#c68c5c', shirt: '#e4231b', shirt2: '#e4231b', pants: '#2a2d31', beanie: '#e4231b', eyes: 'dots', shoes: '#f4f4f1' };
export function makePolice() {
  const f = makeFig({ skin: '#e0b48a', shirt: '#1f3f8f', shirt2: '#1f3f8f', pants: '#16224a', eyes: 'dots', belt: COL.black, shoes: COL.black });
  const cap = mesh(roundGeo(1.15, PLATE * 2), '#16224a'); cap.position.y = 2; f.head.add(cap);
  const peak = box(1.6, .14, .8, COL.black); peak.position.set(0, 2.05, 1.1); f.head.add(peak);
  const crest = box(.5, .5, .06, null, glow('#f2cd37', .6)); crest.position.set(0, 2.45, 1.16); f.head.add(crest);
  const badge = box(.5, .55, .06, null, glow('#f2cd37', .5)); badge.position.set(-.45, HIP + BRICK * 1.5, .53); f.body.add(badge);
  return sh(f.root), f;
}
export function makeMayor() {
  const f = makeFig({ skin: '#e8c39a', shirt: '#1b1b22', shirt2: '#1b1b22', pants: '#1b1b22', eyes: 'dots', beard: '#d8d8d8', tophat: [['#1b1b22', BRICK], ['#c91a09', PLATE], ['#1b1b22', BRICK]] });
  const sash = box(.36, 2.9, 1.06, '#d9a62a'); sash.position.set(0, HIP + BRICK * .95, 0); sash.rotation.z = .7; f.body.add(sash);
  const medal = mesh(roundGeo(.3, .1), '#f2cd37'); medal.rotation.x = Math.PI / 2; medal.position.set(.35, HIP + BRICK * 1.1, .6); f.body.add(medal);
  return sh(f.root), f;
}
// a spider-face mask that fits over any 2×2×2 brick head
const SPIDER_TEX = canvasTex(256, 256, (x, W) => {
  x.fillStyle = '#c91a09'; x.fillRect(0, 0, W, W);
  x.strokeStyle = '#1b1b22'; x.lineWidth = 4;
  for (let k = 1; k < 6; k++) { x.beginPath(); x.arc(128, 150, k * 34, 0, 7); x.stroke(); }
  for (let a = 0; a < 8; a++) { x.beginPath(); x.moveTo(128, 150); x.lineTo(128 + Math.cos(a * Math.PI / 4) * 260, 150 + Math.sin(a * Math.PI / 4) * 260); x.stroke(); }
  for (const s of [-1, 1]) { x.save(); x.translate(128 + s * 52, 110); x.rotate(s * .45); x.fillStyle = '#1b1b22'; x.beginPath(); x.ellipse(0, 0, 44, 32, 0, 0, 7); x.fill(); x.fillStyle = '#f4f4f1'; x.beginPath(); x.ellipse(0, 0, 36, 24, 0, 0, 7); x.fill(); x.restore(); }
});
const SPIDER_SIDE = canvasTex(64, 64, (x, W) => { x.fillStyle = '#c91a09'; x.fillRect(0, 0, W, W); x.strokeStyle = '#1b1b22'; x.lineWidth = 2; for (let k = 8; k < W; k += 16) { x.beginPath(); x.moveTo(0, k); x.lineTo(W, k); x.stroke(); x.beginPath(); x.moveTo(k, 0); x.lineTo(k, W); x.stroke(); } });
export function makeMask(size = 2.12, y = 1.0) {
  const side = new THREE.MeshStandardMaterial({ map: SPIDER_SIDE, roughness: .5 }), front = new THREE.MeshStandardMaterial({ map: SPIDER_TEX, roughness: .5 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), [side, side, side, side, front, side]);
  m.position.y = y; m.castShadow = true; m.visible = false; return m;
}
// make a figure see-through (a ghost) without touching anyone else's materials
export function ghostable(f) {
  const mats = [];
  f.root.traverse(o => { if (o.isMesh) { o.material = Array.isArray(o.material) ? o.material.map(m => m.clone()) : o.material.clone(); (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => mats.push([m, m.opacity, m.transparent])); } });
  return on => mats.forEach(([m, op, tr]) => { m.transparent = on ? true : tr; m.needsUpdate = true; m.opacity = on ? .32 : op; m.depthWrite = !on; });
}
// the round meeting table with the big red emergency button
export function makeTable() {
  const g = new THREE.Group();
  const leg = mesh(roundGeo(1, BRICK * 2), '#6c6e68'); g.add(leg);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, .5, 40), plastic('#bfc3c8')); top.position.y = BRICK * 2 + .25; g.add(top);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(5.2, .22, 8, 48), plastic('#8f9497')); rim.rotation.x = Math.PI / 2; rim.position.y = BRICK * 2 + .5; g.add(rim);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, .7, 24), plastic('#3a3e43')); base.position.y = BRICK * 2 + .85; g.add(base);
  const btn = new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), glow('#e4231b', .6)); btn.position.y = BRICK * 2 + 1.2; g.add(btn);
  sh(g); return { root: g, btn };
}
// a wall console with a glowing screen
export function makeTaskConsole(col = '#3aff7a') {
  const g = new THREE.Group();
  g.add(Object.assign(brick(3, 2, '#55595c', { h: BRICK * 2 }), {}));
  const desk = box(3.2, .3, 2.4, '#3a3e43'); desk.position.set(0, BRICK * 2 + .15, .2); desk.rotation.x = -.25; g.add(desk);
  const scr = box(2.4, 1.6, .1, null, glow(col, 1.4)); scr.position.set(0, BRICK * 2 + 1.4, -.6); scr.rotation.x = -.2; g.add(scr);
  const bar = box(2.0, .25, .12, null, glow('#f4f4f1', 1.2)); bar.position.set(0, BRICK * 2 + 1.0, -.5); g.add(bar);
  sh(g); return { root: g, scr, bar };
}
// the big reactor for the mayor's task
export function makeReactor() {
  const g = new THREE.Group();
  for (let k = 0; k < 2; k++) { const b = mesh(roundGeo(2.5, BRICK), k ? '#8f9497' : '#55595c'); b.position.y = k * BRICK; g.add(b); }
  const core = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 6, 24), glow('#5ff3ff', 1.6)); core.position.y = BRICK * 2 + 3; g.add(core);
  const cage = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 6.2, 12, 1, true), new THREE.MeshStandardMaterial({ color: '#bfc3c8', wireframe: true })); cage.position.y = BRICK * 2 + 3; g.add(cage);
  const cap = mesh(roundGeo(2.5, BRICK), '#55595c'); cap.position.y = BRICK * 2 + 6; g.add(cap);
  sh(g); return { root: g, core };
}
// a starry window panel for the ship's back wall
export function makeWindow(w, h) {
  const tx = canvasTex(512, 256, (x, W, H) => { const gr = x.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#0b1030'); gr.addColorStop(1, '#2a0f45'); x.fillStyle = gr; x.fillRect(0, 0, W, H); for (let i = 0; i < 160; i++) { const r = Math.random() * 1.8 + .4; x.fillStyle = `rgba(255,255,255,${.4 + Math.random() * .6})`; x.beginPath(); x.arc(Math.random() * W, Math.random() * H, r, 0, 7); x.fill(); } x.fillStyle = 'rgba(255,120,200,.35)'; x.beginPath(); x.ellipse(W * .7, H * .4, 120, 60, .3, 0, 7); x.fill(); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx })); return m;
}
// a sniper tower: stacked bricks with a little platform
export function makeTower(h, col = '#a0a5a9') {
  const g = new THREE.Group();
  for (let k = 0; k < h; k++) { const b = brick(3, 3, k % 2 ? col : '#8f9497'); b.position.y = k * BRICK; g.add(b); }
  const p = plate(5, 5, '#6b4426'); p.position.y = h * BRICK; g.add(p);
  for (const [dx, dz] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) { const b = brick(1, 1, col); b.position.set(dx, h * BRICK + PLATE, dz); g.add(b); }
  sh(g); g.userData.top = h * BRICK + PLATE; return g;
}
