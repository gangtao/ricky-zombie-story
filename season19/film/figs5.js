// Season 5 toys: Iron Man (a red-and-gold armored brick figure), skeletons, the Stalker Mech (two legs, then one),
// Spider-Man's dream armor, the Dream World bubble, the green chair and the starry rug.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic } from './bricks.js';
import { makeFig, glow, HIP, SHOULDER } from './figs.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c)); m.castShadow = m.receiveShadow = true; return m; };
const RED = '#b3121b', GOLD = '#d9a62a';

export function makeIron() {
  const f = makeFig({ skin: RED, hands: GOLD, shirt: RED, shirt2: RED, sleeves: RED, arms: GOLD, pants: RED, shoes: GOLD, belt: GOLD, eyes: 'dots' });
  const plateF = box(1.5, 1.3, .08, GOLD); plateF.position.set(0, .85, 1.04); f.head.add(plateF);
  for (const sx of [-1, 1]) { const e = box(.46, .15, .05, null, glow('#c8f6ff', 2.6)); e.position.set(sx * .38, 1.15, 1.1); f.head.add(e); }
  const mouth = box(.6, .06, .05, '#7a5a12'); mouth.position.set(0, .45, 1.1); f.head.add(mouth);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .08, 20), glow('#bff4ff', 3)); core.rotation.x = Math.PI / 2; core.position.set(0, HIP + BRICK * 1.45, .55); f.body.add(core);
  return f;
}
export function makeSkeleton(k = 0) {
  const bone = '#ece6d6';
  const f = makeFig({ skin: bone, hands: bone, shirt: bone, sleeves: bone, arms: bone, pants: '#d9d2c0', shoes: '#bdb5a2', eyes: 'zombie' });
  for (let i = 0; i < 3; i++) { const r = box(1.6, .14, .06, '#4a4a4a'); r.position.set(0, HIP + .45 + i * .55, .53); f.body.add(r); }
  const sp = box(.16, 1.9, .06, '#4a4a4a'); sp.position.set(0, HIP + 1.0, .54); f.body.add(sp);
  for (const sx of [-1, 1]) { const e = box(.5, .5, .05, '#111'); e.position.set(sx * .45, 1.05, 1.03); f.head.add(e); }
  const nose = box(.22, .26, .05, '#222'); nose.position.set(0, .62, 1.03); f.head.add(nose);
  return f;
}

// the Stalker Mech: hunched, two bent legs, cannon arms. setLook('dark') recolors it for Dark Stalker Iron Man; setOneLeg(u) morphs to one leg.
export function makeMech(o = {}) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const ghost = !!o.ghost;
  const M = c => ghost ? new THREE.MeshBasicMaterial({ color: '#05040a', transparent: true, opacity: .55, depthWrite: false }) : new THREE.MeshPhysicalMaterial({ color: c, roughness: .45, metalness: .35, clearcoat: .3 });
  const mats = { hull: M('#2b2f36'), dark: M('#1b1e23'), trim: M('#5a6270') };
  const B = (w, h, d, mat, par, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = !ghost; m.receiveShadow = !ghost; par.add(m); return m; };
  const eyeMat = glow('#ff2a2a', 3);
  // two legs (hip pivots)
  const legs = [-1, 1].map(sx => {
    const hip = new THREE.Group(); hip.position.set(sx * 2.6, 9, 0); body.add(hip);
    B(1.6, 4.6, 1.8, mats.hull, hip, 0, -2.0, .9).rotation.x = .45;
    const knee = new THREE.Group(); knee.position.set(0, -4.0, 1.9); hip.add(knee);
    B(1.3, 5.0, 1.4, mats.trim, knee, 0, -2.3, -.9).rotation.x = -.42;
    B(2.4, .8, 3.6, mats.dark, knee, 0, -4.6, -1.2);
    return hip;
  });
  // one big leg (hidden until the upgrade)
  const one = new THREE.Group(); one.position.set(0, 9, 0); body.add(one);
  B(3.4, 5, 3.4, mats.hull, one, 0, -2.5, 0);
  const spring = new THREE.Mesh(new THREE.TorusGeometry(1.4, .35, 8, 24), mats.trim); for (let k = 0; k < 4; k++) { const s = spring.clone(); s.rotation.x = Math.PI / 2; s.position.y = -5.3 - k * .7; one.add(s); }
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.0, 1.2, 24), mats.dark); foot.position.y = -8.4; foot.castShadow = !ghost; one.add(foot);
  one.visible = false;
  // hull, cockpit, eye, arms
  const hull = B(7, 4.2, 6, mats.hull, body, 0, 11.6, -.4); hull.rotation.x = .12;
  B(7.4, .8, 6.4, mats.trim, body, 0, 9.7, -.4);
  const head = new THREE.Group(); head.position.set(0, 12.6, 3.4); body.add(head);
  B(4, 2.6, 3, mats.dark, head, 0, 0, 0);
  const eye = B(2.8, .5, .2, eyeMat, head, 0, .2, 1.55);
  const vents = [-1, 1].map(sx => B(.5, 1.6, .2, mats.trim, head, sx * 1.6, -.4, 1.52));
  const arms = [-1, 1].map(sx => {
    const sh2 = new THREE.Group(); sh2.position.set(sx * 4.3, 12.6, 0); body.add(sh2);
    B(1.8, 1.8, 2.4, mats.trim, sh2, 0, 0, 0);
    B(1.4, 1.4, 5, mats.hull, sh2, sx * .3, -.9, 2.6);
    const gun = new THREE.Mesh(new THREE.CylinderGeometry(.45, .55, 2.6, 12), mats.dark); gun.rotation.x = Math.PI / 2; gun.position.set(sx * .3, -.9, 5.6); sh2.add(gun);
    return sh2;
  });
  // back spikes for the upgrade
  const spikes = new THREE.Group(); body.add(spikes);
  for (const [x, z, s] of [[0, -3, 1.4], [-2.2, -2.6, 1], [2.2, -2.6, 1], [0, -1, 1.1]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(.55 * s, 2.6 * s, 4), mats.trim); c.position.set(x, 14.2 + s, z); c.castShadow = !ghost; spikes.add(c); }
  spikes.visible = false;
  const orig = { hull: mats.hull.color.clone(), dark: mats.dark.color.clone(), trim: mats.trim.color.clone(), eye: eyeMat.color.clone(), em: eyeMat.emissive.clone() };
  const ventMats = vents.map(v => v.material), goldM = M(GOLD);
  function setLook(k) {
    if (ghost) return;
    const d = k === 'dark';
    mats.trim.color.copy(d ? new THREE.Color(RED) : orig.trim); mats.hull.color.copy(d ? new THREE.Color('#24181a') : orig.hull); mats.dark.color.copy(d ? new THREE.Color('#120c0d') : orig.dark);
    eyeMat.color.copy(d ? new THREE.Color('#ff3a1a') : orig.eye); eyeMat.emissive.copy(d ? new THREE.Color('#ff2a0a') : orig.em);
    vents.forEach((v, i) => v.material = d ? goldM : ventMats[i]);
  }
  function setOneLeg(u) { legs.forEach(l => l.visible = u < .5); one.visible = u >= .5; spikes.visible = u >= .5; }
  function pose(p) {
    root.position.set(p.x, p.y ?? 0, p.z); root.rotation.y = p.ry ?? 0;
    const w = p.walk ?? 0; legs[0].rotation.x = Math.sin(w) * .35; legs[1].rotation.x = -Math.sin(w) * .35;
    body.position.y = (p.bob ?? 0) + (p.lift ?? 0); body.rotation.x = p.lean ?? 0;
    one.scale.y = p.squash ?? 1;
    arms[0].rotation.x = p.armL ?? 0; arms[1].rotation.x = p.armR ?? 0;
    head.rotation.y = p.look ?? 0;
    root.scale.setScalar(p.scale ?? 1); root.visible = p.vis !== false;
  }
  return { root, body, head, eye, eyeMat, legs, arms, setLook, setOneLeg, pose };
}

// Spider-Man's heavy dream armor: parts that fly onto him (call place(u) 0..1)
export function addArmor(f) {
  const steel = new THREE.MeshPhysicalMaterial({ color: '#3a4f7a', roughness: .35, metalness: .5, clearcoat: .5 }), dark = plastic('#1b2340'), red = plastic('#c91a09');
  const parts = [];
  const P = (par, mesh, x, y, z, dir) => { mesh.position.set(x, y, z); mesh.castShadow = true; par.add(mesh); parts.push({ m: mesh, home: mesh.position.clone(), dir: new THREE.Vector3(...dir) }); return mesh; };
  const chest = new THREE.Mesh(new THREE.BoxGeometry(2.7, 2.6, 1.7), steel); P(f.body, chest, 0, HIP + 1.25, 0, [0, 2, 6]);
  const emb = new THREE.Mesh(new THREE.BoxGeometry(.9, .9, .1), red); emb.position.set(0, .2, .86); chest.add(emb);
  for (const sx of [-1, 1]) {
    const pad = new THREE.Mesh(new THREE.BoxGeometry(1.5, .9, 1.7), steel); P(f.body, pad, sx * 1.6, SHOULDER - .1, 0, [sx * 6, 3, 0]);
    const g = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.3, 1.25), dark); P(f.arms[sx < 0 ? 0 : 1].g, g, 0, -1.6, 0, [sx * 6, -2, 2]);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.3, 1.5), dark); P(f.legs[sx < 0 ? 0 : 1], boot, 0, -HIP + PLATE + .65, .1, [sx * 4, -3, 4]);
  }
  const helm = new THREE.Group(); P(f.head, helm, 0, 0, 0, [0, 7, 0]);
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.3, .5, 2.3), steel); top.position.y = 2.2; helm.add(top);
  for (const sx of [-1, 1]) { const s = new THREE.Mesh(new THREE.BoxGeometry(.3, 2.2, 2.3), steel); s.position.set(sx * 1.13, 1.1, 0); helm.add(s); }
  const crest = new THREE.Mesh(new THREE.BoxGeometry(.3, .6, 1.8), red); crest.position.set(0, 2.7, 0); helm.add(crest);
  const glowMat = glow('#9fe8ff', 1.2); const jet = new THREE.Mesh(new THREE.BoxGeometry(2, 2.2, .7), steel); P(f.body, jet, 0, HIP + 1.4, -1.2, [0, 0, -6]);
  for (const sx of [-1, 1]) { const n = new THREE.Mesh(new THREE.CylinderGeometry(.3, .4, .5, 10), glowMat); n.position.set(sx * .55, -1.2, 0); jet.add(n); }
  return {
    place(u) { parts.forEach((p, i) => { const k = Math.min(1, Math.max(0, u * 1.6 - i * .06)); const e = 1 - (1 - k) * (1 - k); p.m.visible = k > 0; p.m.position.copy(p.home).addScaledVector(p.dir, 1 - e); p.m.rotation.z = (1 - e) * (i % 2 ? 1.5 : -1.5); }); },
  };
}

// the Dream World: a big soap-bubble of purple sky with a cloud island, stars and a moon
function skyTex() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 512; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#2a1450'); g.addColorStop(.45, '#7a3fb0'); g.addColorStop(.75, '#e58cc8'); g.addColorStop(1, '#ffd3a8');
  x.fillStyle = g; x.fillRect(0, 0, 64, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function makeDream(R = 22) {
  const g = new THREE.Group();
  const inner = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), new THREE.MeshBasicMaterial({ map: skyTex(), side: THREE.BackSide })); g.add(inner);
  const shell = new THREE.Mesh(new THREE.SphereGeometry(R + .05, 48, 32), new THREE.MeshPhysicalMaterial({ color: '#e6d4ff', transparent: true, opacity: .28, roughness: .05, iridescence: 1, iridescenceIOR: 1.4, side: THREE.FrontSide, depthWrite: false })); g.add(shell);
  const cloud = new THREE.MeshStandardMaterial({ color: '#fff4fb', roughness: 1, emissive: '#ffd8f0', emissiveIntensity: .25 });
  const isle = new THREE.Group(); isle.position.y = -7; g.add(isle);
  for (let i = 0; i < 18; i++) { const a = i * 2.4, r = (i % 6) * 1.6; const m = new THREE.Mesh(new THREE.SphereGeometry(3 + (i % 3), 20, 14), cloud); m.position.set(Math.cos(a) * r, -1.4 - (i % 2), Math.sin(a) * r); m.scale.y = .45; m.receiveShadow = true; isle.add(m); }
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 7, 1.2, 32), cloud); floor.position.y = -.6; floor.receiveShadow = true; isle.add(floor);
  for (const [x, z, s] of [[-12, -6, 1.2], [11, -9, 1], [14, 3, .8], [-14, 6, .7]]) { const c2 = new THREE.Group(); c2.position.set(x, 2 + s * 3, z); for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1.6 * s, 16, 12), cloud); m.position.set((k - 1) * 1.6 * s, 0, 0); m.scale.y = .6; c2.add(m); } g.add(c2); }
  const starMat = glow('#fff6c0', 2.5), stars = [];
  for (let i = 0; i < 40; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.18 + (i % 3) * .08), starMat); const th = i * 2.39, ph = .25 + (i * .37 % 1) * 1.1; s.position.set(Math.cos(th) * Math.sin(ph) * (R - 2), Math.cos(ph) * (R - 2), Math.sin(th) * Math.sin(ph) * (R - 2)); g.add(s); stars.push(s); }
  const moon = new THREE.Mesh(new THREE.SphereGeometry(2.2, 24, 16), glow('#fff2c0', 1.6)); moon.position.set(-9, 13, -12); g.add(moon);
  const bite = new THREE.Mesh(new THREE.SphereGeometry(2.0, 24, 16), new THREE.MeshBasicMaterial({ color: '#4a2580' })); bite.position.set(-8.1, 13.6, -11.2); g.add(bite);
  const light = new THREE.PointLight('#ffc8f0', 260, 60, 1.6); light.position.set(0, 10, 8); g.add(light);
  const ripple = new THREE.Mesh(new THREE.SphereGeometry(R + .2, 48, 32), new THREE.MeshBasicMaterial({ color: '#ff3a5a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); g.add(ripple);
  return { root: g, shell, inner, stars, isle, ripple, light };
}

export function makeChair() {   // a bright green kid's chair standing on the floor next to the bed
  const g = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ color: '#3fbf3a', roughness: .35, clearcoat: .6 });
  const B = (w, h, d, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; g.add(b); };
  for (const [x, z] of [[-26, -26], [26, -26], [-26, 26], [26, 26]]) B(5, 78, 5, x, 39, z);
  B(64, 6, 64, 0, 80, 0); B(64, 60, 5, 0, 112, -30); B(64, 8, 6, 0, 140, -30);
  return g;
}
export function makeRug() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 700; const x = c.getContext('2d');
  x.fillStyle = '#2f5fb8'; x.beginPath(); x.roundRect(0, 0, 1024, 700, 120); x.fill();
  x.strokeStyle = '#8fb3ff'; x.lineWidth = 16; x.beginPath(); x.roundRect(30, 30, 964, 640, 100); x.stroke();
  const star = (cx, cy, r) => { x.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, rr = k % 2 ? r * .45 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fill(); };
  x.fillStyle = '#ffe14a'; for (const [cx, cy, r] of [[200, 200, 60], [520, 140, 40], [820, 220, 70], [320, 470, 50], [640, 380, 80], [880, 520, 45], [140, 560, 35], [480, 600, 30]]) star(cx, cy, r);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(220, 150), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.receiveShadow = true;
  return rug;
}
export function makeZ() {   // a floating "z" for the sleeper
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.font = '700 110px Fredoka'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 12; x.strokeStyle = '#2a1450'; x.strokeText('z', 64, 64); x.fillStyle = '#ffffff'; x.fillText('z', 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, alphaTest: .05 }));
}
export function makeConsole() {   // Iron Man's high-tech device: a glowing holo screen and rings
  const g = new THREE.Group();
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.2), new THREE.MeshBasicMaterial({ color: '#5fe0ff', transparent: true, opacity: .55, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); scr.position.set(0, 3.0, 2.6); scr.rotation.x = -.35; g.add(scr);
  const lines = []; for (let k = 0; k < 4; k++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(2.6 - k * .4, .14), new THREE.MeshBasicMaterial({ color: '#e8fbff', transparent: true, opacity: .8, depthWrite: false })); l.position.set(-.3 + k * .1, .7 - k * .4, .01); scr.add(l); lines.push(l); }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.4, .07, 8, 40), new THREE.MeshBasicMaterial({ color: '#5fe0ff', transparent: true, opacity: .8, depthWrite: false })); ring.rotation.x = Math.PI / 2; ring.position.set(0, 2.0, 2.6); g.add(ring);
  return { root: g, scr, ring, lines };
}
