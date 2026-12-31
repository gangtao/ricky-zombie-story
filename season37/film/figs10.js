// Season 10 toys: spiky-haired heroes (Gon, Goku), guards, fireballs, the fireball launcher,
// the giant spawn pad, the fireball tower, the Nether farm, the mansion, the Nether fortress and its sky.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { makeFig, glow } from './figs.js';
import { makeFortress } from './figs4.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c));

// big spiky hair made of cones on top of a figure's head
function spikes(f, col, list) {
  const m = plastic(col);
  for (const [x, z, h, tx, tz] of list) { const c = new THREE.Mesh(new THREE.ConeGeometry(.55, h, 6), m); c.position.set(x, 2 + h / 2 - .1, z); c.rotation.set(tz, 0, -tx); c.castShadow = true; f.head.add(c); }
  const cap = plate(2.1, 2.1, col, { tile: true }); cap.position.y = 2; f.head.add(cap);
  const back = box(2.12, 1.4, .3, col); back.position.set(0, 1.35, -1.1); f.head.add(back);
}
// Gon: a brave young hunter: green jacket and shorts, tall spiky black hair (a generic brick boy)
export const GON = { skin: '#f0c8a0', shirt: '#2f9e44', shirt2: '#2f9e44', sleeves: '#2f9e44', arms: '#f0c8a0', pants: '#2f9e44', shoes: '#e4731b', eyes: 'dots', eyeCol: '#5a3a22', belt: '#1b1b22' };
export function makeGon() {
  const f = makeFig(GON);
  spikes(f, '#16181c', [[0, 0, 2.6, 0, 0], [-.7, .1, 2.2, .3, 0], [.7, .1, 2.2, -.3, 0], [0, -.6, 2.3, 0, -.25], [-.6, -.6, 1.9, .35, -.2], [.6, -.6, 1.9, -.35, -.2], [0, .6, 1.8, 0, .2]]);
  return f;
}
// Goku: the super strong fighter: orange suit, blue undershirt and belt, wild spiky black hair (a generic brick fighter)
export const GOKU = { skin: '#f0c8a0', shirt: '#ff7a1a', shirt2: '#ff7a1a', sleeves: '#1d4fa0', arms: '#f0c8a0', pants: '#ff7a1a', shoes: '#1d4fa0', eyes: 'dots', eyeCol: '#1b1b22', belt: '#1d4fa0', chest: '#1d4fa0' };
export function makeGoku() {
  const f = makeFig(GOKU);
  spikes(f, '#16181c', [[0, -.2, 2.2, 0, -.2], [-.8, 0, 2.0, .7, 0], [.8, 0, 2.0, -.7, 0], [-.5, .5, 1.6, .5, .4], [.5, .5, 1.6, -.5, .4], [0, .6, 1.5, 0, .55], [-.8, -.6, 1.8, .6, -.4], [.8, -.6, 1.8, -.6, -.4]]);
  for (const sx of [-1, 1]) { const w = box(1.05, .35, 1.05, '#1d4fa0'); w.position.y = .15; f.arms[sx < 0 ? 0 : 1].hand.add(w); }
  return f;
}
// guards: mansion guards (grey, dark hats) and fortress guards (Nether red, orange eyes)
export const MGUARD = { skin: '#9aa0a6', hands: '#9aa0a6', shirt: '#3a3e43', shirt2: '#55595c', pants: '#2a2d31', beanie: '#1b1b22', eyes: 'dots', eyeCol: '#1b1b22', shoes: '#1b1b22' };
export const FGUARD = { skin: '#5a1a14', hands: '#5a1a14', shirt: '#26282d', shirt2: '#3a0d0d', pants: '#1b1b22', beanie: '#3a0d0d', eyes: 'dots', eyeCol: '#ffb020', shoes: '#1b1b22', belt: '#ff5a1a' };

// a glowing fireball with a hot core
export function makeFireball(r = 1) {
  const g = new THREE.Group();
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(r * .7, 1), glow('#ffe14a', 2.6)); g.add(core);
  const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), new THREE.MeshStandardMaterial({ color: '#ff4a00', emissive: '#ff3a00', emissiveIntensity: 1.4, roughness: .5, transparent: true, opacity: .9, flatShading: true })); g.add(shell);
  g.userData.shell = shell; return g;
}
// a small glowing magma-cube buddy (Goku's new Nether friend, and the cubes on the farm)
export function makeBuddy(s = 1) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const b = box(2, 1.8, 2, '#4a1612'); b.position.y = .9; body.add(b);
  for (const y of [.45, 1.25]) { const r = box(2.04, .22, 2.04, null, glow('#ff8a1a', 1.8)); r.position.y = y; body.add(r); }
  for (const sx of [-1, 1]) { const e = box(.42, .3, .06, null, glow('#ffe14a', 2.4)); e.position.set(sx * .45, 1.25, 1.03); body.add(e); }
  g.scale.setScalar(s); sh(g);
  g.userData.body = body; return g;
}
// the fireball launcher: a brick base, a turret that turns and a barrel that tilts
export function makeLauncher() {
  const root = new THREE.Group();
  const parts = [];
  const add = (m, par = root) => { par.add(m); parts.push(m); return m; };
  const base = add(brick(6, 6, '#3a3e43', { h: BRICK })); void base;
  const base2 = add(brick(4, 4, '#55595c', { h: BRICK })); base2.position.y = BRICK;
  const turret = new THREE.Group(); turret.position.y = BRICK * 2; root.add(turret);
  const ring = add(mesh(roundGeo(2, PLATE * 2), '#e4231b'), turret); void ring;
  const tilt = new THREE.Group(); tilt.position.y = 1.8; turret.add(tilt);
  for (const sx of [-1, 1]) { const s = add(brick(1, 3, '#f2cd37', { h: BRICK * 2 }), turret); s.position.set(sx * 1.6, PLATE * 2, 0); }
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.25, 6, 20), plastic('#26292c')); barrel.rotation.x = Math.PI / 2; barrel.position.z = 1.6; tilt.add(barrel); parts.push(barrel);
  const band = new THREE.Mesh(new THREE.TorusGeometry(1.1, .22, 8, 24), plastic('#ff7a1a')); band.position.z = 4.3; tilt.add(band); parts.push(band);
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(.95, 20), glow('#ff6a1a', 2)); mouth.position.z = 4.62; tilt.add(mouth); parts.push(mouth);
  const tip = new THREE.Object3D(); tip.position.z = 5.4; tilt.add(tip);
  sh(root);
  return { root, turret, tilt, tip, parts };
}
// the giant spawn pad: a wide round glowing platform
export function makeSpawn(R = 11) {
  const g = new THREE.Group();
  const disk = new THREE.Mesh(new THREE.CylinderGeometry(R, R + .3, .6, 64), plastic('#26282d')); disk.position.y = .3; g.add(disk);
  const ringM = glow('#b35cff', 2.0);
  for (const r of [R - .8, R * .62, R * .28]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, .22, 8, 64), ringM); t.rotation.x = Math.PI / 2; t.position.y = .65; g.add(t); }
  const glowDisk = new THREE.Mesh(new THREE.CircleGeometry(R - 1, 64), new THREE.MeshBasicMaterial({ color: '#7a3aff', transparent: true, opacity: .18, depthWrite: false, blending: THREE.AdditiveBlending })); glowDisk.rotation.x = -Math.PI / 2; glowDisk.position.y = .62; g.add(glowDisk);
  sh(g); g.userData.ring = ringM; g.userData.top = .6; return g;
}
// the fireball tower: dark Nether bricks with a glowing mouth on top
export function makeFireTower(h = 12) {
  const g = new THREE.Group(), parts = [];
  for (let k = 0; k < h; k++) { const b = brick(4, 4, k % 2 ? '#4a1612' : '#3a0f0d'); b.position.y = k * BRICK; g.add(b); parts.push(b); }
  const top = brick(6, 6, '#2a0a08'); top.position.y = h * BRICK; g.add(top); parts.push(top);
  for (const [dx, dz] of [[-2.5, -2.5], [2.5, -2.5], [-2.5, 2.5], [2.5, 2.5]]) { const b = brick(1, 1, '#4a1612', { h: BRICK * 2 }); b.position.set(dx, (h + 1) * BRICK, dz); g.add(b); parts.push(b); }
  const fire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 1), glow('#ff7a1a', 2.4)); fire.position.y = (h + 1) * BRICK + 1.2; g.add(fire);
  const light = new THREE.PointLight('#ff6a1a', 120, 30, 1.4); light.position.y = (h + 1) * BRICK + 2; g.add(light);
  sh(g); g.userData.top = (h + 1) * BRICK + 1.2; return { root: g, parts, fire, light };
}
// the Nether farm: a fenced pen with magma cubes and a cage of floating fireballs
export function makeFarm() {
  const g = new THREE.Group();
  const floor = brick(14, 10, '#5a1a14', { h: PLATE }); g.add(floor);
  for (let x = -7; x <= 7; x += 2) for (const z of [-5, 5]) { const p = brick(1, 1, '#6b4426', { h: BRICK * 2 }); p.position.set(x, PLATE, z); g.add(p); }
  for (let z = -3; z <= 3; z += 2) for (const x of [-7, 7]) { const p = brick(1, 1, '#6b4426', { h: BRICK * 2 }); p.position.set(x, PLATE, z); g.add(p); }
  for (const z of [-5, 5]) { const r = box(14.4, .3, .4, '#8a5a33'); r.position.set(0, PLATE + BRICK * 1.6, z); g.add(r); }
  for (const x of [-7, 7]) { const r = box(.4, .3, 10.4, '#8a5a33'); r.position.set(x, PLATE + BRICK * 1.6, 0); g.add(r); }
  const sign = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 160; const x = c.getContext('2d'); x.fillStyle = '#3a0f0d'; x.fillRect(0, 0, 512, 160); x.fillStyle = '#ffb020'; x.font = '700 92px Fredoka'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FARM', 256, 86); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const s = new THREE.Mesh(new THREE.BoxGeometry(5, 1.6, .3), [0, 1, 2, 3, 4, 5].map(i => i === 4 ? new THREE.MeshStandardMaterial({ map: sign, emissive: '#ffffff', emissiveMap: sign, emissiveIntensity: .25 }) : plastic('#3a0f0d'))); s.position.set(0, PLATE + BRICK * 2 + 1.4, 5.2); g.add(s);
  for (const sx of [-1, 1]) { const p = brick(1, 1, '#6b4426', { h: BRICK * 3 }); p.position.set(sx * 2.2, PLATE, 5.4); g.add(p); }
  sh(g); return g;
}
// the mansion: a dark wooden house with glowing windows
export function makeMansion() {
  const g = new THREE.Group();
  const wood = ['#4a2f1d', '#5a3a22'];
  for (let k = 0; k < 6; k++) {
    for (let x = -8; x < 8; x += 2) { const door = k < 3 && Math.abs(x + 1) < 2; if (!door) { const b = brick(2, 1, wood[(x / 2 + k) & 1]); b.position.set(x + 1, k * BRICK, 4.5); g.add(b); } const b2 = brick(2, 1, wood[(x / 2 + k + 1) & 1]); b2.position.set(x + 1, k * BRICK, -4.5); g.add(b2); }
    for (const sx of [-1, 1]) for (let z = -3.5; z < 4.5; z += 2) { const b = brick(1, 2, wood[(z + k) & 1]); b.position.set(sx * 7.5, k * BRICK, z + .5); g.add(b); }
  }
  const dark = box(2, 3 * BRICK, .2, '#0c0d10'); dark.position.set(0, 1.8, 4.3); g.add(dark);
  for (const x of [-5, 5]) for (const y of [1.6, 5.2]) { const w = box(2, 1.4, .12, null, glow('#ffc27a', 1.4)); w.position.set(x, y, 5.05); g.add(w); }
  for (let k = 0; k < 4; k++) { const r = brick(17 - k * 4, 10 - k * 2, k % 2 ? '#2a2d31' : '#3a3e43'); r.position.y = (6 + k) * BRICK; g.add(r); }
  sh(g); return g;
}
// the Nether fortress: the stone fortress from season 4, re-colored in Nether brick, gate facing +z
export function makeNetherFort() {
  const f = makeFortress();
  const red = new THREE.Color('#5a1410');
  f.root.traverse(o => {
    if (!o.isMesh) return;
    o.material = o.material.clone();
    if (o.material.emissive && o.material.emissiveIntensity > .5) return;
    const c = o.material.color; const l = c.r * .3 + c.g * .5 + c.b * .2;
    o.material.color = new THREE.Color(l * 1.6 + .05, l * .45, l * .35).lerp(red, .25);
  });
  f.root.rotation.y = Math.PI;
  return f;
}
// a dark red sky with glowing embers
export function makeNetherSky(R = 160) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#1a0605'); gr.addColorStop(.45, '#4a120c'); gr.addColorStop(.6, '#8a2a12'); gr.addColorStop(1, '#2a0806'); x.fillStyle = gr; x.fillRect(0, 0, 1024, 512);
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 260; i++) { const r = rnd() * 2.2 + .5; x.fillStyle = `rgba(255,${120 + rnd() * 100 | 0},40,${.3 + rnd() * .6})`; x.beginPath(); x.arc(rnd() * 1024, rnd() * 512, r, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false }));
}
// a lava pool
export function makeLava(w, d) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#ff5a10'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { x.fillStyle = i % 2 ? 'rgba(255,220,60,.55)' : 'rgba(180,30,0,.45)'; x.beginPath(); x.ellipse(Math.random() * 256, Math.random() * 256, 10 + Math.random() * 30, 6 + Math.random() * 14, Math.random() * 3, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 10, d / 10);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .9, roughness: .6 }));
  m.rotation.x = -Math.PI / 2; m.userData.tex = t; return m;
}
