// Iron Man, the Stalker Mech & Spider-Man in the Dream World — season 5 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP, ground } from './set.js';
import { makeFig, walkPose, CAST, makeSword } from './figs.js';
import { makeCrown } from './figs3.js';
import { makeFortress } from './figs4.js';
import { makeIron, makeSkeleton, makeMech, addArmor, makeDream, makeChair, makeRug, makeZ, makeConsole } from './figs5.js';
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
const VIG = { amt: .36, warm: -.3, contrast: .24, sat: 1.12 };
Object.entries(VIG).forEach(([k, v]) => post.vig.uniforms[k].value = v);

const set = await buildSet(scene, renderer);
for (const m of [...set.town.children]) { if (m.position.z > 12) set.town.remove(m); }
set.bigSword.visible = false;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const inn = (t, a, b) => t >= a && t < b;
const HIDE = { x: 0, z: -900, vis: false };
const PI = Math.PI;

// —— layout ——
const LINE_Z = 14;
const OWN_X = [-6, -2, 2];                          // purple owner, green owner, Ricky
const FZ = 34;                                      // the castle (its gate faces the owners at z 28)
const ROOF = [-1.8, TOP + 7 * BRICK + PLATE, FZ];   // Iron Man's spot on the keep roof
const MECH0 = [12, 27], MECH1 = [8, 24.5];          // where the mech stops, and where it walks during the freeze
const SPIDER_LAND = [6.2, LINE_Z];
const SK = [[-14, 22], [-10, 21.5], [-6, 22], [-2, 21.5], [1.5, 21.6], [14.5, 22], [17.5, 24.5], [-17.5, 26], [-18.5, 30.5], [18.5, 30.5], [-9.5, 25.5], [-4.5, 26]];
const SLEEP = V(14, 18.6, -93);                     // Spider-Man asleep on the pillow
const DREAM = V(14, 50, -93), DR = 20;              // the Dream World bubble above him
const ISLE_Y = DREAM.y - 7;

// —— cast ——
const add = o => { scene.add(o.root || o); return o; };
const OWNER2 = { skin: '#c68c5c', shirt: '#1f7a4a', shirt2: '#1f7a4a', pants: '#2a3a2a', crown: true, cape: '#1d4fa0', eyes: 'dots', belt: COL.yellow, beard: '#5a3a22' };
const owners = [add(makeFig(CAST.owner)), add(makeFig(OWNER2)), add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }))];
const ricky = owners[2];
const kCrown = makeCrown(); kCrown.position.y = 2 + PLATE; ricky.head.add(kCrown);
const holdSword = (f, s) => { s.position.set(0, -.3, .1); s.rotation.set(PI / 2 + .3, 0, 0); f.arms[1].hand.add(s); return s; };
owners.forEach(o => holdSword(o, makeSword(false)));
const sleeper = add(makeFig(CAST.spider));
const spiderD = add(makeFig(CAST.spider)); const armor = addArmor(spiderD);
const iron = add(makeIron());
const skels = SK.map((_, k) => add(makeSkeleton(k)));
const mech = makeMech(); scene.add(mech.root);
const ghost = makeMech({ ghost: true }); scene.add(ghost.root);
const mechLight = new THREE.PointLight('#ff2a1a', 0, 40, 1.6); mechLight.position.set(0, 13, 5); mech.body.add(mechLight);
// the castle
const LG = new THREE.Group(); LG.position.set(0, 0, FZ); scene.add(LG);
const fort = makeFortress(); LG.add(fort.root);
const con = makeConsole(); con.root.position.set(ROOF[0], ROOF[1], ROOF[2] - 1.2); con.root.rotation.y = PI; scene.add(con.root);
// the room: green chair, starry rug
const chair = makeChair(); chair.position.set(238, -110, -20); chair.rotation.y = -PI / 2; scene.add(chair);
const rug = makeRug(); rug.position.set(30, -109.8, 165); scene.add(rug);
// the Dream World
const dream = makeDream(DR); dream.root.position.copy(DREAM); scene.add(dream.root);
const zs = [0, 1, 2].map(() => { const z = makeZ(); scene.add(z); return z; });
// effects
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const ringMat = new THREE.MeshBasicMaterial({ color: '#b35cff', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
const rings = SK.map(() => { const r = new THREE.Mesh(new THREE.RingGeometry(1.2, 2.2, 32), ringMat.clone()); r.rotation.x = -PI / 2; scene.add(r); return r; });
const landRing = new THREE.Mesh(new THREE.TorusGeometry(1, .12, 8, 48), new THREE.MeshBasicMaterial({ color: '#ff8ce0', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); landRing.rotation.x = PI / 2; scene.add(landRing);
const shadowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); const g = x.createRadialGradient(128, 128, 10, 128, 128, 126); g.addColorStop(0, 'rgba(0,0,0,.85)'); g.addColorStop(.6, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); return t; })();
const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0 })); shadow.rotation.x = -PI / 2; scene.add(shadow);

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
const both = (p, t, k, h = .7) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const frozen = t => inn(t, T.freeze, T.go);
const fz = t => (frozen(t) ? T.freeze : t >= T.cont ? T.cont : t);   // the world stands still while Iron Man plays
const swing = (p, t, t0, k = 0) => { const u = seg(t, t0 - .35, t0 + .25); if (u > 0 && u < 1) { p.armR = u < .58 ? [lerp(-1.2, -3.0, ss(u / .58)), .1] : [lerp(-3.0, -.7, ss((u - .58) / .42)), .1]; p.lean = .14 * Math.sin(u * PI); } return p; };

// —— the Three Owners ——
function ownerAt(t0, i) {
  const t = fz(t0), X = OWN_X[i];
  if (t < T.out + i * .35) return HIDE;
  let p;
  const s0 = T.out + i * .35;
  if (t < T.charge) {
    const r = route(t, [[s0, 0, 4, 0], [s0 + .01, 0, 4, null], [s0 + 1.2, 0, 9, null], [s0 + 2.6, X, LINE_Z, null], [s0 + 2.9, X, LINE_Z, 0]]);
    p = figAt(r, { stride: 2.6 }); p.armR = [-1.0, .1];
    if (!r.moving) { p.armR = [-1.1, .15]; p.armL = [-.4, .25]; p.look = Math.sin(t * 1.2 + i) * .2; }
    if (inn(t, T.gasp, 40.2)) { p.lean = -.12; p.armL = [-1.3, .6]; p.y += hop(t, T.gasp + i * .1, .35, .6); }
    if (inn(t, T.mechIn + .2, 47)) { p.lean = -.08; p.look = .45; p.armL = [-1.0, .5]; }
    if (inn(t, T.dark, 53.6)) { p.lean = -.16; p.armL = [-1.5, .6]; p.y += hop(t, T.dark + .1 + i * .1, .3, .7); }
    if (inn(t, 53.6, T.charge)) { p.lean = .06; p.armR = [-1.6, .15]; }
  } else {
    const r = route(t, [[T.charge + i * .1, X, LINE_Z, 0], [T.charge + .05 + i * .1, X, LINE_Z, null], [T.meet + i * .1, X, 17.6, null], [T.meet + .2 + i * .1, X, 17.6, 0]]);
    p = figAt(r, { stride: 3.2, amp: .8 }); p.armR = [-2.6, .1]; p.lean = r.moving ? .15 : 0;
    if (!r.moving) { p.armR = [-1.4 + Math.sin(t * 4 + i) * .2, .1]; p.armL = [-.5, .3]; }
    T.hits.forEach((h, k) => { if (k % 3 === i) swing(p, t, h, i); });
  }
  if (i === 2 && inn(t0, T.go - .1, T.go + 1.4)) { p.armL = [-3.0, .1]; p.armR = [-2.9, .1]; p.y += hop(t0, T.go, .35, .8); p.lean = -.05; }   // Ricky: GO! GO! GO!
  p.blink = !frozen(t0) && blink(t0, 3 + i);
  return p;
}

// —— Iron Man ——
function ironAt(t) {
  if (t >= T.fuse) return HIDE;
  let p = { x: ROOF[0], y: ROOF[1], z: ROOF[2], ry: PI, armL: [-.3, .2], armR: [-.3, .2] };
  if (inn(t, T.type - .4, T.summon)) { p.armL = [-1.3 + Math.sin(t * 14) * .12, .1]; p.armR = [-1.3 + Math.sin(t * 14 + 2) * .12, .1]; p.nod = .25; }
  if (inn(t, T.summon, 31.2)) { const u = ss(seg(t, T.summon, T.summon + .4)); p.armL = p.armR = [lerp(-1.3, -2.9, u) + Math.sin(t * 8) * .1, .5]; p.lean = -.06; }
  if (inn(t, 31.2, T.jump)) { p.armL = [-.6, .7]; p.armR = [-.6, .7]; p.look = Math.sin(t * .9) * .25; }
  if (inn(t, 37.3, 40.2)) { p.armR = [-2.4, .1]; p.y += Math.abs(Math.sin(t * 5)) * .2; }   // waving at the owners
  if (inn(t, T.jump, T.fly)) { p.armL = p.armR = [-.2, .3]; p.bob = -.3 * ss(seg(t, T.jump, T.jump + .4)); }
  if (t >= T.fly) {   // jet up and into the mech's cockpit
    const u = seg(t, T.fly, T.fuse), tgt = V(MECH0[0], 10.2, MECH0[1] - 3.4);
    p.x = lerp(ROOF[0], tgt.x, u); p.z = lerp(ROOF[2], tgt.z, u); p.y = lerp(ROOF[1], tgt.y, u) + Math.sin(u * PI) * 9;
    p.armL = p.armR = [-.1, .25]; p.lean = .5 * Math.sin(u * PI); p.ry = PI - .7; p.scale = 1 - .55 * ss(seg(u, .7, 1));
  }
  p.blink = false;
  return p;
}

// —— skeletons ——
function skelAt(t0, k) {
  const t = fz(t0), [x, z] = SK[k], r0 = T.rise + k * .25;
  if (t < r0) return HIDE;
  const u = ss(seg(t, r0, r0 + .9));
  let p = { x, z, y: lerp(TOP - 7.2, ground(x, z), u), ry: PI + (hash(k) - .5) * .3, armL: [-1.5, .1], armR: [-1.5, .1] };
  if (u < 1) { p.armL = p.armR = [-2.8, .3]; p.lean = .1; }
  else { p.armL = [-1.5 + Math.sin(t * 3 + k) * .15, .1]; p.armR = [-1.5 + Math.sin(t * 3 + k + 1) * .15, .1]; p.roll = Math.sin(t * 2.2 + k) * .05; p.y += Math.abs(Math.sin(t * 2.2 + k)) * .15; }
  if (t >= T.charge + .5) {
    const tz = Math.max(z - 3.2, 19.6), s = T.charge + .5 + k * .05;
    const r = route(t, [[s, x, z, p.ry], [s + .05, x, z, null], [T.meet + .1, x, tz, null], [T.meet + .3, x, tz, PI]]);
    p = { ...figAt(r, { stride: 2.6 }), armL: [-1.5, .1], armR: [-1.5, .1] };
    const hit = [0, 2, 4, 1, 3, 10].indexOf(k);   // knocked flat by the owners' swings
    if (hit >= 0 && t >= T.hits[hit] + .05) {
      const v = seg(t, T.hits[hit] + .05, T.hits[hit] + .6);
      p.z = tz + 2.5 * eo(v); p.y = ground(x, p.z) + Math.sin(v * PI) * 2.2 - (v >= 1 ? .55 : 0); p.lean = -PI / 2 * eo(v); p.armL = p.armR = [-2.8, .6];
    } else if (t >= T.meet + .3) { p.armL = [-1.7 + Math.sin(t * 7 + k) * .4, .1]; p.armR = [-1.7 + Math.sin(t * 7 + k + 2) * .4, .1]; p.y += Math.abs(Math.sin(t * 6 + k)) * .3; }
  }
  p.blink = false;
  return p;
}

// —— Spider-Man: asleep on the pillow, and in the Dream World ——
function sleeperAt(t) {
  const shiver = inn(t, T.ghost + 1.2, T.hit + .6) ? Math.sin(t * 22) * .05 : 0;
  return { x: SLEEP.x, y: SLEEP.y, z: SLEEP.z, ry: -PI / 2, lean: -PI / 2 + .04, roll: shiver, armL: [-.1, .25], armR: [-.1, .25], blink: true, nod: Math.sin(t * 1.1) * .03 };
}
function spiderDAt(t0) {
  const t = t0 >= T.cont ? T.cont : t0;
  if (t < T.bubble + .4) return HIDE;
  if (t < T.go + .4) {   // on the cloud island
    const p = { x: DREAM.x, y: ISLE_Y, z: DREAM.z + 4, ry: .35, armL: [-.2, .3], armR: [-.2, .3] };
    if (inn(t, T.bubble + .4, T.armor)) { p.y += hop(t, T.bubble + .4, .5, 2.4); p.armL = p.armR = [-2.8, .4]; }
    if (inn(t, T.armor, T.armorEnd)) { p.armL = p.armR = [-1.2, 1.1]; p.legs = [.15, -.15]; }
    if (inn(t, T.armorEnd, T.armorEnd + 1.2)) { p.armL = [-2.9, .1]; p.armR = [-1.3, .2]; p.y += hop(t, T.armorEnd + .1, .45, 1.2); }
    if (t >= T.go) { p.y += hop(t, T.go, .4, 6); p.armL = p.armR = [-2.9, .2]; }
    p.blink = blink(t, 5); return p;
  }
  let p;
  if (t < T.land) { const u = seg(t, T.go + .9, T.land); if (u <= 0) return HIDE; p = { x: SPIDER_LAND[0], z: SPIDER_LAND[1], y: TOP + 26 * (1 - u * u), ry: 0, armL: [-2.9, .3], armR: [-2.9, .3], legs: [.4, -.4] }; }
  else if (t < T.charge) { p = stand(SPIDER_LAND[0], SPIDER_LAND[1], 0, { armL: [-1.2, .9], armR: [-1.2, .9] }); p.bob = -.5 * hop(t, T.land, .35, 1); }
  else {
    const r = route(t, [[T.charge, SPIDER_LAND[0], LINE_Z, 0], [T.charge + .05, SPIDER_LAND[0], LINE_Z, null], [T.meet, 6.6, 18.2, null], [T.meet + .2, 6.6, 18.2, 0]]);
    p = figAt(r, { stride: 3.2, amp: .8 }); p.lean = r.moving ? .18 : 0; p.armL = p.armR = r.moving ? [-1.1, .4] : [-1.2, .9];
    for (const h of [92.2, 94.6, 96.9]) { const u = seg(t, h - .3, h + .3); if (u > 0 && u < 1) { p.armR = [-1.57, 0]; p.lean = .2 * Math.sin(u * PI); p.z += .8 * Math.sin(u * PI); } }
  }
  p.blink = blink(t, 5);
  return p;
}

// —— the mech ——
function mechAt(t0) {
  const t = t0 >= T.cont ? T.cont : t0;
  if (t < T.mechIn) return { x: 0, z: -900, vis: false };
  let r, p;
  if (t < T.freeze + .8) {
    r = route(t, [[T.mechIn, 34, 27, null], [46.0, MECH0[0], MECH0[1], null], [46.6, MECH0[0], MECH0[1], PI]]);
    p = { x: r.x, z: r.z, y: ground(r.x, r.z), ry: r.ry, walk: r.moving ? r.d / 5 * PI * 2 : 0, bob: r.moving ? Math.abs(Math.sin(r.d / 5 * PI * 2)) * .4 : 0 };
    if (inn(t, T.fly, T.fuse + .6)) p.look = Math.sin(t * 6) * .1;
    if (inn(t, T.fuse, T.fuse + .5)) p.bob = -.6 * hop(t, T.fuse, .5, 1);
    if (inn(t, T.dark, T.dark + 1.4)) { p.armL = p.armR = -.5 * hop(t, T.dark, 1.4, 1); p.lean = -.1 * hop(t, T.dark, 1.4, 1); p.scale = 1 + .08 * hop(t, T.dark, .5, 1); }
  } else if (t < T.upgrade) {   // the player walks through the frozen world
    r = route(t, [[T.freeze + .8, MECH0[0], MECH0[1], PI], [T.freeze + .85, MECH0[0], MECH0[1], null], [60.2, MECH1[0], MECH1[1], null], [60.8, MECH1[0], MECH1[1], PI]]);
    p = { x: r.x, z: r.z, y: ground(r.x, r.z), ry: r.ry, walk: r.moving ? r.d / 5 * PI * 2 : 0, bob: r.moving ? Math.abs(Math.sin(r.d / 5 * PI * 2)) * .4 : 0 };
    if (inn(t, 60.8, 61.1)) p.armL = -.4;
  } else {
    p = { x: MECH1[0], z: MECH1[1], y: ground(...MECH1), ry: PI };
    const u = seg(t, T.upgrade, T.oneLeg), g = ss(seg(t, T.oneLeg, T.upEnd));
    if (t < T.oneLeg) { p.bob = -1.2 * ss(u); p.lean = .15 * ss(u); p.scale = 1 + Math.sin(t * 40) * .01 * u; }
    else {
      p.scale = 1 + .3 * eo(g);
      const hopT = t - T.upEnd, h = t >= T.upEnd ? Math.abs(Math.sin(hopT * 3.4)) : 0;
      p.lift = h * 2.4; p.squash = 1 - (1 - h) * .18 * (t >= T.upEnd ? 1 : 0);
      if (t < T.upEnd) p.lift = 3 * Math.sin(g * PI);
      if (t >= T.charge) { p.z = MECH1[1] - 2.2 * ss(seg(t, T.charge + .4, T.meet)); p.armL = -.4 + Math.sin(t * 5) * .3; p.armR = -.4 + Math.sin(t * 5 + 2) * .3; }
    }
  }
  return p;
}
function ghostAt(t) {
  if (!inn(t, T.ghost - .2, T.hit + 1.6)) return { x: 0, z: -900, vis: false };
  const a = seg(t, T.ghost - .2, T.ghost + 1.4);
  const x = lerp(DREAM.x + 46, DREAM.x + 26, ss(seg(t, T.ghost, 70.6)));
  let p = { x, y: 18.2, z: SLEEP.z + 6, ry: -PI / 2 - .2, walk: t * 3, scale: .6, look: Math.sin(t * 1.4) * .3 };
  if (t >= 70.6) {   // float up at the bubble... and bounce off
    const u = seg(t, 70.6, T.hit), b = seg(t, T.hit, T.hit + 1.6);
    p.x = lerp(DREAM.x + 26, DREAM.x + DR + 2.5, ss(u)) + 14 * eo(b); p.y = lerp(18.2, DREAM.y - 6, ss(u)) - 6 * b; p.lean = .3 * u - .9 * b; p.walk = 0;
    p.scale = .6 * (1 - ss(seg(b, .5, 1))) + .001;
  }
  p.vis = a > 0;
  return p;
}

// —— state ——
let curT = 0;
function state(t0) {
  const t = q(t0), st = shotAt(t0); curT = t;
  owners.forEach((o, i) => o.pose(ownerAt(t, i)));
  iron.pose(ironAt(t)); sleeper.pose(sleeperAt(t)); spiderD.pose(spiderDAt(t));
  skels.forEach((s, k) => s.pose(skelAt(t, k)));
  const mp = mechAt(t); mech.pose(mp);
  mech.setLook(t >= T.dark + .15 ? 'dark' : 'normal'); mech.setOneLeg(t >= T.oneLeg ? 1 : 0);
  mech.eyeMat.emissiveIntensity = t >= T.fuse ? 3 + Math.sin(t0 * 6) * .6 : 1.2;
  mechLight.intensity = t >= T.dark + .15 ? 260 + Math.sin(t0 * 6) * 60 : 0;
  ghost.pose(ghostAt(t)); ghost.setOneLeg(0);
  armor.place(ss(seg(t0, T.armor, T.armorEnd)));
  // console + summoning rings
  con.root.visible = t < T.fly;
  con.scr.material.opacity = inn(t, T.type - .4, 31.2) ? .55 + Math.sin(t0 * 20) * .15 : .25;
  con.ring.rotation.z = t0 * 2; con.lines.forEach((l, k) => l.scale.x = .4 + .6 * Math.abs(Math.sin(t0 * 3 + k)));
  rings.forEach((r, k) => { const r0 = T.rise + k * .25, u = seg(t0, r0 - .4, r0 + 1.1); r.visible = u > 0 && u < 1; if (r.visible) { r.position.set(SK[k][0], ground(...SK[k]) + .15, SK[k][1]); r.scale.setScalar(.6 + 1.4 * eo(u)); r.material.opacity = .9 * Math.sin(u * PI); } });
  // the creeping shadow
  const su = seg(t0, T.shadow, T.mechIn + .6); shadow.material.opacity = su > 0 && su < 1 ? .95 * Math.sin(Math.min(1, su * 3) * PI / 2) * (1 - seg(su, .85, 1)) : 0;
  shadow.position.set(lerp(70, 36, su), ground(lerp(70, 36, su), 27) + .25, 27); shadow.scale.set(30 + 12 * su, 22 + 8 * su, 1);
  // Dream World
  const bu = seg(t0, T.bubble, T.bubble + .8); dream.root.visible = bu > 0;
  dream.root.scale.setScalar(Math.max(.001, eo(bu)) * (1 + .015 * Math.sin(t0 * 2)));
  dream.root.position.set(DREAM.x, lerp(SLEEP.y + 4, DREAM.y, eo(bu)), DREAM.z);
  dream.root.rotation.y = t0 * .05;
  const hu = seg(t0, T.hit, T.hit + .9); dream.ripple.material.opacity = hu > 0 && hu < 1 ? .55 * (1 - hu) : 0; dream.ripple.scale.setScalar(1 + .06 * Math.sin(hu * PI * 3) * (1 - hu));
  dream.stars.forEach((s, k) => s.rotation.y = t0 * 2 + k);
  zs.forEach((z, k) => { const ph = ((t0 * .45 + k / 3) % 1); z.visible = t0 < T.go + 1; z.position.set(SLEEP.x + 1 + ph * 4, SLEEP.y + 2.5 + ph * 7, SLEEP.z + 2); z.scale.setScalar(1.2 + ph * 1.8); z.material.opacity = Math.sin(ph * PI); z.userData.on = z.visible; z.visible = false; });
  const lu = seg(t0, T.land, T.land + .8); landRing.visible = lu > 0 && lu < 1; if (landRing.visible) { landRing.position.set(SPIDER_LAND[0], TOP + .3, SPIDER_LAND[1]); landRing.scale.setScalar(1 + 9 * eo(lu)); landRing.material.opacity = .9 * (1 - lu); }
  puffs.update(t);
  // colour: the world loses its colour while frozen (not the Dream World), and at the cliffhanger
  const fr = (frozen(t0) && !['armor', 'haunt', 'bounce'].includes(st[2])) ? 1 : 0;
  const cl = seg(t0, T.cont, T.cont + .5);
  post.vig.uniforms.sat.value = lerp(VIG.sat, .18, Math.max(fr, cl)); post.vig.uniforms.warm.value = lerp(VIG.warm, -1.0, fr);
  setDusk(set, scene, 0);
  set.flag.rotation.y = Math.sin(fz(t) * 2) * .15;
  return st;
}
{
  const pf = (t, x, y, z, n = 14, c, s = 1) => puffs.add(t, V(x, y, z), n, c, s);
  SK.forEach(([x, z], k) => pf(T.rise + k * .25 + .1, x, 1, z, 6, '#d8c8ff', .6));
  pf(T.fly, ROOF[0], ROOF[1] + 1, ROOF[2], 10, '#ffd27a', .7);
  pf(T.fuse, MECH0[0], 12.5, MECH0[1] - 4, 16, '#bff4ff', 1);
  pf(T.dark, MECH0[0], 9, MECH0[1], 24, '#ff5a3a', 1.8);
  pf(T.oneLeg, MECH1[0], 6, MECH1[1], 26, '#ff5a3a', 2);
  pf(T.armorEnd, DREAM.x, ISLE_Y + 4, DREAM.z + 4, 14, '#9fe8ff', .8);
  pf(T.land, SPIDER_LAND[0], 1, SPIDER_LAND[1], 18, '#ffc8f0', 1.4);
  T.hits.forEach((h, k) => pf(h + .05, k % 2 ? -6 : 0, 5, 19.5, 10, '#ffe14a', .9));
}

// —— camera ——
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 40, focus = null, aper = 400, span = 45, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  switch (name) {
    case 'open': { const w = eio(seg(t, 1.5, 7)); pos = V(22, 24, -77).lerp(V(40, 30, 72), w); look = V(SLEEP.x, SLEEP.y, SLEEP.z).lerp(V(0, 4, 24), w); fov = 40; focus = look.clone(); aper = lerp(300, 200, w); span = 100; break; }
    case 'room': pos = L(V(-170, 170, 360), V(-150, 160, 340)); look = V(30, -20, -20); fov = 40; focus = V(0, 0, 0); aper = 40; span = 230; break;
    case 'pan': { const w = eio(u); pos = V(330, 70, 230).lerp(V(150, 10, 330), w); look = V(220, -40, 0).lerp(V(40, -100, 160), w); fov = 44; focus = look.clone(); aper = 40; span = 230; break; }
    case 'sleep': pos = L(V(25, 24.5, -79), V(24, 24, -80)); look = V(SLEEP.x - 2, SLEEP.y + 1, SLEEP.z); fov = 36; focus = V(SLEEP.x, SLEEP.y, SLEEP.z); aper = 300; span = 60; break;
    case 'iron': pos = L(V(-6, 15, 15), V(-5.2, 14.6, 16)); look = V(ROOF[0], ROOF[1] + 4, ROOF[2]); fov = 34; focus = V(ROOF[0], ROOF[1] + 4, ROOF[2]); aper = 400; break;
    case 'skel': pos = L(V(30, 24, 2), V(26, 22, 4)); look = V(0, 3, 25); fov = 46; focus = V(0, 3, 24); aper = 150; span = 60; break;
    case 'owners': pos = L(V(-23, 10, 21), V(-21, 10, 22)); look = V(-2, 4, 11); fov = 46; focus = V(-2, 4, 12); aper = 250; span = 50; break;
    case 'problem': pos = L(V(-2, 15, -1), V(-1.5, 15, 0)); look = V(0, 4.5, 25); fov = 48; focus = V(0, 4, 22); aper = 200; span = 50; break;
    case 'shadow': pos = L(V(36, 22, 6), V(38, 22, 8)); look = V(52, 0, 27); fov = 44; focus = V(48, 1, 27); aper = 150; span = 60; break;
    case 'mech': pos = L(V(9, 9, 5), V(9.5, 9, 6)); look = V(17, 10, 27); fov = 50; focus = V(14, 9, 27); aper = 200; span = 60; break;
    case 'fuse': pos = L(V(-28, 20, 8), V(-27, 20, 9)); look = V(5, 11, 28); fov = 44; focus = V(6, 10, 28); aper = 150; span = 60; break;
    case 'dark': pos = L(V(14, 6.5, 6), V(13.5, 6, 8)); look = V(12, 11.5, 26); fov = 44; focus = V(12, 11, 24); aper = 250; span = 50; shake = seg(t, T.dark, T.dark + .05) * (1 - seg(t, T.dark + .1, T.dark + .7)) * .6; break;
    case 'freeze': pos = L(V(0, 16, 27), V(0, 15.5, 26.5)); look = V(-2, 4, 14); fov = 44; focus = V(-2, 5, 14); aper = 200; span = 50; break;
    case 'player': pos = L(V(30, 26, 0), V(28, 25, 2)); look = V(4, 6, 21); fov = 44; focus = mech.root.position.clone().add(V(0, 8, 0)); aper = 150; span = 60; break;
    case 'armor': pos = L(V(DREAM.x + 4, ISLE_Y + 6, DREAM.z + 17), V(DREAM.x + 2, ISLE_Y + 5.5, DREAM.z + 16)); look = V(DREAM.x, ISLE_Y + 4, DREAM.z + 4); fov = 46; focus = V(DREAM.x, ISLE_Y + 4, DREAM.z + 4); aper = 300; span = 40; break;
    case 'haunt': pos = L(V(30, 32, -40), V(29, 31, -42)); look = V(26, 27, -90); fov = 52; focus = V(DREAM.x + 16, 22, SLEEP.z + 4); aper = 150; span = 80; break;
    case 'bounce': pos = L(V(70, 46, -22), V(68, 46, -24)); look = V(DREAM.x + 12, 40, DREAM.z); fov = 50; focus = V(DREAM.x + 18, 42, DREAM.z); aper = 150; span = 80; shake = seg(t, T.hit, T.hit + .05) * (1 - seg(t, T.hit + .1, T.hit + .5)) * .5; break;
    case 'upgrade': pos = L(V(-10, 16, -2), V(-9, 16, -.5)); look = V(MECH1[0], 12, MECH1[1]); fov = 50; focus = V(MECH1[0], 11, MECH1[1]); aper = 200; span = 50; shake = seg(t, T.oneLeg, T.oneLeg + .05) * (1 - seg(t, T.oneLeg + .1, T.oneLeg + .8)) * .7; break;
    case 'go': pos = L(V(-16, 15, 27), V(-15.5, 14.8, 26.5)); look = V(-1, 5, LINE_Z); fov = 46; focus = V(1, 5, LINE_Z); aper = 300; span = 45; break;
    case 'charge': pos = L(V(-26, 12, 4), V(-24, 12, 8)); look = V(2, 5, 20); fov = 46; focus = V(2, 5, 18); aper = 200; span = 55; break;
    case 'take': pos = L(V(26, 9, 8), V(24, 9.5, 9)); look = V(1, 6, 19); fov = 48; focus = V(2, 5, 18); aper = 200; span = 55; shake = T.hits.reduce((m, h) => Math.max(m, seg(t, h, h + .05) * (1 - seg(t, h + .1, h + .3))), 0) * .3; break;
    case 'showdown': pos = L(V(0, 30, -14), V(0, 32, -16)); look = V(0, 3, 22); fov = 46; focus = V(0, 4, 19); aper = 150; span = 60; break;
    default: { const w = name === 'endcard' ? 1 : eio(seg(t, 99.0, 101.4)); pos = V(0, 32, -16).lerp(V(0, 70, -60), w); look = V(0, 3, 22); fov = 46; focus = V(0, 4, 19); aper = 150; span = 80; }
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
function stamp(t, t0, t1, text, col, w, y = 250) {
  if (!inn(t, t0, t1)) return;
  const u = seg(q(t), t0, t0 + .2), s = u < 1 ? 2.2 - 1.2 * u : 1, a = 1 - seg(t, t1 - .4, t1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, y); g.rotate(-.1); g.scale(s, s);
  g.lineWidth = 12; g.strokeStyle = col; g.beginPath(); g.roundRect(-w / 2, -95, w, 190, 30); g.stroke();
  g.fillStyle = col; g.font = '700 120px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 8); g.restore();
}
function burst(t, t0, x, y, text, fill = '#ffd23a') {
  const u = seg(q(t), t0, t0 + .75); if (u <= 0 || u >= 1) return;
  const s = u < .2 ? .4 + 3 * u : 1, a = 1 - seg(u, .75, 1);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(-.15 + hash(t0) * .3); g.scale(s, s);
  g.fillStyle = fill; g.strokeStyle = '#1b1b22'; g.lineWidth = 8; g.beginPath();
  for (let k = 0; k < 24; k++) { const r = k % 2 ? 86 : 150, an = k / 24 * PI * 2; g.lineTo(Math.cos(an) * r * 1.25, Math.sin(an) * r * .85); }
  g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#e4231b'; g.font = '700 86px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#fff'; g.strokeText(text, 0, 6); g.fillText(text, 0, 6); g.restore();
}
function playerBadge(t) {   // a game-style "PLAYER" tag while Iron Man moves through the frozen world
  if (!inn(t, 57.9, 61.0)) return;
  const a = seg(t, 57.9, 58.2) * (1 - seg(t, 60.7, 61.0));
  g.save(); g.globalAlpha = a; const x = W - 560, y = 60;
  g.fillStyle = 'rgba(18,20,26,.72)'; g.beginPath(); g.roundRect(x, y, 490, 120, 26); g.fill();
  g.fillStyle = '#ff5a3c'; g.beginPath(); g.moveTo(x + 36, y + 34); g.lineTo(x + 76, y + 60); g.lineTo(x + 36, y + 86); g.closePath(); g.fill();
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#ff9a8a'; g.font = '700 28px Fredoka'; g.fillText('PLAYER 1', x + 100, y + 38);
  g.fillStyle = '#fff'; g.font = '600 40px Fredoka'; g.fillText('Dark Stalker Iron Man', x + 100, y + 82); g.restore();
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ff5a3c'; g.fillText('SEASON 5', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(100 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(50 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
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
  for (const z of zs) { if (!z.userData.on) continue; const v = z.position.clone().project(camera); if (v.z > 1) continue; const d = camera.position.distanceTo(z.position), px = 1080 / (2 * Math.tan(camera.fov * PI / 360) * d) * z.scale.x * .8;
    g.save(); g.globalAlpha = z.material.opacity; g.font = `700 ${Math.round(px)}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = px * .12; g.strokeStyle = '#2a1450'; const X = (v.x + 1) / 2 * W, Y = (1 - v.y) / 2 * H; g.strokeText('z', X, Y); g.fillStyle = '#fff'; g.fillText('z', X, Y); g.restore(); }
  playerBadge(t);
  burst(t, T.dark + .05, 1460, 330, 'WHOOM!', '#ff8a5a');
  burst(t, T.hit, 1240, 360, 'BOING!', '#ffb3e6');
  T.hits.forEach((h, k) => burst(t, h + .05, [700, 1240, 820, 1160, 640, 1300][k], [330, 300, 380, 340, 300, 360][k], ['CLANG!', 'BONK!', 'POW!', 'CLANG!', 'BONK!', 'POW!'][k]));
  stamp(t, T.freeze, 57.4, 'FREEZE!', '#3ab8ff', 760);
  stamp(t, T.oneLeg, 79.6, 'UPGRADE!', '#e4231b', 900);
  stamp(t, T.go, 84.6, 'GO! GO! GO!', '#2fbf4a', 1000);
  stamp(t, T.cont, T.end, 'TO BE CONTINUED...', '#f2a81d', 1320, 300);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('To be continued in season 6!', 0, H / 2 + 166);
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
  A('zip', T.type - .3, { d: .5, v: .5 }); for (let k = 0; k < 8; k++) A('tick', T.type + k * .38, { v: .5 });
  A('power', T.summon - .2, { d: 1.4 }); SK.forEach((_, k) => { A('magic', T.rise + k * .25, { v: .35 }); A('rattle', T.rise + k * .25 + .4, { v: .5 }); });
  A('march', T.out, { d: 3.4, v: .6 });
  A('sting', T.gasp);
  A('creep', T.shadow, { d: 3.2 }); A('stomp', T.mechIn + .2, { d: 2.4, v: .8 });
  A('sting', 44.3, { v: .7 }); A('jet', T.fly - .2, { d: 1.4 }); A('clunk', T.fuse); A('power', T.fuse + .2, { d: 1.0, v: .7 });
  A('boom', T.dark, { v: .8 }); A('roar', T.dark + .1, { d: 1.4 });
  A('freeze', T.freeze); A('stomp', T.freeze + .85, { d: 4.2, v: .6 });
  A('magic', T.bubble); A('shimmer', T.bubble + .2);
  for (let k = 0; k < 7; k++) A('clunk', T.armor + .25 + k * .28, { v: .6 }); A('ding', T.armorEnd + .1);
  A('creep', T.ghost, { d: 4.2, v: .7 }); A('whoosh', 70.8, { v: .6 }); A('boing', T.hit); A('wobble', T.hit, { d: .9 });
  A('strain', T.upgrade, { d: 1.2 }); A('boom', T.oneLeg); A('power', T.oneLeg, { d: 1.1 });
  for (let k = 0; k < 12; k++) { const h = T.upEnd + (k + .5) * PI / 3.4; if (h < T.go) A('boing', h, { v: .35 }); }
  A('unfreeze', T.go); A('cheer', T.go + .2, { d: 2 }); A('whoosh', T.go + 1.6, { v: .7 }); A('thud', T.land); A('shimmer', T.land);
  A('march', T.charge, { d: 2.6, v: 1.0 }); A('cheer', T.charge + .2, { d: 2.4, v: .5 }); A('rattle', T.charge + .6, { d: 2, v: .5 });
  T.hits.forEach((h, k) => { A('whoosh', h - .15, { v: .6 }); A(k % 3 === 1 ? 'bonk' : 'clang', h + .05); A('rattle', h + .2, { v: .6 }); });
  for (const h of [92.2, 94.6, 96.9]) A('boing', h, { v: .5 });
  A('sting', T.cont);
  const last = {};
  for (let f = 0; f < T.cont * 12; f++) {
    const t = f / 12; state(t);
    const figs = { o0: owners[0], o1: owners[1], o2: owners[2], sp: spiderD }; skels.forEach((s, k) => figs['s' + k] = s);
    for (const [k, fig] of Object.entries(figs)) {
      if (!fig.root.visible) { last[k] = null; continue; }
      const l = fig.legs[0].rotation.x, s = Math.sign(l);
      if (last[k] != null && s !== 0 && s !== last[k] && Math.abs(l) > .05) A('step', t, { v: k[0] === 's' ? .2 : .4 });
      if (s !== 0) last[k] = s;
    }
  }
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
