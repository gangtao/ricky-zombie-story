// Season 22 (The Double Ban Hammer) props and characters: the tiny server, the ban hammer, a shield soldier,
// angry robots, two tubs, a giant cake, a confetti cannon, a movie screen, a sofa and popcorn.
import * as THREE from 'three';
import { BRICK, PLATE, brick, plastic } from './bricks.js';
import { makeFig, glow } from './figs.js';
import { makeIsland } from './figs7.js';
import { makeTree } from './figs12.js';
import { makeFlag, makeTopHat } from './figs14m.js';
import { makeHouse, makeHotTub } from './figs17c.js';
const PI = Math.PI, H = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const sh = g => { g.traverse(m => { if (m.isMesh && !m.userData.fx) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c));
const cyl = (r, h, c, mat, n = 32) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, n), mat || plastic(c));
const ball = (r, c, mat) => new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat || plastic(c));
const at = (par, m, x, y, z) => { m.position.set(x, y, z); par.add(m); return m; };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const card = (w, h, tex) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: .6, side: THREE.DoubleSide }));

// the Mayor server: one small island, three little houses with a mayor's hat on each roof, and a sign
export function makeTinyServer() {
  const g = new THREE.Group(); g.add(sh(makeIsland(62, 48, '#4f9a3a', '#3a3e43', '#f2cd37')));
  [['#cfe0ff', '#1d6fd6'], ['#e4d4f4', '#6b3fa0'], ['#d4f2f6', '#1f9fb8']].forEach(([w, r], i) => { const h = makeHouse(w, r); at(g, h, -19 + i * 19, 0, -15); h.scale.setScalar(1.15); const t = makeTopHat(); t.scale.setScalar(1.7); at(g, t, -19 + i * 19, 11.7, -15); });
  [[-28, -20, 8], [28, -20, 9], [-9.5, -20, 8], [9.5, -20, 7]].forEach(([x, z, h], i) => { const t = makeTree(h, i % 2 ? '#2f9e44' : '#2fbf4a'); at(g, t, x, 0, z); t.scale.setScalar(1.15); });
  const flag = makeFlag('#f2cd37'); at(g, flag, 29, 0, -13);
  const sign = new THREE.Group(); for (const s of [-1, 1]) at(sign, box(.5, 5, .5, '#6b4a2a'), s * 3.4, 2.5, 0); at(sign, box(9.4, 4.6, .5, '#8a5a33'), 0, 5.4, 0);
  at(sign, card(8.8, 4, ctex(880, 400, (x, W, HH) => { x.fillStyle = '#fff4d8'; x.fillRect(0, 0, W, HH); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#3a2a1a'; x.font = '700 128px Fredoka'; x.fillText('MAYOR SERVER', W / 2, 135, 800); x.fillStyle = '#c91a09'; x.font = '700 104px Fredoka'; x.fillText('ONLY 3 PEOPLE!', W / 2, 285, 760); })), 0, 5.4, .27);
  at(g, sh(sign), 25, 0, -6); sign.rotation.y = -.25;
  return { root: g, flag, sign };
}
export function makeBanHammer(s = .32) {
  const g = new THREE.Group(), h = new THREE.Group(); at(h, box(1.4, 16, 1.4, '#1b1b22'), 0, 8, 0); at(h, box(7, 6, 11, null, new THREE.MeshStandardMaterial({ color: '#e4231b', metalness: .25, roughness: .3 })), 0, 0, 0);
  for (const z of [-1, 1]) at(h, box(7.3, 6.3, 1, '#f4f4f1'), 0, 0, z * 4.9);
  const t = ctex(512, 288, (x, W, HH) => { x.fillStyle = '#e4231b'; x.fillRect(0, 0, W, HH); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 210px Fredoka'; x.fillText('BAN', W / 2, HH / 2 + 12); });
  for (const k of [-1, 1]) { const c = card(8.4, 5, t); at(h, c, k * 3.53, 0, 0); c.rotation.set(0, k * PI / 2, PI); }
  h.scale.setScalar(s); h.position.y = -10 * s; g.add(h); return sh(g);
}
// a round shield with plain rings
export function makeBigShield(R = 2.5) {
  const g = new THREE.Group(); [['#c91a09', 1, 0], ['#f4f4f1', .76, .08], ['#c91a09', .54, .16], ['#1d5fc6', .32, .24]].forEach(([c, r, z]) => { const m = cyl(R * r, .34, null, new THREE.MeshStandardMaterial({ color: c, metalness: .35, roughness: .3 }), 44); m.rotation.x = PI / 2; at(g, m, 0, 0, z); }); return sh(g);
}
export function makeShieldSoldier() {
  const f = makeFig({ skin: '#1d4fa8', hands: '#c91a09', shirt: '#f4f4f1', shirt2: '#1d4fa8', sleeves: '#1d4fa8', arms: '#1d4fa8', pants: '#1d4fa8', shoes: '#c91a09', eyes: 'dots', eyeCol: '#ffffff', belt: '#7a4b25', scale: 1.3 });
  for (const x of [-.7, 0, .7]) at(f.body, box(.34, 1.05, .06, '#c91a09'), x, 3.55, .53);
  at(f.head, box(1.7, .62, .06, '#eac09b'), 0, .42, 1.0); at(f.head, box(.7, .13, .08, '#5a2a1a'), 0, .4, 1.04); for (const s of [-1, 1]) { const b = at(f.head, box(.62, .14, .1, '#0d2a66'), s * .46, 1.42, 1.04); b.rotation.z = s * .35; }
  at(f.head, box(2.06, .2, 2.06, '#f4f4f1'), 0, 1.75, 0); return f;
}
export function makeBadBot(k = 0) {
  const c = ['#7a2a2a', '#4a4f58', '#7a4a1a'][k % 3], f = makeFig({ skin: '#5a6068', hands: '#26292c', shirt: c, shirt2: c, sleeves: '#5a6068', arms: '#26292c', pants: '#33373d', shoes: '#1b1b22', eyes: 'none', belt: '#f2a51a' });
  for (const s of [-1, 1]) { const e = at(f.head, box(.62, .3, .1, null, glow('#ff3a2a', 1.6)), s * .46, 1.12, 1.02); e.rotation.z = s * .35; } at(f.head, box(1.2, .3, .08, '#1b1b22'), 0, .45, 1.02); for (let i = -1; i < 2; i++) at(f.head, box(.12, .3, .1, '#d8dde2'), i * .32, .45, 1.04);
  for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.ConeGeometry(.28, 1, 8), plastic('#f2a51a')); at(f.head, h, s * .7, 2.45, 0); } return sh(f.root), f;
}
export function makeTub(cold) {
  const t = makeHotTub(), g = t.root; const bits = []; g.children.filter(c => c.position.y === t.H).forEach(c => g.remove(c)); for (const k of [-1, 1]) { at(g, box(12.6, .45, 1.5, '#d8d2c4'), 0, t.H + .2, k * 4.55); at(g, box(1.5, .45, 7.8, '#d8d2c4'), k * 5.55, t.H + .2, 0); }
  if (cold) { t.water.material.color.set('#2a7ae0'); t.water.material.emissive.set('#1a4ab0'); for (let i = 0; i < 9; i++) { const m = box(1.2, 1.2, 1.2, null, new THREE.MeshPhysicalMaterial({ color: '#dff6ff', roughness: .08, clearcoat: 1, transparent: true, opacity: .9 })); m.userData.a = i; g.add(m); bits.push(m); } }
  else { t.water.material.color.set('#4ad0e0'); for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .3, depthWrite: false })); m.userData = { a: i, fx: 1 }; g.add(m); bits.push(m); } }
  const col = cold ? '#1d6fd6' : '#e4231b', sg = new THREE.Group(); at(sg, box(6.4, 2, .4, '#8a5a33'), 0, 0, 0); at(sg, card(6, 1.7, ctex(600, 170, (x, W, HH) => { x.fillStyle = col; x.fillRect(0, 0, W, HH); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 120px Fredoka'; x.fillText(cold ? 'COLD TUB' : 'HOT TUB', W / 2, HH / 2 + 6, 540); })), 0, 0, .22); at(g, sh(sg), 0, 1.9, 5.15);
  return { root: g, set(time) { bits.forEach((m, i) => { if (cold) m.position.set(-4 + H(i) * 8, 3.35 + Math.sin(time * 1.6 + i) * .15, -3 + H(i + 9) * 6), m.rotation.set(Math.sin(time + i) * .3, i, .2); else { const u = (time * .35 + H(i)) % 1; m.position.set(-4.5 + H(i + 3) * 9 + Math.sin(time + i) * .5, 3.4 + u * 5, -3 + H(i + 9) * 6); m.scale.setScalar(.25 + u * .8); m.material.opacity = .2 * Math.sin(u * PI); } }); } };
}
export function makeCake() {
  const g = new THREE.Group(), flames = []; let y = 0;
  at(g, cyl(8, .5, '#f4f4f1', null, 48), 0, .25, 0); y = .5;
  [[6.8, 3.6, '#ff9ac0', '#fff4f8'], [5, 3.2, '#8ad8ff', '#fff4f8'], [3.2, 2.8, '#ffe08a', '#fff4f8']].forEach(([r, h, c, ic], k) => { at(g, cyl(r, h, c, null, 48), 0, y + h / 2, 0); at(g, cyl(r + .22, .7, ic, null, 48), 0, y + h - .1, 0); const n = 10 - k * 2; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * PI * 2; at(g, ball(.42, ic), Math.cos(a) * (r + .08), y + h - .6 - (i % 2) * .5, Math.sin(a) * (r + .08)); if (i % 2) at(g, cyl(.32, .3, ['#e4231b', '#2fbf4a', '#1d6fd6', '#a83fd0'][i % 4 + (i % 8 > 3 ? 0 : 0)], null, 14), Math.cos(a) * (r + .1), y + h * .38, Math.sin(a) * (r + .1)).rotation.set(PI / 2, 0, -a + PI / 2); } for (let i = 0; i < 26; i++) { const a = H(i + k * 40) * 6.28, q = r * (.72 + H(i + 90) * .25); at(g, box(.4, .14, .14, ['#e4231b', '#1d6fd6', '#2fbf4a', '#f2cd37'][i % 4]), Math.cos(a) * q, y + h + .3, Math.sin(a) * q).rotation.y = i; } y += h; });
  const cand = (x, yy, z, c, s = 1) => { at(g, cyl(.24 * s, 1.9 * s, c, null, 14), x, yy + .95 * s, z); const f = new THREE.Mesh(new THREE.SphereGeometry(.3 * s, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffc84a' })); f.scale.y = 1.8; f.userData = { fx: 1, s }; at(g, f, x, yy + 2.45 * s, z); flames.push(f); };
  for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2 + PI / 2; cand(Math.cos(a) * 2, y + .2, Math.sin(a) * 2, ['#e4231b', '#1d6fd6', '#2fbf4a', '#a83fd0', '#ff7a1a'][i], 1.15); }
  sh(g); g.set = (t, on) => flames.forEach((f, i) => { f.visible = on > .02; const k = on * (1 + .12 * Math.sin(t * 15 + i * 2)); f.scale.set(on, 1.8 * k, on); }); g.userData.top = y; return g;
}
export function makeCannon() {
  const g = new THREE.Group(), tilt = new THREE.Group(); at(g, tilt, 0, 3, 0); const C = ['#e4231b', '#ff8a1a', '#f2cd37', '#2fbf4a', '#1d6fd6', '#a83fd0'];
  C.forEach((c, i) => at(tilt, new THREE.Mesh(new THREE.CylinderGeometry(1.75 + i * .1, 1.65 + i * .1, 1.5, 32), plastic(c)), 0, -1.6 + i * 1.5, 0)); const rim = new THREE.Mesh(new THREE.TorusGeometry(2.3, .35, 12, 36), plastic('#f4f4f1')); at(tilt, rim, 0, 6.6, 0); rim.rotation.x = PI / 2; at(tilt, cyl(1.9, .1, '#141418'), 0, 6.68, 0); at(tilt, ball(1.7, '#a83fd0'), 0, -2.3, 0);
  for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.TorusGeometry(1.9, .4, 10, 32), plastic('#6b4a2a')); at(g, w, 0, 2.2, s * 2.5); for (let k = 0; k < 4; k++) at(g, box(.3, 3.6, .3, '#8a5a33'), 0, 2.2, s * 2.5).rotation.z = k * PI / 4; at(g, cyl(.5, .6, '#f2cd37'), 0, 2.2, s * 2.6).rotation.x = PI / 2; }
  g.tilt = tilt; return sh(g);
}
// a burst of confetti shot from the cannon: it goes up fast, opens, and flutters down
export function makeConfettiBlast(scene, n = 700) {
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(.75, .07, .5), new THREE.MeshStandardMaterial({ roughness: .5, emissive: '#ffffff', emissiveIntensity: .08 }), n); m.frustumCulled = false; scene.add(m); const c = new THREE.Color(); for (let i = 0; i < n; i++) m.setColorAt(i, c.set(['#e4231b', '#f2cd37', '#1d6fd6', '#2fbf4a', '#ff8a1a', '#ff4f8b', '#f4f4f1', '#b35cff'][i % 8]));
  const o = new THREE.Object3D(); return { update(t, t0, end, A, D) { m.visible = t >= t0 && t < end; if (!m.visible) return; const s = t - t0; for (let i = 0; i < n; i++) { const d = H(i + 11) * .35, u = Math.max(0, s - d), k = 1 - Math.exp(-u * 2.6), sp = 13 + H(i) * 20, a = H(i + 50) * 6.283, r = Math.sqrt(H(i + 80)) * 26; o.position.set(A.x + D.x * sp * k + Math.cos(a) * r * k + Math.sin(u * 2 + i) * .7, Math.max(A.y - 6 + H(i) * .3, A.y + D.y * sp * k * 1.15 - Math.max(0, u - .5) * (3 + H(i + 5) * 2.2)), A.z + D.z * sp * k + Math.sin(a) * r * .75 * k); o.rotation.set(u * (3 + H(i) * 5) + i, u * 2.5 + i, u * 4); o.scale.setScalar(u > 0 ? 1 : .001); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; } };
}
export function makeBanner() { const w = 27; const g = new THREE.Group(); at(g, card(w, 4.2, ctex(1620, 252, (x, W, HH) => { const L = 'HAPPY BIRTHDAY!', C = ['#e4231b', '#ff8a1a', '#e0a800', '#2fbf4a', '#1d6fd6', '#a83fd0']; x.fillStyle = '#fff8e8'; x.fillRect(0, 0, W, HH); x.fillStyle = '#ff9ac0'; x.fillRect(0, 0, W, 18); x.fillRect(0, HH - 18, W, 18); x.font = '700 168px Fredoka'; x.textBaseline = 'middle'; let tw = x.measureText(L).width, p = (W - tw) / 2; [...L].forEach((c, i) => { x.fillStyle = C[i % 6]; x.fillText(c, p, HH / 2 + 10); p += x.measureText(c).width; }); })), 0, 0, 0); for (const s of [-1, 1]) at(g, box(.5, 19, .5, '#d8d2c4'), s * (w / 2 + .3), -7, -.1); return sh(g); }
// the movie: a cartoon of the big fight, drawn on a canvas
export function makeScreen() {
  const g = new THREE.Group(), W = 640, HH = 360, c = document.createElement('canvas'); c.width = W; c.height = HH; const x = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  at(g, box(27.4, 15.8, .7, '#1b1b22'), 0, 0, -.4); const s = new THREE.Mesh(new THREE.PlaneGeometry(26, 14.6), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); at(g, s, 0, 0, 0); for (const k of [-1, 1]) at(g, box(.8, 6, .8, '#26292c'), k * 11, -9, -.5); sh(g); s.castShadow = false;
  const ham = (px, py, a, col, lab) => { x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = '#3a2a5a'; x.fillRect(-7, 0, 14, 110); x.fillStyle = col; x.fillRect(-56, -34, 112, 64); x.fillStyle = '#fff'; x.font = '700 42px Fredoka'; x.fillText(lab, 0, 0); x.restore(); };
  g.set = t => { x.textAlign = 'center'; x.textBaseline = 'middle'; if (t < 2.4) { x.fillStyle = '#e8dcc0'; x.fillRect(0, 0, W, HH); const n = 3 - Math.floor(t / .8), a = (t / .8 % 1) * 6.283; x.fillStyle = '#cbbd9a'; x.beginPath(); x.moveTo(W / 2, HH / 2); x.arc(W / 2, HH / 2, 420, -PI / 2, -PI / 2 + a); x.fill(); x.strokeStyle = '#3a2a1a'; x.lineWidth = 6; x.beginPath(); x.arc(W / 2, HH / 2, 130, 0, 7); x.stroke(); x.fillStyle = '#3a2a1a'; x.font = '700 190px Fredoka'; x.fillText(n, W / 2, HH / 2 + 10); }
    else if (t < 4.6) { x.fillStyle = '#6b1fa0'; x.fillRect(0, 0, W, HH); for (let k = 0; k < 16; k++) { x.fillStyle = k % 2 ? '#8a3ac8' : '#6b1fa0'; x.beginPath(); x.moveTo(W / 2, HH / 2); x.arc(W / 2, HH / 2, 460, k * PI / 8 + t * .3, (k + 1) * PI / 8 + t * .3); x.fill(); } x.fillStyle = '#ffd23a'; x.font = '700 92px Fredoka'; x.fillText('THE THREE', W / 2, 130); x.fillText('MAYORS', W / 2, 230); x.fillStyle = '#fff'; x.font = '600 40px Fredoka'; x.fillText('the movie', W / 2, 305); }
    else { const u = (t - 4.6) % 3.2 / 3.2, k = Math.min(1, u / .5), hit = u > .5; x.fillStyle = hit ? '#ffdf7a' : '#7ac8ff'; x.fillRect(0, 0, W, HH); x.fillStyle = '#4f9a3a'; x.fillRect(0, 290, W, 70); const sx = W / 2, sy = 200 - (hit ? (u - .5) * 420 : 0); x.save(); x.translate(sx, sy); x.rotate(hit ? (u - .5) * 14 : 0); [['#c91a09', 62], ['#fff', 47], ['#c91a09', 33], ['#1d5fc6', 19]].forEach(([q, r]) => { x.fillStyle = q; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); }); x.restore(); ham(70 + k * 145, 175, 1.1 + (1 - k) * 9, '#e0aa10', '★'); ham(W - 70 - k * 145, 175, -1.1 - (1 - k) * 9, '#e4231b', 'BAN'); if (hit) { x.fillStyle = '#e4231b'; x.strokeStyle = '#fff'; x.lineWidth = 14; x.font = '700 104px Fredoka'; x.strokeText('BONK!', W / 2, 70); x.fillText('BONK!', W / 2, 70); } }
    tex.needsUpdate = true; }; return g;
}
export function makeSofa() { const g = new THREE.Group(), C = '#c8324a'; at(g, brick(22, 5, C, { h: 1.8, tile: true }), 0, 0, 0); at(g, brick(22, 2, '#a8243a', { h: 3.2, tile: true }), 0, 0, -3); for (const s of [-1, 1]) at(g, brick(2, 6, '#a8243a', { h: 3, tile: true }), s * 12, 0, -.5); return sh(g); }
export function makePopcorn() { const g = new THREE.Group(); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; const p = box(.62, 1.9, .14, i % 2 ? '#e4231b' : '#f4f4f1'); at(g, p, Math.sin(a) * .74, .95, Math.cos(a) * .74); p.rotation.y = a; } for (let i = 0; i < 22; i++) at(g, ball(.27, i % 3 ? '#fff4c8' : '#ffe08a'), (H(i) - .5) * 1.3, 1.85 + H(i + 7) * .6, (H(i + 14) - .5) * 1.3); return sh(g); }
