// Season 11 toys: the Hulkbuster (a giant red-and-gold brick armor that can melt and break apart),
// Iron Man's robot minions, One Punch Man (a generic bald hero in yellow), Steve's shield,
// a thick energy beam, a web cocoon and simple confetti that can fall anywhere.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { makeFig, glow } from './figs.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const PM = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .4, metalness: .35, clearcoat: .4 });

// One Punch Man: bald head, yellow suit, white cape, red gloves and boots (a generic brick hero)
export const OPM = { skin: '#f0c8a0', hands: '#e4231b', shirt: '#f2cd37', shirt2: '#f2cd37', sleeves: '#f2cd37', pants: '#f2cd37', shoes: '#e4231b', belt: '#1b1b22', cape: '#f4f4f1', eyes: 'dots', eyeCol: '#1b1b22' };
export function makeOPM() {
  const f = makeFig(OPM);
  const zip = new THREE.Mesh(new THREE.BoxGeometry(.18, 2.0, .06), plastic('#1b1b22')); zip.position.set(0, 3.9, .53); f.body.add(zip);
  return f;
}
// a robot minion: grey head with a red glowing visor, red body
export const MINION = { skin: '#8f9497', hands: '#55595c', shirt: '#b3121b', shirt2: '#8a0f15', sleeves: '#55595c', arms: '#55595c', pants: '#3a3e43', shoes: '#26292c', eyes: 'none', belt: '#d9a31a', scale: .85 };
export function makeMinion() {
  const f = makeFig(MINION);
  const v = new THREE.Mesh(new THREE.BoxGeometry(1.7, .45, .1), glow('#ff2a2a', 2.6)); v.position.set(0, 1.1, 1.03); f.head.add(v);
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1.0, 6), plastic('#55595c')); ant.position.set(.6, 2.5, 0); f.head.add(ant);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(.18, 10, 8), glow('#ff2a2a', 2)); tip.position.set(.6, 3.05, 0); f.head.add(tip);
  return f;
}
// Steve's round brick shield
export function makeShield() {
  const g = new THREE.Group();
  const d = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, .3, 28), plastic('#8a5a33')); d.rotation.x = Math.PI / 2; g.add(d);
  const r = new THREE.Mesh(new THREE.TorusGeometry(1.5, .14, 8, 28), plastic('#a0a5a9')); g.add(r);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, .4, 16), plastic('#a0a5a9')); b.rotation.x = Math.PI / 2; b.position.z = .1; g.add(b);
  return sh(g);
}
// the Hulkbuster: a giant brick armor, about 15 tall, facing +z
export function makeHulk() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const R = PM('#b3121b'), G = PM('#d9a31a'), D = PM('#3a3e43');
  const parts = [];
  const B = (w, h, d, mat, par, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); par.add(m); parts.push(m); return m; };
  const legs = [-1, 1].map(sx => {
    const hip = new THREE.Group(); hip.position.set(sx * 2.0, 6.6, 0); body.add(hip);
    B(2.6, 3.2, 2.8, R, hip, 0, -1.6, 0); B(2.9, 3.0, 3.1, G, hip, 0, -4.4, 0); B(3.2, 1.0, 4.0, D, hip, 0, -6.1, .4);
    return hip;
  });
  B(6.0, 1.0, 4.4, D, body, 0, 7.0, 0);
  const torso = B(7.6, 5.4, 5.0, R, body, 0, 10.2, 0);
  B(5.0, 3.0, .3, G, body, 0, 10.6, 2.6);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(.85, .85, .2, 24), glow('#bff4ff', 3)); core.rotation.x = Math.PI / 2; core.position.set(0, 10.6, 2.85); body.add(core); parts.push(core);
  const head = new THREE.Group(); head.position.set(0, 13.0, .3); body.add(head);
  B(2.6, 2.2, 2.6, R, head, 0, 1.1, 0); B(2.0, 1.4, .2, G, head, 0, 1.0, 1.35);
  const eye = B(1.7, .26, .1, glow('#c8f6ff', 2.6), head, 0, 1.3, 1.48);
  const meltMat = [PM('#b3121b'), PM('#d9a31a')];
  meltMat.forEach(m => { m.emissive = new THREE.Color('#ff5a10'); m.emissiveIntensity = 0; });
  const arms = [-1, 1].map(sx => {
    const g = new THREE.Group(); g.position.set(sx * 4.9, 12.0, 0); body.add(g);
    const r = sx > 0 ? meltMat[0] : R, gg = sx > 0 ? meltMat[1] : G;
    B(2.8, 2.4, 3.2, gg, g, 0, 0, 0); B(2.2, 3.2, 2.4, r, g, 0, -2.6, 0); B(2.7, 3.0, 2.9, gg, g, 0, -5.4, 0); B(2.7, 2.0, 2.7, r, g, 0, -7.6, 0);
    return g;
  });
  sh(root);
  const base = parts.map((m, i) => ({ m, p: m.position.clone(), r: m.rotation.clone(), d: new THREE.Vector3(Math.sin(i * 12.9) , .6 + Math.abs(Math.sin(i * 7.3)) * .9, Math.cos(i * 4.1)).normalize() }));
  function pose(p) {
    root.position.set(p.x, p.y ?? 0, p.z); root.rotation.y = p.ry ?? 0; root.visible = p.vis !== false;
    const w = p.walk ?? 0; legs[0].rotation.x = Math.sin(w) * .3; legs[1].rotation.x = -Math.sin(w) * .3;
    body.rotation.x = p.lean ?? 0; body.rotation.z = p.roll ?? 0; body.position.y = p.bob ?? 0;
    arms[0].rotation.set(p.armL ?? 0, 0, 0); arms[1].rotation.set(p.armR ?? 0, 0, 0);
    const melt = p.melt ?? 0;
    arms[1].scale.set(1 - melt * .25, 1 + melt * .55, 1 - melt * .25); arms[1].rotation.z = -melt * .35; arms[1].rotation.x += melt * .2;
    meltMat.forEach(m => m.emissiveIntensity = melt * 1.6);
    eye.visible = p.eyeOn !== false;
    const br = p.breakU ?? 0;
    base.forEach(({ m, p: bp, r, d }) => { m.position.copy(bp); m.rotation.copy(r); if (br > 0) { m.position.addScaledVector(d, br * 16); m.position.y -= br * br * 14; m.rotation.x += br * 5 * d.z; m.rotation.z += br * 5 * d.x; } });
    root.scale.setScalar(p.scale ?? 1);
  }
  return { root, body, arms, head, core, pose, meltMat };
}
// a thick glowing beam between two points (on = 0..1 thickness)
export function makeBigBeam(color = '#ffb52a', r = 1) {
  const g = new THREE.Group();
  const outer = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 20, 1, true), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(r * .45, r * .45, 1, 16), glow('#fff6d0', 3));
  outer.rotation.x = inner.rotation.x = Math.PI / 2; g.add(outer, inner); g.visible = false;
  g.update = (a, b, on, t = 0) => {
    g.visible = on > 0.001; if (!g.visible) return;
    g.position.copy(a).lerp(b, .5); g.lookAt(b);
    const L = a.distanceTo(b), s = on * (1 + .12 * Math.sin(t * 30));
    outer.scale.set(s, L, s); inner.scale.set(on, L, on);
  };
  return g;
}
// a white web cocoon
export function makeCocoon() {
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(1.9, 4.2, 4, 10), new THREE.MeshBasicMaterial({ color: '#f4f4f1', wireframe: true, transparent: true, opacity: .85 }));
  m.visible = false; return m;
}
// an energy ring that loops around the armor
export function makeLoop() {
  const g = new THREE.Group();
  for (let k = 0; k < 3; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(5 + k * .6, .25, 8, 48), glow(['#7ff0ff', '#ffe14a', '#ff7a2a'][k], 2.6)); t.rotation.x = Math.PI / 2 + k * .5; t.rotation.y = k * .8; g.add(t); }
  g.visible = false; return g;
}
// confetti that falls around a centre point
export function makeConfettiAt(scene, n = 90) {
  const PAL = [COL.red, COL.yellow, COL.blue, '#2fbf4a', COL.orange, '#ff4f8b', COL.white];
  const ps = [...Array(n)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.6, .08, .4), plastic(PAL[i % PAL.length])); m.visible = false; scene.add(m); return m; });
  const h = i => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
  return {
    update(t, t0, on, C) {
      ps.forEach((m, i) => {
        m.visible = on && t > t0 + h(i) * 1.5; if (!m.visible) return;
        const per = 3 + h(i * 2.2) * 2, ph = ((t - t0 - h(i) * 1.5) / per) % 1;
        m.position.set(C.x - 24 + h(i * 5.1) * 48 + Math.sin(t * 2 + i) * 1.2, C.y + 30 - ph * 30, C.z - 10 + h(i * 7.7) * 24);
        m.rotation.set(t * 4 + i, t * 3 + i * 2, t * 5);
      });
    }
  };
}
