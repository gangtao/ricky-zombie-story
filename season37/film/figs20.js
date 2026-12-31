// Season 20 (Dark Fusion) toys: Batman's Hulkbuster, the Dark Fusion giant, the three small mayor hammers,
// the crack in the sky, the beam clash, little server islands and floating bricks.
import * as THREE from 'three';
import { BRICK, PLATE, brick, plastic } from './bricks.js';
import { glow } from './figs.js';
import { makeHulk } from './figs11.js';
import { makeIsland } from './figs7.js';
import { makeTree } from './figs12.js';
import { makeFlag } from './figs14m.js';
import { makeGiantHammer } from './figs16c.js';
const PI = Math.PI, H = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const sh = g => { g.traverse(m => { if (m.isMesh && !m.userData.fx) m.castShadow = m.receiveShadow = true; }); return g; };
const PM = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .38, metalness: .35, clearcoat: .5, ...o });
const add2 = (c, op = .5) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });

const DKC = new THREE.Color('#241038');
function recolour(h, pick) { h.root.traverse(m => { if (m.isMesh) { const c = '#' + m.material.color.getHexString(); const n = pick(c, m); if (n) m.material = n; } }); }
// Iron Man's (red and gold) or Batman's (dark grey, with ears)
export function makeHulk2(kind) {
  const h = makeHulk(); const dark = kind === 'bat';
  if (dark) {
    const a = PM('#30353f'), b = PM('#6a7282'), k = PM('#17191f'), y = glow('#ffd23a', 1.8);
    recolour(h, c => ({ '#b3121b': a, '#d9a31a': b, '#3a3e43': k }[c] || y));
    for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.9, 4), a); e.position.set(sx * .85, 2.9, 0); e.rotation.y = PI / 4; e.castShadow = true; h.head.add(e); }
  }
  const mats = new Set(); h.root.traverse(m => { if (m.isMesh && m.material.emissiveIntensity < 1.2 && !h.meltMat.includes(m.material)) mats.add(m.material); });
  const pose0 = h.pose; h.pose = p => { pose0(p); mats.forEach(m => { const d = p.dark ?? 0; m.userData.c ??= m.color.clone(); m.color.copy(m.userData.c).lerp(DKC, d * .75); m.emissive.set('#5a14b0'); m.emissiveIntensity = d * .22; }); }; return h;
}
// the giant: one half red, one half grey, dark purple light in between
export function makeDarkGiant() {
  const h = makeHulk();
  const L = PM('#5c0f22'), R = PM('#23262f'), T1 = PM('#2a1440'), g1 = glow('#a63cff', 1.7), eye = glow('#ff4ad8', 2.4);
  h.root.updateMatrixWorld(true); const v = new THREE.Vector3();
  recolour(h, (c, m) => { m.getWorldPosition(v); if (m.material.emissiveIntensity > 1.2) return eye; if (c === '#3a3e43') return T1; if (c === '#d9a31a') return v.x < -.5 ? PM('#8a5a1a') : v.x > .5 ? PM('#4a5060') : g1; return v.x < -.3 ? L : v.x > .3 ? R : T1; });
  for (const sx of [-1, 1]) {
    const e = new THREE.Mesh(new THREE.ConeGeometry(.55, 2.4, 4), sx < 0 ? L : R); e.position.set(sx * .9, 3.1, 0); e.rotation.z = -sx * .25; h.head.add(e);
    for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.9 - k * .3, 5), g1); s.position.set(sx * (.2 + k * .75), 1.9, (k - 1) * .3); s.rotation.z = -sx * k * .25; h.arms[(sx + 1) / 2].add(s); }
  }
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(.35, 5.2, .2), g1); stripe.position.set(0, 10.2, -2.6); h.body.add(stripe);
  const shards = new THREE.Group(); h.root.add(shards);
  for (let i = 0; i < 24; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.28 + (i % 3) * .16), i % 2 ? g1 : R); s.userData = { a: i * 2.4, r: 7.4 + (i % 4) * .8, y: 1 + (i * 3.7) % 15, v: 1 + (i % 3) * .4 }; shards.add(s); }
  sh(h.root); const pose0 = h.pose;
  h.pose = p => { pose0(p); g1.emissiveIntensity = 1.5 + Math.sin((p.t ?? 0) * 6) * .4; shards.visible = !(p.breakU > .2); shards.children.forEach(s => { const u = s.userData, an = u.a - (p.t ?? 0) * u.v; s.position.set(Math.cos(an) * u.r, u.y, Math.sin(an) * u.r); s.rotation.set(an * 2, an, 0); }); };
  return h;
}
// a hand hammer; the head points up while the holder keeps it upright
export function makeHandHammer(s = .3) { const g = new THREE.Group(), h = makeGiantHammer(); h.scale.setScalar(s); h.position.y = -10 * s; g.add(h); return g; }

// a jagged crack in the sky; set(u, t): 0 closed, 1 wide open
export function makeRift() {
  const g = new THREE.Group(), HH = 62, N = 13;
  const jag = (w, k) => { const s = new THREE.Shape(), L = [], R = []; for (let i = 0; i <= N; i++) { const y = -HH + 2 * HH * i / N, e = Math.sin(i / N * PI), z = (i % 2 ? 1 : -1) * 5 * e; L.push([z - w * e * (.7 + H(i) * .6), y]); R.push([z + w * e * (.7 + H(i + 30) * .6), y]); } s.moveTo(...L[0]); L.slice(1).forEach(p => s.lineTo(...p)); R.reverse().forEach(p => s.lineTo(...p)); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), k); m.userData.fx = 1; return m; };
  const flat = c => new THREE.MeshBasicMaterial({ color: c, fog: false, side: THREE.DoubleSide });
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#0a0216'; x.fillRect(0, 0, 256, 256);
  const layers = [[15, add2('#7a2ae0', .5), 0], [11, flat('#c45cff'), .5], [9.4, flat('#ffc8ff'), 1], [8.4, flat('#12041f'), 1.5]].map(([w, m, z]) => { const q = jag(w, m); q.position.z = z; g.add(q); return q; });
  const arms = [];
  for (let k = 0; k < 9; k++) { const s = new THREE.Shape(), l = 22 + H(k) * 26; s.moveTo(0, -1.8); s.lineTo(l * .35, 1.5 + H(k + 4) * 4); s.lineTo(l * .6, -2); s.lineTo(l, 2 + H(k + 9) * 5); s.lineTo(l * .58, .6); s.lineTo(l * .34, 4); s.lineTo(0, 1.8); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), flat('#d87aff')); const sx = k % 2 ? 1 : -1; m.position.set(sx * 5, -42 + k * 10.5, .4); m.userData.sx = sx; m.rotation.z = (H(k + 2) - .5) * .9; g.add(m); arms.push(m); }
  const dots = [...Array(26)].map((_, i) => { const m = new THREE.Mesh(new THREE.CircleGeometry(.4 + H(i) * .6, 8), flat(['#ffffff', '#ff8af0', '#8ad8ff'][i % 3])); g.add(m); return m; });
  g.set = (u, t) => {
    g.visible = u > .004; if (!g.visible) return; const p = 1 + .05 * Math.sin(t * 9);
    layers.forEach(m => m.scale.set(Math.max(.002, u * p), .3 + .7 * Math.min(1, u * 1.6), 1));
    arms.forEach((m, k) => { const a = Math.max(.001, Math.min(1, Math.max(0, u * 1.8 - .5 - H(k) * .25))); m.scale.set(m.userData.sx * a, a, 1); m.position.x = m.userData.sx * 7 * u; });
    dots.forEach((m, i) => { const ph = (t * .25 + H(i)) % 1, y = (H(i + 50) - .5) * 80, e = Math.cos(y / HH * PI / 2); m.position.set((H(i + 20) - .5) * 9 * e * u, y, 2); m.scale.setScalar(Math.sin(ph * PI) * u + .001); });
  };
  return g;
}
export function makeClash() {
  const g = new THREE.Group(); const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), new THREE.MeshBasicMaterial({ color: '#fffbe8' }));
  const a = new THREE.Mesh(new THREE.SphereGeometry(1.35, 28, 18), add2('#ffd23a', .4)), b = new THREE.Mesh(new THREE.SphereGeometry(1.8, 28, 18), add2('#b35cff', .28)); g.add(core, a, b);
  const rays = [...Array(12)].map((_, i) => { const m = new THREE.Mesh(new THREE.ConeGeometry(.16, 3.4, 6), add2(i % 2 ? '#7ff0ff' : '#ffd23a', .75)); g.add(m); return m; });
  g.set = (r, t) => { g.visible = r > .01; if (!g.visible) return; g.scale.setScalar(r * (1 + .06 * Math.sin(t * 31))); rays.forEach((m, i) => { const an = i / 12 * PI * 2 + t * (i % 2 ? .9 : -.6), k = 1.7 + .5 * Math.sin(t * 17 + i * 2); m.position.set(Math.cos(an) * k, Math.sin(an) * k, .3); m.rotation.z = an - PI / 2; }); };
  return g;
}
// a small server far away: an island with a house, a tree and a flag
export function makeMiniServer(top, wall, roof) {
  const g = new THREE.Group(); g.add(makeIsland(26, 20, top, '#3a3e43', null));
  const w = brick(8, 7, wall, { h: BRICK * 5 }); w.position.set(-3, 0, -2); g.add(w); const r = brick(9, 8, roof, { h: PLATE * 3 }); r.position.set(-3, BRICK * 5, -2); g.add(r);
  const d = new THREE.Mesh(new THREE.BoxGeometry(2, 3.6, .2), glow('#ffe9a0', .8)); d.position.set(-3, 1.8, 1.6); g.add(d);
  const t = makeTree(6, '#2fbf4a'); t.position.set(7, 0, -4); g.add(t); const f = makeFlag(roof); f.position.set(8, 0, 5); g.add(f); return sh(g);
}
// loose bricks that float up into the crack
export function makeDebris(scene, n = 70) {
  const cols = ['#4f8a3a', '#d8d2c4', '#f2cd37', '#1d6fd6', '#a83fd0', '#e4731b'];
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(2, 1.2, 1), plastic('#ffffff'), n), C = new THREE.Color(); for (let i = 0; i < n; i++) m.setColorAt(i, C.set(cols[i % cols.length]));
  m.castShadow = true; m.frustumCulled = false; scene.add(m); const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3();
  return { set(i, p, r, s) { M.compose(p, Q.setFromEuler(E.set(r, r * 1.3, r * .7)), S.setScalar(Math.max(.0001, s))); m.setMatrixAt(i, M); }, done(on) { m.visible = on; m.instanceMatrix.needsUpdate = true; }, n };
}
// soft coloured clouds and a spiral galaxy for the night sky
export function makeNebula(R = 300) {
  const g = new THREE.Group(), tex = k => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); for (let i = 0; i < 9; i++) { const a = H(i + k * 20) * 7, d = H(i + k * 20 + 5) * 42, px = 128 + Math.cos(a) * d, py = 128 + Math.sin(a) * d * .7, r = 40 + H(i + k * 9) * 42, gr = x.createRadialGradient(px, py, 0, px, py, r); gr.addColorStop(0, 'rgba(255,255,255,.13)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); } return new THREE.CanvasTexture(c); };
  [[-1.05, .3, 190, '#7a3af0'], [-.55, .5, 200, '#e04ab0'], [-.1, .28, 210, '#4a5af0'], [.35, .52, 220, '#9a3ae0'], [.8, .3, 190, '#2aa0e0'], [1.2, .48, 200, '#e05a9a'], [2.2, .4, 220, '#6a4af0'], [-2.2, .4, 220, '#3a8af0']].forEach(([a, e, s, c], i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s * 1.4, s), new THREE.MeshBasicMaterial({ map: tex(i), color: c, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); m.position.set(Math.sin(a) * Math.cos(e) * R, Math.sin(e) * R, -Math.cos(a) * Math.cos(e) * R); m.lookAt(0, 0, 0); m.renderOrder = -2; g.add(m); });
  return g;
}
