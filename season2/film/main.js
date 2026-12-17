// Battle for the Bed Base — season 2 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick } from './bricks.js';
import { DUR, T, VO, shotAt, q, qc, CHAPTERS, TITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP, MOMO, WALL, ground } from './set.js';
import { makeFig, walkPose, makeQuad, makeSword, CAST, COW, ZCOW, SHOULDER } from './figs.js';
import { makeRaptor, makeHelmet, makeStaff, addCollar, makePickaxe, makeBlock, BLOCK_H, makeBan, makeAura, makeStars } from './figs2.js';
import * as P from './props.js';

const QS = new URLSearchParams(location.search), LQ = QS.has('lq');
const W = 1920, H = 1080;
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
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const face = (ax, az, bx, bz) => Math.atan2(bx - ax, bz - az);
const inn = (t, a, b) => t >= a && t < b;
const HIDE = { x: 0, z: -900, vis: false };
const PI = Math.PI;

// —— cast ——
const add = o => { scene.add(o.root || o); return o; };
const spider = add(makeFig(CAST.spider)), janda = add(makeFig(CAST.janda)), crewA = add(makeFig(CAST.crewA)), weird = add(makeFig(CAST.weird));
const steve = add(makeFig(CAST.steve)), ricky = add(makeFig(CAST.ricky)), owner = add(makeFig(CAST.owner));
const villain = add(makeFig({ skin: '#7a6890', hands: '#2b2b33', shirt: '#2b2b33', shirt2: '#3a2f4a', sleeves: '#3a2f4a', arms: '#2b2b33', pants: '#1b1b22', shoes: '#111111', eyes: 'dots', eyeCol: '#ff2a4a', cape: '#4b1f6e', belt: '#8a52c9', chest: '#8a52c9', scale: 1.3 }));
const helmet = makeHelmet(); villain.head.add(helmet.root);
const staff = makeStaff(); staff.root.rotation.x = PI / 2; staff.root.position.set(0, -.2, 0); villain.arms[1].hand.add(staff.root);
const ZSPEC = [CAST.zombie, { ...CAST.zombie, shirt: '#6b4f8a' }, { ...CAST.zombie, shirt: '#8a3a2a', pants: '#2a2d31' }, { ...CAST.zombie, shirt: '#2a6a3f' }];
const zs = [...Array(8)].map((_, i) => add(makeFig(ZSPEC[i % 4])));
const auras = zs.map(z => { const a = makeAura(); z.body.add(a); return a; });
const cow = add(makeQuad(COW)), zcow = add(makeQuad(ZCOW)); addCollar(cow); addCollar(zcow);
const raptor = add(makeRaptor());
const stars = makeStars(); scene.add(stars);
const swordS = makeSword(false), swordR = makeSword(false); steve.arms[1].hand.add(swordS); ricky.arms[1].hand.add(swordR);
for (const s of [swordS, swordR]) { s.position.set(0, -.3, .1); s.rotation.set(PI / 2 + .3, 0, 0); }
const pick = makePickaxe(); steve.arms[1].hand.add(pick); pick.position.set(0, -.2, .1); pick.rotation.set(PI / 2 + .2, 0, 0);
const blocks = [0, 1, 2].map(() => { const b = makeBlock(); scene.add(b); return b; });
const bans = [0, 1, 2, 3, 4].map(() => { const b = makeBan(); scene.add(b); return b; });
const beam = P.makeBeam(scene, 16, '#c06bff'), puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const cage = P.makeCage(10.5, 6.6, 10, 'iron'); scene.add(cage);
const shards = [...Array(14)].map((_, i) => { const c = ['#2b2b33', '#3a2f4a', '#8a52c9', '#4b1f6e'][i % 4]; const m = brick(i % 3 ? 1 : 2, 1, c); m.visible = false; scene.add(m); return m; });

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
const hop = (t, t0, d = .4, h = 1) => Math.sin(seg(t, t0, t0 + d) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const shakeHop = (t, k) => inn(t, 31.2, 34.2) ? Math.abs(Math.sin(t * 17 + k * 1.7)) * .7 * (1 - seg(t, 33.4, 34.2)) : 0;
// sword swing: arm angle around each hit time
function swingArm(t, hits, rest) {
  for (const h of hits) {
    if (inn(t, h - .4, h - .1)) return lerp(rest, -3.0, ss(seg(t, h - .4, h - .15)));
    if (inn(t, h - .1, h + .1)) return lerp(-3.0, -.5, seg(t, h - .1, h + .02));
    if (inn(t, h + .1, h + .45)) return lerp(-.5, rest, seg(t, h + .1, h + .45));
  }
  return rest;
}
const GATE_S = [-1.6, 8.6], GATE_R = [1.6, 8.6];
const HITS_S = [26.0, 27.5, 28.9], HITS_R = [26.7, 28.15, 28.9];

// zombies: swarm spot, hit time, landing spot
const ZW = [[-1.6, 11.6], [1.6, 11.6], [-3.6, 14.2], [3.6, 14.2], [-9, 9.7], [-12.5, 9.7], [9, 9.7], [12.5, 9.7]];
const ZH = [26.0, 26.7, 27.5, 28.15, 28.9, 28.95, 29.0, 29.05];
const ZL = [[-8.5, 18.5], [13, 21], [-13, 24], [17.5, 17], [-17, 13.5], [-21.5, 19], [20.5, 25], [23.5, 12.5]];
const ZC = [[16.6, 13.4], [18.9, 13.4], [21.2, 13.4], [23.5, 13.4], [16.6, 16.6], [18.9, 16.6], [21.2, 16.6], [23.5, 16.6]];
const CAGE = [20, 15];
function zombieAt(t, i) {
  if (t < 8) return HIDE;
  const [wx, wz] = ZW[i], h = ZH[i], [lx, lz] = ZL[i];
  const sc = 1 + .3 * ss(seg(t, 18.4, 22.4));
  if (t < h) {
    let p;
    const arrive = 16.4 + i * .15;
    if (i === 2 && t > 26.4) { const r = route(t, [[26.4, wx, wz, PI], [26.6, wx, wz, null], [27.15, -1.6, 11.6, PI], [30, -1.6, 11.6, PI]]); p = figAt(r, { stride: 2 }); }
    else if (i === 3 && t > 27.0) { const r = route(t, [[27.0, wx, wz, PI], [27.2, wx, wz, null], [27.8, 1.6, 11.6, PI], [30, 1.6, 11.6, PI]]); p = figAt(r, { stride: 2 }); }
    else { const sx = wx * 1.35 + (hash(i) - .5) * 4, sz = 40 + hash(i * 3.3) * 8; const r = route(t, [[8, sx, sz, PI], [8.2 + i * .1, sx, sz, null], [arrive, wx, wz, PI], [40, wx, wz, PI]]); p = figAt(r, { stride: 2.2, amp: .45 }); }
    p.armL = [-1.57 + Math.sin(t * 6 + i) * .15, .05]; p.armR = [-1.57 - Math.sin(t * 6 + i) * .15, .05];
    if (t > 16.4 + i * .15 && i >= 4) { p.lean = .12; p.armL = [-2.3 + Math.sin(t * 9 + i) * .4, .1]; p.armR = [-2.3 - Math.sin(t * 9 + i) * .4, .1]; p.bob = Math.abs(Math.sin(t * 9 + i)) * .3; }
    p.look = Math.sin(t * 2 + i) * .2; p.scale = sc; p.y += shakeHop(t, i);
    return p;
  }
  // knocked flying, then lying on the ground until the round-up
  const sx0 = i === 2 ? -1.6 : i === 3 ? 1.6 : wx, sz0 = i === 2 || i === 3 ? 11.6 : wz;
  const u = seg(t, h, h + .75), gy = ground(lx, lz);
  if (t < 93.8) {
    const p = { x: lerp(sx0, lx, u), z: lerp(sz0, lz, u), ry: PI, scale: 1.3, armL: [-2.6, .5], armR: [-2.6, .5] };
    p.y = lerp(ground(sx0, sz0), gy, u) + Math.sin(u * PI) * 7 + (u >= 1 ? .25 : 0);
    p.lean = u < 1 ? -u * (PI * 2 + 1.5) : -1.5; p.legs = [.3, -.3];
    p.y += shakeHop(t, i) * .5;
    if (u >= 1 && inn(t, 89.8, 93.8)) p.look = Math.sin(t * 3 + i) * .3;
    return p;
  }
  // stand up dizzy, march into the cage
  const up = ss(seg(t, 93.8 + i * .08, 94.6 + i * .08));
  const [cx, cz] = ZC[i];
  if (up < 1) return { x: lx, z: lz, y: gy + .25 * (1 - up), ry: PI, lean: -1.5 * (1 - up), scale: lerp(1.3, 1, up), armL: [-1.57, .1], armR: [-1.57, .1], roll: Math.sin(t * 8 + i) * .1 * up };
  const r = route(t, [[94.7 + i * .08, lx, lz, null], [96.9 + i * .05, cx, cz, null], [97.1 + i * .05, cx, cz, PI], [DUR, cx, cz, PI]]);
  const p = figAt(r, { stride: 2.2, amp: .45 }); p.armL = p.armR = [-1.57, .05]; p.look = Math.sin(t * 2 + i) * .3;
  if (!r.moving) p.roll = Math.sin(t * 3 + i) * .06;
  return p;
}

const CREW = { spider: [0, 30], janda: [-6, 33], crewA: [6, 33], weird: [11, 31] };
const CREW_R = { spider: [0, 22], janda: [-5, 23], crewA: [5, 23], weird: [9.5, 22.5] };
const CREW_A = { spider: [0, 15.2], janda: [-5.2, 15], crewA: [5.2, 15], weird: [9.8, 15.4] };
const CREW_ORDER = ['spider', 'janda', 'crewA', 'weird'];
function crewAt(t, who) {
  const k = CREW_ORDER.indexOf(who), [cx, cz] = CREW[who], [rx, rz] = CREW_R[who], [ax, az] = CREW_A[who];
  if (t < 8) return HIDE;
  const vanish = 84.0 + k * .15; if (t >= vanish + .45) return HIDE;
  let p;
  if (t < 64.8) {
    const r = route(t, [[8, cx * 1.2, cz + 18, PI], [8.1, cx * 1.2, cz + 18, null], [12.3 + k * .2, cx, cz, PI], [64.8, cx, cz, PI]]);
    p = figAt(r, { stride: 2.6 });
    if (!r.moving) {
      p.armL = [-.3, .3]; p.armR = [-.3, .3];
      if (who === 'spider' && inn(t, 13, 24)) p.armR = [-1.6, 0];
      if (inn(t, 36.4, 38.4) || inn(t, 44, 47)) { p.armL = p.armR = [-.2, 2.4 + Math.sin(t * 11 + k) * .3]; p.y += Math.abs(Math.sin(t * 8 + k)) * .5; }
      if (inn(t, 26, 31) || inn(t, 62.4, 64.8)) { p.armL = p.armR = [-2.6, .6]; p.lean = -.12; p.look = Math.sin(t * 9 + k) * .3; }
    }
  } else if (t < 76.2) {
    const r = route(t, [[64.8, cx, cz, PI], [65.0 + k * .15, cx, cz, null], [67.8 + k * .1, rx, rz, PI], [76.2, rx, rz, PI]]);
    p = figAt(r, { stride: 2.6 });
    if (who === 'spider') { p.armR = [-2.8 + Math.sin(t * 7) * .3, .1]; }
    else if (!r.moving) { p.armL = p.armR = [-1.2, .2]; }
  } else if (t < 80.1) {
    const r = route(t, [[76.2, rx, rz, PI], [76.5 + k * .1, rx, rz, null], [79.4 + k * .1, ax, az, PI], [86, ax, az, PI]]);
    p = figAt(r, { stride: 3, amp: .75 }); p.lean = r.moving ? .22 : 0;
    if (r.moving) { p.armL = [-1.4, .3]; p.armR = [-1.4, .3]; }
  } else {
    p = stand(ax, az, PI, { armL: [-2.7, .5], armR: [-2.7, .5], lean: -.1 });
    if (t > 82.6 + k * .15) { p.look = Math.sin(t * 14 + k) * .15; }
    if (t > vanish) { const u = seg(t, vanish, vanish + .45); p.scale = 1 - u; p.y += u * 2; }
  }
  if (who === 'weird') p.roll = (p.roll || 0) + Math.sin(t * 5) * .06;
  p.y += shakeHop(t, k + 9);
  return p;
}

function steveAt(t) {
  const [gx, gz] = GATE_S;
  let p;
  if (t < 25.6) {
    p = stand(gx, gz, 0, { armR: [-1.2, .1], armL: [-.3, .2] });
    if (inn(t, 22.6, 25.6)) { const u = ss(seg(t, 22.9, 23.4)); p.armR = [lerp(-1.2, -2.9, u), .1]; p.armL = [-.6, .3]; p.nod = -.1; }
    if (t > 14 && t < 22) p.look = Math.sin(t * .8) * .25;
  } else if (t < 31) {
    p = stand(gx, gz, 0, { armL: [-.6, .4] });
    p.armR = [swingArm(t, HITS_S, -1.2), .1];
    if (inn(t, 28.55, 29.25)) { p.ry = -ss(seg(t, 28.55, 29.2)) * PI * 2; p.armR = [-1.57, 1.3]; p.armL = [-1.2, .9]; }
    if (t > 29.6) { p.armR = [-2.9, .1]; p.armL = [-.2, 2.3]; p.y += hop(t, 29.7, .4, .8); }
  } else if (t < 54.5) {
    p = stand(gx, gz, t < 34.2 ? 0 : face(gx, gz, 26, 4), { armR: [-1.2, .1], armL: [-.6, .5] });
    p.y += shakeHop(t, 2); if (inn(t, 31.2, 34.2)) { p.armL = [-.3, 1.3]; p.armR = [-1.0, 1.0]; }
    if (inn(t, 36.2, 38.6)) { p.lean = -.12; p.armL = [-1.4, .5]; }
  } else if (t < 57.3) {
    const r = route(t, [[54.5, gx, gz, 0], [54.7, gx, gz, null], [55.4, 2, 5.5, null], [56.6, 12, 3, null], [56.9, 12, 3, PI / 2], [60, 12, 3, PI / 2]]);
    p = figAt(r, { stride: 2.6 }); p.armR = [-1.6, .1];
  } else if (t < 64.8) {
    if (t < 59.2) {   // throws three blocks onto the tower
      p = stand(12, 3, face(12, 3, 20.5, 13.5), { armL: [-.4, .3], armR: [-1.0, .1] });
      for (const tk of [57.75, 58.25, 58.75]) if (inn(t, tk - .2, tk + .15)) p.armL = [lerp(-.4, -2.4, seg(t, tk - .2, tk)), .3];
    } else if (t < 60.7) {   // hops onto the wall and crouches
      const u = seg(t, 59.25, 59.7);
      p = { x: lerp(12, 14.9, u), z: 3, y: lerp(TOP, TOP + 2 * BRICK, u) + Math.sin(u * PI) * 2.4, ry: PI / 2, armR: [-1.4, .1], armL: [-.8, .4] };
      if (t > 59.7) { p.y = TOP + 2 * BRICK; p.sit = .25 * ss(seg(t, 60.2, 60.6)); p.armR = [-2.9, .1]; }
    } else if (t < 61.9) {   // leaps at the raptor's head, pickaxe swing
      const u = seg(t, 60.7, 61.9), J = JUMP;
      p = { x: lerp(14.9, J.land[0], u), z: lerp(3, J.land[1], u), y: lerp(TOP + 2 * BRICK, TOP, u) + Math.sin(u * PI) * J.h, ry: face(14.9, 3, J.land[0], J.land[1]), legs: [-.6, .6] };
      p.armR = [t < 61.25 ? lerp(-1.6, -3.1, seg(t, 60.75, 61.2)) : lerp(-3.1, -.4, seg(t, 61.25, 61.42)), .1]; p.armL = [-2.4, .6];
    } else {
      p = stand(JUMP.land[0], JUMP.land[1], face(JUMP.land[0], JUMP.land[1], 25, 6), { armR: [-.8, .1], armL: [-.3, .2] });
      if (t > 62.6) { p.armR = [-2.9, .1]; p.armL = [-.2, 2.3]; p.y += hop(t, 62.7, .4, .9); p.ry = face(JUMP.land[0], JUMP.land[1], 10, 30); }
    }
  } else if (t < 68.7) {
    const L = JUMP.land;
    if (t < 66.0) { const r = route(t, [[64.8, L[0], L[1], null], [65.0, L[0], L[1], null], [66.0, 16.9, 3, null]]); p = figAt(r, { stride: 2.6 }); }
    else if (t < 66.7) { const u = seg(t, 66.0, 66.7); p = { x: lerp(16.9, 12.8, u), z: lerp(3, 2, u), y: TOP + Math.sin(u * PI) * 4.5, ry: -PI / 2, legs: [-.5, .5], armL: [-2.5, .3], armR: [-2.5, .3] }; }
    else { const r = route(t, [[66.7, 12.8, 2, -PI / 2], [66.8, 12.8, 2, null], [68.4, 6, -1.5, null], [68.7, 6, -1.5, face(6, -1.5, -2, -5.5)]]); p = figAt(r, { stride: 2.6 }); p.armR = [-1.2, .1]; }
  } else if (t < 76.2) {
    const r = route(t, [[68.7, 6, -1.5, null], [69.0, 6, -1.5, null], [71.5, .2, -3.2, null], [71.7, .2, -3.2, face(.2, -3.2, -2, -5.5)], [80, .2, -3.2, face(.2, -3.2, -2, -5.5)]]);
    p = figAt(r, { stride: 3, amp: .7 }); p.armR = [r.moving ? -1.8 : -1.2, .1]; p.lean = r.moving ? .2 : 0;
    if (t > 72.3) p.armR = [swingArm(t, [73.1], -1.2), .1];
    if (t > 74.6) { p.armR = [-2.9, .1]; p.armL = [-.2, 2.3]; p.y += hop(t, 74.7, .4, .8); }
  } else if (t < 85.2) {
    const r = route(t, [[76.2, .2, -3.2, null], [76.4, .2, -3.2, null], [78.6, -2.6, 6.6, null], [78.9, -2.6, 6.6, 0], [90, -2.6, 6.6, 0]]);
    p = figAt(r, { stride: 3 }); p.armR = [-1.4, .1];
    if (t > 80.6) p.armR = [-2.0, .1];
  } else if (t < 89.8) {
    p = stand(-2.8, 11.4, .1, {}); p.armR = [-2.9, .1]; p.armL = [-.2, 2.5 + Math.sin(t * 10) * .2]; p.y += Math.abs(Math.sin(t * 6.5)) * .7;
  } else if (t < 93.6) {
    const r = route(t, [[89.8, -2.8, 11.4, null], [90.2, -2.8, 11.4, null], [92.6, -6, 15.6, null], [93, -6, 15.6, face(-6, 15.6, -8.5, 18.5)]]); p = figAt(r); p.armR = [-1.0, .1];
  } else {
    const r = route(t, [[93.6, -6, 15.6, null], [94.8, -6, 15.6, null], [96.8, 11.6, 11.6, null], [97.2, 11.6, 11.6, face(11.6, 11.6, CAGE[0], CAGE[1])], [99, 11.6, 11.6, face(11.6, 11.6, CAGE[0], CAGE[1])], [99.6, 11.6, 11.6, .35]]);
    p = figAt(r); p.armR = [-1.0, .1];
    if (inn(t, 97.2, 98.2)) p.armL = [-1.6, -.3];
    if (t > 101.3) { p.armL = [-.2, 2.6 + Math.sin(t * 9) * .35]; }
  }
  p.blink = blink(t, 6);
  return p;
}
function rickyAt(t) {
  const [gx, gz] = GATE_R;
  let p;
  if (t < 25.6) {
    p = stand(gx, gz, 0, { armR: [-1.2, .1], armL: [-.3, .2] });
    if (inn(t, 22.6, 25.6)) { const u = ss(seg(t, 23.0, 23.5)); p.armR = [lerp(-1.2, -2.9, u), .1]; p.armL = [-.6, .3]; }
    if (t > 14 && t < 22) p.look = -Math.sin(t * .9) * .25;
  } else if (t < 31) {
    p = stand(gx, gz, 0, { armL: [-.6, .4] });
    p.armR = [swingArm(t, HITS_R, -1.2), .1];
    if (inn(t, 28.55, 29.25)) { p.ry = ss(seg(t, 28.55, 29.2)) * PI * 2; p.armR = [-1.57, 1.3]; p.armL = [-1.2, .9]; }
    if (t > 29.6) { p.armR = [-2.9, .1]; p.armL = [-.2, 2.3]; p.y += hop(t, 29.8, .4, .8); }
  } else if (t < 48.8) {
    p = stand(gx, gz, t < 38.6 ? (t < 34.2 ? 0 : face(gx, gz, 26, 4)) : 0, { armR: [-1.2, .1], armL: [-.6, .5] });
    p.y += shakeHop(t, 3); if (inn(t, 31.2, 34.2)) { p.armL = [-.3, 1.3]; p.armR = [-1.0, 1.0]; }
    if (t > 43.5) { p.ry = face(gx, gz, -8, -6.5); p.look = .2; }
  } else if (t < 54.5) {
    if (t < 51.2) { const r = route(t, [[48.9, gx, gz, null], [49.0, gx, gz, null], [50.3, -4, 2, null], [51.2, -10.5, -1.5, null]]); p = figAt(r, { stride: 3, amp: .75 }); p.lean = .2; p.armR = [-1.6, .1]; p.armL = [-1.4, .3]; }
    else if (t < 51.85) { const u = seg(t, 51.2, 51.85); p = { x: lerp(-10.5, -8.4, u), z: lerp(-1.5, -5.4, u), y: TOP + Math.sin(u * PI) * 2.2, ry: face(-10.5, -1.5, -8, -6.5), lean: .9 * u, armL: [-2.9, .3], armR: [-2.9, .3], legs: [.6, -.3] }; }
    else {
      const u = ss(seg(t, 51.85, 52.4));
      p = stand(-8.4, -5.4, face(-8.4, -5.4, -12.2, -10.8), { lean: .9 * (1 - u), armL: [-.4, .3], armR: [-1.2, .1] });
      if (t > 52.4) p.ry = face(-8.4, -5.4, -12.2, -10.8);
      if (t > 53.2) { p.armL = [-1.8 + Math.sin(t * 8) * .25, .2]; p.nod = .2; }
    }
  } else if (t < 64.8) {
    p = stand(-9.6, -7.2, face(-9.6, -7.2, -12.2, -10.8), { armL: [-1.4 + Math.sin(t * 6) * .3, .2], armR: [-1.2, .1] });
    if (t > 62.4) { p.ry = face(-9.6, -7.2, 0, 10); p.armL = [-.2, 2.3]; p.y += hop(t, 62.6, .4, .7); }
  } else if (t < 68.7) {
    const r = route(t, [[64.8, -9.6, -7.2, null], [65.6, -9.6, -7.2, null], [66.8, -8, -3.4, null], [67.1, -8, -3.4, face(-8, -3.4, -2, -5.5)], [70, -8, -3.4, face(-8, -3.4, -2, -5.5)]]);
    p = figAt(r); p.armR = [-1.3, .1];
  } else if (t < 76.2) {
    const r = route(t, [[68.7, -8, -3.4, null], [69.0, -8, -3.4, null], [71.5, -4.2, -3.2, null], [71.7, -4.2, -3.2, face(-4.2, -3.2, -2, -5.5)], [80, -4.2, -3.2, face(-4.2, -3.2, -2, -5.5)]]);
    p = figAt(r, { stride: 3, amp: .7 }); p.armR = [r.moving ? -1.8 : -1.2, .1]; p.lean = r.moving ? .2 : 0;
    if (t > 72.3) p.armR = [swingArm(t, [73.05], -1.2), .1];
    if (t > 74.6) { p.armR = [-2.9, .1]; p.armL = [-.2, 2.3]; p.y += hop(t, 74.8, .4, .8); }
  } else if (t < 85.2) {
    const r = route(t, [[76.2, -4.2, -3.2, null], [76.4, -4.2, -3.2, null], [78.6, 2.6, 6.6, null], [78.9, 2.6, 6.6, 0], [90, 2.6, 6.6, 0]]);
    p = figAt(r, { stride: 3 }); p.armR = [-1.4, .1]; if (t > 80.6) p.armR = [-2.0, .1];
  } else if (t < 89.8) {
    p = stand(2.8, 11.4, -.1, {}); p.armR = [-2.9, .1]; p.armL = [-.2, 2.5 + Math.sin(t * 10 + 1) * .2]; p.y += Math.abs(Math.sin(t * 6.5 + 1)) * .7;
  } else if (t < 93.6) {
    const r = route(t, [[89.8, 2.8, 11.4, null], [90.3, 2.8, 11.4, null], [92.6, 5, 16, null], [93, 5, 16, face(5, 16, 13, 21)]]); p = figAt(r); p.armR = [-1.0, .1];
  } else {
    const r = route(t, [[93.6, 5, 16, null], [94.9, 5, 16, null], [96.8, 12.2, 18.6, null], [97.2, 12.2, 18.6, face(12.2, 18.6, CAGE[0], CAGE[1])], [99, 12.2, 18.6, face(12.2, 18.6, CAGE[0], CAGE[1])], [99.6, 12.2, 18.6, .5]]);
    p = figAt(r); p.armR = [-1.0, .1];
    if (t > 101.3) { p.armL = [-.2, 2.6 + Math.sin(t * 9 + 2) * .35]; }
  }
  p.blink = blink(t, 7);
  return p;
}
function ownerAt(t) {
  if (t < 80.5) return HIDE;
  let p;
  if (t < 85.2) {
    const f = ss(seg(t, 80.7, 81.4));
    p = stand(0, 10.6, 0, { armL: [-.3, .3], armR: [-.3, .3] }); p.y += f * 1.4 + Math.sin(t * 3) * .15;
    const u = ss(seg(t, 81.7, 82.2)); p.armL = p.armR = [lerp(-.3, -2.8, u), lerp(.3, .6, u)];
    if (t > 84.7) { p.armL = p.armR = [-.3, .3]; }
  } else if (t < 89.8) {
    p = stand(0, 13.6, PI * 0 + .0, { armL: [-.2, 2.4], armR: [-.2, 2.4] }); p.y += Math.abs(Math.sin(t * 6.5 + 2)) * .5;
  } else if (t < 93.6) {
    const r = route(t, [[89.8, 0, 13.6, null], [90.4, 0, 13.6, null], [92.8, 0, 17.4, null], [93.1, 0, 17.4, .6]]); p = figAt(r);
  } else {
    p = stand(0, 17.4, face(0, 17.4, CAGE[0], CAGE[1]));
    if (inn(t, 97.0, 98.4)) { const u = ss(seg(t, 97.0, 97.3)); p.armR = [lerp(0, -2.2, u), -.2]; }
    if (t > 99) p.ry = lerpAng(face(0, 17.4, CAGE[0], CAGE[1]), .2, ss(seg(t, 99, 99.6)));
    if (t > 101.3) { p.armR = [-.2, 2.6 + Math.sin(t * 9 + 4) * .35]; }
  }
  p.blink = blink(t, 5);
  return p;
}
function villainAt(t) {
  if (t < 39.2 || t >= 73.95) return HIDE;
  let p;
  if (t < 42) {
    const u = ss(seg(t, 39.3, 40.1));
    p = stand(-6, -3, PI * .9, { armR: [-1.0, .15], armL: [-.4, .3] }); p.y = TOP - (1 - u) * 11;
    if (t > 40.3) p.look = Math.sin((t - 40.3) * 2.2) * .5;
  } else if (t < 51.85) {
    const r = route(t, [[42, -6, -3, null], [42.1, -6, -3, null], [43.6, -8, -6.5, null], [43.9, -8, -6.5, face(-8, -6.5, -12.2, -10.8)], [60, -8, -6.5, face(-8, -6.5, -12.2, -10.8)]]);
    p = figAt(r, { stride: 2.8 }); p.armR = [-1.0, .15];
    if (t > 44.4) { const u = ss(seg(t, 44.4, 45.0)); p.armR = [lerp(-1.0, -1.9, u), .15]; p.armL = [lerp(-.4, -1.3, u), .5]; p.lean = .08; }
  } else if (t < 65.5) {
    const u = seg(t, 51.85, 52.5);
    p = { x: lerp(-8, -5.5, u), z: lerp(-6.5, -11, u), ry: face(-10.5, -1.5, -8, -6.5) + PI, armL: [-2.6, .5], armR: [-2.6, .5] };
    p.y = TOP + Math.sin(u * PI) * 2.5 + (u >= 1 ? .3 : 0); p.lean = -1.5 * Math.min(1, u * 1.2);
    if (inn(t, 61.5, 62.6)) p.y += Math.abs(Math.sin(t * 15)) * .3;
  } else if (t < 68.7) {
    const up = ss(seg(t, 65.5, 66.4));
    if (up < 1) p = { x: -5.5, z: -11, y: TOP + .3 * (1 - up), ry: face(-10.5, -1.5, -8, -6.5) + PI, lean: -1.5 * (1 - up), armL: [-1.0, .3], armR: [-1.0, .3] };
    else { const r = route(t, [[66.4, -5.5, -11, null], [66.5, -5.5, -11, null], [67.9, -2, -5.5, null], [68.2, -2, -5.5, 0], [80, -2, -5.5, 0]]); p = figAt(r, { stride: 2.8 }); p.armR = r.moving ? [-1.0, .15] : [-2.8 + Math.sin(t * 6) * .2, .15]; }
  } else {
    p = stand(-2, -5.5, 0, { armR: [-1.6, .15], armL: [-.5, .4] }); p.look = Math.sin(t * 2.4) * .35;
    if (t > 72.4) { p.armR = [-2.8, .15]; p.look = 0; }
    if (t > 73.25) { p.lean = -.25 * ss(seg(t, 73.25, 73.5)); p.armL = p.armR = [-1.0, 1.1]; p.look = Math.sin(t * 30) * .15; }
  }
  p.blink = blink(t, 8);
  return p;
}
// raptor
const R0 = [26, 4], RB = [23.8, 7.2];
const JUMP = { land: [18.6, 8.6], h: 7 };
function raptorAt(t) {
  if (t < 34.2) return HIDE;
  if (t >= 84.5 + .45) return HIDE;
  let p;
  if (t < 36.2) { const u = seg(t, 34.2, 36.2), x = lerp(75, R0[0], u); p = { x, z: R0[1], y: ground(x, R0[1]), ry: -PI / 2, moving: true, gait: (x - 75) / -3.2, tailT: t }; }
  else if (t < 59.1) {
    p = { x: R0[0], z: R0[1], y: TOP, ry: -PI / 2, tailT: t, jaw: .08 + Math.sin(t * 2) * .05 };
    if (inn(t, 36.2, 37.6)) { const u = Math.sin(seg(t, 36.2, 37.6) * PI); p.headUp = .75 * u; p.jaw = .9 * u; p.pitch = -.12 * u; }
    for (const s of [37.85, 38.3, 56.3, 56.75]) if (inn(t, s - .15, s + .1)) p.jaw = Math.sin(seg(t, s - .15, s + .1) * PI) * .8;
    if (inn(t, 54.5, 57.3)) { p.headUp = -.25; p.ry = -PI / 2 - .2; }
    if (inn(t, 57.3, 59.1)) p.look = lerpAng(0, .7, ss(seg(t, 57.5, 58.2)));
    if (inn(t, 31.2, 34.2)) p.bob = 0;
  } else if (t < 61.45) {
    const r = route(t, [[59.1, R0[0], R0[1], -PI / 2 + .7], [59.2, R0[0], R0[1], null], [59.8, RB[0], RB[1], null], [60, RB[0], RB[1], face(RB[0], RB[1], 20.5, 13.5)]]);
    p = { x: r.x, z: r.z, y: TOP, ry: r.ry, moving: r.moving, gait: r.d / 1.2, tailT: t };
    if (t > 59.8) { const b = seg(t, 59.8, 60.25); p.headUp = -.55 * Math.sin(Math.min(1, b * 1.3) * PI * .5); p.jaw = b < .8 ? .9 * b / .8 : .9 * (1 - (b - .8) / .2); }
    if (t > 60.25) { p.headUp = -.45 + seg(t, 60.25, 61) * .35; p.jaw = Math.abs(Math.sin(t * 12)) * .25; }
  } else {
    const f = ss(seg(t, 61.55, 62.35));
    p = { x: RB[0], z: RB[1], y: TOP - f * 1.5, ry: face(RB[0], RB[1], 20.5, 13.5), tailT: t * (1 - f), roll: -f * 1.35, headUp: lerp(-.1, .15, f), jaw: .35 * f, fallen: f > .5 };
    if (inn(t, 61.45, 61.6)) p.headUp = -.35;
    if (t > 84.5) { const u = seg(t, 84.5, 84.95); p.y += u * 2; }
  }
  return p;
}
function cowAt(t) {
  let p;
  if (t < 42.4) p = { x: -9, z: -8.5, ry: .3, headDown: .5 + Math.sin(t * 1.5) * .1 };
  else if (t < 85.2) {
    const u = ss(seg(t, 42.6, 44.2));
    p = { x: lerp(-9, -12.2, u), z: lerp(-8.5, -10.8, u), ry: face(-12.2, -10.8, -8, -6.5), gait: u * 8, gaitAmp: u > 0 && u < 1 ? .4 : 0, headDown: -.15 };
    if (t > 45.2 && t < 51.9) { p.roll = Math.sin(t * 22) * .05; p.headDown = -.3; }
    if (t > 52.1) { p.headDown = Math.sin(t * 3) * .1; p.look = Math.sin(t * 2) * .3; p.ry = face(-12.2, -10.8, -9.6, -7.2); }
  } else if (t < 89.8) p = { x: -6.4, z: 12.6, ry: .5, headDown: -.1 + Math.abs(Math.sin(t * 6.5)) * .15 };
  else if (t < 93.6) { const r = route(t, [[89.8, -6.4, 12.6, .5], [90.3, -6.4, 12.6, null], [92.6, -9.5, 15, null], [93, -9.5, 15, .8]]); p = { x: r.x, z: r.z, ry: r.ry, gait: r.d * 1.2, gaitAmp: r.moving ? .45 : 0 }; }
  else p = { x: -9.5, z: 15, ry: .8, headDown: .4 + Math.sin(t * 1.5) * .1 };
  p.y = ground(p.x, p.z) + shakeHop(t, 5) * .6;
  return p;
}

// —— state ——
function state(t0) {
  const t = q(t0), st = shotAt(t0);
  steve.pose(steveAt(t)); ricky.pose(rickyAt(t)); owner.pose(ownerAt(t)); villain.pose(villainAt(t));
  spider.pose({ ...crewAt(t, 'spider'), blink: blink(t, 1) }); janda.pose({ ...crewAt(t, 'janda'), blink: blink(t, 2) }); crewA.pose(crewAt(t, 'crewA')); weird.pose({ ...crewAt(t, 'weird'), blink: blink(t, 4) });
  zs.forEach((z, i) => z.pose(zombieAt(t, i)));
  auras.forEach((a, i) => { const on = seg(t, 18.4, 21.5) * (1 - seg(t, ZH[i], ZH[i] + .2)); a.material.opacity = on * (.07 + .03 * Math.sin(t0 * 8 + i)); a.visible = on > .01; });
  // weapons
  swordS.visible = !(inn(t, 54.5, 66.7)); pick.visible = inn(t, 54.5, 66.7);
  // cow / zombie-cow flicker while the villain's beam is on
  const cp = cowAt(t); let zc = false;
  if (inn(t, 46.0, 51.9)) { const k = seg(t, 46.0, 51.5), fr = Math.floor(t * 12); zc = hash(fr * 1.37) < .15 + k * .7; }
  cow.pose(zc ? HIDE : cp); zcow.pose(zc ? cp : HIDE);
  // raptor + dizzy stars
  const rp = raptorAt(t); raptor.pose(rp.vis === false ? rp : { ...rp, vis: true });
  stars.visible = inn(t, 62.3, 84.5);
  if (stars.visible) { raptor.root.updateMatrixWorld(true); stars.position.copy(raptor.head.getWorldPosition(V(0, 0, 0))).add(V(0, 3.2, 0)); stars.rotation.y = t * 4; }
  // helmet: splits in two at the slice
  if (t < 73.25) { helmet.halves.forEach(h => { if (h.parent !== helmet.root) helmet.root.add(h); h.position.set(0, 0, 0); h.rotation.set(0, 0, 0); h.scale.setScalar(1); }); }
  else helmet.halves.forEach((h, i) => {
    if (h.parent !== scene) scene.add(h);
    const sx = i ? 1 : -1, u = seg(t, 73.25, 74.1), y0 = TOP + SHOULDER * 1.3;
    h.position.set(-2 + sx * u * 5, Math.max(TOP, y0 + Math.sin(u * PI) * 3 - u * u * (y0 - TOP)), -5.5 + u * 1.5); h.rotation.set(0, sx * u * .8, sx * u * 1.6); h.scale.setScalar(1.3);
  });
  helmet.visor.material.emissiveIntensity = 2.2 + Math.sin(t0 * 6) * .6;
  staff.orb.material.emissiveIntensity = 1.6 + Math.sin(t0 * 5) * .5 + (inn(t0, 45.2, 51.85) ? 1.2 : 0);
  // villain's beam on the cow
  villain.root.updateMatrixWorld(true);
  const orbW = staff.orb.getWorldPosition(V(0, 0, 0));
  beam.update(t0, 45.2, 6.65, orbW, V(-12.2, TOP + 3.5, -10.8));
  // villain breaks into bricks
  shards.forEach((m, i) => {
    const t1 = 73.95; m.visible = t >= t1 && t < 89.8; if (!m.visible) return;
    const a = i / shards.length * PI * 2 + hash(i) * .5, sp = 5 + hash(i * 3.3) * 6, vy = 9 + hash(i * 7.1) * 8, dt = t - t1;
    const tl = 2 * vy / 40, k = Math.min(dt, tl), x = -2 + Math.cos(a) * sp * k, z = -5.5 + Math.sin(a) * sp * k, y = 4 + vy * k - 20 * k * k;
    m.position.set(x, Math.max(TOP, y), z); m.rotation.set(dt < tl ? dt * 8 + i : (i % 2) * PI / 2, a * 3 + (dt < tl ? dt * 5 : 0), dt < tl ? dt * 6 : 0);
    if (dt >= tl) m.position.y = TOP + ((i % 2) ? .5 : 0);
  });
  // the block tower
  steve.root.updateMatrixWorld(true);
  blocks.forEach((b, k) => {
    const tk = 57.75 + k * .5, u = seg(t0, tk, tk + .4);
    b.visible = t0 >= tk && !(k === 2 && t0 >= 60.2) && t0 < 89.8;
    const end = V(20.5, TOP + k * BLOCK_H, 13.5), st0 = V(12.6, 7, 3.6);
    b.position.lerpVectors(st0, end, u); b.position.y += Math.sin(u * PI) * 6; b.rotation.set(0, (1 - u) * 3, (1 - u) * 2);
    if (k < 2 && inn(t0, 61.6, 62.6)) { b.rotation.z = Math.sin(seg(t0, 62.2, 62.6) * PI) * .1; }
  });
  // the cage (round-up)
  cage.visible = t >= 97.1; { const u = seg(t, 97.1, 97.75); cage.position.set(CAGE[0], TOP + (1 - u * u) * 26 + (u >= 1 ? Math.sin(seg(t, 97.75, 98.0) * PI) * .6 : 0), CAGE[1]); }
  // ban signs over the crew + the fallen raptor
  const banned = [spider, janda, crewA, weird, raptor];
  bans.forEach((b, k) => {
    const tk = 82.6 + k * .15, f = banned[k];
    b.visible = inn(t, tk, k === 4 ? 84.95 : 84.0 + k * .15 + .45) && f.root.visible;
    if (!b.visible) return;
    f.root.updateMatrixWorld(true);
    const top = k === 4 ? f.head.getWorldPosition(V(0, 0, 0)).add(V(0, 4, 0)) : f.root.position.clone().add(V(0, 10.5 * f.root.scale.y, 0));
    const pop = seg(t0, tk, tk + .2); b.position.copy(top); b.scale.setScalar((pop < 1 ? Math.sin(pop * PI * .75) * 1.25 : 1) * (k === 4 ? 1.8 : 1));
    b.rotation.set(0, Math.atan2(camera.position.x - top.x, camera.position.z - top.z), 0);
  });
  puffs.update(t);
  setDusk(set, scene, ss(seg(t0, 98.2, 103)));
  set.flag.rotation.y = Math.sin(t * 2) * .15;
  set.momo.head.rotation.set(0, 0, inn(t, 98.2, DUR) ? Math.sin(seg(t, 100.5, 103.5) * PI) * -.12 : 0);
  return st;
}
{
  const pf = (t, x, y, z, n = 14, c, s = 1) => puffs.add(t, V(x, y, z), n, c, s);
  pf(28.95, -6, 1.5, 11, 8, '#e8e8e8', .8); pf(28.95, 6, 1.5, 11, 8, '#e8e8e8', .8);
  ZH.forEach((h, i) => pf(h + .02, i === 2 ? -1.6 : i === 3 ? 1.6 : ZW[i][0], 4, i === 2 || i === 3 ? 11.6 : ZW[i][1], 8, '#9dff4a', .8));
  pf(36.2, 26, 1, 4, 14, '#c89b62', 1.4);
  pf(39.25, -6, 2, -3, 16, '#c06bff', 1.4);
  pf(51.85, -8, 4, -6.5, 14, '#c06bff', 1.1); pf(51.95, -12.2, 3, -10.8, 16, '#ffe14a', 1.2);
  for (let k = 0; k < 3; k++) pf(57.75 + k * .5 + .4, 20.5, TOP + k * BLOCK_H + 1, 13.5, 6, '#8a5a33', .6);
  pf(60.2, 20.5, 2 * BLOCK_H + 2, 13.5, 10, '#8a5a33', .9); pf(61.45, 21, 12, 11, 10, '#ffe14a', .8); pf(62.35, 24, 1, 9, 18, '#c89b62', 1.6);
  pf(73.25, -2, 7.5, -5.5, 10, '#c06bff', .9); pf(73.95, -2, 4, -5.5, 18, '#8a52c9', 1.4);
  pf(80.55, 0, 2, 10.6, 16, '#ffd84a', 1.2);
  CREW_ORDER.forEach((w, k) => pf(84.0 + k * .15 + .3, CREW_A[w][0], 4, CREW_A[w][1], 12, '#ff4a3a', 1.1));
  pf(84.75, RB[0], 3, RB[1], 18, '#ff4a3a', 1.8);
  pf(97.75, CAGE[0], 1, CAGE[1], 14, '#e8e8e8', 1.4);
}

// —— camera ——
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 38, focus = null, aper = 600, span = 40, shake = 0;
  switch (name) {
    case 'open': { const mh = V(MOMO.x + 1, 22, MOMO.z + 1); const w = eio(seg(t, 1.8, 6.8)); pos = V(-22, 24, -2).lerp(V(26, 34, 58), w); look = mh.clone().lerp(V(0, 3, 0), w); fov = 34; focus = mh.clone().lerp(V(0, 4, 4), ss(seg(t, 2.6, 6))); aper = lerp(600, 300, w); span = 80; break; }
    case 'crew': pos = V(-16, 5, 30).lerp(V(-15, 5.2, 27), u); look = V(2, 6, 38); fov = 40; focus = V(0, 5, 34); aper = 450; span = 50; break;
    case 'basewide': pos = V(-20, 26, 58).lerp(V(-8, 24, 56), u); look = V(0, 2, 8); fov = 38; focus = V(0, 3, 12); aper = 280; span = 60; break;
    case 'swarm': pos = V(-2, 20, -5).lerp(V(-1, 19, -3), u); look = V(0, 3, 16); fov = 40; focus = V(0, 6, 11); aper = 500; break;
    case 'hold': pos = V(0, 2.2, 3).lerp(V(0, 2.0, 2.2), u); look = V(0, 8, 9); fov = 42; focus = V(0, 7, 8.6); aper = 600; break;
    case 'swing': pos = V(0, 31, 30).lerp(V(0, 29, 28), u); look = V(0, 2, 11); fov = 42; focus = V(0, 5, 11); aper = 400; shake = Math.max(...ZH.map(h => seg(t, h, h + .05) * (1 - seg(t, h + .1, h + .35)))) * .6; break;
    case 'shake': pos = V(22, 18, 44); look = V(2, 3, 6); fov = 40; focus = V(0, 4, 8); aper = 300; span = 60; shake = inn(t, 31.2, 34.2) ? 1.3 * (1 - seg(t, 33.4, 34.2)) : 0; break;
    case 'raptor': pos = V(8, 6, 26).lerp(V(9, 6.5, 24), u); look = V(28, 10, 4).lerp(V(25, 12, 4), u); fov = 42; focus = raptor.root.position.clone().add(V(0, 9, 0)); aper = 400; span = 50; shake = inn(t, 34.6, 36.3) ? .4 : seg(t, 36.3, 36.4) * (1 - seg(t, 36.5, 37)) * 1.2; break;
    case 'villain': pos = V(7, 15, 6).lerp(V(6, 14.5, 5), u); look = V(-6, 5, -4); fov = 40; focus = V(-6, 6, -3); aper = 600; break;
    case 'cow': pos = V(-13, 12, 5).lerp(V(-13, 11.5, 4), u); look = V(-10, 4, -9); fov = 40; focus = V(-10, 4, -8.5); aper = 500; break;
    case 'tackle': pos = V(-1, 14, 6).lerp(V(-2, 13.5, 5), u); look = V(-8, 3, -6); fov = 42; focus = ricky.root.position.clone().add(V(0, 4, 0)); aper = 400; shake = seg(t, 51.85, 51.9) * (1 - seg(t, 52.0, 52.3)) * .8; break;
    case 'steve': pos = V(5, 22, 27).lerp(V(6, 21, 26), u); look = V(17, 5, 4); fov = 40; focus = V(12, 6, 3); aper = 400; span = 50; break;
    case 'tower': pos = V(4, 12, 31).lerp(V(5, 12.5, 30), u); look = V(20, 9, 9); fov = 46; focus = V(19, 6, 10); aper = 350; span = 50; break;
    case 'bonk': pos = V(5, 12.5, 30).lerp(V(6, 12, 28), u); look = V(20, 8, 9); fov = 46; focus = V(20, 6, 9); aper = 350; span = 50; shake = seg(t, 61.45, 61.5) * (1 - seg(t, 61.6, 61.9)) * .8 + seg(t, 62.3, 62.35) * (1 - seg(t, 62.45, 62.9)) * 1.3; break;
    case 'regroup': pos = V(-7, 23, 46).lerp(V(-6, 22, 44), u); look = V(0, 3, 10); fov = 42; focus = V(0, 4, 12); aper = 260; span = 60; break;
    case 'charge': pos = V(-2, 14, 7).lerp(V(-2, 13.5, 6), u); look = V(-2, 5, -5); fov = 40; focus = V(-2, 6, -4); aper = 500; break;
    case 'slice': pos = V(-2, 13.5, 9).lerp(V(-2, 13, 8), u); look = V(-2, 6.5, -5.5); fov = 40; focus = V(-2, 7.5, -5.5); aper = 600; shake = seg(t, 73.2, 73.25) * (1 - seg(t, 73.3, 73.6)) + seg(t, 73.95, 74.0) * (1 - seg(t, 74.1, 74.4)); break;
    case 'lastattack': pos = V(0, 3.4, 4).lerp(V(0, 3.4, 5), u); look = V(0, 6, 20); fov = 44; focus = V(0, 5, 17); aper = 400; break;
    case 'owner': pos = V(-1, 14, -2).lerp(V(-1, 13.5, -.5), u); look = V(0, 6, 16); fov = 44; focus = V(0, 7, 12); aper = 300; span = 50; break;
    case 'victory': pos = V(0, 6, 28).lerp(V(0, 6.5, 26), u); look = V(0, 5.5, 11); fov = 40; focus = V(0, 5, 12); aper = 450; break;
    case 'gather': pos = V(-14, 10, 34).lerp(V(-12, 10, 32), u); look = V(0, 3, 16); fov = 42; focus = V(-2, 3, 16); aper = 300; span = 50; break;
    case 'roundup': pos = V(4, 12, 36).lerp(V(5, 12, 34), u); look = V(15, 4, 15); fov = 42; focus = V(17, 4, 15); aper = 300; span = 50; break;
    default: { const w = name === 'endcard' ? 1 : eio(seg(t, 98.6, 103.8)); pos = V(8, 16, 42).lerp(V(40, 85, 150), w); look = V(8, 5, 12).lerp(V(-14, 8, -40), w); fov = 38; focus = look.clone(); aper = lerp(400, 200, w); span = 130; }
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
function wrap(text, maxW) { const words = text.split(' '), lines = []; let cur = ''; for (const w of words) { const s = cur ? cur + ' ' + w : w; if (g.measureText(s).width > maxW && cur) { lines.push(cur); cur = w; } else cur = s; } lines.push(cur); return lines; }
function pill(text, yBottom) {
  g.font = '600 46px Fredoka'; const lines = wrap(text, 1300), tw = Math.max(...lines.map(l => g.measureText(l).width)), pw = tw + 150, ph = 30 + lines.length * 56, x = (W - pw) / 2, y = yBottom - ph;
  g.fillStyle = 'rgba(18,20,26,.62)'; g.beginPath(); g.roundRect(x, y, pw, ph, 40); g.fill();
  brickIcon(x + 30, y + ph / 2 - 17, 1);
  g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; lines.forEach((l, i) => g.fillText(l, x + 110, y + 15 + 28 + i * 56));
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  if (t < T.end) { const v = VO.find(v => t >= v.t - .05 && t < v.t + voDur(v) + .45); if (v) pill(v.text, H - 70); }
  if (t >= T.title[0] && t < T.title[1]) {
    const u = seg(q(t), T.title[0], T.title[0] + .25), s = u < 1 ? .6 + .5 * Math.sin(u * PI * .75) : 1, a = 1 - seg(t, T.title[1] - .3, T.title[1]);
    g.save(); g.globalAlpha = a; g.translate(W / 2, 220); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(18,20,26,.55)'; g.beginPath(); g.roundRect(-640, -150, 1280, 280, 40); g.fill();
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 26; g.shadowOffsetY = 6;
    g.font = '700 44px Fredoka'; g.fillStyle = '#ff5a3c'; g.fillText('SEASON 2', 0, -96);
    g.fillStyle = '#fff'; g.font = '700 104px Fredoka'; g.fillText(TITLE, 0, 0);
    g.shadowBlur = 0; g.shadowOffsetY = 0; g.font = '600 38px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, 84); g.restore();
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
  // BANNED! stamp
  if (inn(t, T.ban, 85.0)) {
    const u = seg(q(t), T.ban, T.ban + .2), s = u < 1 ? 2.2 - 1.2 * u : 1, a = 1 - seg(t, 84.6, 85.0);
    g.save(); g.globalAlpha = a; g.translate(W / 2, 250); g.rotate(-.12); g.scale(s, s);
    g.lineWidth = 12; g.strokeStyle = '#e4231b'; g.beginPath(); g.roundRect(-330, -95, 660, 190, 30); g.stroke();
    g.fillStyle = '#e4231b'; g.font = '700 140px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BANNED!', 0, 8); g.restore();
  }
  const fl = seg(t, T.ban - .1, T.ban) * (1 - seg(t, T.ban + .1, T.ban + .6)); if (fl > 0) { g.fillStyle = `rgba(255,60,40,${fl * .45})`; g.fillRect(0, 0, W, H); }
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 40px Fredoka'; g.fillStyle = '#ff5a3c'; g.fillText('SEASON 2', W / 2, H / 2 - 150);
    g.fillStyle = '#fff'; g.font = '700 96px Fredoka'; g.fillText(TITLE, W / 2, H / 2 - 70);
    brickIcon(W / 2 - 29, H / 2 + 6, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', W / 2, H / 2 + 92);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you next time!', W / 2, H / 2 + 150);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, W / 2, H - 100 + i * 32));
    g.restore();
  }
}
function render(t0) {
  const st = state(t0);
  cam(t0, st);
  state(t0);   // ban signs face the camera
  post.composer.render();
  if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0);
}

// —— sound events (for mix.py) ——
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0]));
  A('groan', 9.0, { v: .6 }); A('groan', 13.5, { v: .5 }); A('groan', 18.5, { v: .8 }); A('groan', 20.6, { v: .9 }); A('power', 18.4, { d: 4 });
  A('march', 8.2, { d: 9 });
  A('shing', qc(23.0)); A('shing', qc(23.5), { v: .8 });
  for (const h of [...HITS_S.slice(0, 2), ...HITS_R.slice(0, 2)]) { A('whoosh', h - .12, { v: .8 }); A('thwack', h); }
  A('whoosh', 28.6, { v: 1 }); A('boom', 28.92); for (const h of ZH.slice(4)) A('thwack', h, { v: .5 });
  A('cheer', 29.7, { d: 1.4, v: .5 });
  A('rumble', 31.2, { d: 3.2 }); A('stomp', 34.4, { d: 1.9 }); A('crash', 36.15, { v: .6 }); A('roar', 36.3); A('snap', 37.85); A('snap', 38.3);
  A('magic', 39.25); A('shimmer', 40.2, { v: .5 }); A('beam', 45.2, { d: 6.65 }); A('moo', 44.0, { v: .7 }); A('wobble', 46.0, { d: 5.8 });
  A('whoosh', 51.2); A('thud', 51.85); A('poof', 51.95, { v: .6 }); A('ding', 52.05); A('moo', 52.5);
  A('snap', 56.3, { v: .7 }); A('snap', 56.75, { v: .7 });
  for (let k = 0; k < 3; k++) { A('whoosh', 57.75 + k * .5, { v: .5 }); A('click', qc(58.15 + k * .5), { v: 1.2, pitch: .8 }); }
  A('boing', 59.3, { v: .5 }); A('snap', 60.18); A('chomp', 60.3); A('whoosh', 60.75, { v: .7 }); A('bonk', 61.45); A('crash', 62.35); A('thud', 62.35, { v: 1.2 }); A('dizzy', 62.5, { d: 2.4 });
  A('groan', 66.0, { v: .6 }); A('march', 65.2, { d: 3 });
  A('shing', qc(72.5)); A('whoosh', 72.95); A('clang', 73.25); A('crash', 73.95); A('poof', 73.95, { v: .8 });
  A('march', 76.4, { d: 3.5, v: 1.3 }); A('magic', 80.55); A('shimmer', 81.7, { v: .6 }); A('stamp', T.ban);
  for (let k = 0; k < 5; k++) A('pop', 84.3 + k * .15, { v: .7 });
  A('cheer', 85.4, { d: 3.2 }); A('click', qc(97.75), { v: .4 }); A('clang', qc(97.75)); A('click', qc(98.1), { v: 1.3, pitch: .7 });
  A('lamp', 98.6, { v: .4 });
  const last = {};
  for (let f = 0; f < DUR * 12; f++) {
    const t = f / 12; state(t);
    for (const [k, fig] of Object.entries({ spider, janda, steve, ricky, owner, villain })) {
      if (!fig.root.visible) { last[k] = null; continue; }
      const l = fig.legs[0].rotation.x, s = Math.sign(l);
      if (last[k] != null && s !== 0 && s !== last[k] && Math.abs(l) > .05) A('step', t, { v: .4 });
      if (s !== 0) last[k] = s;
    }
  }
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
await document.fonts.load('600 46px Fredoka'); await document.fonts.load('700 104px Fredoka');
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
