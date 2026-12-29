// Season 6 props: the owners' magic carpet, finish arches, the Don't Splash wave, a toy sun
import * as THREE from 'three';
import { glow } from './figs.js';
import { brick } from './bricks.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

export function makeCarpet() {   // 7 long (x) by 6 wide (z), top at y .15
  const g = new THREE.Group();
  const tex = canvasTex(512, 440, (x, w, h) => {
    x.fillStyle = '#a3162b'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#f2c14a'; x.lineWidth = 22; x.strokeRect(24, 24, w - 48, h - 48);
    x.lineWidth = 8; x.strokeRect(58, 58, w - 116, h - 116);
    x.fillStyle = '#f2c14a'; x.beginPath(); x.moveTo(w / 2, 110); x.lineTo(w - 150, h / 2); x.lineTo(w / 2, h - 110); x.lineTo(150, h / 2); x.closePath(); x.fill();
    x.fillStyle = '#2a5fb0'; x.beginPath(); x.moveTo(w / 2, 160); x.lineTo(w - 210, h / 2); x.lineTo(w / 2, h - 160); x.lineTo(210, h / 2); x.closePath(); x.fill();
  });
  const top = new THREE.Mesh(new THREE.BoxGeometry(7, .3, 6), [0, 1, 2, 3, 4, 5].map(i => i === 2 ? new THREE.MeshStandardMaterial({ map: tex, roughness: .9 }) : new THREE.MeshStandardMaterial({ color: '#7a1020', roughness: .9 })));
  g.add(top);
  const fr = new THREE.MeshStandardMaterial({ color: '#f2c14a', roughness: .8 });
  for (const sx of [-1, 1]) for (let k = 0; k < 9; k++) { const t = new THREE.Mesh(new THREE.BoxGeometry(.5, .12, .25), fr); t.position.set(sx * 3.7, 0, -2.6 + k * .65); g.add(t); }
  return sh(g);
}

export function makeArch(w = 10, h = 10, label = 'FINISH') {   // spans z from -w/2 to w/2, opening along x
  const g = new THREE.Group();
  for (const sz of [-1, 1]) for (let k = 0; k < Math.round(h / 1.2); k++) { const b = brick(2, 2, k % 2 ? '#f4f4f1' : '#1b1b22'); b.position.set(0, k * 1.2, sz * (w / 2)); g.add(b); }
  const tex = canvasTex(1024, 160, (x, W, H) => {
    const s = 40; for (let i = 0; i < W / s; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#1b1b22' : '#f4f4f1'; x.fillRect(i * s, j * s, s, s); }
    x.fillStyle = '#e4231b'; x.fillRect(W * .28, 18, W * .44, H - 36);
    x.fillStyle = '#fff'; x.font = '700 96px Fredoka'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(label, W / 2, H / 2 + 4);
  });
  const ban = new THREE.Mesh(new THREE.BoxGeometry(.4, 2.2, w + 2), [0, 1, 2, 3, 4, 5].map(i => (i === 0 || i === 1) ? new THREE.MeshStandardMaterial({ map: tex, roughness: .7 }) : new THREE.MeshStandardMaterial({ color: '#1b1b22' })));
  ban.position.y = Math.round(h / 1.2) * 1.2 + 1.1; g.add(ban);
  return sh(g);
}

export function makeWave(depth = 28) {   // a rolling wall of water, axis along z
  const g = new THREE.Group();
  const water = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, depth, 32, 1, false, 0, Math.PI), new THREE.MeshPhysicalMaterial({ color: '#3fb6ff', transparent: true, opacity: .78, roughness: .1, clearcoat: 1 }));
  water.rotation.x = Math.PI / 2; water.rotation.y = Math.PI / 2; g.add(water);
  const foam = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, depth + .2, 16), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .6 }));
  foam.rotation.x = Math.PI / 2; foam.position.set(.6, 2.2, 0); g.add(foam);
  for (let k = 0; k < 14; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.35 + (k % 3) * .15, 10, 8), foam.material); d.position.set(1 + (k % 2), 2.6 + (k % 3) * .4, -depth / 2 + k * depth / 13); g.add(d); }
  return g;
}

export function makeSun() {
  const g = new THREE.Group();
  const s = new THREE.Mesh(new THREE.SphereGeometry(5, 32, 20), glow('#ffd54a', 2.2)); g.add(s);
  for (let k = 0; k < 12; k++) { const r = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3, .8), glow('#ffb52a', 1.8)); const a = k / 12 * Math.PI * 2; r.position.set(Math.cos(a) * 7.6, Math.sin(a) * 7.6, 0); r.rotation.z = a - Math.PI / 2; g.add(r); }
  return g;
}
