// The Three Owners and the Hacker Patrol — season 3 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick } from './bricks.js';
import { DUR, T, VO, shotAt, q, qc, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP, MOMO, ground } from './set.js';
import { makeFig, walkPose, makeQuad, CAST, COW, SHOULDER, glow } from './figs.js';
import { addCollar, makeBan, makeAura } from './figs2.js';
import { makeCrown, makeWand, makeTag, makeScoreboard, makeArmory, makeTower, makePodium, HOLO, holo, makeDome, makeFireworks, makeConfetti } from './figs3.js';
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
// clear the spots where the armory and the line-up go
for (const m of [...set.town.children]) { const p = m.position; if ((p.x > 16.5 && p.z > -7.5 && p.z < 6) || (p.z > 14 && Math.abs(p.x) < 12)) set.town.remove(m); }
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const face = (ax, az, bx, bz) => Math.atan2(bx - ax, bz - az);
const inn = (t, a, b) => t >= a && t < b;
const HIDE = { x: 0, z: -900, vis: false };
const PI = Math.PI;

// —— cast ——
const add = o => { scene.add(o.root || o); return o; };
const OWNER2 = { skin: '#c68c5c', shirt: '#1f7a4a', shirt2: '#1f7a4a', pants: '#2a3a2a', crown: true, cape: '#1d4fa0', eyes: 'dots', belt: COL.yellow, beard: '#5a3a22' };
const BOB = { skin: '#f0c8a0', shirt: '#f2cd37', pants: '#6b4426', hair: '#c47a2c', eyes: 'dots', shoes: '#3a3a3a' };
const FRIEND = { skin: '#d7a77e', shirt: '#2f7d32', shirt2: '#2f7d32', sleeves: '#2f7d32', pants: '#2a2d31', hair: '#2b1d14', eyes: 'dots', belt: '#1d4a20' };
const spider = add(makeFig(CAST.spider)), janda = add(makeFig(CAST.janda)), crewA = add(makeFig(CAST.crewA)), weird = add(makeFig(CAST.weird));
const steve = add(makeFig(CAST.steve)), rickyA = add(makeFig(CAST.ricky)), rickyK = add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }));
const owner = add(makeFig(CAST.owner)), owner2 = add(makeFig(OWNER2)), bob = add(makeFig(BOB)), friend = add(makeFig(FRIEND));
const kCrown = makeCrown(); kCrown.position.y = 2 + PLATE; rickyK.head.add(kCrown);
const fCrown = makeCrown(); fCrown.visible = false; scene.add(fCrown);
const visor = new THREE.Mesh(new THREE.BoxGeometry(1.7, .45, .08), glow('#ff2a2a', 2.6)); visor.position.set(0, 1.1, 1.05); visor.visible = false; friend.head.add(visor);
const visorW = new THREE.Mesh(new THREE.BoxGeometry(1.7, .45, .08), glow('#ff2a2a', 2.6)); visorW.position.set(0, 1.1, 1.05); visorW.visible = false; weird.head.add(visorW);
const auraF = makeAura(), auraW = makeAura(); for (const a of [auraF, auraW]) a.material = a.material.clone(), a.material.color.set('#ff3a2a');
friend.body.add(auraF); weird.body.add(auraW);
const ZSPEC = [CAST.zombie, { ...CAST.zombie, shirt: '#6b4f8a' }, { ...CAST.zombie, shirt: '#8a3a2a', pants: '#2a2d31' }];
const zs = ZSPEC.map(s => add(makeFig(s)));
const cow = add(makeQuad(COW)); addCollar(cow);
// wands for the three owners
const wands = [owner, owner2, rickyK].map(f => { const w = makeWand(); w.rotation.set(PI / 2 + .3, 0, 0); w.position.set(0, -.1, .1); f.arms[1].hand.add(w); return w; });
// flower Ricky gives the cow
const flower = new THREE.Group(); { const st = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1.6, 6), new THREE.MeshStandardMaterial({ color: '#2f7d32' })); st.position.y = .8; flower.add(st); for (let k = 0; k < 5; k++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.32, 10, 8), new THREE.MeshStandardMaterial({ color: '#ff4f8b', roughness: .5 })); p.position.set(Math.cos(k * 1.257) * .35, 1.7, Math.sin(k * 1.257) * .35); flower.add(p); } const c = new THREE.Mesh(new THREE.SphereGeometry(.25, 10, 8), new THREE.MeshStandardMaterial({ color: COL.yellow })); c.position.y = 1.75; flower.add(c); }
scene.add(flower);
// big props
const SB = { x: -21.5, z: 13.5, ry: .55 };
const board = makeScoreboard(); board.root.position.set(SB.x, TOP, SB.z); board.root.rotation.y = SB.ry; scene.add(board.root);
const AR = [22.5, -1.5];
const armory = makeArmory(26.2, 30.0); armory.root.position.set(AR[0], TOP, AR[1]); scene.add(armory.root);
const TW = [22, 14.5];
const tower = makeTower(43.2, 49.5); tower.root.position.set(TW[0], TOP, TW[1]); scene.add(tower.root);
const podium = makePodium(); podium.position.set(0, TOP, 11.5); scene.add(podium);
const PODY = [TOP + BRICK, TOP + 2 * BRICK, TOP + BRICK];   // owner2, owner, ricky
// Bob's wobbly pile
const PILE = [10.6, 15.4];
const pile = [COL.red, COL.blue, COL.orange, COL.lime].map((c, i) => { const b = brick(2, 2, c); scene.add(b); b.castShadow = true; return b; });
// tags, ban signs, beams, puffs, scan ring, spotlight, hologram, dome, fireworks, confetti
const tags = { janda: makeTag('check'), bob: makeTag('check'), crewA: makeTag('check'), friend: makeTag('bang'), spiderQ: makeTag('q'), spiderOK: makeTag('check'), weird: makeTag('bang') };
Object.values(tags).forEach(s => scene.add(s));
const hearts = [...Array(7)].map(() => { const s = makeTag('heart'); scene.add(s); return s; });
const bans = [makeBan(), makeBan()]; bans.forEach(b => scene.add(b));
const beams = [0, 1, 2].map(() => P.makeBeam(scene, 16, '#3aff7a')), beamR = P.makeBeam(scene, 16, '#ff3a2a');
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, .14, 8, 40), glow('#3aff7a', 2.6)); ring.rotation.x = PI / 2; ring.visible = false; scene.add(ring);
const cone = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 5.2, 30, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#fff1b8', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
scene.add(cone); const spot = new THREE.PointLight('#fff1c8', 0, 30, 2); scene.add(spot);
const HP = V(0, 11, 14.5);
const holoG = new THREE.Group(); holoG.position.copy(HP); scene.add(holoG);
const disc = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, .2, 48), HOLO); holoG.add(disc);
const hSpider = makeFig(CAST.spider); holo(hSpider.root); holoG.add(hSpider.root);
const hZ = [0, 1, 2, 3].map(() => { const z = makeFig(CAST.zombie); holo(z.root); holoG.add(z.root); return z; });
const hTown = new THREE.Group(); holoG.add(hTown); hTown.position.set(3.4, 0, -1);
for (let k = 0; k < 2; k++) for (let x = -2; x <= 2; x += 2) { const b = brick(2, 1, '#fff'); b.position.set(x, .1 + k * BRICK, 0); hTown.add(b); }
for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) { const b = brick(1, 1, '#fff'); b.position.set(sx * 3, .1 + k * BRICK, 0); hTown.add(b); }
{ const r = brick(4, 2, '#fff', { h: BRICK }); r.position.set(0, .1, -2.4); hTown.add(r); const r2 = brick(2, 2, '#fff'); r2.position.set(0, .1 + BRICK, -2.4); hTown.add(r2); }
holo(hTown); holoG.scale.setScalar(1.5);
const dome = makeDome(); dome.position.set(0, TOP, -3); scene.add(dome);
const FW = [[108.2, -14, 34, -6, '#ff4f8b'], [108.9, 10, 38, -10, '#2ad4ff'], [109.6, 0, 42, -4, '#f2cd37'], [110.4, -6, 36, -12, '#3aff7a'], [111.1, 14, 33, -2, '#ff7a2a'], [111.9, -12, 40, -10, '#c06bff'], [112.7, 6, 37, -8, '#ff4f8b'], [113.5, 0, 44, -12, '#f2cd37']];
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
const hop = (t, t0, d = .4, h = 1) => Math.sin(seg(t, t0, t0 + d) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const cheer = (p, t, k, h = .7) => { p.armR = [-2.9, .1]; p.armL = [-.2, 2.5 + Math.sin(t * 10 + k) * .2]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const both = (p, t, k, h = .7) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const clap = (p, t, k) => { const s = Math.abs(Math.sin(t * 9 + k)); p.armL = p.armR = [-1.4, -.15 + s * .55]; return p; };
const build = (p, t, k) => { const s = Math.sin(t * 11 + k); p.armR = [-1.6 + s * .7, .1]; p.armL = [-1.6 - s * .7, .1]; return p; };
const wave = (p, t, k) => { p.armR = [-.2, 2.6 + Math.sin(t * 9 + k) * .35]; return p; };
const facePt = (x, z, [tx, tz]) => face(x, z, tx, tz);

// —— the line-up (ch3–6) ——
const LINE_Z = 19.5;
const LINE = { janda: -12.5, bob: -7.5, crewA: -2.5, friend: 2.5, spider: 7.5, weird: 12.5 };
const SP = [0, 17.5];   // Spider-Man's spot in the spotlight
const POD = { owner2: [-3.2, 11.5], owner: [0, 11.5], ricky: [3.2, 11.5] };
// checks: [who, by, t0, t1, ok]
const CHECKS = [['janda', 'owner2', 66.9, 67.9, true], ['bob', 'owner', 68.0, 69.0, true], ['crewA', 'ricky', 69.1, 70.1, true], ['friend', 'owner', 70.3, 74.2, false], ['weird', 'ricky', 98.7, 101.3, false]];
const BAN_F = 74.4, POOF_F = 75.6, BAN_W = 101.6, POOF_W = 102.5, RED_F = 71.0, RED_W = 99.5;
function lineAt(t, who, k) {
  const lx = LINE[who];
  const fromX = lx < 0 ? -38 - k * 3 : 38 + (5 - k) * 3;
  const r = route(t, [[62.9, fromX, 21.5, null], [63.0 + (lx < 0 ? k : 5 - k) * .15, fromX, 21.5, null], [65.6, lx, LINE_Z, null], [65.9, lx, LINE_Z, PI], [DUR, lx, LINE_Z, PI]]);
  const p = figAt(r, { stride: 2.6 });
  if (!r.moving) { p.armL = [-.2, .2]; p.armR = [-.2, .2]; p.look = Math.sin(t * .9 + k) * .2; }
  return p;
}
function scanTarget(t) { return CHECKS.find(c => inn(t, c[2], c[3])); }
function ownerFace(t, who) {   // where an owner on the podium looks
  const [x, z] = POD[who];
  if (t < 66.4) return 0;
  const c = scanTarget(t); if (c) return facePt(x, z, [LINE[c[0]], LINE_Z]);
  if (inn(t, 77.2, 98.0)) { if (t < 79.3) return facePt(x, z, [lerp(7.5, 0, seg(t, 77.5, 79.3)), lerp(LINE_Z, SP[1], seg(t, 77.5, 79.3))]); return facePt(x, z, SP); }
  if (inn(t, 98.0, 103.2)) return facePt(x, z, [LINE.weird, LINE_Z]);
  return 0;
}
function podiumPose(t, who, k) {
  const [x, z] = POD[who], y = PODY[k];
  const p = { x, z, y, ry: ownerFace(t, who), armL: [-.2, .2], armR: [-.2, .2] };
  if (t < 63.4) {
    if (inn(t, 58.6, 60.5)) { p.armL = [-.1, 1.35]; p.armR = [-.1, 1.35]; }
    if (inn(t, 60.5, 62.9)) both(p, t, k, .5);
  } else {
    p.armR = [-1.0, .1];
    const c = scanTarget(t);
    if (c && c[1] === who) { p.armR = [-1.55, .05]; p.lean = .06; }
    if (inn(t, 89.8, 93.4)) { p.armR = [-1.55, .05]; p.lean = .08; }
    if (inn(t, 82.7, 89.8)) { p.nod = -.25; if (who === 'ricky') { p.armL = [-1.3, -.55]; p.armR = [-1.3, -.55]; } }
    if (inn(t, 71.0, 74.2) || inn(t, 99.5, 101.3)) p.lean = -.06;
    if ((inn(t, 74.4, 75.4) && who === 'owner') || (inn(t, 101.6, 102.6) && who === 'ricky')) { p.armR = [-2.6, .1]; }
    if (inn(t, 93.8, 98.0)) { if (who === 'owner') { p.armL = [-.5, 1.1]; p.armR = [-.5, 1.1]; } else clap(p, t, k); }
    if (t > 107.6) both(p, t, k, .6);
  }
  if (inn(t, 63.4, 63.9)) p.armR = [lerp(-.2, -2.6, seg(t, 63.4, 63.7)), .1];
  return p;
}

// —— characters ——
function rickyAt(t) {
  let p;
  if (t < 13.6) { p = stand(-4, 13, 0); if (inn(t, 8.6, 10.4)) wave(p, t, 1); }
  else if (t < 16.5) {
    if (t < 14.35) { const r = route(t, [[13.6, -4, 13, 0], [13.7, -4, 13, null], [14.3, -5, 16.6, null], [14.35, -5, 16.6, 0]]); p = figAt(r, { stride: 3 }); p.lean = r.moving ? .15 : 0; }
    else { p = stand(-5, 16.6, 0); if (inn(t, 14.35, 14.75)) { const u = Math.sin(seg(t, 14.35, 14.75) * PI); p.legs = [0, -1.5 * u]; p.lean = -.2 * u; p.armL = [-1.2 * u, .3]; } if (inn(t, 14.9, 16.5)) cheer(p, t, 1, .5); }
  } else if (t < 19.0) {
    if (t < 17.55) { const r = route(t, [[16.5, -5, 16.6, null], [16.55, -5, 16.6, null], [16.9, 1, 19, null], [17.5, 7.2, 16.6, null], [17.55, 7.2, 16.6, 0]]); p = figAt(r, { stride: 3.2, amp: .8 }); p.lean = .2; p.armL = [-1.4, .3]; p.armR = [-1.4, .3]; }
    else { p = stand(7.2, 16.6, 0); if (inn(t, 17.55, 17.95)) { const u = Math.sin(seg(t, 17.55, 17.95) * PI); p.legs = [0, -1.5 * u]; p.lean = -.2 * u; } if (t > 18.1) cheer(p, t, 1, .6); }
  } else if (t < 24.8) {
    const r = route(t, [[19.0, 7.2, 16.6, null], [19.2, 7.2, 16.6, null], [19.9, 6.6, 15.4, null], [20.1, 6.6, 15.4, PI / 2], [30, 6.6, 15.4, PI / 2]]);
    p = figAt(r);
    if (inn(t, 20.1, 20.8)) p.armR = [lerp(-.6, -1.5, ss(seg(t, 20.1, 20.4))), .1]; else if (t >= 19.4 && t < 20.1) p.armR = [-.6, .1];
    if (t > 21.0) { p.ry = PI / 2 - .3; p.armL = [-.3, .3]; p.armR = [-.3, .3]; p.nod = .1; p.y += hop(t, 21.0, .35, .5); }
  } else if (t < 32.6) {
    p = stand(19.5, 7.6, PI); if (inn(t, 26.0, 30.2)) build(p, t, 1); if (t > 30.4) cheer(p, t, 1, .6);
  } else if (t < 37.8) { p = stand(-15, 9.6, facePt(-15, 9.6, [SB.x, SB.z])); }
  else if (t < 41.8) { p = stand(-3, 13.5, 0); if (inn(t, 38.3, 41.8)) { p.nod = -.08; } }
  else if (t < 49.6) {
    const r = route(t, [[41.8, 12.5, 15.8, null], [41.85, 12.5, 15.8, null], [42.9, 17.4, 16.8, null], [43.1, 17.4, 16.8, facePt(17.4, 16.8, TW)], [60, 17.4, 16.8, facePt(17.4, 16.8, TW)]]);
    p = figAt(r, { stride: 2.8 });
    if (t > 43.1) { build(p, t, 1); p.nod = -.15 - .35 * ss(seg(t, 45.6, 49.5)); }
  } else if (t < 53.4) { p = stand(17.4, 16.8, .35); both(p, t, 1, .6); }
  else if (t < 57.9) {
    p = stand(17.4, 16.8, -.35, { armL: [-.3, .3], armR: [-.3, .3] });
    if (inn(t, 53.8, 55.2)) { p.nod = -.35; p.armL = [-.6, .6]; p.armR = [-.6, .6]; }
    if (t > 55.5) both(p, t, 1, 1.0);
  } else p = podiumPose(t, 'ricky', 2);
  p.blink = blink(t, 7);
  return p;
}
function steveAt(t) {
  let p;
  if (t < 13.6) { p = stand(0, 13, 0); if (inn(t, 9.0, 10.6)) wave(p, t, 2); }
  else if (t < 19.0) {
    if (t < 14.95) { const r = route(t, [[13.6, 0, 13, 0], [14.2, 0, 13, null], [14.9, .5, 16.6, null], [14.95, .5, 16.6, 0]]); p = figAt(r, { stride: 3 }); }
    else { p = stand(.5, 16.6, 0); if (inn(t, 14.95, 15.35)) { const u = Math.sin(seg(t, 14.95, 15.35) * PI); p.legs = [0, -1.5 * u]; p.lean = -.2 * u; } if (inn(t, 15.5, 16.5)) cheer(p, t, 2, .5); if (t > 16.5) { p.ry = .4; p.look = .3; } }
  } else if (t < 24.8) {
    const r = route(t, [[19.0, .5, 16.6, null], [20.7, .5, 16.6, null], [21.5, 3.2, 13.6, null], [21.7, 3.2, 13.6, PI / 2], [30, 3.2, 13.6, PI / 2]]);
    p = figAt(r);
    if (inn(t, 21.6, 22.6)) p.armR = [-1.1, .1];
    if (t > 22.6) { p.armR = [-.3, .2]; p.ry = PI / 2 + .3; }
    if (t > 23.7) { p.armL = p.armR = [-1.0, .9]; p.look = .3; }
  } else if (t < 32.6) { p = stand(25.5, 7.6, PI); if (inn(t, 26.1, 30.2)) build(p, t, 2); if (t > 30.5) cheer(p, t, 2, .6); }
  else if (t < 37.8) { p = stand(-12.6, 10, facePt(-12.6, 10, [SB.x, SB.z])); }
  else if (t < 41.8) p = stand(.5, 13.5, 0);
  else if (t < 53.4) { p = stand(11.4, 16.2, facePt(11.4, 16.2, TW)); if (t > 46) p.nod = -.3; if (t > 49.7) both(p, t, 2, .8); }
  else if (t < 57.9) { p = stand(11.4, 16.2, facePt(11.4, 16.2, [17.4, 16.8])); if (t > 55.4) cheer(p, t, 2, .8); }
  else if (t < 66.4) { p = stand(-8.5, 14.6, .3); if (t > 60.5 && t < 63) cheer(p, t, 2, .6); }
  else { p = stand(-8.5, 13.6, facePt(-8.5, 13.6, [-2, 18])); if (inn(t, 93.8, 98)) cheer(p, t, 2, .5); if (t > 107.6) both(p, t, 2, .8); if (t > 103.2) p.ry = .2; }
  p.blink = blink(t, 6);
  return p;
}
function bobAt(t) {
  let p;
  if (t < 13.6) { p = stand(4, 13, 0); if (inn(t, 10.2, 12.0)) { p.armR = [-2.7, -.2]; p.look = Math.sin(t * 4) * .25; } }
  else if (t < 24.8) {
    if (t < 15.55) { const r = route(t, [[13.6, 4, 13, 0], [14.6, 4, 13, null], [15.5, 5, 16.6, null], [15.55, 5, 16.6, 0]]); p = figAt(r, { stride: 2.6 }); }
    else if (t < 21.9) {
      p = stand(5, 16.6, 0);
      if (t < 15.9) { const u = Math.sin(seg(t, 15.55, 15.9) * PI * .5); p.legs = [0, -1.7 * u]; }
      else { const u = ss(seg(t, 15.9, 16.4)); p.legs = [0, lerp(-1.7, -.4, u)]; p.lean = -1.5 * u; p.ry = u * .6; p.y += Math.sin(u * PI) * 1.2 + .3 * u; p.armL = p.armR = [-2.6 * u, .4]; }
      if (t > 16.4) { p.look = Math.sin(t * 2) * .3; p.legs = [.1 + Math.sin(t * 3) * .1, -.3]; }
    } else if (t < 23.3) {
      const u = ss(seg(t, 21.9, 22.5)); p = stand(5, 16.6, .6 * (1 - u) + (PI / 2 + PI) * u * 0 - PI / 2 * u, { lean: -1.5 * (1 - u) });
      p.y += .3 * (1 - u); if (t > 22.5) { p.ry = -PI / 2; p.armL = [-.3, .3]; p.armR = [-.3, .3]; }
    } else {
      const r = route(t, [[23.3, 5, 16.6, -PI / 2], [23.35, 5, 16.6, null], [23.65, 5, 17.4, null]]); p = figAt(r, { stride: 2.2 });
      if (t > 23.6) { const u = ss(seg(t, 23.6, 24.0)); p.lean = 1.45 * u; p.y += .3 * u; p.armL = p.armR = [-2.8 * u, .3]; p.legs = [.4 * u, .2 * u]; }
    }
  } else if (t < 32.6) {
    p = stand(8.2, 13.6, facePt(8.2, 13.6, PILE));
    if (inn(t, 26.0, 30.0)) build(p, t, 3);
    if (inn(t, 30.0, 31.3)) { p.armL = [-.2, 2.4]; p.armR = [-.2, 2.4]; }
    if (t > 31.4) { p.armL = [-2.6, -.6]; p.armR = [-2.6, -.6]; p.nod = .2; }
  } else if (t < 37.8) {
    p = stand(-13.5, 15.8, facePt(-13.5, 15.8, [SB.x, SB.z]));
    if (t > 33.8) { const u = ss(seg(t, 33.8, 34.6)); p.nod = .45 * u; p.lean = .08 * u; p.armL = [.1 * u, -.2 * u]; p.armR = [.1 * u, -.2 * u]; }
    if (t > 35.8) p.look = Math.sin(t * 2.4) * .2;
  }
  else if (t < 41.8) p = stand(4, 13.5, 0);
  else if (t < 53.4) { p = stand(13.8, 17.4, facePt(13.8, 17.4, TW)); if (t > 46) p.nod = -.3; if (t > 49.7) cheer(p, t, 3, .9); }
  else if (t < 57.9) { p = stand(13.8, 17.4, facePt(13.8, 17.4, [17.4, 16.8])); if (t > 55.4) both(p, t, 3, .8); }
  else if (t < 62.9) { p = stand(8.5, 14.6, -.3); if (t > 60.5) cheer(p, t, 3, .6); }
  else if (t < 66.4) { const r = route(t, [[62.9, 8.5, 14.6, null], [63.1, 8.5, 14.6, null], [65.4, -7.5, LINE_Z, null], [65.7, -7.5, LINE_Z, PI], [70, -7.5, LINE_Z, PI]]); p = figAt(r, { stride: 2.6 }); }
  else if (t < 107.6) { p = stand(-7.5, LINE_Z, PI); if (inn(t, 68.0, 69.0)) { p.armL = p.armR = [-.2, .2]; p.nod = -.1; } if (inn(t, 69.0, 70.6)) both(p, t, 3, .9); if (inn(t, 93.8, 98)) cheer(p, t, 3, .5); }
  else { p = stand(-6.5, 17.5, .3); both(p, t, 3, .9); }
  p.blink = blink(t, 3);
  return p;
}
function judgeAt(t, who) {
  const k = who === 'owner' ? 0 : 1;
  let p;
  const J = who === 'owner' ? [-15.5, 17.5] : [-12.5, 18.6];
  if (t < 37.8) {
    p = stand(J[0], J[1], facePt(J[0], J[1], [0, 15]));
    if (inn(t, 15.0, 16.0) || inn(t, 17.8, 18.8) || inn(t, 21.0, 22.0)) clap(p, t, k);
    if (inn(t, 32.6, 37.8)) { const Z = who === 'owner' ? [-26, 17] : [-24.6, 19.2]; p.x = Z[0]; p.z = Z[1]; p.ry = facePt(Z[0], Z[1], [-13.5, 15.8]); p.look = inn(t, 34.0, 36.0) ? Math.sin(t * 7) * .35 : 0; }
  } else if (t < 41.8) {
    const F = who === 'owner' ? [0, 18.8] : [-3.5, 18.6]; p = stand(F[0], F[1], PI);
    if (who === 'owner' && inn(t, 38.4, 41.0)) p.armR = [-2.7, .1];
  } else if (t < 53.4) {
    const F = who === 'owner' ? [12.6, 19.4] : [10.2, 18.8]; p = stand(F[0], F[1], facePt(F[0], F[1], TW));
    if (t > 46) p.nod = -.35; if (t > 49.7) { clap(p, t, k); p.y += Math.abs(Math.sin(t * 6 + k)) * .4; }
  } else if (t < 57.9) {
    const F = who === 'owner' ? [12.6, 19.4] : [10.2, 18.8]; p = stand(F[0], F[1], facePt(F[0], F[1], [17.4, 16.8]));
    if (who === 'owner' && inn(t, 53.7, 55.3)) { p.armL = p.armR = [-2.6, .5]; }
    if (t > 55.4) clap(p, t, k);
  } else p = podiumPose(t, who, who === 'owner' ? 1 : 0);
  p.blink = blink(t, 5 + k);
  return p;
}
function zombieAt(t, i) {
  if (t < 9.0) return HIDE;
  const Zp = [[-5, 18.6], [.5, 18.6], [5, 18.6]][i], KICK = [14.55, 15.15, 17.75][i];
  let x = Zp[0], z = Zp[1];
  if (i === 2 && t > 15.7) x = lerp(5, 7.2, ss(seg(t, 15.7, 15.9)));
  if (t < KICK) {
    let p;
    if (t < 12.8) { const sx = i === 0 ? -36 : 36 + i * 3, sz = 21.5 + i * .8; const r = route(t, [[9.0, sx, sz, PI], [9.0 + i * .2, sx, sz, null], [12.4, x, sz, null], [12.6, x, z, null], [12.8, x, z, PI]]); p = figAt(r, { stride: 2.2, amp: .45 }); }
    else p = stand(x, z, PI);
    p.armL = [-1.57 + Math.sin(t * 6 + i) * .15, .05]; p.armR = [-1.57 - Math.sin(t * 6 + i) * .15, .05]; p.look = Math.sin(t * 2 + i) * .2;
    if (i === 2 && inn(t, 16.0, 17.5)) { p.armL = p.armR = [-2.7, .5]; p.lean = -.15; p.y += Math.abs(Math.sin(t * 9)) * .4; }
    return p;
  }
  const u = seg(t, KICK, KICK + 1.5); if (u >= 1) return HIDE;
  const tx = x + (hash(i * 3) - .5) * 12;
  return { x: lerp(x, tx, u), z: lerp(z, z + 46, u), y: TOP + Math.sin(Math.min(u, .62) / .62 * PI * .5) * 18 - Math.max(0, u - .62) * 60, ry: PI, lean: -u * PI * 4, armL: [-2.6, .6], armR: [-2.6, .6], legs: [.5, -.5], scale: 1 };
}
function cowAt(t) {
  let p;
  if (inn(t, 19.0, 24.8)) { p = { x: 12.6, z: 15.4, ry: -PI / 2, headDown: -.1 }; if (inn(t, 20.6, 21.6)) p.headDown = .25 + Math.abs(Math.sin(t * 14)) * .15; if (t > 21.6) p.look = Math.sin(t * 2) * .2; }
  else if (inn(t, 41.8, 57.9)) { p = { x: 8, z: 14.2, ry: facePt(8, 14.2, TW), headDown: -.25 }; if (t > 49.7) p.bob = Math.abs(Math.sin(t * 6.5)) * .5; }
  else if (t >= 57.9) { p = { x: -12.4, z: 12.2, ry: PI / 2 - .3, headDown: .3 + Math.sin(t * 1.5) * .1 }; if (inn(t, 60.5, 63) || t > 107.6) { p.bob = Math.abs(Math.sin(t * 6.5)) * .5; p.headDown = -.1; } }
  else return HIDE;
  p.y = ground(p.x, p.z); return p;
}
function spiderAt(t) {
  if (t < 62.9) return HIDE;
  let p;
  if (t < 77.5) p = lineAt(t, 'spider', 4);
  else if (t < 79.4) { const r = route(t, [[77.5, LINE.spider, LINE_Z, PI], [77.55, LINE.spider, LINE_Z, null], [79.2, SP[0], SP[1], null], [79.4, SP[0], SP[1], PI]]); p = figAt(r, { stride: 2.2 }); p.nod = r.moving ? .15 : 0; }
  else {
    p = stand(SP[0], SP[1], PI, { armL: [-.2, .2], armR: [-.2, .2] });
    if (inn(t, 80.2, 82.7)) p.ry = lerpAng(PI, 0, ss(seg(t, 80.2, 80.5)) * (1 - ss(seg(t, 82.4, 82.7))));
    if (inn(t, 80.3, 82.6)) { const s = Math.sin(t * 13); p.armL = [-1.5, .4 + s * .6]; p.armR = [-1.5, .4 - s * .6]; p.look = Math.sin(t * 11) * .45; }
    if (inn(t, 82.7, 89.8)) { p.nod = -.3; p.look = Math.sin(t * 1.3) * .3; p.armL = p.armR = [-.4, -.2]; }
    if (inn(t, 89.8, 93.4)) { p.armL = p.armR = [-.1, .05]; p.look = Math.sin(t * 7) * .06; }
    if (inn(t, 93.6, 98.0)) both(p, t, 4, 1.4);
    if (t > 103.2 && t < 107.6) { p.armR = [-.6, .2]; }
    if (t > 107.6) { p.x = 2.8; p.z = 17; both(p, t, 4, 1.0); }
  }
  return p;
}
function crewAt(t, who, k) {
  if (t < 62.9) return HIDE;
  let p = lineAt(t, who, k);
  const c = CHECKS.find(c => c[0] === who);
  if (c && c[4] && t > c[3] && t < c[3] + 1.2) { p.armL = p.armR = [-.2, 2.3]; p.y += hop(t, c[3] + .1, .4, .7); }
  if (inn(t, 93.8, 98)) { p.armL = [-.2, 2.4]; p.armR = [-.2, 2.4]; }
  if (t > 107.6) { const PP = { janda: [-12, 18], crewA: [-2.6, 18.6] }[who] || [p.x, p.z]; p = stand(PP[0], PP[1], 0); both(p, t, k, .9); }
  return p;
}
function hackerAt(t, fig, who, k, red, banT, poofT) {
  if (t < 62.9 || t > poofT + .45) return HIDE;
  const p = lineAt(t, who, k);
  if (t > red) {
    const fr = Math.floor(t * 12); p.x += (hash(fr * 1.3 + k) - .5) * .5; p.roll = (hash(fr * 2.1 + k) - .5) * .25; p.look = (hash(fr * 3.7) - .5) * .8;
    p.armL = [-2.4 + hash(fr) * .8, .4]; p.armR = [-1.2 - hash(fr + 5) * .8, .3];
    if (who === 'weird' && inn(t, 100.1, 101.5)) { p.x += ss(seg(t, 100.1, 101.2)) * 2.4; p.ry = PI / 2 + .4; p.lean = .1; p.bob = Math.abs(Math.sin(t * 14)) * .2; }
    if (who === 'weird' && t >= 101.5) p.x += 2.4;
  }
  if (t > banT) { p.armL = p.armR = [-2.7, .5]; p.lean = -.1; }
  if (t > poofT) { const u = seg(t, poofT, poofT + .45); p.scale = 1 - u; p.y += u * 2; }
  return p;
}

// —— state ——
let curT = 0;
function state(t0) {
  const t = q(t0), st = shotAt(t0); curT = t;
  const rp = rickyAt(t); const crowned = t >= 55.25;
  rickyA.pose(crowned ? HIDE : rp); rickyK.pose(crowned ? rp : HIDE);
  steve.pose(steveAt(t)); bob.pose(bobAt(t)); owner.pose(judgeAt(t, 'owner')); owner2.pose(judgeAt(t, 'owner2'));
  zs.forEach((z, i) => z.pose(zombieAt(t, i)));
  cow.pose(cowAt(t) || HIDE);
  spider.pose({ ...spiderAt(t), blink: blink(t, 1) });
  janda.pose({ ...crewAt(t, 'janda', 0), blink: blink(t, 2) }); crewA.pose(crewAt(t, 'crewA', 2));
  friend.pose({ ...hackerAt(t, friend, 'friend', 3, RED_F, BAN_F, POOF_F), blink: blink(t, 8) });
  weird.pose({ ...hackerAt(t, weird, 'weird', 5, RED_W, BAN_W, POOF_W), blink: blink(t, 4) });
  // wands only once the owners take up the job
  wands.forEach(w => { w.visible = t >= 63.5; w.userData.tip.material.emissiveIntensity = 2 + Math.sin(t0 * 6) * .5; });
  visor.visible = t > RED_F; visorW.visible = t > RED_W;
  for (const [a, r] of [[auraF, RED_F], [auraW, RED_W]]) { const on = seg(t, r, r + .4); a.visible = on > 0; a.material.opacity = on * (.1 + .05 * Math.sin(t0 * 10)); }
  // flower
  flower.visible = inn(t, 19.5, 20.85);
  if (flower.visible) {
    rickyA.root.updateMatrixWorld(true); const h = rickyA.arms[1].hand.getWorldPosition(V(0, 0, 0));
    const mouth = V(8.4, TOP + 3.0, 15.4), u = ss(seg(t, 20.45, 20.8));
    flower.position.copy(h).add(V(0, -.6, 0)).lerp(mouth, u); flower.rotation.set(0, 0, -PI / 2 * (t > 20.1 ? 1 : 0)); flower.scale.setScalar(1 - .7 * seg(t, 20.6, 20.85));
  }
  // hearts
  hearts.forEach((s, i) => {
    const ok = i < 4, t1 = ok ? 20.9 + i * .18 : 22.6 + (i - 4) * .18, base = ok ? V(9.2, 7, 15.4) : V(4.2, 7.4, 14.8);
    const u = seg(t0, t1, t1 + 1.6); s.visible = u > 0 && u < 1; if (!s.visible) return;
    s.position.copy(base).add(V(Math.sin(i * 2.3 + u * 6) * .8 + (i % 2 ? 1 : -1) * u * 1.2, u * 5, 0)); s.scale.setScalar(1.6 * Math.sin(Math.min(1, u * 3) * PI * .5) * (1 - u * u * .6));
  });
  // Bob's pile
  pile.forEach((b, i) => {
    const tk = 26.6 + i * .95; b.visible = inn(t, tk, 32.6);
    if (!b.visible) return;
    const home = V(PILE[0] + [0, .5, -.3, .8][i], TOP + i * BRICK, PILE[1] + [0, -.3, .4, .1][i]), ry = [.1, .5, -.3, .8][i];
    const u = seg(t0, tk, tk + .25); b.position.copy(home); b.position.y += (1 - u * u) * 5; b.rotation.set(0, ry, 0);
    if (t > 30.8) { const w = Math.sin(t0 * 16) * .06 * seg(t0, 30.8, 31.3) * i; b.rotation.z = w; b.position.x += w * i * 2; }
    if (t > 31.4) { const v = seg(t0, 31.4, 31.9), a = i * 1.7 + .4, r = 2 + i * 1.4; b.position.set(PILE[0] + Math.cos(a) * r * v, Math.max(TOP, home.y + Math.sin(v * PI) * 1.5 - home.y * v), PILE[1] + Math.sin(a) * r * v); b.rotation.set(v * (i + 1) * 1.6, ry + v * 2, v * PI / 2 * (i % 2)); if (v >= 1) b.position.y = TOP + (i % 2 ? .6 : 0); }
  });
  // scoreboard
  const SC = (r, s, b) => [['RICKY', '#0a63d6', r], ['STEVE', '#1f8f8a', s], ['BOB', '#f2cd37', b, true]];
  let rows, title = 'ADMIN CHALLENGE';
  if (t < 14.6) rows = SC(0, 0, 0); else if (t < 15.25) rows = SC(10, 0, 0); else if (t < 17.85) rows = SC(10, 10, 0); else if (t < 21.0) rows = SC(20, 10, 0); else if (t < 22.7) rows = SC(30, 10, 0);
  else if (t < 31.2) rows = SC(30, 20, 0); else rows = SC(40, 30, 0);
  if (t >= 55.3) { title = 'NEW OWNER: RICKY!'; rows = SC(100, 30, 0); }
  board.draw(rows, title, inn(t, 33.2, 37.8) && Math.floor(t * 3) % 2 === 0);
  // armory, tower
  armory.update(t0); tower.update(t0);
  tower.gem.rotation.y = t0 * 1.5; tower.gem.material.emissiveIntensity = 2.4 + Math.sin(t0 * 4) * .6 + (inn(t0, 49.6, 53.4) ? 1 : 0);
  // falling crown
  fCrown.visible = inn(t, 53.8, 55.25);
  if (fCrown.visible) { rickyA.root.updateMatrixWorld(true); const hd = rickyA.head.getWorldPosition(V(0, 0, 0)).add(V(0, 2 + PLATE, 0)); const u = eo(seg(t0, 53.9, 55.2)); fCrown.position.copy(hd).add(V(0, (1 - u) * 22, 0)); fCrown.rotation.y = (1 - u) * 8 + rickyA.root.rotation.y; }
  podium.visible = t >= 57.9;
  // tags
  const tagAt = (s, fig, t1, t2, sc = 2.2, dy = 10) => { s.visible = inn(t, t1, t2) && fig.root.visible; if (!s.visible) return; fig.root.updateMatrixWorld(true); const u = seg(t0, t1, t1 + .2); s.position.copy(fig.root.position).add(V(0, dy + Math.sin(t0 * 3) * .2, 0)); s.scale.setScalar(sc * (u < 1 ? Math.sin(u * PI * .75) * 1.3 : 1)); };
  tagAt(tags.janda, janda, 67.9, 77.2); tagAt(tags.bob, bob, 69.0, 77.2); tagAt(tags.crewA, crewA, 70.1, 77.2);
  tagAt(tags.friend, friend, RED_F, BAN_F); if (tags.friend.visible) tags.friend.visible = Math.floor(t0 * 6) % 2 === 0 || t < RED_F + .4;
  tagAt(tags.weird, weird, RED_W, BAN_W); if (tags.weird.visible) tags.weird.visible = Math.floor(t0 * 6) % 2 === 0 || t < RED_W + .4;
  tagAt(tags.spiderQ, spider, 90.4, 93.5, 2.4); tagAt(tags.spiderOK, spider, 93.6, 98.0, 3.4, 11);
  // ban signs
  [[friend, BAN_F, POOF_F + .3], [weird, BAN_W, POOF_W + .3]].forEach(([f, a, b], k) => {
    const s = bans[k]; s.visible = inn(t, a, b) && f.root.visible; if (!s.visible) return;
    const top = f.root.position.clone().add(V(0, 10.5 * f.root.scale.y, 0)); const pop = seg(t0, a, a + .2);
    s.position.copy(top); s.scale.setScalar(pop < 1 ? Math.sin(pop * PI * .75) * 1.25 : 1); s.rotation.set(0, Math.atan2(camera.position.x - top.x, camera.position.z - top.z), 0);
  });
  // scanner beams
  const wandTip = f => { f.root.updateMatrixWorld(true); const w = wands[[owner, owner2, rickyK].indexOf(f)]; return w.userData.tip.getWorldPosition(V(0, 0, 0)); };
  const FIG = { owner, owner2, ricky: rickyK };
  const c = scanTarget(t);
  beams.forEach(b => b.update(t0, -9, 0, V(0, 0, 0), V(0, 0, 0))); beamR.update(t0, -9, 0, V(0, 0, 0), V(0, 0, 0));
  if (c) {
    const tf = { janda, bob, crewA, friend, weird }[c[0]]; tf.root.updateMatrixWorld(true);
    const B = tf.root.position.clone().add(V(0, 4.5, 0)), A = wandTip(FIG[c[1]]), red = c[0] === 'friend' ? RED_F : c[0] === 'weird' ? RED_W : 999;
    if (t0 < red) beams[0].update(t0, c[2], Math.min(c[3], red) - c[2], A, B); else beamR.update(t0, red, c[3] - red, A, B);
  }
  if (inn(t0, 89.8, 93.4)) ['owner2', 'owner', 'ricky'].forEach((w, i) => beams[i].update(t0, 89.8 + i * .12, 3.5 - i * .12, wandTip(FIG[w]), V(SP[0], TOP + 4.5, SP[1])));
  ring.visible = inn(t0, 90.0, 93.4) || (c && t0 < (c[0] === 'friend' ? RED_F : c[0] === 'weird' ? RED_W : c[3]) && t0 > c[2] + .2);
  if (ring.visible) {
    if (inn(t0, 90.0, 93.4)) { const u = ((t0 - 90.0) / 1.7) % 1; ring.position.set(SP[0], TOP + 8.6 - u * 8.4, SP[1]); ring.material.color.set('#3aff7a'); }
    else { const tf = { janda, bob, crewA, friend, weird }[c[0]]; const u = ((t0 - c[2] - .2) / .8) % 1; ring.position.set(tf.root.position.x, TOP + 8.6 - u * 8.4, tf.root.position.z); }
  }
  // spotlight on Spider-Man
  const sOn = ss(seg(t0, 79.0, 79.5)) * (1 - ss(seg(t0, 97.4, 98.0)));
  cone.material.opacity = sOn * .09; cone.visible = sOn > .01; cone.position.set(SP[0], TOP + 15, SP[1]); spot.intensity = sOn * 260; spot.position.set(SP[0], TOP + 14, SP[1] + 1);
  // hologram memories
  const hOn = inn(t0, 82.9, 89.6);
  holoG.visible = hOn && (t0 > 83.3 || Math.floor(t0 * 18) % 3 !== 0) && (t0 < 89.2 || Math.floor(t0 * 18) % 2 === 0);
  HOLO.opacity = .38 + Math.sin(t0 * 23) * .05;
  if (holoG.visible) {
    holoG.rotation.y = Math.sin(t0 * .5) * .15;
    const inv = t0 > 86.0;
    hSpider.pose({ x: inv ? lerp(-4, -1.5, seg(t0, 86, 89)) : -3.6, z: inv ? 0 : .5, y: .1, ry: inv ? PI / 2 : .4, armR: inv ? [-1.6, .1] : [-2.7 + Math.sin(t0 * 8) * .2, .3], armL: [-.4, .3], ...(inv ? walkPose((t0 - 86) * 7, .5) : {}), scale: .5 });
    hZ.forEach((z, i) => {
      const rise = seg(t0, 83.3 + i * .55, 83.8 + i * .55);
      if (!inv) z.pose({ x: -1.4 + i * 1.2, z: -1.6 + (i % 2) * 1.6, y: .1 - (1 - rise) * 3, ry: .2, armL: [-1.57, .05], armR: [-1.57, .05], scale: .5 * (rise > 0 ? 1 : 0.001), vis: rise > 0 });
      else { const u = seg(t0, 86 + i * .12, 89.4); z.pose({ x: lerp(-1.4 + i * .5, 1.6, u), z: -1.8 + i * 1.1, y: .1, ry: PI / 2, ...walkPose((t0 - 86) * 8 + i, .5), armL: [-1.57, .05], armR: [-1.57, .05], scale: .5 }); }
    });
    hTown.visible = inv; hTown.scale.setScalar(inv ? Math.min(1, seg(t0, 86, 86.3) * 1.2) * .5 + .0001 : .0001);
  }
  // safety dome
  const dU = seg(t0, 103.5, 104.6), dOut = 1 - seg(t0, 106.4, 107.5);
  dome.visible = t0 > 103.5 && t0 < 107.5; dome.scale.set(36 * eo(dU), 26 * eo(dU), 30 * eo(dU));
  dome.material.opacity = (.14 + .06 * Math.sin(t0 * 6)) * dOut; dome.userData.wire.material.opacity = .45 * dOut;
  // celebration
  fireworks.update(t0); confetti.update(t0, 107.8, t0 > 107.8);
  puffs.update(t);
  setDusk(set, scene, ss(seg(t0, 107.6, 111)));
  set.flag.rotation.y = Math.sin(t * 2) * .15;
  set.momo.head.rotation.set(0, 0, inn(t, 112.3, DUR) ? Math.sin(seg(t, 112.8, 115) * PI) * -.12 : 0);
  return st;
}
{
  const pf = (t, x, y, z, n = 14, c, s = 1) => puffs.add(t, V(x, y, z), n, c, s);
  pf(14.55, -5, 5, 19, 8, '#9dff4a', .8); pf(15.15, .5, 5, 19, 8, '#9dff4a', .8); pf(17.75, 7.2, 5, 19, 8, '#9dff4a', .8);
  pf(16.35, 5, 1, 13.5, 10, '#e8e8e8', .9); pf(24.0, 5, 1, 19.5, 6, '#e8e8e8', .45);
  pf(31.45, PILE[0], 1, PILE[1], 10, '#e8e8e8', .9); pf(31.15, AR[0], 6, AR[1] - 4, 12, '#ffd84a', 1.1);
  pf(49.6, TW[0], tower.H + 6, TW[1], 16, '#ffe14a', 1.4);
  pf(55.25, 17.4, 7, 16.8, 16, '#ffe14a', 1.2);
  pf(57.9, 0, 1, 11.5, 16, '#e8e8e8', 1.4);
  pf(63.5, -3.2, 8, 11.5, 6, '#3aff7a', .6); pf(63.55, 0, 9, 11.5, 6, '#3aff7a', .6); pf(63.6, 3.2, 8, 11.5, 6, '#3aff7a', .6);
  pf(POOF_F + .3, LINE.friend, 4, LINE_Z, 16, '#ff4a3a', 1.2); pf(POOF_W + .3, LINE.weird + 2.4, 4, LINE_Z, 16, '#ff4a3a', 1.2);
  pf(93.6, SP[0], 9, SP[1], 12, '#7cff9a', 1.0);
}

// —— camera ——
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 40, focus = null, aper = 400, span = 45, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  switch (name) {
    case 'open': { const mh = V(MOMO.x + 1, 22, MOMO.z + 1); const w = eio(seg(t, 1.8, 6.8)); pos = V(-22, 24, -2).lerp(V(20, 30, 62), w); look = mh.clone().lerp(V(0, 3, 8), w); fov = 34; focus = mh.clone().lerp(V(0, 4, 10), ss(seg(t, 2.6, 6))); aper = lerp(600, 300, w); span = 80; break; }
    case 'contest': pos = L(V(8, 17, 46), V(6, 16, 43)); look = V(-5, 3, 13); focus = V(-3, 4, 15); aper = 280; span = 60; break;
    case 'kick': pos = L(V(-2, 21, -6), V(-1, 20, -4.5)); look = V(0, 4, 22); fov = 46; focus = V(0, 5, 18); aper = 350; span = 55; shake = [14.55, 15.15, 17.75].reduce((m, h) => Math.max(m, seg(t, h, h + .05) * (1 - seg(t, h + .1, h + .35))), 0) * .5; break;
    case 'nice': pos = L(V(9, 9.5, 30), V(8.6, 9, 28.5)); look = V(7, 3.5, 15); fov = 44; focus = V(7, 4, 15.5); aper = 400; break;
    case 'armory': pos = L(V(15, 13, 23), V(16, 12.5, 21.5)); look = V(22.5, 2.5, -1); focus = V(22.5, 3, 1); aper = 300; span = 50; break;
    case 'bobpile': pos = L(V(2, 8, 27), V(2.4, 7.8, 26)); look = V(9.2, 4.2, 14.4); focus = V(9.2, 4, 14.4); aper = 400; break;
    case 'zero': pos = L(V(-5.5, 9, 26.5), V(-6.5, 8.6, 25)); look = V(-19.5, 6.5, 14.5); focus = V(-20, 6, 14.5); aper = 350; break;
    case 'final': pos = L(V(15, 10.5, 27), V(14, 10, 26)); look = V(0, 4, 16); focus = V(0, 4, 16); aper = 300; break;
    case 'rickygo': pos = L(V(30, 9, 30), V(29, 9.5, 29)); look = V(19, 6, 15); fov = 42; focus = V(18, 5, 16); aper = 350; span = 50; break;
    case 'up': pos = V(13, 3, 29); look = V(21, 8, 14.5).lerp(V(22, 36, 14.5), eio(seg(t, 45.8, 49.6))); fov = 56; focus = V(22, 15, 14.5); aper = 200; span = 60; break;
    case 'wow': pos = L(V(3, 4, 36), V(4, 4.5, 34)); look = V(15, 17, 13); fov = 50; focus = V(15, 8, 15); aper = 250; span = 60; break;
    case 'crown': pos = L(V(22.5, 8, 28.5), V(22, 7.8, 27.5)); look = V(17.4, 7, 16.8); focus = V(17.4, 6, 16.8); aper = 450; break;
    case 'podium': pos = L(V(0, 6.5, 31), V(0, 6.8, 27)); look = V(0, 6.5, 11.5); focus = V(0, 6, 11.5); aper = 350; span = 50; break;
    case 'job': pos = L(V(0, 15, 37), V(0, 14, 34.5)); look = V(0, 5, 14); fov = 46; focus = V(0, 6, 13); aper = 250; span = 55; break;
    case 'patrol': pos = L(V(-10, 20, -6), V(-9, 19.5, -4.5)); look = V(0, 4, 19); fov = 46; focus = V(0, 5, 19); aper = 250; span = 50; break;
    case 'alarm': pos = L(V(6, 17, 3), V(5.5, 16.5, 3.8)); look = V(2.5, 5.5, 19.5); fov = 34; focus = V(2.5, 5.5, 19.5); aper = 400; shake = inn(t, 71.0, 72.2) ? .25 : 0; break;
    case 'ban1': pos = L(V(-6, 18, -3), V(-5.5, 17.5, -2)); look = V(2.5, 6.5, 19.5); fov = 40; focus = V(2.5, 6, 19.5); aper = 300; break;
    case 'spidey': pos = L(V(0, 19, -6), V(0, 18, -4.5)); look = V(1, 4, 17); fov = 44; focus = spider.root.position.clone().add(V(0, 4, 0)); aper = 300; break;
    case 'deny': pos = L(V(0, 9, 31), V(0, 8.8, 29.5)); look = V(0, 6, 17.5); fov = 28; focus = V(0, 6, 17.5); aper = 500; break;
    case 'flashback': pos = L(V(0, 13, 38), V(0, 13, 36)); look = V(0, 10, 15); fov = 46; focus = V(0, 12, 15); aper = 120; break;
    case 'scan': pos = L(V(0, 12.5, 34), V(0, 12, 32)); look = V(0, 5.5, 15); fov = 40; focus = V(0, 6, 17.5); aper = 350; break;
    case 'clear': pos = L(V(0, 13, 33), V(0, 12.5, 31)); look = V(0, 6, 13); fov = 42; focus = V(0, 6, 15); aper = 300; break;
    case 'last': pos = L(V(22, 9, 4), V(21.5, 8.8, 5)); look = V(13.5, 5.5, 19.5); fov = 36; focus = V(13, 5.5, 19.5); aper = 450; break;
    case 'ban2': pos = L(V(6, 14, 6), V(6.5, 13.5, 7)); look = V(13.5, 6, 19.5); fov = 42; focus = V(14, 6, 19.5); aper = 300; break;
    case 'safe': pos = L(V(-24, 44, 76), V(-16, 40, 70)); look = V(0, 4, 2); focus = V(0, 4, 6); aper = 150; span = 70; break;
    case 'party': pos = L(V(0, 8, 44), V(0, 8.5, 42)); look = V(0, 17, 4); fov = 48; focus = V(0, 6, 15); aper = 220; span = 60; break;
    default: { const w = name === 'endcard' ? 1 : eio(seg(t, 112.5, 114.9)); pos = V(0, 9, 42).lerp(V(40, 85, 150), w); look = V(0, 12, 6).lerp(V(-14, 8, -40), w); fov = 44; focus = V(0, 6, 12).lerp(V(-14, 8, -40), w); aper = lerp(300, 200, w); span = 130; }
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
function stamp(t, t0, t1, text, col, w) {
  if (!inn(t, t0, t1)) return;
  const u = seg(q(t), t0, t0 + .2), s = u < 1 ? 2.2 - 1.2 * u : 1, a = 1 - seg(t, t1 - .4, t1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, 250); g.rotate(-.12); g.scale(s, s);
  g.lineWidth = 12; g.strokeStyle = col; g.beginPath(); g.roundRect(-w / 2, -95, w, 190, 30); g.stroke();
  g.fillStyle = col; g.font = '700 130px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 8); g.restore();
  const fl = seg(t, t0 - .1, t0) * (1 - seg(t, t0 + .1, t0 + .6)); if (fl > 0) { g.fillStyle = col === '#e4231b' ? `rgba(255,60,40,${fl * .45})` : `rgba(60,255,120,${fl * .3})`; g.fillRect(0, 0, W, H); }
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ff5a3c'; g.fillText('SEASON 3', 0, cy - 118 * sc);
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
  stamp(t, T.ban1, 76.6, 'BANNED!', '#e4231b', 620); stamp(t, T.ban2, 103.0, 'BANNED!', '#e4231b', 620); stamp(t, T.safe, 107.0, 'SERVER SAFE!', '#2fbf4a', 900);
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
  state(t0);   // ban signs face the camera
  post.composer.render();
  if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0);
}

// —— sound events (for mix.py) ——
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0]));
  A('ding', 8.6, { v: .6 }); A('ding', 8.9, { v: .5 });
  A('march', 9.0, { d: 3.6, v: .8 }); A('groan', 11.0, { v: .5 }); A('groan', 12.9, { v: .6 });
  for (const h of [14.55, 15.15, 17.75]) { A('whoosh', h - .1, { v: .8 }); A('thwack', h); A('fall', h + .2, { v: .5 }); }
  A('whoosh', 15.6, { v: .6 }); A('boing', 15.95); A('thud', 16.35); A('groan', 16.2, { v: .5 }); A('cheer', 18.0, { d: 1.2, v: .4 });
  for (const s of [14.6, 15.25, 17.85, 21.0, 22.7, 31.2]) A('ding', s, { v: .7 });
  A('shimmer', 20.85, { v: .5 }); A('chomp', 20.7); A('chomp', 21.0, { v: .7 }); A('moo', 21.3, { v: .7 }); A('shimmer', 22.6, { v: .5 }); A('thud', 23.95, { v: .8 });
  { const n = 47; for (let i = 0; i < n; i += 2) A('clack', 26.2 + 3.8 * i / n + .2, { v: .6 }); }
  for (let i = 0; i < 14; i++) A('shing', 30.1 + i * .08, { v: .25 }); A('clang', 31.1);
  for (let i = 0; i < 4; i++) A('clack', 26.85 + i * .95, { v: .7 }); A('wobble', 30.8, { d: .7 }); A('crash', 31.4); A('sad', 33.9);
  A('magic', 38.4, { v: .4 });
  for (let i = 0; i < 30; i++) A('clack', 43.2 + 6.3 * i / 30 + .18, { v: .5 + .3 * (i / 30) });
  A('shimmer', 49.6); A('magic', 49.6, { v: .6 }); A('cheer', 49.9, { d: 3.2 });
  A('magic', 53.9); A('pop', 55.25); A('shimmer', 55.3); A('cheer', 55.6, { d: 2.2, v: .7 });
  A('poof', 57.9, { v: .5 }); A('thud', 58.0, { v: .5 }); A('cheer', 60.6, { d: 2.0, v: .6 });
  A('magic', 63.5, { v: .7 }); A('march', 63.0, { d: 2.8, v: .6 });
  for (const c of CHECKS) { const red = c[0] === 'friend' ? RED_F : c[0] === 'weird' ? RED_W : c[3]; A('beam', c[2], { d: Math.min(red, c[3]) - c[2] }); if (c[4]) A('ding', c[3]); }
  A('alarm', RED_F, { d: 2.8 }); A('stamp', BAN_F); A('pop', POOF_F + .3); A('poof', POOF_F + .3, { v: .7 });
  A('lamp', 79.0, { v: .6 }); A('shimmer', 82.9, { v: .5 }); A('wobble', 83.0, { d: 6.4 }); for (let i = 0; i < 4; i++) A('pop', 83.35 + i * .55, { v: .4 }); A('march', 86.0, { d: 3.4, v: .4 });
  A('beam', 89.8, { d: 3.6 }); for (let k = 0; k < 5; k++) A('thump', 90.0 + k * .7, { v: .5 });
  A('ding', 93.6); A('shimmer', 93.65); A('cheer', 93.9, { d: 2.4, v: .5 });
  A('alarm', RED_W, { d: 2.0 }); A('stamp', BAN_W); A('pop', POOF_W + .3); A('poof', POOF_W + .3, { v: .7 });
  A('power', 103.4, { d: 1.6 }); A('shimmer', 103.7); A('ding', T.safe, { v: .8 });
  for (const f of FW) { A('whoosh', f[0] - .7, { v: .4 }); A('firework', f[0]); }
  A('cheer', 107.8, { d: 5.5 }); A('lamp', 112.4, { v: .4 });
  const last = {};
  for (let f = 0; f < DUR * 12; f++) {
    const t = f / 12; state(t);
    for (const [k, fig] of Object.entries({ spider, steve, rickyA, rickyK, bob, owner, owner2, janda })) {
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
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
