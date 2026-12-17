// The Server Showdown: Ricky & Mr. Momo — season 4 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP, ground } from './set.js';
import { makeFig, walkPose, CAST, SHOULDER, glow, makeSword } from './figs.js';
import { makeCrown, makeTag, makeFireworks, makeConfetti } from './figs3.js';
import { makeDragon, makeFortress, makeShovel, makeSeal, makeCrack, SOUL_COL } from './figs4.js';
import * as P from './props.js';

const QS = new URLSearchParams(location.search), LQ = QS.has('lq');
const W = 1920, H = 1080;
await document.fonts.load('600 46px Fredoka'); await document.fonts.load('700 104px Fredoka');
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(LQ ? 1 : 2); renderer.setSize(W, H);
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, W / H, .5, 4000);
const post = makePost(renderer, scene, camera, W, H, { ssaa: LQ ? 1 : 2, ao: true, aoRadius: 3.5, aoThickness: 3, aoAmt: .9 });
post.bloom.strength = .16; post.bloom.threshold = 1.2;
post.vig.uniforms.amt.value = .36; post.vig.uniforms.warm.value = -.3; post.vig.uniforms.contrast.value = .24; post.vig.uniforms.sat.value = 1.12;

const set = await buildSet(scene, renderer);
for (const m of [...set.town.children]) { if (m.position.z > 12) set.town.remove(m); }
set.bigSword.visible = false;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const face = (ax, az, bx, bz) => Math.atan2(bx - ax, bz - az);
const facePt = (x, z, [tx, tz]) => face(x, z, tx, tz);
const inn = (t, a, b) => t >= a && t < b;
const HIDE = { x: 0, z: -900, vis: false };
const PI = Math.PI;

// —— layout ——
const LINE_Z = 14;
const TEAM = { steve: -5, ricky: -1.5, spider: 2, toast: 5.5 };
const FZ = 34;                                   // rival fortress centre (gate faces Ricky's team at z 28)
const MO = [-31, 25];                            // where Mr. Momo sits
const RK = [-17.5, 24];                          // where Ricky lifts him
const OS = [[-7.5, 25], [-2.5, 25], [2.5, 25], [7.5, 25], [-12, 25.5], [12, 25.5], [0, 26.6]];
const OC = [[-5, 17.2], [-1.5, 17.2], [2, 17.2], [5.5, 17.2], [-9.5, 18.8], [9.5, 18.8], [0, 21.5]];
const OUT = [30.9, 31.4, 31.9, 32.4, T.pop[0], T.pop[1], T.pop[2]];   // when each owner appears
const BONKED = [null, T.bonk[0], T.bonk[1], T.bonk[2], null, null, null];

// —— cast ——
const add = o => { scene.add(o.root || o); return o; };
const RICKY = { ...CAST.ricky, cape: '#f2cd37' };
const ricky = add(makeFig(RICKY)), steve = add(makeFig(CAST.steve)), spider = add(makeFig(CAST.spider)), toast = add(makeDragon());
const kCrown = makeCrown(); kCrown.position.y = 2 + PLATE; ricky.head.add(kCrown);
const SHIRTS = ['#3a1f4f', '#5a1a1a', '#1f2f4a', '#2a2a2e', '#4a3a1a', '#1a3a3a', '#4a1f3a'];
const owners = SHIRTS.map((c, i) => add(makeFig({ skin: ['#e0b48a', '#c68c5c', '#eac09b', '#8a5a3a', '#d7a77e', '#f0c8a0', '#b07a52'][i], shirt: c, pants: '#1b1b22', crown: true, cape: '#1b1b22', eyes: 'dots', eyeCol: '#e4231b', belt: '#6c6e68', beard: i === 4 ? '#2b1d14' : undefined })));
const holdSword = (f, s) => { s.position.set(0, -.3, .1); s.rotation.set(PI / 2 + .3, 0, 0); f.arms[1].hand.add(s); return s; };
const swordR = holdSword(ricky, makeSword(false)), swordS = holdSword(steve, makeSword(false));
const oSwords = owners.map(o => { const s = holdSword(o, makeSword(false)); s.traverse(m => { if (m.isMesh && m.material.metalness > .5) { m.material = m.material.clone(); m.material.color.set('#5a5f66'); } }); return s; });
// rival fortress + the soul shovel that will scoop it up
const LG = new THREE.Group(); LG.position.set(0, 0, FZ); scene.add(LG);
const fort = makeFortress(); LG.add(fort.root);
const shovel = makeShovel(); shovel.rotation.y = PI; shovel.visible = false; LG.add(shovel);
const seal = makeSeal(); seal.position.set(0, 8, 0); seal.visible = false; LG.add(seal);
const soulLight = new THREE.PointLight(SOUL_COL, 0, 90, 1.6); soulLight.position.set(0, 8, 0); LG.add(soulLight);
// Mr. Momo on a pivot so Ricky can lift him and slam him down
const pivot = new THREE.Group(); scene.add(pivot);
pivot.add(set.momo.root); set.momo.root.position.set(0, 0, 0); set.momo.root.rotation.set(0, 0, 0);
pivot.rotation.order = 'YXZ';
// effects
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const web = P.makeBeam(scene, 16, '#ffffff');
const webWrap = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 1.6), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .55, roughness: .9 })); webWrap.visible = false; scene.add(webWrap);
const ringMat = new THREE.MeshBasicMaterial({ color: SOUL_COL, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
const ring = new THREE.Mesh(new THREE.TorusGeometry(1, .08, 8, 64), ringMat); ring.rotation.x = PI / 2; ring.visible = false; scene.add(ring);
const crack = makeCrack(scene, V(-36, 0, 37), V(-15.5, 0, 35), 26);
const peekTag = makeTag('bang'); scene.add(peekTag);
const FW = [[94.6, -22, 34, 2, '#ff4f8b'], [95.3, -4, 38, -4, '#2ad4ff'], [96.0, -14, 42, 0, '#f2cd37'], [96.8, 4, 36, -6, '#3aff7a'], [97.5, -26, 37, -2, '#ff7a2a'], [98.2, -10, 44, -6, '#c06bff']];
const fireworks = makeFireworks(scene, FW), confetti = makeConfetti(scene);

// —— helpers ——
const lerpAng = (a, b, u) => { let d = ((b - a + PI) % (PI * 2) + PI * 2) % (PI * 2) - PI; return a + d * u; };
function route(t, keys) {   // keys [[t, x, z, ry|null]]; null ry = face travel
  let d = 0, dir = keys[0][3] ?? 0;
  if (t <= keys[0][0]) return { x: keys[0][1], z: keys[0][2], ry: dir, moving: false, d: 0 };
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1], L = Math.hypot(b[1] - a[1], b[2] - a[2]);
    const travel = L > .01 ? Math.atan2(b[1] - a[1], b[2] - a[2]) : null;
    if (t < b[0]) {
      const u = (t - a[0]) / (b[0] - a[0]);
      if (travel !== null) return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), ry: travel, moving: true, d: d + L * u };
      return { x: a[1], z: a[2], ry: lerpAng(dir, b[3] ?? dir, ss(seg(t, a[0], a[0] + .3))), moving: false, d };
    }
    d += L; dir = travel !== null ? travel : (b[3] ?? dir);
  }
  const l = keys[keys.length - 1]; return { x: l[1], z: l[2], ry: l[3] ?? dir, moving: false, d };
}
function figAt(r, o = {}) {
  const p = { x: r.x, z: r.z, y: ground(r.x, r.z), ry: r.ry, ...o };
  if (r.moving) Object.assign(p, walkPose(r.d / (o.stride ?? 2.4) * PI * 2, o.amp ?? .55));
  return p;
}
const stand = (x, z, ry, o = {}) => ({ x, z, y: ground(x, z), ry, ...o });
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const cheer = (p, t, k, h = .7) => { p.armR = [-2.9, .1]; p.armL = [-.2, 2.5 + Math.sin(t * 10 + k) * .2]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const both = (p, t, k, h = .7) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const ready = p => { p.armR = [-1.1, .15]; p.armL = [-.5, .25]; return p; };
const named = (p, t, t0, k) => { if (inn(t, t0, t0 + 1.2)) { p.armL = [-.2, 2.5 + Math.sin(t * 10 + k) * .2]; p.y += hop(t, t0, .45, .9); } return p; };
const surprised = (p, t) => { if (T.pop.some(s => inn(t, s, s + .5))) { p.lean = -.12; p.armL = [-1.2, .6]; p.armR = [-1.2, .6]; } return p; };
function flyOff(t, t0, x, z, k) {   // bonked: up, over the fortress, gone
  const u = seg(t, t0, t0 + 1.7); if (u >= 1) return HIDE;
  return { x: x + (hash(k * 3) - .5) * 14 * u, z: z + 34 * u, y: TOP + Math.sin(Math.min(u, .55) / .55 * PI * .5) * 24 - Math.max(0, u - .55) * 40, ry: PI, lean: -u * PI * 5, roll: u * 2, armL: [-2.6, .6], armR: [-2.6, .6], legs: [.5, -.5] };
}

// —— Ricky's team ——
function rickyAt(t) {
  const X = TEAM.ricky;
  let p;
  if (t < 73.2) {
    p = stand(X, LINE_Z, 0, { armL: [-.2, .15], armR: [-.4, .15] });
    if (inn(t, 8.4, 12.2)) p.look = Math.sin(t * 1.3) * .35;
    if (inn(t, 12.4, 13.4)) named(p, t, 12.4, 1);
    if (inn(t, 17.9, 20.8)) { p.ry = -.6; p.look = -.3; }
    if (t >= 22.2) ready(p);
    if (inn(t, 22.2, 22.5)) { const u = ss(seg(t, 22.2, 22.5)); p.armR = [lerp(-.4, -1.2, u), lerp(.15, -.9, u)]; }   // reach across for the sword
    if (inn(t, 22.5, 23.5)) { const u = eo(seg(t, 22.5, 22.75)); p.armR = [lerp(-1.2, -2.95, u), lerp(-.9, .1, u)]; p.lean = -.05; }
    if (inn(t, 23.6, 25.6)) cheer(p, t, 1, .5);
    if (inn(t, 33.8, 36.6)) { p.armL = [-.3, .9]; p.nod = -.12; }   // hand on hip, no problem
    surprised(p, t);
    if (inn(t, T.charge, 47.4)) p.lean = .1;
    if (inn(t, 53.6, 54.3)) { const u = seg(t, 53.6, 54.05); p.armR = u < 1 ? [lerp(-1.1, -2.9, ss(u * 1.6)), .1] : [-.6, .1]; if (u >= .62) p.armR = [lerp(-2.9, -.6, ss((u - .62) / .38)), .1]; p.lean = .15 * u; }
    if (inn(t, 59.4, 63.0)) both(p, t, 1, .7);
    if (inn(t, 63.0, 69.0)) p.ry = lerpAng(0, -.1, 1);
    if (inn(t, 70.4, 73.2)) { p.lean = .06; p.nod = -.05; if (inn(t, 70.6, 71.6)) p.armR = [-1.7, .1]; }
  } else if (t < 94) {
    if (t < 75.8) { const r = route(t, [[73.2, X, LINE_Z, 0], [73.3, X, LINE_Z, null], [74.3, -8.5, 19.5, null], [75.5, RK[0], RK[1], null], [75.8, RK[0], RK[1], -PI / 2]]); p = figAt(r, { stride: 3 }); }
    else p = stand(RK[0], RK[1], -PI / 2);
    if (inn(t, 75.8, 81.6)) {
      p.y = TOP;
      const crouch = hop(t, 75.95, .45, 1) * 0;   // (kept stiff: toy legs)
      const up = ss(seg(t, 76.0, 76.4));
      p.armL = p.armR = [lerp(-.3, -3.05, up), .25];
      if (inn(t, 76.3, 78.4)) { p.lean = -.08 + Math.sin(t * 9) * .03; p.bob = -.15 + Math.abs(Math.sin(t * 8)) * .1; }   // heavy!
      if (inn(t, 78.4, 80.0)) { p.lean = -.05; p.y += hop(t, 79.0, .4, .4) * 0; }
      if (inn(t, 80.0, 80.7)) { const w = ss(seg(t, 80.0, 80.6)); p.armL = p.armR = [lerp(-3.05, -3.3, w), .25]; p.lean = -.15 * w; }
      if (t >= 80.7) { const s = seg(t, 80.7, T.slam); const e = s * s; p.armL = p.armR = [lerp(-3.3, -1.5, e), .25]; p.lean = lerp(-.15, .3, e); }
      void crouch;
    }
    if (inn(t, 81.6, 94)) {
      p = stand(RK[0] + 3 * ss(seg(t, 81.6, 82.1)), RK[1] - 1.5 * ss(seg(t, 81.6, 82.1)), lerpAng(-PI / 2, .9, ss(seg(t, 84.5, 85.0))));
      ready(p);
      if (inn(t, 83.0, 84.4)) { p.lean = -.08; }
      if (t > 92.5) both(p, t, 1, .9);
    }
  } else { p = stand(-12, 20, .25); both(p, t, 1, .9); }
  p.blink = blink(t, 7);
  return p;
}
function steveAt(t) {
  const X = TEAM.steve;
  let p = stand(X, LINE_Z, 0); ready(p);
  if (t < 22.2) { p.armR = [-.5, .15]; p.armL = [-.2, .15]; }
  if (inn(t, 13.4, 14.6)) named(p, t, 13.4, 2);
  if (inn(t, 23.7, 25.6)) cheer(p, t, 2, .5);
  if (inn(t, 33.8, 36.6)) p.nod = -.1;
  surprised(p, t);
  if (inn(t, T.charge, 47.4)) p.lean = .1;
  if (inn(t, 47.5, 48.8)) { const u = ss(seg(t, 47.5, 47.85)); p.armR = [lerp(-1.1, -2.3, u), lerp(.15, -.5, u)]; p.lean = -.06 * u; if (t > T.block) p.z -= .4 * hop(t, T.block, .3, 1); }
  if (inn(t, 59.4, 63.0)) cheer(p, t, 2, .6);
  if (inn(t, 73.2, 94)) p.ry = lerpAng(0, -1.0, ss(seg(t, 73.5, 74.3)));
  if (inn(t, 92.5, 94)) cheer(p, t, 2, .6);
  if (t >= 94) { p = stand(-8, 16.8, .2); cheer(p, t, 2, .8); }
  p.blink = blink(t, 6);
  return p;
}
function spiderAt(t) {
  const X = TEAM.spider;
  let p = stand(X, LINE_Z, 0, { armL: [-.2, .2], armR: [-.2, .2] });
  if (t > 22.2) { p.armL = [-.6, .4]; p.armR = [-.6, .4]; p.legs = [.15, -.15]; }
  if (inn(t, 14.5, 15.7)) named(p, t, 14.5, 3);
  if (inn(t, 23.7, 25.6)) both(p, t, 3, .6);
  surprised(p, t);
  if (inn(t, T.charge, 47.4)) p.lean = .12;
  if (inn(t, 48.8, 50.2)) { p.armR = [-1.57, 0]; p.armL = [-.6, .4]; p.lean = .08; p.y += hop(t, 48.8, .3, .6); }
  if (inn(t, 54.2, 54.9)) { const u = seg(t, 54.2, 54.7); p.armR = [-1.57 - 1.2 * ss(u), lerp(0, -.6, u)]; p.lean = -.15 * u; p.ry = -.4 * ss(u); }
  if (inn(t, 59.4, 63.0)) both(p, t, 3, 1.1);
  if (inn(t, 73.2, 94)) p.ry = lerpAng(0, -1.2, ss(seg(t, 73.6, 74.4)));
  if (inn(t, 92.5, 94)) both(p, t, 3, 1.0);
  if (t >= 94) { p = stand(-4, 19.4, -.1); both(p, t, 3, 1.2); }
  p.blink = blink(t, 1);
  return p;
}
function toastAt(t) {
  const X = TEAM.toast;
  let p = stand(X, LINE_Z, 0, { armL: [-.4, .3], armR: [-.4, .3] });
  if (inn(t, 15.8, 17.0)) named(p, t, 15.8, 4);
  if (inn(t, 23.7, 25.6)) both(p, t, 4, .7);
  surprised(p, t);
  // spring up with a flap of the wings, land on the front owners and spring back
  if (inn(t, T.toastUp, 52.8)) {
    const a = T.toastUp, b = T.bounce;
    if (t < b) { const u = seg(t, a, b); p.x = lerp(X, 7.2, u); p.z = lerp(LINE_Z, 17.6, u); p.y = TOP + Math.sin(u * PI) * 9 + u * 1.2; p.lean = -.3 + u * .5; p.armL = p.armR = [-2.8, .5]; p.legs = [.4, -.4]; }
    else { const u = seg(t, b, 52.8); p.x = lerp(7.2, X, u); p.z = lerp(17.6, LINE_Z, u); p.y = TOP + 1.2 * (1 - u) + Math.sin(u * PI) * 4; p.armL = p.armR = [-2.4, .6]; }
  }
  if (inn(t, 54.85, 55.75)) { const u = seg(t, 54.85, 55.75); p.x = lerp(X, 6.6, Math.sin(u * PI)); p.z = lerp(LINE_Z, 18.6, Math.sin(u * PI)); p.y = TOP + Math.sin(u * PI) * 3; p.armL = p.armR = [-2.4, .6]; p.lean = .3 * Math.sin(u * PI); }
  if (inn(t, 59.4, 63.0)) both(p, t, 4, 1.4);
  p.flap = (p.y > TOP + .4 ? 1 : .25) * Math.sin(t * (p.y > TOP + .4 ? 22 : 6)); if (inn(t, T.toastUp, 52.8) || inn(t, 54.85, 55.75)) p.flap = Math.sin(t * 26);
  p.blink = blink(t, 9);
  if (inn(t, 73.2, 94)) p.ry = lerpAng(0, -1.2, ss(seg(t, 73.8, 74.6)));
  if (inn(t, 92.5, 94)) both(p, t, 4, 1.2);
  if (t >= 94) { p = stand(0, 17.2, -.3); both(p, t, 4, 1.4); }
  return p;
}

// —— the seven rival owners ——
function ownerAt(t, i) {
  const [sx, sz] = OS[i], [cx, cz] = OC[i], out = OUT[i];
  if (t < out) return HIDE;
  if (BONKED[i] && t >= BONKED[i]) { const at = ownerAt(BONKED[i] - .001, i); return flyOff(t, BONKED[i], at.x, at.z, i); }
  let p;
  if (i < 4) {   // march out of the gate
    if (t < out + 2.2) { const r = route(t, [[out, 0, 31, PI], [out + .01, 0, 31, null], [out + .9, 0, 27, null], [out + 2.0, sx, sz, null], [out + 2.2, sx, sz, PI]]); p = figAt(r, { stride: 2.6 }); p.armR = [-1.0, .1]; }
    else p = stand(sx, sz, PI);
  } else {       // pop out over the wall
    const u = seg(t, out, out + .7);
    p = u < 1 ? { x: lerp(i === 6 ? 0 : sx * .55, sx, u), z: lerp(31, sz, u), y: TOP + Math.sin(u * PI) * 7, ry: PI, armL: [-2.6, .5], armR: [-2.6, .5], legs: [.3, -.3] } : stand(sx, sz, PI);
  }
  if (t >= out + (i < 4 ? 2.2 : .7) && t < T.charge) { p.armR = [-1.3 + Math.sin(t * 3 + i) * .1, .1]; p.armL = [-.3, .3]; p.look = Math.sin(t * 1.1 + i * 2) * .2; if (inn(t, 40.6, 44.4)) { p.armR = [-2.8, .1]; p.y += Math.abs(Math.sin(t * 6 + i)) * .5; } }
  // the charge
  if (t >= T.charge && t < 63.0) {
    const r = route(t, [[T.charge + i * .06, sx, sz, PI], [T.charge + .05 + i * .06, sx, sz, null], [46.6 + i * .06, cx, cz, null], [46.8 + i * .06, cx, cz, PI]]);
    p = figAt(r, { stride: 3.2, amp: .8 }); p.armR = [-2.6, .1]; p.lean = r.moving ? .15 : 0;
    if (!r.moving && t > 46.8) { p.armR = [-1.4 + Math.sin(t * 4 + i) * .2, .1]; p.armL = [-.5, .3]; }
    // Steve blocks O0: knocked back
    if (i === 0) { if (inn(t, 47.5, T.block)) p.armR = [-2.9, .1]; if (t >= T.block) { const u = eo(seg(t, T.block, T.block + .5)); p.z = lerp(cz, 19.8, u); p.x = lerp(cx, -5.6, u); p.lean = -.2 * (1 - seg(t, T.block + .5, T.block + 1.2)); p.armR = [-.6, .4]; } }
    // the web catches O2
    if (i === 2 && t >= 49.5) { p.armL = p.armR = [-.05, .05]; p.lean = 0; p.look = Math.sin(t * 12) * .2; }
    // Mr. Toast lands on O3 and O5
    if ((i === 3 || i === 5) && t >= T.bounce) { const to = i === 3 ? [6.6, 20.6] : [11, 22.4]; const u = eo(seg(t, T.bounce, T.bounce + .6)); p.x = lerp(cx, to[0], u); p.z = lerp(cz, to[1], u); p.y += hop(t, T.bounce, .5, 1.6); p.lean = -.5 * (1 - seg(t, T.bounce + .6, T.bounce + 1.4)); p.armL = p.armR = [-2.5, .6]; }
    // dazed survivors after the bonks
    if (t > 55.8 && !BONKED[i]) { p.armR = [-.6, .3]; p.look = Math.sin(t * 2.5 + i) * .5; p.nod = .1; p.roll = Math.sin(t * 3 + i) * .06; }
  }
  // the rest run back inside
  if (t >= 63.0) {
    const at = ownerAt(62.99, i), k = [0, 0, 0, 0, 1, 3, 2][i] ?? 0, s0 = T.retreat + k * .35;
    const r = route(t, [[s0, at.x, at.z, at.ry], [s0 + .05, at.x, at.z, null], [s0 + .9, 0, 26.2, null], [s0 + 1.4, 0, 31, null]]);
    if (t >= s0 + 1.4) return HIDE;
    p = figAt(r, { stride: 3.2, amp: .8 }); p.lean = r.moving ? .2 : 0; p.armL = p.armR = r.moving ? [-2.6, .4] : [-.6, .3];
    if (!r.moving) { p.look = Math.sin(t * 2.5 + i) * .4; }
  }
  return p;
}
const ownerPeek = t => {   // the one hiding in the keep, peeking out of the window
  if (!inn(t, 69.8, 86.9)) return HIDE;
  const w = fort.window, up = ss(seg(t, T.peek - .2, T.peek + .3));
  return { x: w.x, z: FZ + w.z + 1.3, y: lerp(-3.2, -1.15, up), ry: PI, look: inn(t, T.peek + .5, T.peek + 2.2) ? Math.sin((t - T.peek) * 3) * .45 : 0 };
};

// —— Mr. Momo ——
function momoState(t) {
  // returns pivot position (x, y, z), roll (rz, top toward -x), and yaw
  if (t < 76.3 || t >= 94) return { x: MO[0], y: ground(MO[0], MO[1]), z: MO[1], rz: 0, ry: t >= 94 ? .55 : 0 };
  const rise = ss(seg(t, 76.3, 77.1)), over = ss(seg(t, 77.0, 77.9)), settle = ss(seg(t, 77.9, 78.3));
  let x = lerp(MO[0], RK[0], over), z = lerp(MO[1], RK[1], over), y = rise * 12 - settle * 3.9, rz = 0;
  if (inn(t, 76.3, 80.0)) rz = Math.sin(t * 7) * .04 * rise;
  if (t >= 80.0) { const w = ss(seg(t, 80.0, 80.7)); rz = -.3 * w; }
  if (t >= 80.7) { const s = seg(t, 80.7, T.slam); rz = lerp(-.3, PI / 2, s * s); y = lerp(8.1, 9.2, s); }
  if (t >= T.slam) { rz = PI / 2 - hop(t, T.slam, .25, .08); y = 9.2 + hop(t, T.slam, .25, .5); }
  return { x, y: y + TOP * 0, z, rz, ry: 0 };
}

// —— state ——
let curT = 0;
const OWNER_IN = new Array(7).fill(false);
function state(t0) {
  const t = q(t0), st = shotAt(t0); curT = t;
  ricky.pose(rickyAt(t)); steve.pose(steveAt(t)); spider.pose(spiderAt(t)); toast.pose(toastAt(t));
  owners.forEach((o, i) => { let p = ownerAt(t, i); if (i === 6 && p === HIDE) p = ownerPeek(t); o.pose({ ...p, blink: blink(t, 10 + i) }); OWNER_IN[i] = p !== HIDE; });
  swordR.visible = t >= T.draw;
  // fortress gate
  const open = ss(seg(t, T.doors, T.doors + 1.0)) * (1 - ss(seg(t, T.shut, T.shut + .5)));
  fort.doors.forEach((d, k) => d.rotation.y = (k === 0 ? 1 : -1) * 1.45 * open);
  // Momo
  const m = momoState(t);
  pivot.position.set(m.x, m.y, m.z); pivot.rotation.set(0, m.ry, m.rz);
  set.momo.head.rotation.set(0, 0, inn(t, 17.8, 21.2) ? Math.sin(seg(t, 18.2, 20.6) * PI) * -.12 : (t >= 94 ? Math.sin(t * 3) * .06 : 0));
  // web on O2
  const o2 = owners[2];
  if (inn(t0, 49.0, 50.2) || inn(t0, 54.2, 54.6)) { spider.root.updateMatrixWorld(true); const A = spider.arms[1].hand.getWorldPosition(V(0, 0, 0)), B = o2.root.position.clone().add(V(0, 4.5, 0)); web.update(t0, t0 < 51 ? 49.0 : 54.2, t0 < 51 ? 1.2 : .4, A, B); }
  else web.update(t0, -9, 0, V(0, 0, 0), V(0, 0, 0));
  webWrap.visible = inn(t, 49.6, T.bonk[1] + .5) && o2.root.visible;
  if (webWrap.visible) { webWrap.position.copy(o2.root.position).add(V(0, 4.2, 0)); webWrap.rotation.copy(o2.root.rotation); webWrap.rotation.x = o2.body.rotation.x; }
  // shockwave
  const ru = seg(t0, T.slam, T.slam + 1.1); ring.visible = ru > 0 && ru < 1;
  if (ring.visible) { ring.position.set(-29, .5, RK[1]); ring.scale.setScalar(2 + 34 * eo(ru)); ringMat.opacity = .9 * (1 - ru); }
  crack.update(t0, T.crack, T.crack + 1.2, T.scoop + .2);
  // the soul shovel
  shovel.visible = inn(t0, T.burst, T.gone);
  const mat = shovel.userData.mat;
  if (shovel.visible) { shovel.position.y = lerp(-10, -.5, eo(seg(t0, T.burst, T.burst + .45))); mat.emissiveIntensity = 1.6 + Math.sin(t0 * 9) * .3 + 2 * (1 - seg(t0, T.burst, T.burst + .6)); }
  const lift = eio(seg(t0, T.scoop, 89.6));
  LG.position.y = lift * 22 + Math.sin(t0 * 2.2) * .5 * lift; LG.rotation.x = -.12 * lift + Math.sin(t0 * 1.7) * .02 * lift; LG.rotation.z = Math.sin(t0 * 1.3) * .03 * lift;
  const sIn = eo(seg(t0, T.seal, T.seal + .35)), shr = seg(t0, T.shrink, T.gone);
  seal.visible = inn(t0, T.seal, T.gone); seal.scale.setScalar(sIn + .001); seal.material.opacity = .22 + .1 * Math.sin(t0 * 12);
  LG.scale.setScalar(Math.max(.001, 1 - shr * shr)); LG.visible = t0 < T.gone;
  soulLight.intensity = shovel.visible ? (900 + Math.sin(t0 * 9) * 200) * (1 + 2 * (1 - seg(t0, T.burst, T.burst + .6))) : 0;
  // peek tag
  peekTag.visible = inn(t, T.peek + .45, 72.9);
  if (peekTag.visible) { const u = seg(t0, T.peek + .45, T.peek + .65); peekTag.position.set(fort.window.x, fort.window.y + 2.9 + Math.sin(t0 * 3) * .2, FZ + fort.window.z - .5); peekTag.scale.setScalar(2.4 * (u < 1 ? Math.sin(u * PI * .75) * 1.3 : 1)); }
  fireworks.update(t0); confetti.update(t0, 94.2, t0 > 94.2);
  puffs.update(t);
  setDusk(set, scene, ss(seg(t0, 93.5, 97)));
  set.flag.rotation.y = Math.sin(t * 2) * .15;
  return st;
}
{
  const pf = (t, x, y, z, n = 14, c, s = 1) => puffs.add(t, V(x, y, z), n, c, s);
  pf(T.draw + .1, TEAM.ricky + 1, 9.5, LINE_Z, 8, '#fff6b0', .5);
  OUT.slice(4).forEach((t, k) => pf(t, k === 2 ? 0 : OS[4 + k][0] * .55, 4, 30.5, 12, '#e8e8e8', 1));
  pf(T.block, -5, 6.5, 15.8, 10, '#ffd84a', .6);
  pf(T.bounce, 7.2, 2, 18, 12, '#f0cf8a', .9);
  T.bonk.forEach((b, k) => pf(b, OC[k + 1][0] + (k === 2 ? 1 : 0), 6, k === 2 ? 20.6 : 17.4, 12, '#ffe14a', 1));
  pf(T.slam, -30, 2, RK[1] + 2, 24, '#e8e8e8', 2.2);
  pf(T.burst, -14, 1, FZ, 12, '#7fe8ff', 1.4); pf(T.burst + .05, 14, 1, FZ, 12, '#7fe8ff', 1.4); pf(T.burst + .1, 0, 1, FZ - 7, 12, '#7fe8ff', 1.4);
  pf(T.gone - .05, 0, 29, FZ, 20, '#bff6ff', 1.4);
  pf(T.party - .1, MO[0], 6, MO[1], 10, '#ffe14a', 1.2);
}

// —— camera ——
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 40, focus = null, aper = 400, span = 45, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  const mhead = V(MO[0], 21.5, MO[1] + 1.5);
  switch (name) {
    case 'open': { const w = eio(seg(t, 1.8, 6.8)); pos = V(-14, 22, 50).lerp(V(48, 36, 72), w); look = mhead.clone().lerp(V(0, 3, 20), w); fov = 38; focus = mhead.clone().lerp(V(0, 4, 20), ss(seg(t, 2.6, 6))); aper = lerp(500, 250, w); span = 85; break; }
    case 'clash': pos = L(V(62, 38, 24), V(58, 36, 23)); look = V(0, 2, 15); fov = 42; focus = V(0, 3, 18); aper = 150; span = 70; break;
    case 'team': pos = L(V(-6, 9, 27.5), V(5, 9, 27.5)); look = V(0, 4.5, LINE_Z); fov = 44; focus = V(0, 4.5, LINE_Z); aper = 300; break;
    case 'momo': pos = L(V(-8, 15, 62), V(-10, 15.5, 59)); look = V(-26, 13, 24); fov = 46; focus = V(-29, 14, 26); aper = 250; span = 60; break;
    case 'sword': pos = L(V(1.5, 7, 26), V(1.2, 7, 25)); look = V(-1.5, 6.3, LINE_Z); fov = 34; focus = V(-1.5, 6, LINE_Z); aper = 500; break;
    case 'begun': pos = L(V(0, 17, 0), V(0, 17, 1.5)); look = V(0, 4, 30); fov = 44; focus = V(0, 5, 22); aper = 200; span = 50; break;
    case 'gate': pos = L(V(0, 13.5, 5), V(0, 13, 6.5)); look = V(0, 4, 30); fov = 40; focus = V(0, 4, 28); aper = 300; break;
    case 'march': pos = L(V(17, 20, 5), V(16, 19.5, 6)); look = V(0, 4, 25); fov = 42; focus = V(0, 4, 26); aper = 300; break;
    case 'confident': pos = L(V(-8, 8.5, 20.8), V(-7.6, 8.5, 20.4)); look = V(.5, 5.2, LINE_Z); fov = 46; focus = V(-1, 5, LINE_Z); aper = 400; break;
    case 'more': pos = L(V(0, 19, 3), V(0, 18.5, 4.5)); look = V(0, 4, 26); fov = 46; focus = V(0, 4, 26); aper = 200; span = 50; break;
    case 'showdown': pos = L(V(44, 24, 20), V(40, 22, 19)); look = V(0, 3, 20); fov = 44; focus = V(0, 4, 20); aper = 150; span = 60; break;
    case 'charge': pos = L(V(28, 5, 15), V(27, 5.2, 16)); look = V(0, 4, 19.5); fov = 40; focus = V(2, 4, 19); aper = 250; break;
    case 'block': pos = L(V(-25, 8, 12), V(-24, 8, 12.4)); look = V(-5, 5, 16.5); fov = 36; focus = V(-5, 5, 16); aper = 400; shake = seg(t, T.block, T.block + .05) * (1 - seg(t, T.block + .1, T.block + .35)) * .35; break;
    case 'zip': pos = L(V(8, 16, 3), V(7.5, 15.5, 4)); look = V(2, 4, 17); fov = 40; focus = V(2, 4.5, 16); aper = 300; break;
    case 'toast': pos = L(V(27, 12, 8), V(26, 12, 8.5)); look = V(6.5, 9, 17); fov = 50; focus = V(6, 5, 17); aper = 250; shake = seg(t, T.bounce, T.bounce + .05) * (1 - seg(t, T.bounce + .1, T.bounce + .35)) * .4; break;
    case 'bonk': pos = L(V(22, 15, 2), V(21, 15.5, 3)); look = V(0, 8, 24); fov = 50; focus = V(0, 6, 20); aper = 150; span = 60; shake = T.bonk.reduce((m, h) => Math.max(m, seg(t, h, h + .05) * (1 - seg(t, h + .1, h + .3))), 0) * .4; break;
    case 'zero': pos = L(V(0, 20, 26.5), V(0, 19.5, 25.5)); look = V(0, 4.5, LINE_Z); fov = 42; focus = V(0, 5, LINE_Z); aper = 300; break;
    case 'retreat': pos = L(V(-12, 18, 4), V(-11, 17.5, 5.5)); look = V(0, 4, 27); fov = 46; focus = V(0, 4, 26); aper = 200; span = 55; break;
    case 'window': pos = L(V(-1, 8, 19), V(-1, 7.8, 20.5)); look = V(-1, 6.6, FZ - 1.5); fov = 26; focus = V(-1, 5.5, FZ - 1.5); aper = 400; break;
    case 'tomomo': pos = L(V(-4, 10, 0), V(-6, 10, 2)); look = ricky.root.position.clone().add(V(-4, 6, 3)); fov = 46; focus = ricky.root.position.clone().add(V(0, 4, 0)); aper = 200; span = 60; break;
    case 'lift': pos = L(V(-38, 17, 62), V(-37, 17, 60)); look = V(-19, 19, 24); fov = 56; focus = V(-18, 10, 24); aper = 200; span = 60; break;
    case 'slam': pos = L(V(-40, 13, 66), V(-40, 12.5, 64)); look = V(-26, 8, 24); fov = 48; focus = V(-25, 8, 24); aper = 150; span = 70; shake = seg(t, T.slam, T.slam + .05) * (1 - seg(t, T.slam + .1, T.slam + .9)) * 1.4; break;
    case 'crack': pos = L(V(-4, 30, 66), V(-2, 30, 64)); look = V(-12, 4, 31); fov = 46; focus = V(-14, 3, 33); aper = 150; span = 70; shake = seg(t, T.burst, T.burst + .05) * (1 - seg(t, T.burst + .1, T.burst + .8)) * 1.0; break;
    case 'scoop': pos = L(V(18, 12, -8), V(16, 13, -6)); look = V(0, 6 + 14 * eio(seg(t, T.scoop, 89.6)), FZ); fov = 52; focus = V(0, 10, FZ); aper = 120; span = 80; break;
    case 'seal': pos = L(V(0, 20, -6), V(0, 21, -3)); look = V(0, 29, FZ); fov = 46; focus = V(0, 29, FZ); aper = 120; span = 80; break;
    case 'party': pos = L(V(-2, 10, 43), V(-3, 10, 41)); look = V(-10, 9, 20); fov = 50; focus = V(-10, 5, 19); aper = 200; span = 60; break;
    default: { const w = name === 'endcard' ? 1 : eio(seg(t, 99.6, 101.9)); pos = V(-3, 10, 41).lerp(V(40, 85, 150), w); look = V(-10, 9, 20).lerp(V(-14, 8, -20), w); fov = 46; focus = V(-10, 6, 19).lerp(V(-14, 8, -20), w); aper = lerp(200, 150, w); span = 130; }
  }
  if (shake > 0) { const fr = Math.floor(t * 24); pos.add(V(hash(fr) - .5, hash(fr + 99) - .5, 0).multiplyScalar(shake * .9)); }
  camera.position.copy(pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(look);
  const k = set.key, fc = focus || look;
  k.target.position.copy(fc); k.position.copy(fc).add(V(-60, 110, 50)); k.target.updateMatrixWorld();
  Object.assign(k.shadow.camera, { left: -span, right: span, top: span, bottom: -span }); k.shadow.camera.updateProjectionMatrix();
  post.dof.focus = camera.position.distanceTo(fc); post.dof.aper = aper; post.dof.maxCoc = 16;
}

// —— 2D layer ——
const ov = document.getElementById('ov'), g = ov.getContext('2d');
let DURS = {};
try { const r = await fetch('voices/dur.json'); if (r.ok) DURS = await r.json(); } catch (e) { }
const voDur = v => DURS[v.id] ?? v.text.length * .065;
function brickIcon(x, y, s = 1, col = '#f2cd37') {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.roundRect(0, 8, 58, 26, 5); g.fill();
  g.beginPath(); g.roundRect(7, 0, 18, 10, 3); g.roundRect(33, 0, 18, 10, 3); g.fill(); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 28, 58, 6); g.restore();
}
function crownIcon(x, y, s, col) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath();
  g.moveTo(-24, 14); g.lineTo(-24, -10); g.lineTo(-12, 2); g.lineTo(0, -16); g.lineTo(12, 2); g.lineTo(24, -10); g.lineTo(24, 14); g.closePath(); g.fill();
  g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(-24, 8, 48, 6); g.restore();
}
function wrap(text, maxW) { const words = text.split(' '), lines = []; let cur = ''; for (const w of words) { const s = cur ? cur + ' ' + w : w; if (g.measureText(s).width > maxW && cur) { lines.push(cur); cur = w; } else cur = s; } lines.push(cur); return lines; }
function pill(text, yBottom) {
  g.font = '600 46px Fredoka'; const lines = wrap(text, 1300), tw = Math.max(...lines.map(l => g.measureText(l).width)), pw = tw + 150, ph = 30 + lines.length * 56, x = (W - pw) / 2, y = yBottom - ph;
  g.fillStyle = 'rgba(18,20,26,.62)'; g.beginPath(); g.roundRect(x, y, pw, ph, 40); g.fill();
  brickIcon(x + 30, y + ph / 2 - 17, 1);
  g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; lines.forEach((l, i) => g.fillText(l, x + 110, y + 15 + 28 + i * 56));
}
function stamp(t, t0, t1, text, col, w) {
  if (!inn(t, t0, t1)) return;
  const u = seg(q(t), t0, t0 + .2), s = u < 1 ? 2.2 - 1.2 * u : 1, a = 1 - seg(t, t1 - .4, t1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, 250); g.rotate(-.1); g.scale(s, s);
  g.lineWidth = 12; g.strokeStyle = col; g.beginPath(); g.roundRect(-w / 2, -95, w, 190, 30); g.stroke();
  g.fillStyle = col; g.font = '700 120px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 8); g.restore();
}
function burst(t, t0, x, y, text) {   // comic "BONK!"
  const u = seg(q(t), t0, t0 + .75); if (u <= 0 || u >= 1) return;
  const s = u < .2 ? .4 + 3 * u : 1, a = 1 - seg(u, .75, 1);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(-.15 + hash(t0) * .3); g.scale(s, s);
  g.fillStyle = '#ffd23a'; g.strokeStyle = '#1b1b22'; g.lineWidth = 8; g.beginPath();
  for (let k = 0; k < 24; k++) { const r = k % 2 ? 86 : 150, an = k / 24 * PI * 2; g.lineTo(Math.cos(an) * r * 1.25, Math.sin(an) * r * .85); }
  g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#e4231b'; g.font = '700 86px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#fff'; g.strokeText(text, 0, 6); g.fillText(text, 0, 6); g.restore();
}
function counter(t) {   // rival owners still in the fight
  if (!inn(t, 30.9, 68.8)) return;
  const a = seg(t, 30.9, 31.3) * (1 - seg(t, 68.4, 68.8));
  g.save(); g.globalAlpha = a; const x0 = W - 70 - 7 * 64 - 20, y0 = 60;
  g.fillStyle = 'rgba(18,20,26,.66)'; g.beginPath(); g.roundRect(x0, y0, 7 * 64 + 40, 126, 26); g.fill();
  g.fillStyle = '#ff7a6a'; g.font = '700 28px Fredoka'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('RIVAL OWNERS', x0 + 24, y0 + 30);
  for (let i = 0; i < 7; i++) {
    const shown = t >= OUT[i], gone = BONKED[i] && t >= BONKED[i] + .3, x = x0 + 52 + i * 64, y = y0 + 84;
    if (!shown) { g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 3; g.setLineDash([6, 6]); g.strokeRect(x - 24, y - 16, 48, 30); g.setLineDash([]); continue; }
    const pop = seg(t, OUT[i], OUT[i] + .25), sc = pop < 1 ? .5 + .7 * Math.sin(pop * PI * .75) : 1;
    crownIcon(x, y, sc, gone ? '#5a5f66' : '#f2cd37');
    if (gone) { g.strokeStyle = '#e4231b'; g.lineWidth = 7; g.beginPath(); g.moveTo(x - 20, y - 16); g.lineTo(x + 20, y + 16); g.moveTo(x + 20, y - 16); g.lineTo(x - 20, y + 16); g.stroke(); }
  }
  g.restore();
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ff5a3c'; g.fillText('SEASON 4', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(100 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(56 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  if (t < T.end) { const v = VO.find(v => t >= v.t - .05 && t < v.t + voDur(v) + .45); if (v) pill(v.text, H - 70); }
  if (t >= T.title[0] && t < T.title[1]) {
    const u = seg(q(t), T.title[0], T.title[0] + .25), s = u < 1 ? .6 + .5 * Math.sin(u * PI * .75) : 1, a = 1 - seg(t, T.title[1] - .3, T.title[1]);
    g.save(); g.globalAlpha = a; g.translate(W / 2, 240); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(18,20,26,.55)'; g.beginPath(); g.roundRect(-640, -175, 1280, 330, 40); g.fill();
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 26; g.shadowOffsetY = 6;
    titleBlock(0, 1);
    g.shadowBlur = 0; g.shadowOffsetY = 0; g.font = '600 36px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, 116); g.restore();
  }
  const ch = CHAPTERS.find(c => t >= c[0] && t < c[0] + 3.2);
  if (ch) {
    const u = seg(q(t), ch[0], ch[0] + .25), a = 1 - seg(t, ch[0] + 2.8, ch[0] + 3.2), dx = (1 - eo(u)) * -500;
    g.save(); g.globalAlpha = a; g.translate(70 + dx, 70);
    g.font = '700 30px Fredoka'; const w1 = g.measureText(ch[1]).width; g.font = '600 44px Fredoka'; const w2 = g.measureText(ch[2]).width;
    g.fillStyle = 'rgba(18,20,26,.66)'; g.beginPath(); g.roundRect(0, 0, Math.max(w1, w2) + 120, 124, 26); g.fill();
    brickIcon(26, 26, .8, '#c91a09');
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#f2cd37'; g.font = '700 30px Fredoka'; g.fillText(ch[1], 90, 40);
    g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(ch[2], 90, 88); g.restore();
  }
  counter(t);
  burst(t, T.draw + .05, 1560, 520, 'SHING!');
  burst(t, T.block, 1160, 330, 'CLANG!');
  T.bonk.forEach((b, k) => burst(t, b, [620, 980, 1340][k], [360, 300, 360][k], 'BONK!'));
  burst(t, T.slam, 960, 330, 'BOOM!');
  stamp(t, T.zero, 62.8, 'ZERO CASUALTIES!', '#2fbf4a', 1240);
  stamp(t, T.shrink, 93.2, 'SEALED!', '#1aa8d8', 720);
  stamp(t, 93.3, 97.0, 'VICTORY!', '#f2a81d', 760);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you next time!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32));
    g.restore();
  }
}
function render(t0) {
  const st = state(t0);
  cam(t0, st);
  post.composer.render();
  if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0);
}

// —— sound events (for mix.py) ——
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0]));
  A('whoosh', T.draw - .2, { v: .6 }); A('shing', T.draw + .05); A('shing', T.draw + .15, { v: .5 }); A('cheer', 23.8, { d: 1.8, v: .5 });
  A('creak', T.doors, { d: 1.0 }); A('thud', T.doors + 1.0, { v: .6 }); A('horn', 28.6, { v: .6 });
  A('march', 30.9, { d: 3.6, v: .7 });
  T.pop.forEach(p => { A('pop', p); A('poof', p, { v: .6 }); A('boing', p + .05, { v: .5 }); });
  A('horn', 41.0, { v: .7 }); A('march', T.charge, { d: 1.9, v: 1.0 }); A('cheer', T.charge + .2, { d: 1.6, v: .4 });
  A('clang', T.block); A('whoosh', T.block - .2, { v: .6 });
  A('zip', 49.0, { d: 1.1 }); A('splat', 49.55, { v: .7 });
  A('pop', T.toastUp); A('boing', T.toastUp + .05); A('whoosh', T.toastUp + .3, { v: .5 }); A('boing', T.bounce); A('thud', T.bounce, { v: .7 });
  T.bonk.forEach(b => { A('whoosh', b - .15, { v: .7 }); A('bonk', b); A('fall', b + .3, { v: .5 }); });
  A('zip', 54.2, { d: .4, v: .6 }); A('boing', 54.95, { v: .7 });
  A('ding', T.zero); A('cheer', T.zero + .1, { d: 3.2 });
  A('march', T.retreat, { d: 2.4, v: .6 }); A('creak', T.shut, { d: .5 }); A('thud', T.shut + .5);
  A('sting', T.peek); A('ding', T.peek + .5, { v: .5 });
  A('strain', 76.3, { d: 1.6 }); A('whoosh', 80.8, { v: .9 }); A('boom', T.slam); A('rumble', T.slam, { d: 1.6 });
  A('crack', T.crack, { d: 1.3 }); A('power', T.burst - .3, { d: 1.2 }); A('boom', T.burst, { v: .7 }); A('shimmer', T.burst + .1);
  A('rumble', T.scoop, { d: 2.7, v: .8 }); A('magic', T.seal); A('shimmer', T.seal + .2); A('suck', T.shrink, { d: .9 }); A('pop', T.gone - .05); A('ding', T.gone);
  A('cheer', 93.3, { d: 6 });
  for (const f of FW) { A('whoosh', f[0] - .7, { v: .4 }); A('firework', f[0]); }
  const last = {};
  for (let f = 0; f < DUR * 12; f++) {
    const t = f / 12; state(t);
    const figs = { ricky, steve, spider, toast }; owners.forEach((o, i) => figs['o' + i] = o);
    for (const [k, fig] of Object.entries(figs)) {
      if (!fig.root.visible) { last[k] = null; continue; }
      const l = fig.legs[0].rotation.x, s = Math.sign(l);
      if (last[k] != null && s !== 0 && s !== last[k] && Math.abs(l) > .05) A('step', t, { v: k[0] === 'o' ? .25 : .4 });
      if (s !== 0) last[k] = s;
    }
  }
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
