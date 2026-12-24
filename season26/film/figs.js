// Brick-built characters: block-headed figures, four-legged animals, and Mr. Momo (a real plush cow on the desk)
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, mesh, roundGeo, brickGeo, plastic } from './bricks.js';

export const HIP = PLATE + 2 * BRICK;            // 2.8
export const SHOULDER = HIP + 2 * BRICK;         // 5.2
const ARM_L = 2 * BRICK + .4;
const shadowAll = o => o.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; });
const flat = (w, h, d, color, o = {}) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), o.mat || plastic(color)); m.castShadow = true; return m; };
export const glow = (color, I = 1.5) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: I, roughness: .3 });

// spec: skin, hands, shirt, sleeves, pants, shoes, hair, eyes ('dots'|'spider'|'glasses'|'goggles'|'zombie'|'weird'), crown, cape, beard, hat
export function makeFig(s) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const legs = [-.5, .5].map(x => {
    const g = new THREE.Group(); g.position.set(x, HIP, 0); body.add(g);
    for (let i = 0; i < 2; i++) { const b = brick(1, 1, s.pants); b.position.y = -HIP + PLATE + i * BRICK; g.add(b); }
    const f = plate(1, 1, s.shoes || COL.black); f.position.set(0, -HIP, .05); g.add(f);
    return g;
  });
  const torso = brick(2, 1, s.shirt); torso.position.y = HIP; body.add(torso);
  const torso2 = brick(2, 1, s.shirt2 || s.shirt); torso2.position.y = HIP + BRICK; body.add(torso2);
  if (s.belt) { const b = flat(2.02, .3, 1.02, s.belt); b.position.y = HIP + .2; body.add(b); }
  if (s.chest) { const c = flat(.8, .8, .06, s.chest); c.position.set(0, HIP + BRICK * 1.4, .52); body.add(c); }
  if (s.cape) { const c = flat(2, 4.2, .15, s.cape); c.position.set(0, HIP + 1.2, -.62); c.rotation.x = .08; body.add(c); }
  const arms = [-1.5, 1.5].map((x, i) => {
    const g = new THREE.Group(); g.position.set(x, SHOULDER - .5, 0); body.add(g);
    const len = s.longArm && i === 1 ? 3 : 2;
    for (let k = 0; k < len; k++) { const b = brick(1, 1, k === 0 ? (s.sleeves || s.shirt) : (s.arms || s.sleeves || s.shirt), { tile: true }); b.position.y = -k * BRICK - BRICK + .5; g.add(b); }
    const hand = new THREE.Group(); hand.position.y = -len * BRICK + .3; g.add(hand);
    const hb = mesh(roundGeo(.5, PLATE), s.hands || s.skin); hb.position.y = -.2; hand.add(hb);
    return { g, hand };
  });
  const head = new THREE.Group(); head.position.set(0, SHOULDER, 0); body.add(head);
  const hs = s.headSize || 2;
  const hd = mesh(brickGeo(hs, hs, hs), s.skin); hd.position.y = 0; head.add(hd);
  const F = hs / 2 + .01, eyeY = hs * .52;
  const tile = (w, h, c, x, y, mat) => { const m = flat(w, h, .06, c, { mat }); m.position.set(x, y, F); head.add(m); return m; };
  const eyes = [];
  if (s.eyes === 'spider') {
    for (const sx of [-1, 1]) { const e = tile(.62, .44, '#f4f4f1', sx * .48, eyeY + .1); e.rotation.z = sx * .45; eyes.push(e); const r = flat(.74, .56, .04, COL.black); r.position.set(sx * .48, eyeY + .1, F - .02); r.rotation.z = sx * .45; head.add(r); }
    for (let k = 0; k < 3; k++) { const l = flat(2.03, .04, 2.03, COL.black); l.position.y = .55 + k * .5; head.add(l); }
  } else if (s.eyes === 'glasses') { eyes.push(tile(1.6, .32, COL.black, 0, eyeY + .05)); tile(.5, .12, '#5a3a22', 0, eyeY - .55); }
  else if (s.eyes === 'goggles') { for (const sx of [-1, 1]) eyes.push(tile(.5, .5, null, sx * .45, eyeY, glow('#7cf3ff', .9))); tile(2.02, .14, COL.black, 0, eyeY); }
  else if (s.eyes === 'zombie') { for (const sx of [-1, 1]) eyes.push(tile(.36, .24, COL.black, sx * .45, eyeY)); tile(.7, .14, '#2a3d1a', 0, eyeY - .6); }
  else if (s.eyes === 'weird') { eyes.push(tile(.7, .7, '#f4f4f1', -.25, eyeY + .1)); tile(.32, .32, COL.black, -.18, eyeY + .1).position.z = F + .04; eyes.push(tile(.24, .24, COL.black, .55, eyeY - .1)); tile(.9, .12, '#a8325a', .1, eyeY - .6); }
  else { for (const sx of [-1, 1]) { eyes.push(tile(.26, .38, s.eyeCol || '#1b2a34', sx * .45, eyeY)); } tile(.6, .12, '#7a3d2a', 0, eyeY - .6); }
  if (s.hair) {
    const top = plate(hs, hs, s.hair, { tile: true }); top.position.y = hs; head.add(top);
    const back = flat(hs + .02, hs * .7, .3, s.hair); back.position.set(0, hs * .62, -hs / 2 - .1); head.add(back);
    const fr = flat(hs + .02, .3, .2, s.hair); fr.position.set(0, hs - .1, F); head.add(fr);
  }
  if (s.beanie) { const b = mesh(brickGeo(hs + .1, hs + .1, PLATE * 2), s.beanie); b.position.y = hs - .2; head.add(b); }
  if (s.crown) {
    const band = plate(hs, hs, COL.yellow, { tile: true }); band.position.y = hs; head.add(band);
    for (const [x, z] of [[-.75, -.75], [.75, -.75], [-.75, .75], [.75, .75], [0, .75]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(.28, .9, 4), plastic(COL.yellow)); c.position.set(x, hs + .85, z); c.castShadow = true; head.add(c); }
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.22), glow('#ff2a4a', .8)); gem.position.set(0, hs + .25, F + .05); head.add(gem);
  }
  if (s.beard) { const b = flat(hs + .02, .8, .25, s.beard); b.position.set(0, .45, F + .08); head.add(b); }
  if (s.tophat) {
    let y = hs; for (const [c, h] of s.tophat) { const b = mesh(roundGeo(.75, h), c); b.position.y = y; head.add(b); y += h; }
    const brim = plate(3, 3, s.tophat[0][0]); brim.position.y = hs; head.add(brim);
  }
  if (s.weirdTilt) head.rotation.z = s.weirdTilt;
  shadowAll(root);
  const S = s.scale || 1; root.scale.setScalar(S);

  function pose(p) {
    root.position.set(p.x, p.y ?? 0, p.z); root.rotation.y = p.ry ?? 0;
    const sit = p.sit ?? 0;
    body.position.y = (p.bob ?? 0) - sit * (HIP - .55);
    body.rotation.x = p.lean ?? 0; body.rotation.z = p.roll ?? 0;
    legs[0].rotation.x = (p.legs?.[0] ?? 0) - sit * 1.45; legs[1].rotation.x = (p.legs?.[1] ?? 0) - sit * 1.45;
    const aL = p.armL ?? [0, 0], aR = p.armR ?? [0, 0];
    arms[0].g.rotation.set(aL[0], 0, -aL[1]); arms[1].g.rotation.set(aR[0], 0, aR[1]);
    head.rotation.set(p.nod ?? 0, p.look ?? 0, (p.tilt ?? 0) + (s.weirdTilt || 0));
    const bl = p.blink ? .15 : 1; eyes.forEach(e => e.scale.y = bl);
    root.visible = p.vis !== false;
    const sc = (p.scale ?? 1) * S; root.scale.setScalar(sc);
  }
  return { root, body, arms, head, legs, pose, spec: s };
}

export function walkPose(phi, amp = .55) {
  const s = Math.sin(phi);
  return { legs: [s * amp, -s * amp], armL: [-s * amp * .6, .06], armR: [s * amp * .6, .06], bob: Math.abs(Math.cos(phi)) * .18 };
}

// four-legged animal. s: len (along z), wid, legH (bricks), body, legs, head, mane, spots, horns, eyes, snout, tail, big
export function makeQuad(s) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const LH = s.legH * BRICK, L = s.len, Wd = s.wid, BH = s.bodyH || BRICK * 2;
  const legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sz]) => {
    const g = new THREE.Group(); g.position.set(sx * (Wd / 2 - .5), LH, sz * (L / 2 - .7)); body.add(g);
    const lw = s.legW || 1;
    for (let i = 0; i < s.legH; i++) { const b = brick(lw, lw, i === 0 && s.hoof ? s.hoof : s.legs, { tile: i < s.legH - 1 }); b.position.y = -LH + i * BRICK; g.add(b); }
    return g;
  });
  const trunk = mesh(brickGeo(Wd, L, BH), s.body); trunk.position.y = LH; body.add(trunk);
  if (s.spots) for (const [x, y, z, w, h, side] of s.spots) { const p = flat(side ? .06 : w, h, side ? w : .06, s.spotCol || COL.black); p.position.set(side ? side * (Wd / 2 + .02) : x, LH + y, side ? z : z); body.add(p); }
  if (s.back) { const b = plate(Wd, L - 1, s.back); b.position.y = LH + BH; body.add(b); }
  const neck = new THREE.Group(); neck.position.set(0, LH + BH * .8, L / 2 - .4); body.add(neck);
  const head = new THREE.Group(); neck.add(head);
  const hw = s.headW || 2, hl = s.headL || 3, hh = s.headH || BRICK * 1.6;
  if (s.neckLen) { const n = mesh(brickGeo(hw - .4, 1.4, s.neckLen), s.body); n.rotation.x = .55; n.position.set(0, -.2, 0); neck.add(n); head.position.set(0, s.neckLen * .8, .9); }
  else head.position.set(0, 0, .2);
  const hm = mesh(brickGeo(hw, hl, hh), s.head || s.body); hm.position.set(0, 0, hl / 2 - .4); head.add(hm);
  if (s.snout) { const sn = flat(hw - .4, hh * .5, .5, s.snout); sn.position.set(0, hh * .3, hl - .15); head.add(sn); for (const sx of [-1, 1]) { const n = flat(.22, .22, .05, COL.black); n.position.set(sx * .35, hh * .38, hl + .12); head.add(n); } }
  if (s.mouth) { const m = flat(hw - .3, .3, .5, s.mouth); m.position.set(0, .25, hl - .2); head.add(m); }
  const eyes = [];
  for (const sx of [-1, 1]) {
    const e = flat(.06, .34, .4, null, { mat: s.eyeGlow ? glow(s.eyeGlow, 2) : plastic(COL.black) }); e.position.set(sx * (hw / 2 + .02), hh * .65, hl * .55); head.add(e); eyes.push(e);
  }
  if (s.mane) { const m = flat(.6, .5, s.neckLen ? s.neckLen + 1.2 : 2, s.mane); m.rotation.x = .55; m.position.set(0, 1.4, -.2); neck.add(m); const f = flat(.6, .4, 1.2, s.mane); f.position.set(0, hh + .1, .4); head.add(f); }
  if (s.ears) for (const sx of [-1, 1]) { const e = flat(.5, .35, .25, s.ears); e.position.set(sx * (hw / 2 + .2), hh * .9, .3); head.add(e); }
  if (s.horns) for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.ConeGeometry(s.hornR || .22, s.hornL || .9, 10), plastic(s.horns)); h.position.set(sx * (hw / 2 - .2), hh + (s.hornL || .9) / 2 - .1, .2); h.rotation.z = -sx * .5; h.castShadow = true; head.add(h); }
  if (s.tail) { const t = flat(.4, 2, .4, s.tail); t.position.set(0, LH + BH - 1, -L / 2 - .3); t.rotation.x = -.35; body.add(t); }
  shadowAll(root);
  root.scale.setScalar(s.scale || 1);
  function pose(p) {
    root.position.set(p.x, p.y ?? 0, p.z); root.rotation.y = p.ry ?? 0; root.visible = p.vis !== false;
    const g = p.gait ?? 0, a = p.gaitAmp ?? (p.moving ? .5 : 0);
    legs[0].rotation.x = Math.sin(g) * a; legs[3].rotation.x = Math.sin(g) * a; legs[1].rotation.x = -Math.sin(g) * a; legs[2].rotation.x = -Math.sin(g) * a;
    body.rotation.x = -(p.rear ?? 0); body.position.y = (p.bob ?? 0) + (p.rear ?? 0) * L * .35;
    if (p.rear) { legs[0].rotation.x = legs[1].rotation.x = -p.rear * 1.2 + Math.sin(g * 2) * .3; }
    neck.rotation.x = p.headDown ?? 0; head.rotation.y = p.look ?? 0;
    body.rotation.z = p.roll ?? 0;
    root.scale.setScalar((s.scale || 1) * (p.scale ?? 1));
  }
  return { root, body, pose, legs, head, spec: s };
}

export const HORSE = { len: 5, wid: 2, legH: 3, body: '#8a5a33', legs: '#8a5a33', hoof: '#3b2a1e', mane: '#2b1d14', tail: '#2b1d14', neckLen: 2.4, headW: 1.6, headL: 2.6, headH: 1.4, snout: '#5c3b22' };
export const ZHORSE = { ...HORSE, body: '#4f7a3a', legs: '#4f7a3a', hoof: '#253818', mane: '#1d2b15', tail: '#1d2b15', snout: '#3c5e2c', eyeGlow: '#ff2a1a', spots: [[0, 1.2, 0, 1.2, .9, 1], [0, .8, -1.4, 1, .7, -1]], spotCol: '#2e4a22' };
export const COW = { len: 5, wid: 3, legH: 2, body: '#f4f4f1', legs: '#f4f4f1', hoof: '#3a3a3a', head: '#f4f4f1', headW: 2.2, headL: 2.2, headH: 1.8, snout: '#f3a5b5', horns: '#e4cd9e', ears: '#1b2a34', tail: '#1b2a34',
  spots: [[0, .9, 0, 1.6, 1.1, 1], [0, .6, -1.5, 1.2, .9, -1], [0, 1.4, 1.2, 1, .7, -1], [0, 1.0, 1.4, 1.1, .8, 1]] };
export const ZCOW = { ...COW, body: '#6f9c4f', legs: '#6f9c4f', head: '#6f9c4f', snout: '#9bb57a', spotCol: '#2f4a1e', eyeGlow: '#ff2a1a' };
export const RAVAGER = { len: 9, wid: 5, legH: 4, legW: 2, bodyH: BRICK * 4, body: '#4a4f55', legs: '#3a3e43', hoof: '#26292c', head: '#55606a', headW: 4, headL: 4, headH: 3.4, mouth: '#7a1f1f', horns: '#e4cd9e', hornR: .5, hornL: 2.6, eyeGlow: '#ffb02a', back: '#2f3338', tail: '#2f3338' };

// —— Mr. Momo: a real plush cow sitting on the desk (fabric, not plastic) ——
function spotTex(seed) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  x.fillStyle = '#f7f3ea'; x.fillRect(0, 0, 512, 512);
  let s = seed; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  x.fillStyle = '#1d1b1c';
  for (let i = 0; i < 7; i++) { const cx = R() * 512, cy = 80 + R() * 352, r = 30 + R() * 50; x.beginPath(); for (let k = 0; k <= 20; k++) { const a = k / 20 * Math.PI * 2, rr = r * (.75 + .4 * Math.sin(a * 3 + i)); x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .8); } x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function fuzz(color, map) {
  return new THREE.MeshPhysicalMaterial({ color, map: map || null, roughness: .95, sheen: 1, sheenRoughness: .55, sheenColor: new THREE.Color('#ffffff'), envMapIntensity: .6 });
}
export function makeMomo() {
  const g = new THREE.Group();
  const white = fuzz('#ffffff', spotTex(5)), pink = fuzz('#f2a7b4'), dark = fuzz('#2a2627'), horn = fuzz('#efe0b8');
  const ball = (r, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  ball(9, white, 0, 9, 0, 1, 1.05, .9);                         // body (sitting)
  for (const sx of [-1, 1]) { ball(3.2, white, sx * 6, 3, 6, 1, .8, 1.5); ball(2.2, dark, sx * 6, 2.6, 9.6, 1, 1, .5); }   // back legs stuck out front + hooves
  for (const sx of [-1, 1]) { const a = ball(2.4, white, sx * 8.2, 11, 4, 1, 1.9, 1); a.rotation.z = sx * .3; ball(1.8, dark, sx * 9.6, 7.2, 5.2, 1, .7, 1); }   // arms
  const head = new THREE.Group(); head.position.set(0, 21.5, 1.5); g.add(head);
  const hb = (r, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; head.add(m); return m; };
  hb(7, white, 0, 0, 0, 1.08, .95, .95);
  hb(4.4, pink, 0, -2.6, 5.2, 1.2, .8, .75);                     // muzzle
  for (const sx of [-1, 1]) { hb(.7, dark, sx * 1.8, -2.2, 8.4, 1, 1.2, .5); hb(1.05, dark, sx * 2.6, 1.6, 6.3, 1, 1, .6); hb(.3, fuzz('#ffffff'), sx * 2.3, 2.0, 6.9); }
  for (const sx of [-1, 1]) { const e = hb(1.6, white, sx * 7.6, 2.2, 0, 1.6, .55, .9); e.rotation.z = sx * -.4; hb(1.1, pink, sx * 7.9, 2.1, .6, 1.2, .4, .4); const h = new THREE.Mesh(new THREE.ConeGeometry(1.0, 3.2, 20), horn); h.position.set(sx * 4.2, 6.2, -.5); h.rotation.z = -sx * .45; h.castShadow = true; head.add(h); }
  const tuft = hb(1.4, dark, 0, 6.2, 1.8, 1.4, .6, 1);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(1.5, 24, 16), new THREE.MeshStandardMaterial({ color: '#d9a62a', metalness: .9, roughness: .25 })); bell.position.set(0, 13.4, 7.9); bell.castShadow = true; g.add(bell);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(6.2, .55, 12, 40), fuzz('#c8332b')); collar.rotation.x = Math.PI / 2 - .15; collar.position.set(0, 14.8, 1.4); g.add(collar);
  return { root: g, head };
}

// sword: blade along +y from the hilt at origin. big = Mr. Momo's legendary sword (glowing blade)
export function makeSword(big = false) {
  const g = new THREE.Group();
  const bladeMat = big ? new THREE.MeshPhysicalMaterial({ color: '#8fe8ff', emissive: '#3fc8ff', emissiveIntensity: .9, roughness: .1, transparent: true, opacity: .85, clearcoat: 1 }) : new THREE.MeshPhysicalMaterial({ color: '#c9ced3', metalness: .85, roughness: .22, clearcoat: .6 });
  const blade = new THREE.Mesh(new THREE.BoxGeometry(.5, 3.6, .18), bladeMat); blade.position.y = 2.3; g.add(blade);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(.36, .7, 4), bladeMat); tip.rotation.y = Math.PI / 4; tip.scale.z = .5; tip.position.y = 4.45; g.add(tip);
  const guard = new THREE.Mesh(new THREE.BoxGeometry(1.8, .3, .4), plastic(big ? COL.yellow : '#7a4b25')); guard.position.y = .45; g.add(guard);
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, 1, 12), plastic(big ? '#5b2a86' : COL.black)); grip.position.y = -.1; g.add(grip);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(.26, 16, 12), plastic(COL.yellow)); pom.position.y = -.65; g.add(pom);
  shadowAll(g); return g;
}

export const CAST = {
  spider: { skin: '#c91a09', hands: '#c91a09', shirt: '#c91a09', sleeves: '#c91a09', arms: '#0055bf', pants: '#0055bf', shoes: '#c91a09', eyes: 'spider', belt: '#0055bf', chest: COL.black },
  janda: { skin: '#e0b48a', shirt: '#3a3f45', pants: COL.black, eyes: 'glasses', beanie: '#e26a1b', belt: '#6c6e68' },
  crewA: { skin: '#d7a77e', shirt: '#6c6e68', shirt2: '#55595c', pants: '#2a2d31', eyes: 'goggles', hair: '#3b2a1e' },
  weird: { skin: '#bbe90b', hands: '#bbe90b', shirt: '#fe8a18', sleeves: '#a83fd0', arms: '#36aebf', pants: '#a83fd0', shoes: '#fe8a18', eyes: 'weird', tophat: [['#1b2a34', BRICK], ['#c91a09', PLATE * 2], ['#1b2a34', BRICK]], longArm: true, weirdTilt: .18 },
  steve: { skin: '#c99a6e', shirt: '#1f8f8a', pants: '#2f3f8f', hair: '#4a2f1d', eyes: 'dots', eyeCol: '#3d4fa8', shoes: '#4a4a4a' },
  owner: { skin: '#e8c39a', shirt: '#6b3fa0', pants: '#3a2a5a', crown: true, cape: '#a2262e', eyes: 'dots', belt: COL.yellow },
  ricky: { skin: '#eac09b', shirt: '#0a63d6', shirt2: '#0a63d6', pants: '#2a2d31', hair: '#1d1a19', eyes: 'dots', belt: COL.yellow, chest: COL.yellow, shoes: '#c91a09' },
  zombie: { skin: '#6aa84f', hands: '#6aa84f', shirt: '#2a8a8f', pants: '#3a3a8f', eyes: 'zombie', shoes: '#3a3a3a' },
};
