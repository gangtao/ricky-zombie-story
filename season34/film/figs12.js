// Season 12 toys: a blocky robot guard of the new online world, little brick pets,
// a bright digital sky, a glowing tunnel of blocks, a race island with lanes, and a ball.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { makeFig, glow } from './figs.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

// the new world's robot guard: white and cyan, a black visor with a cyan glow
export const BOT = { skin: '#e8ecef', hands: '#9aa3a8', shirt: '#e8ecef', shirt2: '#3ac4e8', sleeves: '#3ac4e8', arms: '#9aa3a8', pants: '#55606a', shoes: '#26292c', eyes: 'dots', eyeCol: '#e8ecef', belt: '#26292c' };
export function makeBot() {
  const f = makeFig(BOT);
  const v = new THREE.Mesh(new THREE.BoxGeometry(1.8, .7, .1), new THREE.MeshStandardMaterial({ color: '#141820', roughness: .2 })); v.position.set(0, 1.05, 1.03); f.head.add(v);
  const e = new THREE.Mesh(new THREE.BoxGeometry(1.2, .18, .05), glow('#3af0ff', 2.6)); e.position.set(0, 1.08, 1.09); f.head.add(e);
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .9, 6), plastic('#9aa3a8')); ant.position.set(0, 2.4, 0); f.head.add(ant);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(.2, 10, 8), glow('#3af0ff', 2)); tip.position.set(0, 2.9, 0); f.head.add(tip);
  return f;
}
// the rival server's racers: grey hoodies with purple trim (generic players)
export const RIVAL = [
  { skin: '#d9b08c', shirt: '#6a6f75', shirt2: '#6a6f75', pants: '#3a2a5a', hair: '#2b1d14', eyes: 'dots', shoes: '#a83fd0', belt: '#a83fd0' },
  { skin: '#c68c5c', shirt: '#a83fd0', shirt2: '#a83fd0', pants: '#2a2d31', beanie: '#6a6f75', eyes: 'dots', shoes: '#6a6f75' },
  { skin: '#eac09b', shirt: '#4a4f55', shirt2: '#a83fd0', pants: '#4a4f55', hair: '#d9a31a', eyes: 'dots', shoes: '#26292c' },
];
// a little brick pet: kind 0 puppy, 1 kitty, 2 bunny, 3 piggy
export function makePet(col, kind = 0, S = .55) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const b = mesh(roundGeo(1.1, 1.3), col); b.scale.set(1, 1, 1.4); b.position.y = .55; body.add(b);
  const head = new THREE.Group(); head.position.set(0, 1.9, 1.0); body.add(head);
  const h = brick(2, 2, col); h.position.y = -.6; head.add(h);
  const eyeM = plastic('#141414');
  for (const sx of [-1, 1]) {
    const e = new THREE.Mesh(new THREE.BoxGeometry(.28, .38, .06), eyeM); e.position.set(sx * .45, .15, 1.02); head.add(e);
    const ear = kind === 2 ? new THREE.Mesh(new THREE.BoxGeometry(.4, 1.6, .3), plastic(col)) : kind === 1 ? new THREE.Mesh(new THREE.ConeGeometry(.45, .8, 4), plastic(col)) : new THREE.Mesh(new THREE.BoxGeometry(.5, .8, .3), plastic(col));
    ear.position.set(sx * .7, kind === 2 ? 1.3 : .9, 0); if (kind === 0) { ear.position.y = .4; ear.position.x = sx * 1.1; ear.rotation.z = sx * .3; } head.add(ear);
  }
  const nose = new THREE.Mesh(new THREE.BoxGeometry(kind === 3 ? .8 : .3, kind === 3 ? .5 : .22, .2), plastic(kind === 3 ? '#ff9ab0' : '#141414')); nose.position.set(0, -.3, 1.08); head.add(nose);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(.25, .25, .9), plastic(col)); tail.position.set(0, 1, -1.5); tail.rotation.x = .7; body.add(tail);
  const legs = [[-.6, .6], [.6, .6], [-.6, -.7], [.6, -.7]].map(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(.4, .5, .4), plastic(col)); l.position.set(x, .25, z); body.add(l); return l; });
  sh(root); root.scale.setScalar(S);
  function pose(p) {
    root.position.set(p.x, p.y ?? 0, p.z); root.rotation.y = p.ry ?? 0; root.visible = p.vis !== false;
    body.position.y = p.hop ?? 0; body.rotation.x = p.lean ?? 0; tail.rotation.y = Math.sin((p.wag ?? 0) * 12) * .6;
    legs.forEach((l, i) => l.rotation.x = Math.sin((p.run ?? 0) * 14 + (i % 2 ? 0 : PI)) * .7);
    root.scale.setScalar(S * (p.scale ?? 1));
  }
  const PI = Math.PI;
  return { root, pose };
}
// bright sky of the online world: blue to pink, pixel clouds and a faint grid
export function makeDigiSky(R = 170) {
  const t = ctex(1024, 512, (x, W, H) => {
    const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#2f7fe0'); gr.addColorStop(.42, '#6fc8ff'); gr.addColorStop(.55, '#ffc6e6'); gr.addColorStop(1, '#7a5ae0'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(255,255,255,.12)'; x.lineWidth = 1; for (let i = 0; i < W; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); } for (let j = 0; j < H; j += 32) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
    let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) { const cx = rnd() * W, cy = 90 + rnd() * 150; x.fillStyle = 'rgba(255,255,255,.9)'; for (let k = 0; k < 4; k++) x.fillRect(cx + k * 16 - 24, cy - (k % 2) * 14, 32, 16 + (k % 2) * 14); }
  });
  return new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false }));
}
// the tunnel: a long tube of glowing squares along z, plus cubes streaming past
export function makeTunnel(r = 13, len = 220) {
  const tex = ctex(512, 512, (x, W, H) => {
    x.fillStyle = '#0a0620'; x.fillRect(0, 0, W, H);
    const C = ['#3af0ff', '#ff4fd8', '#7dff7a', '#ffd23a', '#7a5aff'];
    for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { const h = Math.sin(i * 12.9 + j * 78.2) * 43758.5; const v = h - Math.floor(h); if (v < .45) continue; x.fillStyle = C[Math.floor(v * 97) % C.length]; x.globalAlpha = .35 + v * .6; x.fillRect(i * 32 + 3, j * 32 + 3, 26, 26); }
    x.globalAlpha = 1;
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 14);
  const g = new THREE.Group();
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 48, 1, true), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false }));
  tube.rotation.x = Math.PI / 2; g.add(tube);
  const C = ['#3af0ff', '#ff4fd8', '#7dff7a', '#ffd23a'];
  const cubes = [...Array(60)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), glow(C[i % 4], 2.2)); g.add(m); return m; });
  return { root: g, tex, cubes, r, len };
}
// race lanes: white stripes along x on the island top
export function makeLanes(len = 84, zs = [-11, 0, 11]) {
  const g = new THREE.Group();
  for (const z of zs) for (let x = -len / 2; x < len / 2; x += 2) { const s = plate(2, 1, (Math.round(x / 2) % 2) ? '#f4f4f1' : '#ffd23a', { tile: true }); s.position.set(x + 1, 0, z); g.add(s); }
  return sh(g);
}
export function makeTree(h = 5, col = '#2fbf4a') {
  const g = new THREE.Group(); for (let k = 0; k < h; k++) { const b = brick(1, 1, '#8a5a33'); b.position.y = k * BRICK; g.add(b); }
  const top = brick(4, 4, col, { h: BRICK * 3 }); top.position.y = h * BRICK; g.add(top);
  const top2 = brick(2, 2, col, { h: BRICK * 1.5 }); top2.position.y = h * BRICK + BRICK * 3; g.add(top2);
  return sh(g);
}
export function makeBall(r = .7) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), new THREE.MeshPhysicalMaterial({ color: '#ff4f4f', roughness: .35, clearcoat: .6 })); m.castShadow = true; return m; }
// a speed streak behind a racer: three glowing bars that stretch out
export function makeStreak(col) {
  const g = new THREE.Group();
  const bars = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, .18, .18), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending })); m.position.set(0, 1.5 + i * 2, (i - 1) * .7); g.add(m); return m; });
  g.set = (L, a) => { g.visible = L > .05 && a > .01; bars.forEach((b, i) => { b.scale.x = L * (1 - i * .15); b.position.x = -L * (1 - i * .15) / 2; b.material.opacity = a * .8; }); };
  return g;
}
