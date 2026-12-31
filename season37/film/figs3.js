// Season 3 props: crowns, scanner wands, floating icons, the scoreboard, the sword armory, Ricky's giant tower, the owners' podium,
// hologram "memories", the safety dome, fireworks and confetti. All brick-built or simple glowing shapes.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, mesh, roundGeo, plastic } from './bricks.js';
import { glow, makeSword } from './figs.js';
import { hash } from '/core/lib.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };

export function makeCrown(gem = '#2ad4ff') {
  const g = new THREE.Group();
  g.add(plate(2, 2, COL.yellow, { tile: true }));
  for (const [x, z] of [[-.75, -.75], [.75, -.75], [-.75, .75], [.75, .75], [0, .75]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(.28, .9, 4), plastic(COL.yellow)); c.position.set(x, .85, z); g.add(c); }
  const gm = new THREE.Mesh(new THREE.OctahedronGeometry(.22), glow(gem, .9)); gm.position.set(0, .25, 1.06); g.add(gm);
  return sh(g);
}
// scanner wand: a dark grey stick with a glowing tip
export function makeWand(col = '#3aff7a') {
  const g = new THREE.Group();
  const s = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, 2.4, 10), plastic('#3a3f45')); s.position.y = -1.2; g.add(s);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(.36, 16, 12), glow(col, 2.2)); tip.position.y = -2.5; g.add(tip);
  g.userData.tip = tip; return sh(g);
}
// floating icon (always faces the camera)
export function makeTag(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  const disc = (col) => { x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.arc(128, 136, 112, 0, 7); x.fill(); x.fillStyle = col; x.beginPath(); x.arc(128, 124, 112, 0, 7); x.fill(); x.lineWidth = 12; x.strokeStyle = '#fff'; x.stroke(); };
  if (kind === 'check') { disc('#2fbf4a'); x.strokeStyle = '#fff'; x.lineWidth = 30; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(72, 128); x.lineTo(112, 168); x.lineTo(186, 88); x.stroke(); }
  else if (kind === 'bang' || kind === 'q') { disc(kind === 'bang' ? '#e4231b' : '#f2a91a'); x.fillStyle = '#fff'; x.font = '700 170px Fredoka'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(kind === 'bang' ? '!' : '?', 128, 134); }
  else if (kind === 'heart') {
    x.fillStyle = '#ff4f8b'; x.strokeStyle = '#fff'; x.lineWidth = 12; x.beginPath(); x.moveTo(128, 214);
    x.bezierCurveTo(20, 140, 18, 60, 74, 44); x.bezierCurveTo(104, 36, 122, 56, 128, 76); x.bezierCurveTo(134, 56, 152, 36, 182, 44); x.bezierCurveTo(238, 60, 236, 140, 128, 214); x.fill(); x.stroke();
  }
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false })); s.visible = false; s.renderOrder = 5;
  return s;
}
// the scoreboard: a brick frame with a live canvas screen
export function makeScoreboard() {
  const g = new THREE.Group();
  for (const x of [-3.5, 3.5]) { const p = brick(1, 1, '#6b4426', { h: BRICK * 3 }); p.position.set(x, 0, 0); g.add(p); }
  const fr = brick(10, 1, '#3a3f45', { h: BRICK * 6 }); fr.position.y = BRICK * 3; g.add(fr);
  for (let k = 0; k < 5; k++) { const s = plate(2, 1, [COL.red, COL.yellow, COL.blue, '#2fbf4a', COL.orange][k]); s.position.set(-4 + k * 2, BRICK * 9, 0); g.add(s); }
  const c = document.createElement('canvas'); c.width = 1024; c.height = 640; const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 5.75), new THREE.MeshStandardMaterial({ map: tx, emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: .55, roughness: .4 }));
  scr.position.set(0, BRICK * 3 + 3.6, .52); g.add(scr); sh(g); scr.castShadow = false;
  let last = '';
  function draw(rows, title, flash) {
    const key = JSON.stringify([rows, title, flash]); if (key === last) return; last = key;
    const x = c.getContext('2d');
    x.fillStyle = '#10141c'; x.fillRect(0, 0, 1024, 640);
    x.fillStyle = '#f2cd37'; x.font = '700 76px Fredoka'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(title, 512, 82);
    x.fillStyle = 'rgba(255,255,255,.15)'; x.fillRect(60, 140, 904, 6);
    rows.forEach(([name, col, score, hot], i) => {
      const y = 230 + i * 140;
      x.fillStyle = col; x.beginPath(); x.roundRect(80, y - 46, 92, 92, 14); x.fill();
      x.fillStyle = '#fff'; x.font = '600 82px Fredoka'; x.textAlign = 'left'; x.fillText(name, 210, y + 4);
      x.textAlign = 'right'; x.font = '700 96px Fredoka'; x.fillStyle = hot ? (flash ? '#ff3b30' : '#7a1d18') : '#7cf37a'; x.fillText(String(score), 950, y + 4);
    });
    tx.needsUpdate = true;
  }
  return { root: g, draw };
}
// brick-drop builder: parts appear one by one, falling into place
export function makeBuild(parent, parts) {   // parts: [{m, t}] with m positioned at its home
  parts.forEach(p => { p.home = p.m.position.clone(); p.rot = p.m.rotation.y; parent.add(p.m); p.m.visible = false; });
  return {
    parts,
    update(t, d = .22, h = 7) {
      for (const p of parts) {
        p.m.visible = t >= p.t; if (!p.m.visible) continue;
        const u = Math.min(1, (t - p.t) / d);
        p.m.position.copy(p.home); p.m.position.y += (1 - u * u) * h; p.m.rotation.y = p.rot + (1 - u) * 1.2;
        const s = p.pop ? (u < 1 ? .2 + .8 * u : 1) : 1; p.m.scale.setScalar(s);
      }
    }
  };
}
// the sword armory: open-fronted stone hall, swords racked on every wall, a giant sword over the door
export function makeArmory(t0, t1) {
  const g = new THREE.Group(), parts = [], stone = (i) => (i % 3 ? '#8f9497' : '#6c6e68');
  const X0 = -5, X1 = 5, Z0 = -5, Z1 = 5;
  for (let k = 0; k < 3; k++) {
    for (let x = X0 + (k % 2); x < X1; x += 2) { const w = Math.min(2, X1 - x); if (w <= 0) continue; const m = brick(w, 1, stone(x + k)); m.position.set(x + w / 2, k * BRICK, Z0); parts.push({ m, k }); }
    for (const sx of [X0 + .5, X1 - .5]) for (let z = Z0 + 1 + (k % 2); z < Z1; z += 2) { const d = Math.min(2, Z1 - z); if (d <= 0) continue; const m = brick(1, d, stone(z + k + 1)); m.position.set(sx, k * BRICK, z + d / 2 - .5); parts.push({ m, k }); }
  }
  for (const sx of [X0 + .5, X1 - .5]) for (let k = 3; k < 5; k++) { const m = brick(1, 1, '#a0a5a9'); m.position.set(sx, k * BRICK, Z1 - .5); parts.push({ m, k }); }
  for (let x = X0 + .5; x <= X1 - .5; x += 2) { const m = brick(1, 1, '#a0a5a9'); m.position.set(x, 3 * BRICK, Z0); parts.push({ m, k: 3 }); }
  parts.sort((a, b) => a.k - b.k || a.m.position.x - b.m.position.x);
  parts.forEach((p, i) => p.t = t0 + (t1 - t0) * i / parts.length);
  // swords
  const swords = [];
  const rack = (x, z, ry, lean = 0) => { const s = makeSword(false); s.position.set(x, .9, z); s.rotation.set(lean, ry, 0); swords.push({ m: s, pop: true }); };
  for (let x = -3.6; x <= 3.7; x += 1.8) rack(x, Z0 + .8, 0, -.1);
  for (const z of [-2.5, 0, 2.5]) { rack(X0 + 1.3, z, Math.PI / 2); rack(X1 - 1.3, z, -Math.PI / 2); }
  swords.forEach((s, i) => s.t = t1 + .1 + i * .08);
  const big = makeSword(true); big.scale.setScalar(1.6); big.rotation.set(0, 0, Math.PI / 2); big.position.set(0, 3 * BRICK + 2.4, Z0 + .2);
  const banner = brick(2, 1, COL.red, { h: BRICK * 2, tile: true }); banner.scale.z = .3; banner.position.set(0, 1.2, Z0 + .6);
  const all = [...parts, ...swords, { m: big, t: t1 + 1.1 }, { m: banner, t: t1 + .05, pop: true }];
  const b = makeBuild(g, all); sh(g);
  return { root: g, update: t => b.update(t, .22, 8) };
}
// Ricky's giant tower: 4×4 courses in bright colours, ledges, merlons, a spire and a glowing gem
export const TOWER_N = 30;
export function makeTower(t0, t1) {
  const g = new THREE.Group(), parts = [], C = ['#0a63d6', '#f4f4f1', '#f2cd37', '#c91a09', '#f4f4f1'];
  for (let i = 0; i < TOWER_N; i++) {
    const m = new THREE.Group();
    const b = brick(4, 4, C[i % 5]); m.add(b);
    if (i % 6 === 3) { for (const [x, z] of [[0, 2.02], [0, -2.02], [2.02, 0], [-2.02, 0]]) { const w = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x) ? .1 : 1, .8, Math.abs(z) ? .1 : 1), glow('#ffd97a', .9)); w.position.set(x, .6, z); m.add(w); } }
    if (i % 6 === 5) { const l = plate(5, 5, '#a0a5a9'); l.position.y = BRICK - PLATE; m.add(l); }
    m.position.y = i * BRICK; parts.push({ m, t: t0 + (t1 - t0) * i / TOWER_N });
  }
  const top = new THREE.Group(); top.position.y = TOWER_N * BRICK;
  for (const [x, z] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) { const m = brick(1, 1, '#f2cd37'); m.position.set(x, 0, z); top.add(m); }
  const sp = new THREE.Mesh(new THREE.ConeGeometry(1.4, 4, 4), plastic('#0a63d6')); sp.position.y = 2; sp.rotation.y = Math.PI / 4; top.add(sp);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(1.5), glow('#2ad4ff', 2.6)); gem.position.y = 6.2; top.add(gem);
  parts.push({ m: top, t: t1 + .05 });
  const b = makeBuild(g, parts); sh(g); gem.castShadow = false;
  return { root: g, gem, update: t => b.update(t, .18, 6), H: TOWER_N * BRICK };
}
export function makePodium() {
  const g = new THREE.Group();
  const mid = brick(3, 3, COL.yellow, { h: BRICK * 2 }); g.add(mid);
  for (const sx of [-1, 1]) { const s = brick(3, 3, '#a0a5a9'); s.position.x = sx * 3.2; g.add(s); }
  return sh(g);
}
// ghostly hologram copy of a figure (or anything)
export const HOLO = new THREE.MeshBasicMaterial({ color: '#5ff3ff', transparent: true, opacity: .42, depthWrite: false, blending: THREE.AdditiveBlending });
export const holo = o => { o.traverse(m => { if (m.isMesh) { m.material = HOLO; m.castShadow = false; m.receiveShadow = false; } }); return o; };
// the safety dome over the whole base
export function makeDome() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#3aff7a', transparent: true, opacity: .0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  const wire = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(1, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2)), new THREE.LineBasicMaterial({ color: '#7cff9a', transparent: true, opacity: 0, depthWrite: false }));
  m.add(wire); m.userData.wire = wire; return m;
}
// fireworks: glowing bursts high above the base
export function makeFireworks(scene, shots) {   // shots [[t, x, y, z, col]]
  const COLS = {}, n = 22;
  const pool = shots.map(([t, x, y, z, col]) => {
    const mat = COLS[col] ||= glow(col, 3.2);
    const ps = [...Array(n)].map(() => { const m = new THREE.Mesh(roundGeo(.5, PLATE), mat); m.visible = false; scene.add(m); return m; });
    const trail = new THREE.Mesh(new THREE.SphereGeometry(.35, 8, 6), mat); trail.visible = false; scene.add(trail);
    return { t, x, y, z, ps, trail };
  });
  return {
    update(t) {
      for (const s of pool) {
        const rise = (t - (s.t - .7)) / .7, u = (t - s.t) / 1.4;
        s.trail.visible = rise >= 0 && rise < 1; if (s.trail.visible) s.trail.position.set(s.x, s.y * (.15 + .85 * rise), s.z);
        s.ps.forEach((m, i) => {
          m.visible = u >= 0 && u < 1; if (!m.visible) return;
          const a = i / n * Math.PI * 2, b = (hash(i * 3.7 + s.t) - .5) * 2.2, r = 9 * Math.sqrt(u);
          m.position.set(s.x + Math.cos(a) * Math.cos(b) * r, s.y + Math.sin(b) * r - u * u * 5, s.z + Math.sin(a) * Math.cos(b) * r);
          m.scale.setScalar((1 - u) * 1.3 + .01); m.rotation.set(i, i * 2, 0);
        });
      }
    }
  };
}
export function makeConfetti(scene, n = 90) {
  const PAL = [COL.red, COL.yellow, COL.blue, '#2fbf4a', COL.orange, '#ff4f8b', COL.white];
  const ps = [...Array(n)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.6, .08, .4), plastic(PAL[i % PAL.length])); m.visible = false; scene.add(m); return m; });
  return {
    update(t, t0, on) {
      ps.forEach((m, i) => {
        m.visible = on && t > t0 + hash(i) * 1.5; if (!m.visible) return;
        const per = 3 + hash(i * 2.2) * 2, ph = ((t - t0 - hash(i) * 1.5) / per) % 1;
        m.position.set(-22 + hash(i * 5.1) * 44 + Math.sin(t * 2 + i) * 1.2, 34 - ph * 34, 2 + hash(i * 7.7) * 22);
        m.rotation.set(t * 4 + i, t * 3 + i * 2, t * 5);
      });
    }
  };
}
