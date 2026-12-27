// Season 4 props: Mr. Toast, the rival fortress, the soul shovel, the seal cube, the ground crack
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, mesh, roundGeo, plastic } from './bricks.js';
import { makeFig, glow, HIP, SHOULDER } from './figs.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, c, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || plastic(c)); m.castShadow = m.receiveShadow = true; return m; };

// Mr. Toast: a slice of toast on brick legs
export function makeToast() {
  const f = makeFig({ skin: '#e8b86a', hands: '#e8b86a', shirt: '#e8b86a', sleeves: '#e8b86a', arms: '#e8b86a', pants: '#6b4426', shoes: '#3a2a20', eyes: 'dots' });
  f.head.visible = false;
  const g = new THREE.Group(); g.position.y = HIP + 2.5; f.body.add(g);
  const crust = box(3.4, 4.2, 1.0, '#8a5a2b'); g.add(crust);
  const bread = box(3.0, 3.8, 1.06, '#f0cf8a'); bread.position.z = .02; g.add(bread);
  for (const sx of [-1, 1]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 1.0, 24), plastic('#8a5a2b')); c.rotation.x = Math.PI / 2; c.position.set(sx * .8, 2.1, 0); c.castShadow = true; g.add(c); const b = new THREE.Mesh(new THREE.CylinderGeometry(.82, .82, 1.06, 24), plastic('#f0cf8a')); b.rotation.x = Math.PI / 2; b.position.set(sx * .8, 2.05, .02); g.add(b); }
  const eyes = [-1, 1].map(sx => { const e = box(.34, .5, .08, '#1b2a34'); e.position.set(sx * .62, .9, .58); g.add(e); return e; });
  const smile = box(1.1, .16, .08, '#7a3d2a'); smile.position.set(0, .1, .58); g.add(smile);
  for (const [x, y] of [[-1, -.9], [.9, -1.2], [.2, -.6]]) { const s = box(.3, .3, .07, '#d9a24e'); s.position.set(x, y, .57); g.add(s); }
  f.toast = g; f.toastEyes = eyes;
  return f;
}

// the rival fortress: dark stone on its own baseplate, a gate with doors, towers, banners and a keep with a window
export function makeFortress() {
  const root = new THREE.Group();
  const bp = box(32, .3, 14, null, new THREE.MeshPhysicalMaterial({ color: '#3a3f45', roughness: .55, clearcoat: .1 })); bp.position.y = .15; root.add(bp);
  const T = .3, stone = (i) => (i % 3 ? '#3b3e44' : '#26282d');
  const F = -6, B = 6, S = 15, G = 3;
  for (let k = 0; k < 3; k++) {
    for (let x = -S + (k % 2); x < S; x += 2) { const w = Math.min(2, S - x); if (w <= 0) continue; const cx = x + w / 2; if (!(Math.abs(cx) < G + .5)) { const m = brick(w, 1, stone(x + k)); m.position.set(cx, T + k * BRICK, F); root.add(m); } const m2 = brick(w, 1, stone(x + k + 1)); m2.position.set(cx, T + k * BRICK, B); root.add(m2); }
    for (const sx of [-1, 1]) for (let z = F + 1 + (k % 2); z < B; z += 2) { const d = Math.min(2, B - z); if (d <= 0) continue; const m = brick(1, d, stone(z + k)); m.position.set(sx * (S - .5), T + k * BRICK, z + d / 2 - .5); root.add(m); }
  }
  for (let x = -S + .5; x <= S; x += 2) if (Math.abs(x) > G + 1) { const m = brick(1, 1, '#4a4f55'); m.position.set(x, T + 3 * BRICK, F); root.add(m); }
  for (const [x, z] of [[-G - 1.5, F], [G + 1.5, F], [-S + 1, F], [S - 1, F], [-S + 1, B], [S - 1, B]]) {
    for (let k = 0; k < 6; k++) { const m = brick(3, 3, k % 2 ? '#3b3e44' : '#2f3237'); m.position.set(x, T + k * BRICK, z); root.add(m); }
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const m = brick(1, 1, '#4a4f55'); m.position.set(x + dx, T + 6 * BRICK, z + dz); root.add(m); }
  }
  for (const x of [-G - 1.5, G + 1.5]) { const f = box(.7, .7, .7, null, glow('#ff4a2a', 1.6)); f.position.set(x, T + 6 * BRICK + 1.2, F - 1); root.add(f); }
  // gate doors (hinged at the gate posts)
  const doors = [-1, 1].map(sx => { const h = new THREE.Group(); h.position.set(sx * G, T, F); root.add(h); const d = brick(3, 1, '#5a3a22', { h: BRICK * 3, tile: true }); d.scale.z = .5; d.position.set(-sx * 1.5, 0, 0); h.add(d); return h; });
  // banners
  for (const x of [-9, 9]) { const b = box(2, 3.2, .15, '#8a1c1c'); b.position.set(x, T + 1.9, F - .62); root.add(b); const e = box(.8, .8, .16, '#f2cd37'); e.position.set(x, T + 2.4, F - .64); root.add(e); }
  // the keep, with a window on the front
  const keep = new THREE.Group(); keep.position.set(0, T, 1.5); root.add(keep);
  for (let k = 0; k < 7; k++) {
    for (let x = -4; x < 4; x += 2) { if (k >= 3 && k <= 4 && x === -1 + (-1)) continue; const m = brick(2, 1, stone(x + k)); m.position.set(x + 1, k * BRICK, -3); keep.add(m); const m2 = brick(2, 1, stone(x + k + 2)); m2.position.set(x + 1, k * BRICK, 3); keep.add(m2); }
    for (const sx of [-1, 1]) for (let z = -2; z < 3; z += 2) { const m = brick(1, 2, stone(z + k)); m.position.set(sx * 3.5, k * BRICK, z + .5); keep.add(m); }
  }
  const roof = plate(8, 7, '#26282d'); roof.position.y = 7 * BRICK; keep.add(roof);
  for (const [x, z] of [[-3.5, -3], [3.5, -3], [-3.5, 3], [3.5, 3], [0, -3]]) { const m = brick(1, 1, '#4a4f55'); m.position.set(x, 7 * BRICK + PLATE, z); keep.add(m); }
  const flag = box(3, 2, .12, '#8a1c1c'); flag.position.set(1.6, 7 * BRICK + 7, 0); keep.add(flag);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, 7, 8), plastic(COL.lgray)); pole.position.set(0, 7 * BRICK + 3.5, 0); keep.add(pole);
  const sill = box(2.4, .25, .4, '#4a4f55'); sill.position.set(-1, 3 * BRICK - .12, -3.6); keep.add(sill);
  const dark = box(6, 3.4, .2, '#0c0d10'); dark.position.set(0, 3 * BRICK + 1.2, .4); keep.add(dark);
  sh(root);
  return { root, doors, keep, window: new THREE.Vector3(-1, T + 3 * BRICK + 1.2, 1.5 - 3) };
}

const SOUL = '#3ad8ff';
// the soul shovel: a giant glowing spade
export function makeShovel() {
  const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: '#9ff0ff', emissive: SOUL, emissiveIntensity: 1.6, transparent: true, opacity: .9, roughness: .2 });
  const blade = new THREE.Mesh(new THREE.BoxGeometry(34, .8, 18), mat); g.add(blade);
  for (const sx of [-1, 1]) { const lip = new THREE.Mesh(new THREE.BoxGeometry(.8, 3, 18), mat); lip.position.set(sx * 17, 1.4, 0); g.add(lip); }
  const back = new THREE.Mesh(new THREE.BoxGeometry(34, 4, .8), mat); back.position.set(0, 1.8, -9); g.add(back);
  const neck = new THREE.Mesh(new THREE.BoxGeometry(6, 1.2, 6), mat); neck.position.set(0, 2, -11.5); g.add(neck);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, 38, 16), mat); handle.rotation.x = -Math.PI / 2 + .55; handle.position.set(0, 2 + 19 * Math.sin(.55), -11.5 - 19 * Math.cos(.55)); g.add(handle);
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 8, 12), mat); grip.rotation.z = Math.PI / 2; grip.position.set(0, 2 + 38 * Math.sin(.55), -11.5 - 38 * Math.cos(.55)); g.add(grip);
  g.userData.mat = mat; return g;
}
export function makeSeal() {
  const m = new THREE.Mesh(new THREE.BoxGeometry(36, 24, 18), new THREE.MeshBasicMaterial({ color: SOUL, transparent: true, opacity: .25, depthWrite: false, blending: THREE.AdditiveBlending }));
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: '#c9f7ff', transparent: true, opacity: .9 })); m.add(e); m.userData.edges = e;
  return m;
}
export function makeCrack(scene, A, B, n = 26) {
  const mat = glow(SOUL, 3);
  const segs = [...Array(n)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.6, .25, .5), mat); m.visible = false; scene.add(m); return m; });
  return {
    update(t, t0, t1, off) {
      segs.forEach((m, i) => {
        const u = i / (n - 1), on = t >= t0 + (t1 - t0) * u && t < off;
        m.visible = on; if (!on) return;
        const p = A.clone().lerp(B, u); p.x += Math.sin(i * 2.7) * .9; p.y = .35;
        m.position.copy(p); m.rotation.y = Math.atan2(B.x - A.x, B.z - A.z) + Math.PI / 2 + Math.sin(i * 1.9) * .6;
      });
    }
  };
}
export const SOUL_COL = SOUL;

// Mr. Toast: a gray plush dragon (soft fabric, big googly eyes, striped horns, bat wings, polka dots)
const fuzz = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .95, sheen: 1, sheenRoughness: .5, sheenColor: new THREE.Color('#ffffff'), envMapIntensity: .6, ...o });
function hornTex() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#e8cfa0'; x.fillRect(0, 0, 64, 256); x.fillStyle = '#a88358'; for (let k = 0; k < 7; k++) x.fillRect(0, 20 + k * 32, 64, 8);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function makeDragon() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const gray = fuzz('#8d9196'), belly = fuzz('#c9ccd0'), dark = fuzz('#4a4e54'), spot = fuzz('#55595f'), white = fuzz('#f7f5f0'), blue = fuzz('#2f7fd8', { roughness: .6 }), black = fuzz('#141414', { roughness: .4 });
  const ball = (par, r, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; par.add(m); return m; };
  ball(body, 1.75, gray, 0, 3.0, 0, 1, 1.3, .95);                       // body
  ball(body, 1.35, belly, 0, 2.9, .62, .95, 1.15, .6);                  // lighter belly
  for (const [x, y, z] of [[-1.2, 3.8, .9], [1.3, 2.6, .8], [-.9, 2.0, 1.2], [1.0, 4.0, .6], [-1.6, 2.8, -.3], [1.5, 3.4, -.6], [0, 4.2, -1.4], [-.6, 1.8, -1.3]]) ball(body, .2, spot, x, y, z, 1, 1, .4).lookAt(new THREE.Vector3(x * 3, 3, z * 3));
  // legs (sitting-plush feet that can step)
  const legs = [-.85, .85].map(x => { const g = new THREE.Group(); g.position.set(x, 1.4, .1); body.add(g); ball(g, .75, gray, 0, -.6, 0, 1, 1.1, 1); ball(g, .62, dark, 0, -1.15, .45, 1, .55, 1.3); return g; });
  // little arms
  const arms = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(sx * 1.55, 3.9, .3); body.add(g); ball(g, .45, gray, 0, -.6, 0, 1, 1.6, 1); ball(g, .38, dark, 0, -1.25, .05); return { g, hand: g }; });
  // tail
  const tail = new THREE.Group(); tail.position.set(0, 1.6, -1.4); body.add(tail);
  ball(tail, .55, gray, 0, -.2, -.6, 1, .8, 1.6); ball(tail, .4, gray, 0, -.45, -1.7, 1, .7, 1.4); ball(tail, .3, dark, 0, -.55, -2.6, 1, .6, 1.3);
  // wings
  const wsh = new THREE.Shape(); wsh.moveTo(0, 0); wsh.lineTo(3.2, 1.6); wsh.lineTo(3.0, -.4); wsh.lineTo(2.3, -.2); wsh.lineTo(2.0, -1.4); wsh.lineTo(1.3, -1.0); wsh.lineTo(.9, -2.0); wsh.lineTo(0, -.6); wsh.closePath();
  const wgeo = new THREE.ExtrudeGeometry(wsh, { depth: .12, bevelEnabled: true, bevelThickness: .06, bevelSize: .06, bevelSegments: 2 });
  const wings = [-1, 1].map(sx => { const p = new THREE.Group(); p.position.set(sx * .7, 4.4, -1.2); body.add(p); const w = new THREE.Mesh(wgeo, fuzz('#6b7076')); w.scale.set(sx, 1, 1); w.castShadow = true; p.add(w);
    for (const [a, l] of [[.45, 3.3], [-.2, 2.8], [-.75, 2.1]]) { const v = new THREE.Mesh(new THREE.BoxGeometry(l, .09, .2), fuzz('#b8bcc2')); v.position.set(sx * l / 2 * Math.cos(a), l / 2 * Math.sin(a), .1); v.rotation.z = sx * a; p.add(v); }
    return p; });
  // head
  const head = new THREE.Group(); head.position.set(0, 5.0, .2); body.add(head);
  ball(head, 1.45, gray, 0, 1.2, -.1, 1, 1.05, 1);
  ball(head, 1.05, gray, 0, .75, 1.25, .95, .72, 1.2);                   // snout
  ball(head, .8, belly, 0, .35, 1.55, .95, .5, 1.0);                     // lighter chin
  for (const sx of [-1, 1]) ball(head, .12, black, sx * .38, .95, 2.45, 1, 1.6, .5);    // nostrils
  const eyes = [];
  for (const sx of [-1, 1]) { const e = ball(head, .62, white, sx * .72, 1.75, .85, 1, 1.2, .7); ball(head, .3, blue, sx * .8, 1.65, 1.25, 1, 1.1, .4); eyes.push(ball(head, .15, black, sx * .82, 1.65, 1.38, 1, 1.1, .4)); eyes.push(e); }
  const hmat = new THREE.MeshPhysicalMaterial({ map: hornTex(), roughness: .95, sheen: 1, sheenRoughness: .5 });
  for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(.14, .34, 1.9, 16), hmat); h.position.set(sx * .55, 2.85, -.55); h.rotation.set(-.55, 0, -sx * .25); h.castShadow = true; head.add(h); const tip = ball(head, .14, hmat, sx * .78, 3.65, -1.1); void tip; }
  for (const sx of [-1, 1]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(.35, .9, 3), dark); ear.position.set(sx * 1.35, 1.6, -.3); ear.rotation.z = -sx * 1.1; head.add(ear); }
  const S = 1;
  function pose(p) {
    root.position.set(p.x, p.y ?? 0, p.z); root.rotation.y = p.ry ?? 0;
    body.position.y = p.bob ?? 0; body.rotation.x = p.lean ?? 0; body.rotation.z = p.roll ?? 0;
    legs[0].rotation.x = p.legs?.[0] ?? 0; legs[1].rotation.x = p.legs?.[1] ?? 0;
    const aL = p.armL ?? [0, 0], aR = p.armR ?? [0, 0];
    arms[0].g.rotation.set(aL[0], 0, -aL[1]); arms[1].g.rotation.set(aR[0], 0, aR[1]);
    head.rotation.set(p.nod ?? 0, p.look ?? 0, p.tilt ?? 0);
    const f = p.flap ?? 0; wings[0].rotation.set(0, -.5 - f * .7, .15); wings[1].rotation.set(0, .5 + f * .7, -.15);
    tail.rotation.y = Math.sin((p.x + p.z) * 2) * .15;
    eyes.forEach((e, i) => { if (i % 2 === 0) e.scale.y = p.blink ? .3 : 1.1; });
    root.visible = p.vis !== false; root.scale.setScalar((p.scale ?? 1) * S);
  }
  return { root, body, arms, head, legs, pose };
}
