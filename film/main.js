// The Secret Zombie Operation — a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash, back } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, qc, CHAPTERS, TITLE, CREDITS } from './story.js';
import { buildSet, setNight, TOP, EDGE, MOMO, SPOT } from './set.js';
import { makeFig, walkPose, makeQuad, makeSword, CAST, HORSE, ZHORSE, COW, ZCOW, RAVAGER, SHOULDER } from './figs.js';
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

// —— cast ——
const add = o => { scene.add(o.root || o); return o; };
const spider = add(makeFig(CAST.spider)), janda = add(makeFig(CAST.janda)), crewA = add(makeFig(CAST.crewA)), weird = add(makeFig(CAST.weird));
const steve = add(makeFig(CAST.steve)), owner = add(makeFig(CAST.owner)), ricky = add(makeFig(CAST.ricky));
const zs = [0, 1, 2].map(() => add(makeFig(CAST.zombie)));
const horse = add(makeQuad(HORSE)), zhorse = add(makeQuad(ZHORSE)), cow = add(makeQuad(COW)), zcow = add(makeQuad(ZCOW));
const horse2 = add(makeQuad(HORSE)), cow2 = add(makeQuad(COW)), rav1 = add(makeQuad(RAVAGER)), rav2 = add(makeQuad({ ...RAVAGER, body: '#5a4f48', head: '#655a52' }));
// props
const pots = [P.makePot(), P.makePot()]; pots.forEach(p => scene.add(p.root));
const bottles = [0, 1, 2].map(i => { const b = P.makeBottle(i === 1 ? P.TR.purple : P.TR.lime); scene.add(b); return b; });
const table = brick(4, 2, '#6b4426'); scene.add(table);
const zapper = P.makeZapper(); zapper.rotation.x = Math.PI / 2; zapper.position.y = -.2; spider.arms[1].hand.add(zapper);
const beam = P.makeBeam(scene), puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const orange = P.makeOrange(); scene.add(orange);
const glass = P.makeCage(9, 5, 9, 'glass'); scene.add(glass);
const iron = P.makeCage(30, 12, 16, 'iron'); scene.add(iron);
const uni = P.makeUnicycle(); scene.add(uni.root);
const sub = P.makeSub(); scene.add(sub.root);
const ship = P.makeShip(); scene.add(ship.root);
const vacS = P.makeVacuum(), vacO = P.makeVacuum(); for (const [v, f] of [[vacS, steve], [vacO, owner]]) { v.position.set(0, 2.6, 1.2); v.rotation.x = .35; f.body.add(v); }
const cube = P.makePowerCube(); cube.root.position.set(0, SHOULDER + 5.2, .3); spider.body.add(cube.root);
const sign = P.makeSign(); scene.add(sign.root);
const sword = makeSword(false); scene.add(sword);
const bigBottle = P.makeBottle(P.TR.lime); bigBottle.scale.setScalar(2.2); scene.add(bigBottle);
const mess = P.makeMess(scene, 46, [-25, 25, -8, 18]);
const shards = [...Array(12)].map((_, i) => { const c = [COL.red, COL.blue, COL.red, '#c91a09'][i % 4]; const m = brick(i % 3 ? 1 : 2, 1, c); m.visible = false; scene.add(m); return m; });

// —— helpers ——
// route: keys [[t, x, z, ry|null]]; null ry = face travel direction
function route(t, keys) {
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
const lerpAng = (a, b, u) => { let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; return a + d * u; };
const inn = (t, a, b) => t >= a && t < b;
function figAt(r, o = {}) {
  const p = { x: r.x, z: r.z, y: TOP, ry: r.ry, ...o };
  if (r.moving) Object.assign(p, walkPose(r.d / (o.stride ?? 2.4) * Math.PI * 2, o.amp ?? .55), o.keepArms ? { armL: o.armL, armR: o.armR } : {});
  return p;
}
const hop = (t, t0, d = .4, h = 1) => Math.sin(seg(t, t0, t0 + d) * Math.PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const HIDE = { x: 0, z: -900, vis: false };

// —— performances (t is quantised to 12 fps) ——
function spiderAt(t) {
  if (inn(t, 10, 25)) {   // sneak in → villain reveal → lab
    const r = route(t, [[10, 34, 3, null], [15, 19, 6, 0], [19.2, 19, 6, 0], [20, 17, 2.5, 0], [25, 17, 2.5, 0]]);
    const p = figAt(r, { stride: 3, amp: .7 });
    if (t < 15) { p.lean = .25; p.armL = [-1.4 + Math.sin(t * 9) * .2, .5]; p.armR = [-1.4 - Math.sin(t * 9) * .2, .5]; p.bob = (p.bob || 0) * 1.6; }
    else if (t < 19) { const u = seg(t, 15.6, 16.2); p.armL = p.armR = [lerp(0, -1.0, u), lerp(.05, 1.0, u)]; p.nod = -.15; p.look = Math.sin(t * 3) * .15; p.y += hop(t, 17.0, .35, .6); if (t > 17.5) { p.armL = [-.9, .3 + Math.sin(t * 14) * .2]; p.armR = [-.9, .3 - Math.sin(t * 14) * .2]; } }
    else if (t > 22.6) { p.armR = [-3.0, .1]; p.nod = -.2; }
    p.blink = blink(t, 1); return p;
  }
  if (inn(t, 25, 34)) {   // stalks the horse and zaps
    const r = route(t, [[25, 4, 9, null], [27.2, -5, 5, null], [27.4, -5, 5, face(-5, 5, -14, 2)], [34, -5, 5, face(-5, 5, -14, 2)]]);
    const p = figAt(r, { stride: 2.8, amp: .6 }); p.lean = r.moving ? .2 : 0;
    if (t > 27.4) { p.armR = [-1.57, 0]; p.armL = [-.5, .3]; p.look = 0; }
    if (t > 31.2) { p.armR = [-.3, .2]; p.armL = [-1.2, .9]; p.y += hop(t, 31.4, .4, .7); }
    if (t > 32.3) { p.armL = p.armR = [-.2, 2.5 + Math.sin(t * 12) * .25]; }
    return p;
  }
  if (inn(t, 64, 90.6)) {
    if (t < 70) {   // stirs, then zaps the cow
      const r = route(t, [[64, 17, 9, Math.PI], [66.2, 17, 9, Math.PI], [66.8, 12, 9.5, null], [67, 12, 9.5, face(12, 9.5, 3, 8)], [70, 12, 9.5, face(12, 9.5, 3, 8)]]);
      const p = figAt(r);
      if (t < 66.2) { p.armR = [-1.2 + Math.sin(t * 7) * .25, .3 + Math.cos(t * 7) * .3]; p.nod = .35; }
      if (t > 66.8) { p.armR = [-1.57, 0]; p.armL = [-.6, .3]; }
      if (t > 68.2) { p.armR = [-.2, 2.6]; p.armL = [-.2, 2.6]; p.y += hop(t, 68.3, .4, .7); }
      return p;
    }
    if (t < 88) { const p = { x: 16, z: 13, y: TOP, ry: -2.4, nod: -.5, look: Math.sin(t * .7) * .3 }; if (t > 75.6) { p.armL = [-.4, .6]; p.armR = [-.4, .6]; p.nod = -.6; } return p; }
    // holds up the power cube
    const p = { x: 0, z: 4, y: TOP, ry: 0, armL: [-3.0, .15], armR: [-3.0, .15], nod: -.3 };
    const u = ss(seg(t, 88.3, 88.9)); p.armL = p.armR = [lerp(-.1, -3.0, u), .15];
    return p;
  }
  if (inn(t, 105.2, 126.4)) {
    if (t < 111) {   // pops out from behind house B and zaps both animals
      const p = { x: 4, z: -9, y: TOP, ry: Math.PI * .05, armR: [-1.57, 0], armL: [-.4, .3] };
      p.ry = t < 107 ? face(4, -9, -7, 1) : face(4, -9, 7, 1);
      if (t > 108.4) { p.armL = p.armR = [-.2, 2.5 + Math.sin(t * 10) * .3]; p.y += hop(t, 108.5, .4, .8); }
      return p;
    }
    if (t < 123) return { x: 20, z: 16, y: TOP, ry: -2.3, armL: [-.5, .9], armR: [-.5, .9], nod: -.4, look: Math.sin(t) * .3 };
    // last move: throws the giant formula
    const p = { x: 19, z: 13, y: TOP, ry: face(19, 13, -2, 8) };
    const u = seg(t, 123.8, 124.5); p.armR = [lerp(-.2, -3.2, ss(u)), .2]; p.armL = [-.6, .6];
    if (t > 124.5) { p.armR = [lerp(-3.2, -1.2, seg(t, 124.5, 124.8)), .2]; }
    if (t > 125.3) { p.armL = p.armR = [-.4, 1.2]; p.look = Math.sin(t * 20) * .2; p.lean = -.15; }
    return p;
  }
  return HIDE;
}
const crewSpots = { janda: [[10, 39, 3], [12.6, 24, 3], [19, 11.5, 3]], crewA: [[10, 44, 3], [13.2, 27, 4], [19, 22.5, 3]], weird: [[10, 49, 3], [14, 30, 2.5], [19, 25.5, 6.5]] };
function crewAt(t, who, fig) {
  if (inn(t, 10, 25)) {
    const s = crewSpots[who], r = route(t, [[s[0][0], s[0][1], s[0][2], null], [s[1][0] + 2.4, s[1][1], s[1][2], -1.57], [19.3, s[1][1], s[1][2], -1.57], [20.4, s[2][1], s[2][2], null], [21, s[2][1], s[2][2], face(s[2][1], s[2][2], 17, 6)]]);
    const p = figAt(r, { stride: 3, amp: .7 });
    if (t < 15 && r.moving) { p.lean = .25; p.armL = [-1.3, .4]; p.armR = [-1.3, .4]; }
    if (t > 21) { p.armL = p.armR = [-.8 + Math.sin(t * 8 + s[0][1]) * .2, .2]; p.nod = .3; }
    if (who === 'weird') { p.roll = Math.sin(t * 5) * .08; }
    p.blink = blink(t, s[0][1]); return p;
  }
  if (inn(t, 45, 64)) {
    if (who === 'weird') return null;   // rides the unicycle
    const [x, z] = who === 'janda' ? [-7, -1] : [10, -1];
    const p = { x, z, y: TOP, ry: face(x, z, 2, 4) };
    if (t < 51) { p.armL = p.armR = [-.2, 2.3 + Math.sin(t * 10 + x) * .3]; p.y += Math.abs(Math.sin(t * 6 + x)) * .5; }
    else { p.armL = [-1.2, .3]; p.armR = [-.4, .4]; p.ry = face(x, z, -12, 14); }
    return p;
  }
  if (inn(t, 88, T.vanish)) {
    const [x, z] = who === 'janda' ? [-6, 7] : who === 'crewA' ? [6, 8] : [9, 2];
    return { x, z, y: TOP, ry: face(x, z, 0, 4), armL: [-.3, .3], armR: [-.3, .3], nod: -.4 };
  }
  return HIDE;
}
function weirdAt(t) {
  if (inn(t, 45, 64)) {
    const U = uniAt(t);
    if (t < 47.3) return { x: 6, z: 9, y: TOP, ry: face(6, 9, 2, 4), armL: [-.5, 1.6], armR: [-.5, 1.6], look: .3 };
    if (t < 47.8) { const u = seg(t, 47.3, 47.8); return { x: lerp(6, U.x, u), z: lerp(9, U.z, u), y: TOP + lerp(0, U.y + uni.SEAT - .5, u) + Math.sin(u * Math.PI) * 3, ry: U.ry, armL: [-2.8, .2], armR: [-2.8, .2] }; }
    return { x: U.x, z: U.z, y: U.y + uni.SEAT - .6, ry: U.ry, sit: .8, armL: [-1.35, .25], armR: [-1.35, .25], roll: U.roll * .7, look: Math.sin(t * 4) * .3, lean: .2 };
  }
  return crewAt(t, 'weird');
}
function uniAt(t) {
  const c = V(2, 0, 4);
  if (t < 48.0) return { x: 2, z: 4, y: TOP, ry: 0, roll: 0, spin: 0 };
  if (t < 57) {   // circles on the plaza
    const a = (t - 48) * 1.6; return { x: c.x + Math.sin(a) * 5, z: c.z + Math.cos(a) * 5 - 3, y: TOP, ry: a + Math.PI / 2, roll: -.18 + Math.sin(t * 9) * .06, spin: (t - 48) * 6 };
  }
  // leads the zombies toward the wall, swerves away at the last moment
  const r = route(t, [[57, 0, 16, Math.PI], [57.2, 0, 16, null], [60.2, 0, -3.5, null], [61.2, 10, -3, null], [64, 20, 6, null]]);
  return { x: r.x, z: r.z, y: TOP, ry: r.ry, roll: t > 60 && t < 61.2 ? -.35 : Math.sin(t * 9) * .08, spin: r.d / 2.4 };
}
function zombieAt(t, i) {
  if (!inn(t, 57, 64)) return HIDE;
  const sx = [-3, 0, 3][i], sz = [20, 23, 21][i], hit = [61.0, 61.3, 61.55][i], wx = [-3, 0, 3][i];
  const r = route(t, [[57, sx, sz, Math.PI], [57.3 + i * .2, sx, sz, null], [hit, wx, -5.6, Math.PI], [64, wx, -5.6, Math.PI]]);
  const p = figAt(r, { stride: 2, amp: .45 }); p.armL = p.armR = [-1.57, .05]; p.look = Math.sin(t * 3 + i) * .2;
  if (t >= hit) {   // bonk, tip over backwards
    const u = seg(t, hit + .08, hit + .55); p.lean = -lerp(0, 1.5, u * u); p.z += u * 3.2; p.y = TOP + Math.sin(u * Math.PI) * .6; p.armL = [-2.6, .5]; p.armR = [-2.6, .5];
    if (u >= 1) { p.lean = -1.5; p.y = TOP + .2; }
  }
  return p;
}
function ownerAt(t) {
  if (inn(t, 39, 45)) {
    const r = route(t, [[39, -15, -7, 0], [39.2, -15, -7, null], [40.6, -8, 1, null], [40.8, -8, 1, face(-8, 1, -14, 2)], [45, -8, 1, face(-8, 1, -14, 2)]]);
    const p = figAt(r); if (t > 40.9) { const u = ss(seg(t, 40.9, 41.3)); p.armL = p.armR = [lerp(0, -2.4, u), lerp(.05, .5, u)]; p.nod = -.2; }
    if (t > 42.6) { p.armL = [-.2, .2]; p.armR = [-.3, .2]; p.nod = 0; p.look = .4; }
    return p;
  }
  if (inn(t, 70, 90.6)) {
    if (t < 75) { const p = { x: -3, z: -2, y: TOP, ry: .6, nod: -.1 }; if (t > 71.2) p.armR = [-2.2, -.3]; return p; }
    if (t < 82) return { x: -3, z: -2, y: TOP, ry: .4, nod: -.55, armL: [-.2, .4], armR: [-.2, .4] };
    if (t < 88) { const p = { x: -3, z: -2, y: TOP, ry: .25 }; const u = ss(seg(t, 82.3, 82.8)); p.armR = [lerp(0, -1.9, u), lerp(0, -.25, u)]; p.nod = -.25; return p; }
    return { x: -6, z: 2, y: TOP, ry: face(-6, 2, 0, 4), nod: -.4, armL: [-.4, .4], armR: [-.4, .4] };
  }
  if (inn(t, 98.2, 105)) {
    const r = route(t, [[98.4, 6, 5, 0], [99.0, 6, 5, null], [100.8, 15, 9, null], [102.6, 13, -3, null], [104.4, 4, 13, null], [105, 4, 13, 0]]);
    const p = figAt(r, { stride: 2.6 }); p.armL = p.armR = [-1.0, .15]; return p;
  }
  if (inn(t, 117, DUR)) {
    if (t < 130) { const p = { x: 11, z: 9, y: TOP, ry: face(11, 9, 3, 0) }; const u = ss(seg(t, 118.6, 119.1)); p.armL = p.armR = [lerp(0, -2.5, u), .5]; if (t > 121) { p.armL = p.armR = [-.2, .2]; p.ry = t > 123.5 ? face(11, 9, 19, 13) : p.ry; } return p; }
    const p = { x: 6.5, z: 6, y: TOP, ry: -.2, armL: [-.2, .2], armR: [-.2, .2] };
    if (inn(t, 131.6, 134)) { p.armL = p.armR = [-.2, 2.6 + Math.sin(t * 12) * .25]; p.y += Math.abs(Math.sin(t * 7)) * .5; }
    return p;
  }
  return HIDE;
}
function steveAt(t) {
  if (inn(t, 39, 45)) { const p = { x: -4, z: -2, y: TOP, ry: face(-4, -2, -14, 2), armL: [-.2, .1], armR: [-.2, .1] }; if (t > 42.4) { p.armL = p.armR = [-.2, 2.4]; p.y += hop(t, 42.5, .4, .7); } return p; }
  if (inn(t, 98.2, 105)) {
    const r = route(t, [[98.4, -6, 5, 0], [99.0, -6, 5, null], [100.8, -16, 9, null], [102.6, -12, -3, null], [104.4, -4, 13, null], [105, -4, 13, 0]]);
    const p = figAt(r, { stride: 2.6 }); p.armL = p.armR = [-1.0, .15]; return p;
  }
  if (inn(t, 117, DUR)) {
    if (t < 130) { const p = { x: -13, z: 10, y: TOP, ry: face(-13, 10, -3, 0) }; const u = ss(seg(t, 118.4, 118.9)); p.armR = [lerp(0, -1.7, u), 0]; if (t > 120.4 && t < 122) { p.armL = p.armR = [-.2, 2.5]; p.y += hop(t, 120.5, .4, .8); } return p; }
    const p = { x: -6.5, z: 6, y: TOP, ry: .2, armL: [-.2, .2], armR: [-.2, .2] };
    if (inn(t, 131.6, 134)) { p.armL = p.armR = [-.2, 2.6 + Math.sin(t * 12 + 1) * .25]; p.y += Math.abs(Math.sin(t * 7 + 1)) * .5; }
    return p;
  }
  return HIDE;
}
// spaceship flight
function shipAt(t) {
  const L = { x: 8, y: TOP + .5, z: 9 };
  if (t < 112) return null;
  if (t < 113.4) { const u = eo(seg(t, 112, 113.4)); return { x: L.x + (1 - u) * 20, y: L.y + (1 - u) * 26, z: L.z - (1 - u) * 6, ry: -Math.PI / 2, roll: (1 - u) * .3, fl: 1 }; }
  if (t < 114.8) return { ...L, ry: -Math.PI / 2, roll: 0, fl: .25 };
  if (t < 117) { const u = seg(t, 114.8, 117); return { x: lerp(L.x, 0, eio(u)), y: L.y + ei2(u) * 18, z: lerp(L.z, 6, u), ry: lerp(-Math.PI / 2, -Math.PI, u), roll: Math.sin(u * 3) * .2, fl: 1 }; }
  if (t < 123) { const a = (t - 117) * .9; return { x: Math.sin(a) * 12, y: 19, z: 2 + Math.cos(a) * 9, ry: a + Math.PI / 2, roll: .35, fl: 1 }; }
  if (t < 124.9) return { x: -2, y: 12 + Math.sin(t * 3) * .4, z: 8, ry: face(-2, 8, 19, 13), roll: 0, fl: .6 };
  if (t < 125.5) { const u = eo(seg(t, 124.9, 125.3)); return { x: -2 - u * 3, y: 12 + u * 3, z: 8 + u * 2, ry: face(-2, 8, 19, 13), roll: -u * .9 + seg(t, 125.3, 125.5) * .9, fl: .6 }; }
  if (t < 126.4) { const u = seg(t, 125.5, 126.4); return { x: lerp(-5, 17.5, u), y: lerp(15, 6.5, u * u), z: lerp(10, 12.5, u), ry: face(-5, 10, 19, 13), roll: 0, fl: 1 }; }
  if (t < 127.6) { const u = eo(seg(t, 126.4, 127.6)); return { x: lerp(17.5, 4, u), y: lerp(6.5, 17, u), z: lerp(12.5, -4, u), ry: face(17, 12, 4, -4), roll: -.4, fl: 1 }; }
  if (t < 129.6) { const u = eio(seg(t, 127.6, 129.6)); return { x: lerp(4, -13, u), y: lerp(17, TOP + .5, u), z: lerp(-4, 14, u), ry: lerp(-2.5, -.6, u), roll: 0, fl: 1 - u * .8 }; }
  return { x: -13, y: TOP + .5, z: 14, ry: -.6, roll: 0, fl: 0 };
}
function ei2(u) { return u * u; }
function rickyAt(t, S) {
  if (inn(t, 111, 114)) { const p = { x: 0, z: 12, y: TOP, ry: 0, armL: [-.2, .15], armR: [-.4, .2] }; const u = ss(seg(t, 111.5, 112.0)); p.armR = [lerp(-.4, -3.1, u), .1]; p.nod = -.15; if (t > 113.1) { p.ry = face(0, 12, 8, 9); p.armR = [-.6, .2]; } return p; }
  if (inn(t, 114, 114.6)) { const u = seg(t, 114, 114.6), s = V(S.x, S.y, S.z); return { x: lerp(0, s.x, u), z: lerp(12, s.z, u), y: TOP + lerp(0, s.y - TOP + .2, u) + Math.sin(u * Math.PI) * 4, ry: face(0, 12, 8, 9), armL: [-2.8, .2], armR: [-2.8, .2], legs: [-.6, .6] }; }
  if (inn(t, 114.6, 130)) { return { x: S.x, z: S.z, y: S.y, ry: S.ry, sit: 1, armL: [-1.2, .2], armR: [-1.2, .2], roll: 0 }; }
  if (inn(t, 130, DUR)) {
    const p = { x: 0, z: 8, y: TOP, ry: 0, armL: [-.2, .15], armR: [-.3, .2] };
    const up = ss(seg(t, 130.5, 130.9)), down = ss(seg(t, 131.2, 131.4));
    p.armR = [lerp(lerp(-.3, -3.0, up), -1.2, down), .1]; p.armL = [lerp(lerp(-.2, -2.9, up), -1.2, down), -.1]; p.lean = down * .25; p.nod = down * .2;
    if (t > 132.2) { p.armR = [-.2, 2.6]; p.armL = [-.2, 2.6]; p.lean = 0; p.nod = -.15; p.y += hop(t, 132.3, .4, .7); }
    if (t > 133.4) { p.armL = [-.2, .15]; p.armR = [-1.0, .1]; p.nod = 0; }
    return p;
  }
  return HIDE;
}

// —— render ——
const pieces = [];
function state(t0) {
  const t = q(t0), st = shotAt(t0);
  // figures
  spider.pose({ ...spiderAt(t), blink: blink(t, 1) });
  janda.pose({ ...(crewAt(t, 'janda') || HIDE), blink: blink(t, 2) });
  crewA.pose({ ...(crewAt(t, 'crewA') || HIDE) });
  weird.pose({ ...(weirdAt(t) || HIDE), blink: blink(t, 4) });
  owner.pose({ ...ownerAt(t), blink: blink(t, 5) });
  steve.pose({ ...steveAt(t), blink: blink(t, 6) });
  zs.forEach((z, i) => z.pose(zombieAt(t, i)));
  // the vanish: everything that was in town at the flash goes
  const after = t >= T.vanish;
  for (const f of [spider, janda, crewA, weird, owner]) if (inn(t, T.vanish, 93) && f !== spider) f.root.visible = false;
  if (inn(t, T.vanish, 105.2)) spider.root.visible = false;
  zapper.visible = inn(t, 25, 34) || inn(t, 64, 70) || inn(t, 105.2, 111);
  cube.root.visible = inn(t, 88.3, T.vanish); cube.halo.scale.setScalar(1 + Math.sin(t0 * 9) * .08 + seg(t0, 90.2, 90.6) * 2);
  vacS.visible = vacO.visible = inn(t, 98.2, 105);
  // ship & ricky
  const S = shipAt(t0);
  ship.root.visible = !!S;
  if (S) { ship.root.position.set(S.x, S.y, S.z); ship.root.rotation.set(0, S.ry, S.roll, 'YXZ'); ship.flame.scale.set(1, .4 + S.fl * (.8 + .3 * hash(Math.floor(t0 * 24))), 1); ship.root.updateMatrixWorld(true); }
  const seatW = S ? ship.root.localToWorld(V(...ship.SEAT)) : V(0, 0, 0);
  ricky.pose({ ...rickyAt(t, { x: seatW.x, y: seatW.y, z: seatW.z, ry: S ? S.ry : 0 }), blink: blink(t, 7) });
  if (S && inn(t, 114.6, 130)) ricky.root.rotation.set(0, S.ry, S.roll, 'YXZ');
  // sword: in Ricky's right hand until it goes into the ground
  if (inn(t, 111, 131.4) && ricky.root.visible) { if (sword.parent !== ricky.arms[1].hand) { ricky.arms[1].hand.add(sword); } sword.position.set(0, -.3, .1); sword.rotation.set(Math.PI, 0, 0); sword.visible = true; }
  else if (t >= 131.4) { if (sword.parent !== scene) scene.add(sword); sword.position.set(.6, TOP + 3.0, 10.6); sword.rotation.set(Math.PI, 0, .05); sword.visible = true; }
  else sword.visible = false;
  if (inn(t, 114, 130)) sword.visible = false;

  // animals
  const hPen = { x: SPOT.pen[0], z: SPOT.pen[1], y: TOP, ry: 1.25 };
  const horseZ = inn(t, 31.0, 35.6);
  horse.pose(inn(t, 25, T.vanish) && !horseZ ? { ...hPen, headDown: t < 30.5 ? .5 + Math.sin(t * 2) * .1 : t > 35.6 && t < 38 ? -.2 + Math.sin(t * 14) * .15 : .1, look: t > 35.8 && t < 37.5 ? Math.sin(t * 9) * .4 : 0 } : HIDE);
  zhorse.pose(horseZ ? { ...hPen, rear: inn(t, 31.3, 32.8) ? Math.sin(seg(t, 31.3, 32.8) * Math.PI) * .55 : 0, gait: t * 14, headDown: -.4, roll: Math.sin(t * 11) * .04 } : HIDE);
  const cowZ = t >= 67.9;
  cow.pose(inn(t, 64, 67.9) ? { x: SPOT.cow[0], z: SPOT.cow[1], y: TOP, ry: 1.7, headDown: .5 + Math.sin(t * 1.7) * .08 } : HIDE);
  zcow.pose(inn(t, 67.9, T.vanish) ? { x: SPOT.cow[0], z: SPOT.cow[1], y: TOP, ry: t < 70 ? 1.7 : 2.6, headDown: t < 69.5 ? -.35 : .1, rear: inn(t, 68.3, 69.3) ? Math.sin(seg(t, 68.3, 69.3) * Math.PI) * .35 : 0 } : HIDE);
  horse2.pose(inn(t, 105, 106.8) ? { x: -7, z: 1, y: TOP, ry: .5, headDown: .45 } : HIDE);
  cow2.pose(inn(t, 105, 107.8) ? { x: 7, z: 1, y: TOP, ry: -.5, headDown: .45 } : HIDE);
  const ravP = (x, ry, t1, k) => { if (t < t1) return HIDE; const g = back(seg(t, t1, t1 + .45), 2.2); const caged = t > 120.3; return { x, z: 0, y: TOP, ry: ry + (caged ? 0 : Math.sin(t * 1.3 + k) * .2), scale: .35 + .65 * g, rear: inn(t, 108.6 + k * .3, 110 + k * .3) ? Math.sin(seg(t, 108.6 + k * .3, 110 + k * .3) * Math.PI) * .3 : 0, headDown: caged ? .25 : -.15 + Math.sin(t * 2 + k) * .1, gait: t * 6, gaitAmp: inn(t, 111, 119.6) ? .25 : 0 }; };
  rav1.pose(ravP(-8, .35, 106.8, 0)); rav2.pose(ravP(8, -.35, 107.8, 1));

  // lab: pots + bottles + table
  const labOn = inn(t, 19.4, T.vanish);
  pots.forEach((p, i) => { const tl = 19.6 + i * .6, [x, z] = i ? [20.5, 6] : [13.5, 6]; p.root.visible = labOn; const u = seg(t, tl - .4, tl); p.root.position.set(x, TOP + (1 - u * u) * 14 + (u >= 1 ? Math.max(0, Math.sin(seg(t, tl, tl + .25) * Math.PI) * .35) : 0), z); p.update(t0, t > 21.4 ? 1 : 0); });
  table.visible = labOn; table.position.set(17, TOP, 10);
  bottles.forEach((b, i) => { const tl = 21.0 + i * .35, u = seg(t, tl - .35, tl); b.visible = labOn && t >= tl - .35; b.position.set(15.8 + i * 1.2, TOP + BRICK + (1 - u) * 5 + Math.sin(u * Math.PI) * 1.5, 10); });
  if (t > 22.6 && t < 25) { spider.root.updateMatrixWorld(true); const h = spider.arms[1].hand.getWorldPosition(V(0, 0, 0)); bottles[1].position.copy(h).add(V(0, .2, 0)); }
  // zaps (beam from zapper tip to the target)
  spider.root.updateMatrixWorld(true); const tip = zapper.localToWorld(V(0, 0, 1.4));
  if (inn(t0, 30.0, 31.0)) beam.update(t0, 30.0, 1.0, tip, V(hPen.x, 5, hPen.z));
  else if (inn(t0, 67.0, 67.9)) beam.update(t0, 67.0, .9, tip, V(SPOT.cow[0], 4, SPOT.cow[1]));
  else if (inn(t0, 106.0, 106.8)) beam.update(t0, 106.0, .8, tip, V(-7, 4, 1));
  else if (inn(t0, 107.0, 107.8)) beam.update(t0, 107.0, .8, tip, V(7, 4, 1));
  else beam.update(t0, -9, 0, tip, tip);
  // the orange rolls in off the desk and bumps the zombie horse
  orange.visible = inn(t, 34, T.vanish);
  if (orange.visible) {
    const r = 3.6 * .94, y = TOP + r; let x, z;
    if (t < 35.4) { const u = seg(t, 34.0, 35.4); x = lerp(-46, -19.8, u); z = lerp(12, 3, u); }
    else { const u = eo(seg(t, 35.4, 36.2)); x = lerp(-19.8, -23.5, u); z = lerp(3, 5, u); }
    orange.position.set(x, x < -28 ? r : y, z); orange.rotation.set(0, -.25, -(x + 44) / r);
  }
  glass.visible = inn(t, 41.0, T.vanish); { const u = seg(t, 41.2, 42.2); glass.position.set(hPen.x, TOP + (1 - eo(u)) * 22 + (u >= 1 ? Math.sin(seg(t, 42.2, 42.45) * Math.PI) * .4 : 0), hPen.z); glass.rotation.y = .1; }
  // unicycle
  uni.root.visible = inn(t, 45, 64);
  if (uni.root.visible) {
    const U = uniAt(t), b = seg(t, 45.3, 46.9);
    uni.root.position.set(U.x, U.y, U.z); uni.root.rotation.set(0, U.ry, U.roll, 'YXZ'); uni.wheel.rotation.x = U.spin;
    uni.root.children.forEach((c, i) => { if (i === 0) return; const k = clamp((b * 7 - i * .7)); c.visible = k > 0; c.position.y = (c.userData.y0 ??= c.position.y) + (1 - eo(k)) * 8; });
  }
  // sign with the big red X
  sign.root.visible = inn(t, 70, T.vanish); sign.root.position.set(3, TOP, -3); sign.root.rotation.y = .1;
  sign.xs.forEach((x, i) => { const tl = 71.6 + i * .35, u = seg(t, tl - .35, tl); x.visible = t >= tl - .35; x.position.set((1 - u) * (i ? 8 : -8), 6.2 + (1 - u) * 6, .7); });
  // flying submarine
  sub.root.visible = inn(t, 75, 86.6);
  if (sub.root.visible) {
    let p, ry, pitch = 0;
    if (t0 < 79) { const u = eo(seg(t0, 75, 79)); p = V(lerp(46, -4, u), lerp(34, 20, u), lerp(-46, 2, u)); ry = face(46, -46, -4, 2); }
    else if (t0 < 83.6) { p = V(-4 + Math.sin(t0 * .8) * 1.5, 20 + Math.sin(t0 * 1.7) * .8, 2); ry = lerpAng(face(46, -46, -4, 2), .25, ss(seg(t0, 79, 80.5))); }
    else { const u = seg(t0, 83.6, 85.0), f = seg(t0, 85.0, 86.6); p = V(lerp(-4, 12, u), 20 - f * f * 120, lerp(2, EDGE + 8, u) + f * 8); ry = .25 + f * .6; pitch = f * 1.2; }
    sub.root.position.copy(p); sub.root.rotation.set(pitch, ry, Math.sin(t0 * 2) * .05, 'YXZ'); sub.prop.rotation.z = t0 * 22; sub.top.rotation.y = t0 * 18;
  }
  // mess: appears at the vanish, vacuumed up by Steve (left) and the Owner (right)
  const vS = vacS.localToWorld(V(0, .3, 4.8)), vO = vacO.localToWorld(V(0, .3, 4.8));
  const left = mess.filter(m => m.userData.home.x < 0).sort((a, b) => a.userData.home.z - b.userData.home.z), right = mess.filter(m => m.userData.home.x >= 0).sort((a, b) => a.userData.home.z - b.userData.home.z);
  for (const [arr, noz] of [[left, vS], [right, vO]]) arr.forEach((m, i) => {
    const ts = 99.2 + i * (5.0 / arr.length), u = seg(t, ts, ts + .35);
    m.visible = t >= T.vanish && u < 1;
    m.position.copy(m.userData.home).lerp(noz, u * u); m.rotation.set(u * 4, m.userData.ry + u * 6, 0); m.scale.setScalar(1 - u * .6);
  });
  // iron cage drops on the Ravagers
  iron.visible = t >= 119.3; { const u = seg(t, 119.3, 120.3); iron.position.set(0, TOP + (1 - u * u) * 30 + (u >= 1 ? Math.sin(seg(t, 120.3, 120.6) * Math.PI) * .7 : 0), 0); }
  // giant formula thrown in the last move: misses, smashes by house C
  bigBottle.visible = inn(t0, 123.8, 125.9);
  if (bigBottle.visible) {
    if (t0 < 124.5) { spider.root.updateMatrixWorld(true); bigBottle.position.copy(spider.arms[1].hand.getWorldPosition(V(0, 0, 0))).add(V(0, .3, 0)); }
    else { const u = seg(t0, 124.5, 125.9); bigBottle.position.set(lerp(19, -14, u), 9 + Math.sin(u * Math.PI) * 14 - u * 8, lerp(13, -4, u)); bigBottle.rotation.set(u * 9, 0, u * 6); }
  }
  // Spider-Man breaks apart into loose bricks (break without harm)
  shards.forEach((m, i) => {
    const t1 = 126.4; m.visible = t >= t1 && t < T.end + 10;
    if (!m.visible) return;
    const a = i / shards.length * Math.PI * 2 + hash(i) * .5, sp = 6 + hash(i * 3.3) * 8, vy = 10 + hash(i * 7.1) * 10, dt = t - t1;
    const tl = 2 * vy / 40, k = Math.min(dt, tl), x = 19 + Math.cos(a) * sp * k, z = 13 + Math.sin(a) * sp * k, y = 4 + vy * k - 20 * k * k;
    m.position.set(x, Math.max(TOP, y), z); m.rotation.set(dt < tl ? dt * 8 + i : (i % 2) * Math.PI / 2, a * 3 + (dt < tl ? dt * 5 : 0), dt < tl ? dt * 6 : 0);
    if (dt >= tl) m.position.y = TOP + ((i % 2) ? .5 : 0);
  });
  if (inn(t, 126.4, DUR)) spider.root.visible = false;
  // puffs
  puffs.update(t);
  // night
  setNight(set, scene, ss(seg(t0, 137.2, 139.2)));
  // Mr. Momo: a tiny stop-motion head tilt while his sword gets its moment
  set.momo.head.rotation.set(inn(t, 51, 57) ? Math.sin(seg(t, 52.5, 55.5) * Math.PI) * .08 : 0, 0, inn(t, 51, 57) ? Math.sin(seg(t, 52.5, 55.5) * Math.PI) * -.14 : 0);
  set.bigSword.children[0].material.emissiveIntensity = .9 + (inn(t0, 51, 57) ? Math.max(0, Math.sin((t0 - 52) * 4)) * 1.5 : 0);
  return st;
}
// puffs are scheduled once (deterministic)
{
  const pf = (t, x, y, z, n = 14, c, s = 1) => puffs.add(t, V(x, y, z), n, c, s);
  pf(30.9, SPOT.pen[0], 4, SPOT.pen[1], 16, '#9dff4a'); pf(35.45, SPOT.pen[0], 4, SPOT.pen[1], 16, '#ffae2a');
  pf(67.8, SPOT.cow[0], 4, SPOT.cow[1], 16, '#9dff4a');
  for (const [x, z] of [[0, 4], [-6, 7], [6, 8], [9, 2], [-6, 2], [SPOT.cow[0], SPOT.cow[1]], [SPOT.pen[0], SPOT.pen[1]], [17, 9]]) pf(T.vanish, x, 4, z, 10, '#d9a3ff', 1.1);
  pf(98.25, -6, 4, 5, 12); pf(98.25, 6, 4, 5, 12); pf(105.15, 4, 4, -9, 10);
  pf(106.8, -7, 4, 1, 18, '#9dff4a', 1.6); pf(107.8, 7, 4, 1, 18, '#9dff4a', 1.6);
  pf(125.9, -14, 2, -4, 16, '#9dff4a', 1.3); pf(126.4, 19, 4, 13, 16, '#c91a09', 1.2);
}

// —— camera ——
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 34, focus = null, aper = 800, span = 34, shake = 0;
  const at = f => f.root.position.clone().add(V(0, 5.5, 0));
  switch (name) {
    case 'open': { const mh = V(MOMO.x + 1.2, 21, MOMO.z + 1); const w = eio(seg(t, 1.8, 5.8)); pos = V(-28, 22, 26).lerp(V(-14, 15, 44), w); look = mh.clone().lerp(V(-2, 5, 2), w); fov = 30; focus = mh.clone().lerp(V(-6, 5, 6), ss(seg(t, 2.2, 5))); aper = 700; span = 80; break; }
    case 'townwide': pos = V(36, 46, 62).lerp(V(16, 44, 70), u); look = V(0, 2, 0); fov = 36; focus = V(0, 3, 4); aper = 300; span = 70; break;
    case 'sneak': pos = V(12, 2.4, 22).lerp(V(13, 2.6, 20), u); look = V(28, 4.5, 3); fov = 36; focus = at(spider); aper = 650; break;
    case 'spidercu': pos = V(16.5, 6.8, 16).lerp(V(17, 6.6, 14.6), u); look = V(20, 6.8, 5); fov = 30; focus = V(19, 7, 6.8); aper = 650; break;
    case 'lab': pos = V(13, 13, 27).lerp(V(15, 12, 25), u); look = V(17, 4, 5); fov = 38; focus = V(17, 4, 6); aper = 700; break;
    case 'horse': pos = V(-15, 5, 22).lerp(V(-14, 5, 20), u); look = V(-9, 4, 3); fov = 40; focus = V(-11, 4, 3); aper = 650; break;
    case 'zap': pos = V(-25, 7, 20); look = V(-12, 4.5, 2); fov = 36; focus = V(-14, 4.5, 2); aper = 700; shake = seg(t, 30.85, 31.0) * (1 - seg(t, 31.1, 31.5)); break;
    case 'orange': pos = V(-30, 7, 24).lerp(V(-28, 6.5, 22), u); look = V(-20, 4, 3); fov = 40; focus = orange.position.clone(); aper = 600; shake = seg(t, 35.4, 35.5) * (1 - seg(t, 35.6, 35.9)); break;
    case 'owner': pos = V(-4, 9, 24).lerp(V(-5, 10, 22), u); look = V(-10, 4.5, 1); fov = 40; focus = V(-11, 4, 1); aper = 600; break;
    case 'unicycle': pos = V(4, 7, 22).lerp(V(2, 7.5, 20), u); look = V(2, 4, -1); fov = 40; focus = V(2, 4, 1); aper = 600; break;
    case 'momo': { const w = eio(u); pos = V(-27, 9, 26).lerp(V(-31, 12, 22), w); look = V(-40, 11, 2).lerp(V(-48, 17, -3), w); fov = 32; focus = V(MOMO.x + 13, 10, MOMO.z + 8).lerp(V(MOMO.x + 1, 20, MOMO.z + 4), ss(seg(t, 52.4, 54.4))); aper = 650; span = 50; break; }
    case 'wall': pos = V(5, 8, 32).lerp(V(4, 7.5, 30), u); look = V(0, 3, -3); fov = 40; focus = V(0, 3, -4); aper = 600; shake = seg(t, 61.0, 61.1) * (1 - seg(t, 61.6, 62.1)); break;
    case 'cow': pos = V(4, 7.5, 26).lerp(V(6, 7.5, 24), u); look = V(9, 4, 7); fov = 40; focus = V(7, 4, 7); aper = 450; break;
    case 'rules': pos = V(-2, 6.5, 17).lerp(V(-1, 6.5, 15.5), u); look = V(1.5, 6, -2); fov = 36; focus = V(2.5, 6.5, -2.4); aper = 550; break;
    case 'sub': pos = V(8, 3, 26); look = V(4, 15, -2).lerp(V(-2, 17, 2), ss(seg(t, 75, 79.5))); fov = 44; focus = sub.root.position.clone(); aper = 350; span = 60; break;
    case 'point': pos = V(1, 7.5, 7); look = V(-3, 6.5, -2); fov = 34; focus = V(-3, 7, -2); aper = 600; break;
    case 'void': pos = V(22, 26, EDGE - 18); look = V(10, -6, EDGE + 6).lerp(sub.root.position, .45); fov = 44; focus = sub.root.position.clone(); aper = 300; span = 70; break;
    case 'power': pos = V(1, 4.5, 21).lerp(V(.5, 4.2, 18), u); look = V(0, 9, 4); fov = 42; focus = V(0, 7, 4); aper = 450; shake = seg(t, 90.4, 90.6) * (1 - seg(t, 90.8, 91.3)); break;
    case 'ghost': pos = V(-22, 2.6, 22).lerp(V(-20, 2.6, 21), u); look = V(4, 4, -6); fov = 38; focus = V(-6, 2, 6); aper = 450; span = 60; break;
    case 'vacuum': pos = V(0, 20, 38).lerp(V(2, 18, 35), u); look = V(0, 2, 4); fov = 40; focus = V(0, 2, 5); aper = 300; span = 60; break;
    case 'ravagers': pos = V(1, 9, 31).lerp(V(0, 8, 28), u); look = V(0, 6, -1); fov = 42; focus = V(0, 6, 0); aper = 350; span = 50; break;
    case 'ricky': pos = V(-3, 5, 31).lerp(V(-2.5, 5.2, 29), u); look = V(3, 6, 10); fov = 40; focus = t < 114 ? V(0, 6, 12) : ship.root.position.clone(); aper = 600; break;
    case 'lock': pos = V(-12, 16, 36).lerp(V(-8, 15, 34), u); look = V(0, 7, 0); fov = 42; focus = V(0, 6, 1); aper = 280; span = 60; shake = seg(t, 120.2, 120.3) * (1 - seg(t, 120.5, 121)); break;
    case 'last': pos = V(4, 9, 32); look = V(9, 8, 10); fov = 42; focus = V(12, 7, 12); aper = 350; span = 50; break;
    case 'fail': pos = V(13, 6, 28).lerp(V(13.5, 6.5, 26.5), u); look = V(18, 3, 13); fov = 40; focus = V(19, 3, 13); aper = 500; shake = seg(t, 126.35, 126.45) * (1 - seg(t, 126.6, 127.2)); break;
    case 'sword': pos = V(2, 4, 31).lerp(V(1.6, 3.8, 28.5), u); look = V(0, 5, 8); fov = 38; focus = V(0, 5.5, 8.5); aper = 600; shake = seg(t, 131.35, 131.45) * (1 - seg(t, 131.6, 132)); break;
    default: { const w = name === 'endcard' ? 1 : eio(seg(t, 136, 143.5)); pos = V(8, 16, 40).lerp(V(26, 70, 128), w); look = V(-2, 6, 4).lerp(V(-16, 6, -8), w); fov = 38; focus = look.clone(); aper = lerp(500, 250, w); span = 110; }
  }
  if (shake > 0) { const fr = Math.floor(t * 24); pos.add(V(hash(fr) - .5, hash(fr + 99) - .5, 0).multiplyScalar(shake * .9)); }
  camera.position.copy(pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(look);
  const k = set.key, fc = focus || look;
  k.target.position.copy(fc); k.position.copy(fc).add(V(-60, 110, 50)); k.target.updateMatrixWorld();
  Object.assign(k.shadow.camera, { left: -span, right: span, top: span, bottom: -span }); k.shadow.camera.updateProjectionMatrix();
  post.dof.focus = camera.position.distanceTo(fc); post.dof.aper = aper; post.dof.maxCoc = 16;
}

// —— 2D layer: title, chapter cards, subtitles, flash, end card ——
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
  // title
  if (t >= T.title[0] && t < T.title[1]) {
    const u = seg(q(t), T.title[0], T.title[0] + .25), s = u < 1 ? .6 + .5 * Math.sin(u * Math.PI * .75) : 1, a = 1 - seg(t, T.title[1] - .3, T.title[1]);
    g.save(); g.globalAlpha = a; g.translate(W / 2, 210); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 26; g.shadowOffsetY = 6; g.fillStyle = '#fff'; g.font = '700 108px Fredoka'; g.fillText(TITLE, 0, 0);
    g.shadowBlur = 0; g.shadowOffsetY = 0; g.font = '600 38px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, 84); g.restore();
  }
  // chapter card (top left)
  const ch = CHAPTERS.find(c => t >= c[0] && t < c[0] + 3.2);
  if (ch) {
    const u = seg(q(t), ch[0], ch[0] + .25), a = 1 - seg(t, ch[0] + 2.8, ch[0] + 3.2), dx = (1 - eo(u)) * -500;
    g.save(); g.globalAlpha = a; g.translate(70 + dx, 70);
    g.font = '700 30px Fredoka'; const w1 = g.measureText(`CHAPTER ${ch[1]}`).width; g.font = '600 44px Fredoka'; const w2 = g.measureText(ch[2]).width;
    g.fillStyle = 'rgba(18,20,26,.66)'; g.beginPath(); g.roundRect(0, 0, Math.max(w1, w2) + 120, 124, 26); g.fill();
    brickIcon(26, 26, .8, '#c91a09');
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#f2cd37'; g.font = '700 30px Fredoka'; g.fillText(`CHAPTER ${ch[1]}`, 90, 40);
    g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(ch[2], 90, 88); g.restore();
  }
  // flash when the power goes off
  const fl = seg(t, 90.45, 90.6) * (1 - seg(t, 90.7, 91.4)); if (fl > 0) { g.fillStyle = `rgba(240,220,255,${fl * .92})`; g.fillRect(0, 0, W, H); }
  // end card
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.3 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.82 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
    g.font = '700 96px Fredoka'; g.fillText(TITLE, W / 2, H / 2 - 70);
    brickIcon(W / 2 - 29, H / 2 + 6, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', W / 2, H / 2 + 92);
    g.font = '600 32px Fredoka'; g.fillStyle = '#fff'; g.fillText('Starring Mr. Momo and his legendary sword', W / 2, H / 2 + 146);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, W / 2, H - 100 + i * 32));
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
  A('click', qc(19.6)); A('click', qc(20.2)); [21.0, 21.35, 21.7].forEach(x => A('click', qc(x), { v: .6, pitch: 1.3 })); A('bubble', 21.4, { d: 3.6 });
  for (const [a, b] of [[30, 31], [67, 67.9], [106, 106.8], [107, 107.8]]) A('zap', a, { d: b - a });
  for (const x of [30.9, 67.8, 106.8, 107.8]) A('poof', x);
  A('neigh', 31.4); A('roll', 34.0, { d: 1.4 }); A('boing', 35.42); A('poof', 35.45, { v: .7 }); A('ding', 35.7);
  A('whoosh', 41.2, { v: .6 }); A('glass', qc(42.2));
  for (let i = 0; i < 6; i++) A('click', qc(45.3 + i * .25), { v: .7, pitch: 1 + (i % 3) * .1 }); A('boing', 47.6, { v: .6 }); A('motor', 48, { d: 16 });
  A('shimmer', 52.4); for (const x of [61.0, 61.3, 61.55]) A('bonk', x); A('crash', 61.9, { v: .5 });
  A('moo', 68.4); A('click', qc(71.6), { v: 1 }); A('click', qc(71.95), { v: 1 }); A('buzz', 72.0);
  A('propeller', 75, { d: 10 }); A('fall', 85.0); A('poof', 90.55, { v: 1.2 }); A('wind', 92.8, { d: 5.4 });
  A('poof', 98.25, { v: .6 }); A('vacuum', 98.9, { d: 5.8 }); A('ding', 104.6);
  A('poof', 105.15, { v: .5 }); A('roar', 108.6); A('roar', 108.9, { v: .8 });
  A('ship', 112, { d: 1.6 }); A('thump', 113.4, { v: .5 }); A('boing', 114.0, { v: .5 }); A('ship', 114.8, { d: 8 });
  A('whoosh', 119.3, { v: .8 }); A('clang', qc(120.3)); A('click', qc(120.6), { v: 1.3, pitch: .8 });
  A('whoosh', 124.5); A('ship', 125.4, { d: 2 }); A('splash', 125.9); A('crash', 126.4); for (let k = 0; k < 14; k++) A('clack', 126.6 + Math.pow(k / 14, 1.5) * 1.6 + hash(k) * .07, { v: 1 - k / 18 });
  A('whoosh', 131.1, { v: .7 }); A('clang', qc(131.4), { v: .8 }); A('click', qc(131.42), { v: 1.3, pitch: .7 }); A('cheer', 131.8, { d: 2.2 });
  A('lamp', 137.2); A('crickets', 137.6, { d: 12 });
  let last = {};   // footsteps sampled from performances
  for (let f = 0; f < DUR * 12; f++) {
    const t = f / 12; state(t);
    for (const [k, fig] of Object.entries({ spider, janda, crewA, owner, steve, ricky })) {
      if (!fig.root.visible) { last[k] = null; continue; }
      const l = fig.legs[0].rotation.x, s = Math.sign(l);
      if (last[k] != null && s !== 0 && s !== last[k] && Math.abs(l) > .05) A('step', t, { v: k === 'spider' && t < 15 ? .25 : .45 });
      if (s !== 0) last[k] = s;
    }
  }
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
await document.fonts.load('600 46px Fredoka'); await document.fonts.load('700 108px Fredoka');
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
