// The Great Vent Escape — season 13 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeCrown } from './figs3.js';
import { makeIsland, makePortal } from './figs7.js';
import { makeSnake } from './figs9.js';
import { makeGon, makeGoku, makeLava, makeNetherFort, makeNetherSky, makeFireball } from './figs10.js';
import { makeOPM, makeMinion, makeShield, makeBigBeam, makeConfettiAt } from './figs11.js';
import { makeGuard, makeJail, makeKey, makeArmorPart, makeRay, makeNightSky, makeFactory, DUCT } from './figs13.js';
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
set.bigSword.visible = false; set.town.visible = false;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const inn = (t, a, b) => t >= a && t < b;
const HIDE = { x: 0, y: -500, z: -900, vis: false };
const PI = Math.PI;
const LINES = await (await fetch('lines.json')).json();
VO.forEach(v => v.text = LINES.find(l => l.id === v.id).text);
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };

// ============ two places: home (the Nether island) and the secret robot factory ============
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const FPp = V(0, 140, -520), FY = FPp.y - 10;
const F = (x, z, y = 0) => V(FPp.x + x, FY + y, FPp.z + z);
const Fc = (x, y, z) => V(FPp.x + x, FY + y, FPp.z + z);
// home
const nsky = makeNetherSky(170); nsky.position.copy(SP); scene.add(nsky);
const nethW = new THREE.Group(); scene.add(nethW);
const nw = (m, p, ry = 0) => { m.position.copy(p); m.rotation.y = ry; nethW.add(m); sh(m); return m; };
nw(makeIsland(88, 68, '#5a1a14', '#3a0f0d', '#ff5a1a'), N(0, 0));
const netherLights = [new THREE.PointLight('#ff6a2a', 650, 160, 1.1), new THREE.PointLight('#ffb070', 380, 120, 1.2), new THREE.PointLight('#ffe8d0', 260, 90, 1.3)];
netherLights[0].position.copy(N(-10, 30, 40)); netherLights[1].position.copy(N(20, 24, -10)); netherLights[2].position.copy(N(-6, 34, 20)); netherLights.forEach(l => scene.add(l));
const LAV = [makeLava(9, 11), makeLava(11, 8)]; nethW.add(LAV[0]); LAV[0].position.copy(N(36, 7, .05)); nethW.add(LAV[1]); LAV[1].position.copy(N(-31, -26, .05));
const fort = makeNetherFort(); nw(fort.root, N(0, -24)); fort.root.rotation.y = PI; fort.doors.forEach((d, i) => d.rotation.y = (i ? -1 : 1) * 1.6);
const homePortal = makePortal(6); homePortal.root.position.copy(N(16, 0, 7.2)); homePortal.root.rotation.y = PI / 2; scene.add(homePortal.root);
// the factory
const fsky = makeNightSky(175); fsky.position.copy(FPp); scene.add(fsky);
const facW = new THREE.Group(); scene.add(facW);
const fi = makeIsland(156, 76, '#6b7075', '#3a3e43', COL.yellow); fi.position.copy(F(0, 0)); facW.add(fi);
const fac = makeFactory(); fac.root.position.copy(F(0, 0)); facW.add(fac.root);
const facLights = [new THREE.PointLight('#fff4e0', 700, 170, 1.0), new THREE.PointLight('#cfe0ff', 340, 120, 1.2), new THREE.PointLight('#ffe8c8', 300, 90, 1.2)];
facLights[0].position.copy(F(0, 20, 34)); facLights[1].position.copy(F(40, 10, 28)); facLights[2].position.copy(F(-30, 4, 24)); facLights.forEach(l => scene.add(l));
const ductLight = new THREE.PointLight('#ffe2b0', 160, 40, 1.4); scene.add(ductLight);
const boomLight = new THREE.PointLight('#ff8a2a', 0, 60, 1.2); boomLight.position.copy(F(54, 20, 8)); scene.add(boomLight);
const meltLight = new THREE.PointLight('#ff6a1a', 0, 30, 1.3); scene.add(meltLight);
const exitPortal = makePortal(5); exitPortal.root.position.copy(F(71, 12, 6)); scene.add(exitPortal.root);
const PARTX = [36, 42, 48];
const parts = PARTX.map((x, i) => { const p = makeArmorPart(i); p.position.copy(F(x, DUCT.zc, DUCT.y0)); scene.add(p); return p; });

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ricky = add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }));
const rCrown = makeCrown(); rCrown.position.y = 2 + PLATE; ricky.head.add(rCrown);
const steve = add(makeFig(CAST.steve)), goku = add(makeGoku()), gon = add(makeGon()), opm = add(makeOPM());
const snaky = add(makeSnake());
const shield = makeShield(); shield.position.set(-.2, -.2, .6); steve.arms[0].hand.add(shield);
const ray = makeRay(); ray.position.set(0, -.1, 0); ricky.arms[1].hand.add(ray);
const F_ = { ricky, steve, gon, goku, opm };
const TEAM = ['ricky', 'steve', 'gon', 'goku', 'snaky', 'opm'];   // crawl order, front to back
const guards = [add(makeGuard()), add(makeGuard('#c68c5c'))];
const mins = [0, 1, 2].map(() => add(makeMinion()));
const jail = makeJail(); scene.add(jail.root);
const key = makeKey(); scene.add(key);
const mbeam = makeBigBeam('#ff7a1a', .38); scene.add(mbeam);
const fballs = [makeFireball(.9), makeFireball(.9)]; fballs.forEach(f => scene.add(f));
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfettiAt(scene);

// ============ helpers ============
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const both = (p, t, k, h = .7) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const jumpPose = p => { p.armL = p.armR = [-2.5, .4]; p.legs = [.5, -.4]; return p; };
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const walk = (p, t, k, amp = .6, f = 12) => { const s = Math.sin(t * f + k); p.legs = [s * amp, -s * amp]; p.armL = [-s * amp * .7, .1]; p.armR = [s * amp * .7, .1]; return p; };
const WORLD = t => t < T.gone ? 'home' : t < T.home ? 'fac' : 'home2';
// a path through points [[x,z],...] in time t0..t1 (equal-speed by length); returns [x, z, heading, moving]
function path(pts, t, t0, t1) {
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  const u = clamp(seg(t, t0, t1), 0, 1); let s = ss(u) * tot;
  for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const a = pts[i], b = pts[i + 1], f = L[i] ? clamp(s / L[i], 0, 1) : 1; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[0] - a[0], b[1] - a[1]), u > 0 && u < 1]; } s -= L[i]; }
  const e = pts[pts.length - 1]; return [e[0], e[1], 0, false];
}
const arc = (A, B, u, h) => { const v = A.clone().lerp(B, u); v.y += Math.sin(u * PI) * h; return v; };

// —— where the cage is ——
const HC = [-2, 8], FC = [-26, -10];
function cageBase(t) {
  if (t < T.gone) { let y = 0; if (inn(t, T.cage, T.land)) { const u = seg(t, T.cage, T.land); y = 40 * (1 - u * u); } if (t >= T.lift) { const u = seg(t, T.lift, T.gone); y = u * u * 70; } return N(HC[0], HC[1], y); }
  let y = 0; if (t < T.drop1) { const u = seg(t, T.drop, T.drop1); y = 30 * (1 - u * u); } return F(FC[0], FC[1], y);
}
const INC = { ricky: [-4.5, -2], steve: [0, -2.5], gon: [4.5, -2], goku: [-4.5, 2.5], opm: [0, 2.5], snaky: [3.5, 2.8] };
const QUEUE = { ricky: [-10, -6], steve: [-7, -3], gon: [-13, -3], goku: [-4, -5], snaky: [-9, 0], opm: [-16, -7] };
const BOOSTER = [-14, -13.4], BOOSTFROM = [-14, -10.4];
const TB = k => T.boost + k * .8;
const LEAVE = k => T.open + k * .3;
// the vent: lead crawler's x, and everyone's x
function leadX(t) {
  if (t < T.crawl) return 9;
  if (t < T.crawlEnd) return lerp(9, 26, ss(seg(t, T.crawl, T.crawlEnd)));
  if (t < T.creep) return 26;
  if (t < T.dash) return lerp(26, 28, ss(seg(t, T.creep, T.creep + 1.6)));
  if (t < T.exit) return lerp(28, 60, ss(seg(t, T.dash, T.dash + 3.8)));
  return 60 + (t - T.exit) * 13;
}
function crawlX(k, t) {
  if (t < T.crawl) { if (k === 5) return DUCT.entry; return Math.min(DUCT.entry + (t - TB(k) - .6) * 9, 9 - k * 4.6); }
  return Math.min(60, leadX(t) - k * 4.6);
}
const TJ = k => T.exit + k * 4.6 / 13;
const LANDF = { ricky: [70, -10], steve: [73, -15], gon: [67, -16], goku: [75, -7], snaky: [65, -6], opm: [71, -2] };
const TP = k => T.through + k * .18;
const PORTALF = F(71, 12, 6);
const CHEER = { ricky: [2, 6], steve: [-3, 4], gon: [7, 9], goku: [-2, 11], snaky: [9, 2], opm: [-7, 8] };
const TH = k => T.home + .2 + k * .22;
const crawling = (k, t) => Math.abs(crawlX(k, t) - crawlX(k, t - .1)) > .03;

// —— where each team member is, and what they are doing ——
// returns a pose plus a "mode": sleep, sit, stand, walk, hop, crawl, jump, cheer
function teamPose(name, t) {
  const k = TEAM.indexOf(name), w = WORLD(t);
  if (w === 'home2') {
    const t0 = TH(k); if (t < t0) return HIDE;
    const [cx, cz] = CHEER[name], A = N(16, 0, 1.5), B = N(cx, cz);
    const u = seg(t, t0, t0 + .7);
    if (u < 1) { const v = arc(A, B, u, 4); return jumpPose({ x: v.x, y: v.y, z: v.z, ry: -PI / 2, mode: 'jump' }); }
    const p = { x: B.x, y: B.y, z: B.z, ry: faceTo(cx, cz, 2, 26), mode: 'stand' };
    if (t >= T.done - .3) { both(p, t, k, .7); p.mode = 'cheer'; } else { p.armL = p.armR = [-.4, .3]; }
    return p;
  }
  // in the cage
  if (w === 'home' || t < LEAVE(k)) {
    const b = cageBase(t), [lx, lz] = INC[name];
    const p = { x: b.x + lx, y: b.y, z: b.z + lz, ry: .3 * Math.sin(k * 2.1) };
    if (w === 'home' || t < T.wake + k * .15) { p.sit = 1; p.nod = .55; p.lean = .15; p.armL = p.armR = [-.3, .25]; p.blink = true; p.mode = 'sleep'; return p; }
    if (t < T.stand + k * .1) { p.sit = 1; p.look = Math.sin(t * 2 + k) * .6; p.armL = p.armR = [-.3, .25]; p.mode = 'sit'; if (t < T.wake + k * .15 + .4) p.blink = true; return p; }
    p.mode = 'stand'; p.ry = faceTo(lx, lz, 0, 6); p.look = Math.sin(t * 1.3 + k) * .4;
    if (inn(t, T.huddle - .6, T.team + 1.4)) {
      const u = ss(seg(t, T.huddle - .6, T.huddle)), v = b.clone().add(V(lx * (1 - .45 * u), 0, lz * (1 - .45 * u))); p.x = v.x; p.z = v.z;
      p.ry = faceTo(lx, lz, 0, 0); p.look = 0;
      if (t < T.team) { p.armR = [-1.45, .05]; p.lean = .1; }
      else { both(p, t, k, .6); p.mode = 'cheer'; }
      if (u > 0 && u < 1) walk(p, t, k, .4);
    }
    if (inn(t, T.squeeze, T.open)) { p.ry = faceTo(lx, lz, 10, 6); p.look = 0; }
    if (inn(t, T.atDoor - .3, T.open)) p.ry = 0;
    return p;
  }
  // walking out of the cage to the queue
  const tq = LEAVE(k) + 1.8;
  if (t < tq && name !== 'snaky') {
    const [lx, lz] = INC[name], [x, z, hd, mv] = path([[FC[0] + lx, FC[1] + lz], [FC[0], FC[1] + 3.6], [FC[0], FC[1] + 7], QUEUE[name]], t, LEAVE(k), tq);
    const v = F(x, z), p = { x: v.x, y: v.y, z: v.z, ry: hd, mode: 'walk' }; if (mv) walk(p, t, k); return p;
  }
  // OPM goes to the wall, pokes the vent grate, then boosts everyone up
  if (name === 'opm') {
    if (t < T.opmJump) {
      const [x, z, hd, mv] = path([QUEUE.opm, BOOSTER], t, T.opmGo, T.poke - .2), v = F(x, z);
      const p = { x: v.x, y: v.y, z: v.z, ry: mv ? hd : t < T.pop + .4 ? PI : 0, mode: 'stand' };
      if (mv) walk(p, t, k);
      if (inn(t, T.poke - .2, T.pop + .3)) { p.armR = [-3.0, .05]; p.y += hop(t, T.poke, .35, .6); }
      if (t >= T.boost - .9) {
        p.armL = p.armR = [-1.0, .2]; p.legs = [.25, -.25]; p.bob = -.3;
        for (let j = 0; j < 5; j++) if (inn(t, TB(j) - .1, TB(j) + .45)) { const u = seg(t, TB(j) - .1, TB(j) + .45); p.armL = p.armR = [lerp(-1.0, -3.0, Math.sin(u * PI)), .2]; p.bob = -.3 + Math.sin(u * PI) * .4; }
      }
      return p;
    }
    if (t < T.opmJump + .6) { const v = arc(F(BOOSTER[0], BOOSTER[1]), F(DUCT.entry, DUCT.zc, DUCT.y0 + .9), seg(t, T.opmJump, T.opmJump + .6), 7); return jumpPose({ x: v.x, y: v.y, z: v.z, ry: PI, mode: 'jump' }); }
  } else if (t < TB(k) + .6) {
    // queue, then step up to One Punch Man and hop into the vent
    if (t < TB(k) - .8) {
      const [qx, qz] = QUEUE[name], v = F(qx, qz), p = { x: v.x, y: v.y, z: v.z, ry: faceTo(qx, qz, -14, -17), mode: 'stand' };
      if (name !== 'snaky' && inn(t, T.spot, T.boost - .6)) { p.look = 0; p.nod = -.35; }
      if (name === 'gon' && inn(t, T.spot, T.spot + 2.2)) { p.armR = [-2.6, .15]; p.y += hop(t, T.spot, .35, .6); }
      return p;
    }
    if (t < TB(k)) { const [x, z, hd, mv] = path([QUEUE[name], BOOSTFROM], t, TB(k) - .8, TB(k) - .1), v = F(x, z), p = { x: v.x, y: v.y, z: v.z, ry: mv ? hd : PI, mode: 'walk' }; if (mv) walk(p, t, k); return p; }
    const v = arc(F(BOOSTFROM[0], BOOSTFROM[1]), F(DUCT.entry, DUCT.zc, DUCT.y0 + .9), seg(t, TB(k), TB(k) + .6), 7);
    return jumpPose({ x: v.x, y: v.y, z: v.z, ry: PI, mode: 'jump' });
  }
  // in the vent
  if (t < TJ(k)) {
    const x = crawlX(k, t), v = F(x, DUCT.zc, DUCT.y0), mv = crawling(k, t);
    const p = { x: v.x, y: v.y + .9, z: v.z, ry: PI / 2, lean: 1.35, nod: -1.15, mode: 'crawl', moving: mv };
    const s = mv ? Math.sin(t * 11 + k) : 0; p.armL = [-2.75 + s * .35, .12]; p.armR = [-2.75 - s * .35, .12]; p.legs = [.2 + s * .3, .2 - s * .3];
    if (inn(t, T.peek, T.look + .2) && (name === 'gon' || name === 'goku')) p.nod = -.6;
    if (inn(t, T.look, T.lookEnd)) { p.nod = -1.0; p.armL = p.armR = [-2.9, .12]; }
    const th = name === 'goku' ? T.throws[0] : name === 'gon' ? T.throws[1] : -9;
    if (inn(t, th - .5, th + .4)) { const u = seg(t, th - .5, th + .2); p.armR = [lerp(-3.4, -2.0, ss(u)), .1]; p.nod = -.8; }
    if (name === 'ricky' && inn(t, T.rayOut, T.dash)) { p.armR = [-3.0, .02]; p.armL = [-2.75, .12]; }
    if (name === 'ricky' && inn(t, T.kick - .3, T.kick + .3)) { p.armL = p.armR = [-3.1, .1]; p.y += .2; }
    return p;
  }
  // jump down, then into the portal
  const [lx, lz] = LANDF[name];
  if (t < TJ(k) + .7) { const v = arc(F(62, DUCT.zc, DUCT.y0 + .9), F(lx, lz), seg(t, TJ(k), TJ(k) + .7), 4); return jumpPose({ x: v.x, y: v.y, z: v.z, ry: PI / 2, mode: 'jump' }); }
  if (t < TP(k)) {
    const v = F(lx, lz), p = { x: v.x, y: v.y, z: v.z, ry: faceTo(lx, lz, 71, 12), mode: 'stand' };
    p.armL = p.armR = [-.4, .3]; if (t < TJ(k) + 1.0) { p.legs = [.4, -.4]; p.bob = -.3; }
    if (name === 'ricky' && inn(t, T.portal - .2, T.through)) { p.armR = [-2.4, .1]; }
    if (inn(t, T.portalBig, TP(k))) both(p, t, k, .3);
    return p;
  }
  if (t < TP(k) + .6) { const u = seg(t, TP(k), TP(k) + .6), v = arc(F(lx, lz), PORTALF, u, 3); return jumpPose({ x: v.x, y: v.y - 3, z: v.z, ry: 0, scale: 1 - u * .6, mode: 'jump' }); }
  return HIDE;
}

// —— Snaky ——
function snakyPose(t) {
  const tongue = Math.floor(t * 4) % 5 === 0, w = WORLD(t);
  const fp = (w === 'fac' && inn(t, T.squeeze, T.open + 2.0)) ? null : teamPose('snaky', t);
  const base = (x, y, z, ry) => ({ x, y, z, ry, rise: .6, wiggle: .6, phase: t * 1.6, tongue, coil: .3 });
  if (fp && fp.vis === false) return { ...HIDE };
  let p;
  if (fp) {
    p = base(fp.x, fp.y, fp.z, fp.ry);
    if (fp.mode === 'sleep') { p.coil = 1; p.rise = 0; p.wiggle = .1; p.phase = t * .5; p.blink = true; p.tongue = false; }
    if (fp.mode === 'sit') { p.coil = .9; p.rise = .3; p.look = Math.sin(t * 2) * .5; }
    if (fp.mode === 'walk') { p.coil = 0; p.wiggle = 1.3; p.phase = t * 9; p.rise = .4; }
    if (fp.mode === 'cheer') { p.rise = .9 + Math.abs(Math.sin(t * 6)) * .35; p.wiggle = 1.3; p.phase = t * 7; p.tongue = true; p.y = w === 'home2' ? NY : FY; }
    if (fp.mode === 'jump') { p.coil = .6; p.rise = .2; p.roll = t * 6; }
    if (fp.mode === 'crawl') { p.y -= .9; p.coil = 0; p.rise = .25; p.wiggle = fp.moving ? 1.2 : .5; p.phase = t * (fp.moving ? 9 : 2); p.ry = PI / 2; }
    return p;
  }
  // the key mission
  const v0 = F(FC[0] + INC.snaky[0], FC[1] + INC.snaky[1]);
  if (t < T.out) { const v = v0.clone().lerp(F(-15, -7.2), ss(seg(t, T.squeeze, T.out))); p = base(v.x, v.y, v.z, PI / 2); p.coil = 0; p.wiggle = 1.4; p.phase = t * 10; p.rise = .2; p.scale = .85; return p; }
  if (t < T.back) {
    const [x, z, hd, mv] = path([[-15, -7.2], [-8.6, -1]], t, T.out, T.post), v = F(x, z);
    p = base(v.x, v.y, v.z, mv ? hd : PI / 2); p.coil = 0; p.wiggle = mv ? 1.3 : .5; p.phase = t * (mv ? 9 : 2);
    if (t >= T.post) { const u = ss(seg(t, T.post, T.grab)); p.rise = .2 + .9 * u; p.lunge = 1.4 * u; p.tongue = t > T.grab; }
    return p;
  }
  if (t < T.atDoor) {
    const [x, z, hd, mv] = path([[-8.6, -1], [-21, -1.2], [-24.25, -2.6]], t, T.back, T.atDoor), v = F(x, z);
    p = base(v.x, v.y, v.z, mv ? hd : PI); p.coil = 0; p.wiggle = 1.3; p.phase = t * 9; p.rise = .5; return p;
  }
  if (t < T.open + .4) { const v = F(-24.25, -2.6); p = base(v.x, v.y, v.z, PI); const u = ss(seg(t, T.atDoor, T.atDoor + .4)); p.rise = .3 + .75 * u; p.lunge = 1.1 * u; p.coil = 0; p.wiggle = .3; return p; }
  const [x, z, hd, mv] = path([[-24.25, -2.6], QUEUE.snaky], t, T.open + .4, T.open + 2.0), v = F(x, z);
  p = base(v.x, v.y, v.z, mv ? hd : -PI / 2); p.coil = 0; p.wiggle = 1.3; p.phase = t * 9; return p;
}

// —— minions and guards ——
const MSTART = [[-6, -14], [0, -15], [6, -14]], MCAGE = [[-12, 6], [8, 7], [-2, 0]], MROOF = [[-4, 0], [0, -1.5], [4, 0]];
function minionPose(i, t) {
  const w = WORLD(t);
  if (w === 'home') {
    if (t < T.sneak - .4) return HIDE;
    if (t < T.ride + i * .15) {
      const [x, z, hd, mv] = path([MSTART[i], MCAGE[i]], t, T.sneak + i * .3, T.cage - .4 + i * .2), v = N(x, z);
      const p = { x: v.x, y: v.y, z: v.z, ry: mv ? hd : faceTo(MCAGE[i][0], MCAGE[i][1], HC[0], HC[1]) };
      if (mv) { walk(p, t, i, .35, 7); p.armL = p.armR = [-1.3, .35]; p.lean = .15; p.y += Math.abs(Math.sin(t * 7 + i)) * .25; }
      if (t >= T.cage - .4) { p.nod = -.5; p.armL = p.armR = [-.6, .6]; }
      return p;
    }
    const b = cageBase(t), u = seg(t, T.ride + i * .15, T.ride + i * .15 + .45);
    const roof = b.clone().add(V(MROOF[i][0], 9.6, MROOF[i][1]));
    if (u < 1) { const v = arc(N(MCAGE[i][0], MCAGE[i][1]), roof, u, 5); return jumpPose({ x: v.x, y: v.y, z: v.z, ry: 0 }); }
    const p = { x: roof.x, y: roof.y, z: roof.z, ry: .4 * (i - 1) }; p.armL = [-2.8, .3]; p.armR = [-.4 + Math.sin(t * 9 + i) * .3, .3]; return p;
  }
  if (w === 'fac' && t < T.off + 2.4) {
    const b = cageBase(t), roof = b.clone().add(V(MROOF[i][0], 9.6, MROOF[i][1]));
    if (t < T.off + i * .2) return { x: roof.x, y: roof.y, z: roof.z, ry: 0, armL: [-2.8, .3], armR: [-2.8, .3] };
    const tg = [FC[0] - 4 + i * 4, FC[1] + 9], u = seg(t, T.off + i * .2, T.off + i * .2 + .5);
    if (u < 1) { const v = arc(roof, F(tg[0], tg[1]), u, 3); return jumpPose({ x: v.x, y: v.y, z: v.z, ry: 0 }); }
    const [x, z, hd, mv] = path([tg, [-60, 34]], t, T.off + i * .2 + .5, T.off + 2.4), v = F(x, z), p = { x: v.x, y: v.y, z: v.z, ry: hd }; if (mv) walk(p, t, i, .5, 10); return p;
  }
  if (w === 'fac' && t >= T.minIn) {
    const st = [[-44, 26], [-40, 29], [-36, 26]][i], en = [[-30, -1], [-26, 1.5], [-22, -1]][i];
    const [x, z, hd, mv] = path([st, en], t, T.minIn + i * .2, T.minIn + 2.4 + i * .2), v = F(x, z);
    const p = { x: v.x, y: v.y, z: v.z, ry: mv ? hd : PI }; if (mv) walk(p, t, i, .5, 10);
    if (t >= T.huh) { p.tilt = (i - 1 || .6) * .4; p.armL = p.armR = [-.5, .9]; p.look = Math.sin(t * 3 + i) * .4; }
    else if (!mv) { p.nod = .2; }
    return p;
  }
  return HIDE;
}
function guardPose(i, t) {
  if (t < T.crawl || t >= T.run + 3.6 || WORLD(t) !== 'fac') return HIDE;
  let p;
  if (i === 0) {
    if (t < T.look - 1.0) { const ph = (t - T.crawl) * .45, x = 15 + 7 * Math.sin(ph), dx = Math.cos(ph); const v = F(x, -9.5); p = { x: v.x, y: v.y, z: v.z, ry: dx > 0 ? PI / 2 : -PI / 2 }; walk(p, t, 0, .4, 7); }
    else { const x0 = 15 + 7 * Math.sin((T.look - 1.0 - T.crawl) * .45), x = lerp(x0, 14.5, ss(seg(t, T.look - 1.0, T.look - .2))); const v = F(x, -9.5); p = { x: v.x, y: v.y, z: v.z, ry: t < T.look - .2 ? (x0 < 14.5 ? PI / 2 : -PI / 2) : PI }; if (t < T.look - .2) walk(p, t, 0, .4, 7); }
  } else {
    const v = F(25, -4); p = { x: v.x, y: v.y, z: v.z, ry: -PI / 2 + .55 * Math.sin((t - T.crawl) * .6) };
  }
  p.armR = [-1.3, .05]; p.armL = [-.2, .15];
  if (i === 0 && inn(t, T.look, T.lookEnd)) { const u = ss(seg(t, T.look, T.look + .5)) * (1 - ss(seg(t, T.lookEnd - .4, T.lookEnd))); p.armR = [lerp(-1.3, -2.55, u), .05]; p.nod = -.55 * u; }
  if (t >= T.booms[0] + .1) { const [gx, gz] = i ? [25, -4] : [14.5, -9.5]; p.ry = faceTo(gx, gz, 54, 20); p.nod = 0; p.armR = [-1.4, .05]; p.y += hop(t, T.booms[0] + .1, .3, .6); }
  if (t >= T.run) { const st = i ? [25, -4] : [14.5, -9.5], en = i ? [56, 8] : [48, 13], [x, z, hd, mv] = path([st, en], t, T.run + i * .2, T.run + 3.0 + i * .2), v = F(x, z); p.x = v.x; p.z = v.z; p.ry = hd; if (mv) { walk(p, t, i, .9, 16); p.armR = [-1.4, .05]; p.lean = .15; } }
  return p;
}

// ============ state ============
const tailTip = () => snaky.root.children[12].getWorldPosition(V());
function state(t0) {
  const t = q(t0), st = shotAt(t0), w = WORLD(t0);
  setDusk(set, scene, w === 'fac' ? .55 : .85);
  LAV.forEach((l, i) => { l.userData.tex.offset.set(t0 * .02 * (i ? -1 : 1), t0 * .015); });
  Object.entries(F_).forEach(([k, f], i) => { const p = teamPose(k, t); f.pose({ ...p, blink: p.blink ?? blink(t, i + 3) }); });
  const sp = snakyPose(t); snaky.pose({ ...sp, blink: sp.blink ?? blink(t, 1) });
  guards.forEach((g, i) => g.pose({ ...guardPose(i, t), blink: blink(t, i + 7) }));
  mins.forEach((m, i) => m.pose(minionPose(i, t)));
  // the cage
  const cb = cageBase(t), cageOn = (w === 'home' && t >= T.cage) || w === 'fac';
  jail.root.visible = cageOn; jail.root.position.copy(cageOn ? cb : V(0, -900, 0));
  jail.door.rotation.y = -1.9 * eo(seg(t, T.click + .1, T.open));
  // the key
  snaky.root.updateMatrixWorld(true);
  if (w === 'fac' && t < T.click + .6) {
    key.visible = true;
    if (t < T.grab) { key.position.copy(F(-6.6, -1, 3.7)); key.rotation.set(0, 0, -PI / 2); }
    else if (t < T.atDoor + .4) { key.position.copy(snaky.head.getWorldPosition(V())).add(V(0, -.5, 0)); key.rotation.set(0, snaky.root.rotation.y + PI / 2, 0); }
    else { jail.root.updateMatrixWorld(true); key.position.copy(jail.door.localToWorld(V(3.95, 3.6, 1.4))); key.rotation.set(0, PI / 2, t >= T.click ? PI / 2 : 0); }
  } else key.visible = false;
  // the vent grates
  const eg = fac.entryGrate, pu = seg(t, T.pop, T.pop + .7);
  if (pu <= 0) { eg.position.set(DUCT.entry, (DUCT.y0 + DUCT.y1) / 2, DUCT.z1 + .1); eg.rotation.set(0, 0, 0); }
  else { eg.position.set(DUCT.entry + 1.5 * pu, lerp(13.5, .25, pu * pu) + Math.sin(pu * PI) * 2, DUCT.z1 + .1 + 5 * pu); eg.rotation.set(-PI / 2 * Math.min(1, pu * 1.2), 0, 0); }
  const kg = fac.endGrate, ku = seg(t, T.kick, T.kick + .9);
  if (ku <= 0) { kg.position.set(DUCT.x1 + .2, (DUCT.y0 + DUCT.y1) / 2, DUCT.zc); kg.rotation.set(0, 0, 0); }
  else { kg.position.set(DUCT.x1 + .2 + 9 * ku, lerp(13.5, .3, ku * ku) + Math.sin(ku * PI) * 3, DUCT.zc + 4 * ku); kg.rotation.set(0, 0, -PI / 2 * ku * 1.0 - ku * PI * 2); }
  // the guards' flashlights
  guards.forEach(g => { g.cone.visible = g.root.visible; });
  // fireballs and the crates going boom
  fballs.forEach((f, j) => {
    const u = seg(t0, T.throws[j], T.booms[j]); f.visible = u > 0 && u < 1;
    if (f.visible) { const v = arc(F(14.5, DUCT.zc, DUCT.y0 - .6), F(54, 20, 4.5), u, 10); f.position.copy(v); f.rotation.set(t0 * 5, t0 * 4, 0); f.scale.setScalar(1.7 + .2 * Math.sin(t0 * 30)); }
  });
  const bl = Math.max(...T.booms.map(b => inn(t0, b, b + .8) ? 1 - seg(t0, b, b + .8) : 0)); boomLight.intensity = 900 * bl;
  const cr = fac.crates; cr[3].position.y = 4 + hop(t, T.booms[0], .7, 3); cr[3].rotation.z = .5 * ss(seg(t, T.booms[0], T.booms[0] + .7)); cr[4].position.y = hop(t, T.booms[1], .6, 2.4); cr[4].rotation.y = .7 * ss(seg(t, T.booms[1], T.booms[1] + .6));
  // the warning lamps blink
  fac.lamps.forEach((l, i) => l.material.emissiveIntensity = (Math.floor(t * 2 + i) % 2) ? 2.4 : .6);
  // melting the armor parts with the melt ray
  ray.visible = (w === 'fac' && inn(t, T.rayOut, TJ(0)));
  ray.scale.setScalar(eo(seg(t, T.rayOut, T.rayOut + .3)) + .001);
  const MD = [2.0, 1.1, 1.2], BD = [2.4, 1.2, 1.4];
  let beamOn = 0, target = null;
  parts.forEach((p, j) => {
    const u = seg(t, T.melts[j], T.melts[j] + MD[j]), cool = seg(t, T.melts[j] + MD[j] + .6, T.melts[j] + MD[j] + 4);
    p.melt(u, cool); p.visible = w === 'fac';
    if (inn(t0, T.zaps[j], T.zaps[j] + BD[j])) { beamOn = Math.min(1, seg(t0, T.zaps[j], T.zaps[j] + .15) * 1) * (1 - seg(t0, T.zaps[j] + BD[j] - .2, T.zaps[j] + BD[j])); target = F(PARTX[j] - 1.5, DUCT.zc, DUCT.y0 + 1.8 * (1 - u * .8)); }
  });
  ricky.root.updateMatrixWorld(true);
  const tip = ray.tip.getWorldPosition(V());
  mbeam.update(tip, target || tip.clone().add(V(1, 0, 0)), beamOn, t0);
  meltLight.intensity = beamOn * 300 + Math.max(...parts.map((p, j) => inn(t0, T.melts[j], T.melts[j] + MD[j] + 2) ? 200 * (1 - seg(t0, T.melts[j] + MD[j], T.melts[j] + MD[j] + 2)) : 0));
  meltLight.position.copy(target || F(PARTX[0], DUCT.zc, DUCT.y0 + 2)).add(V(-1, 1, 3));
  // a warm work light that follows the crawlers in the vent
  ductLight.position.copy(F(leadX(t0) - 8, DUCT.zc + 2, DUCT.y0 + 3.6)); ductLight.intensity = w === 'fac' && t0 >= T.boost ? 200 : 0;
  // portals
  const eu = ss(seg(t0, T.portal, T.portalBig)) * (1 - ss(seg(t0, T.through + 1.6, T.through + 2.2)));
  exitPortal.root.visible = eu > .01; exitPortal.root.scale.setScalar(eu + .001); exitPortal.disk.rotation.z = t0 * 3; exitPortal.light.intensity = 300 * eu;
  const hu = ss(seg(t0, T.home - .2, T.home + .3)) * (1 - ss(seg(t0, T.home + 2.0, T.home + 2.6)));
  homePortal.root.visible = hu > .01; homePortal.root.scale.setScalar(hu + .001); homePortal.disk.rotation.z = -t0 * 3; homePortal.light.intensity = 300 * hu;
  confetti.update(t0, T.done, inn(t0, T.done, T.end + 1), N(2, 6));
  puffs.update(t);
  return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.land, N(HC[0], HC[1], 1), 26, '#e8e8e8', 2.2);
  pf(T.lift + .1, N(HC[0], HC[1], 1), 20, '#e8e8e8', 1.8);
  pf(T.drop1, F(FC[0], FC[1], 1), 26, '#e8e8e8', 2.2);
  pf(T.pop + .7, F(DUCT.entry + 1.5, DUCT.z1 + 5, .5), 10, '#cfd3d6', 1);
  T.booms.forEach((b, j) => { pf(b, F(54, 20, 4), 26, '#ffae2a', 2.2); pf(b + .1, F(54, 20, 5), 16, '#55595c', 1.6); });
  pf(T.kick, F(DUCT.x1 + 1, DUCT.zc, DUCT.y0 + 2.5), 14, '#cfd3d6', 1.2);
  pf(T.kick + .9, F(DUCT.x1 + 9, DUCT.zc + 4, .5), 10, '#cfd3d6', 1);
  [0, 1, 2, 3, 4, 5].forEach(k => pf(TJ(k) + .7, F(LANDF[TEAM[k]][0], LANDF[TEAM[k]][1], .4), 6, '#e8e8e8', .8));
  pf(T.portal, F(71, 12, 2), 14, '#c27aff', 1.4);
  pf(T.home, N(16, 0, 2), 18, '#c27aff', 1.6);
}

// ============ camera ============
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 46, focus = null, aper = 100, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  const sk = (list, d = .35, a = .25) => list.some(h => inn(t, h, h + d)) ? a : 0;
  switch (name) {
    case 'open': { const w = eio(seg(t, .5, 8.0)); pos = Nc(10, 30, 64).lerp(Nc(4, 16, 42), w); look = Nc(0, 0, -6).lerp(Nc(-2, 3, 7), w); fov = 44; focus = Nc(-2, 3, 8); aper = 50; span = 70; break; }
    case 'sleep': pos = L(Nc(4, 9, 27), Nc(3, 8.5, 25)); look = Nc(-2, 3, 8); focus = Nc(-2, 3, 8); aper = 90; span = 45; break;
    case 'sneak': pos = L(Nc(-26, 11, 30), Nc(-25, 10.5, 28)); look = Nc(-2, 3, 0); focus = Nc(-2, 3, -6); aper = 60; span = 50; break;
    case 'cage': pos = L(Nc(2, 15, 42), Nc(2, 14, 40)); look = Nc(-2, 7, 8); focus = Nc(-2, 5, 8); aper = 60; span = 50; shake = sk([T.land], .5, .45); break;
    case 'lift': pos = Nc(6, 4, 36); look = Nc(-2, 8 + u * 22, 8); focus = Nc(-2, 8, 8); aper = 40; span = 60; break;
    case 'wake': pos = L(Fc(-22, 9, 18), Fc(-23, 8.5, 16)); look = Fc(-26, 4, -10); focus = Fc(-26, 4, -10); aper = 80; span = 45; shake = sk([T.drop1], .5, .45); break;
    case 'team': pos = L(Fc(-24, 8, 7), Fc(-24.5, 7.5, 6)); look = Fc(-26, 4, -10); focus = Fc(-26, 4, -9); aper = 100; span = 40; break;
    case 'key': pos = L(Fc(-12, 13, 24), Fc(-13, 12, 22)); look = Fc(-15, 2.5, -4); focus = Fc(-15, 2, -3); aper = 60; span = 50; break;
    case 'door': pos = L(Fc(-8, 11, 22), Fc(-9, 10.5, 20)); look = Fc(-18, 6, -8); focus = Fc(-16, 4, -6); aper = 60; span = 50; break;
    case 'boost': pos = L(Fc(-2, 11, 16), Fc(-3, 11, 14)); look = Fc(-13, 8.5, -14); focus = Fc(-14, 7, -13); aper = 70; span = 45; break;
    case 'crawl': case 'go': { const x = leadX(t) - 9; pos = Fc(x, 14, 6); look = Fc(x + 3, 12.6, -20); focus = Fc(x + 3, 12.6, -20); aper = 60; span = 45; break; }
    case 'peek': pos = L(Fc(14, 7, 20), Fc(15, 7, 18)); look = Fc(16, 8.5, -14); focus = Fc(15, 6, -10); aper = 40; span = 50; break;
    case 'tense': pos = L(Fc(8, 3, 4), Fc(8.5, 3, 3)); look = Fc(14.5, 8.5, -16); focus = Fc(14.5, 6, -10); aper = 60; span = 40; break;
    case 'plan': pos = L(Fc(6, 14, -5), Fc(6.5, 14, -6)); look = Fc(12, 12.4, -20); focus = Fc(13, 12, -20); aper = 100; span = 35; break;
    case 'fire': pos = L(Fc(8, 26, 62), Fc(9, 25, 60)); look = Fc(36, 7, 2); fov = 46; focus = Fc(34, 6, 0); aper = 30; span = 70; shake = sk(T.booms, .4, .3); break;
    case 'guardsrun': pos = L(Fc(12, 10, 26), Fc(13, 10, 25)); look = Fc(34, 4, 4); focus = Fc(32, 4, 2); aper = 60; span = 50; break;
    case 'blocked': pos = L(Fc(40, 14.5, -3), Fc(40.5, 14.3, -4)); look = Fc(40, 12.8, -21); focus = Fc(40, 12.8, -20); aper = 80; span = 40; break;
    case 'ray': pos = L(Fc(36, 13.4, -10), Fc(35.5, 13.4, -10.5)); look = Fc(31, 12.6, -20.5); focus = Fc(32, 12.6, -20.5); aper = 120; span = 35; break;
    case 'melt': pos = Fc(38, 14.5, -1); look = Fc(39, 12.8, -20.5); focus = Fc(38, 12.8, -20.5); aper = 70; span = 40; shake = sk(T.zaps, .3, .15); break;
    case 'jump': pos = L(Fc(90, 12, 18), Fc(89, 12, 17)); look = Fc(68, 7, -10); focus = Fc(68, 5, -10); aper = 60; span = 50; shake = sk([T.kick], .3, .25); break;
    case 'portal': pos = L(Fc(58, 10, 26), Fc(59, 10, 25)); look = Fc(70, 5, 0); focus = Fc(70, 4, 0); aper = 70; span = 45; break;
    case 'empty': pos = L(Fc(-6, 9, 10), Fc(-7, 8.5, 9)); look = Fc(-26, 4.5, -4); focus = Fc(-26, 4, -2); aper = 80; span = 45; break;
    case 'home': pos = L(Nc(5, 10, 44), Nc(4, 9.5, 40)); look = Nc(2, 4.5, 4); focus = Nc(2, 4, 6); aper = 70; span = 50; break;
    default: pos = Nc(5, 10, 44); look = Nc(2, 4.5, 4); focus = Nc(2, 4, 6); aper = 70; span = 50;
  }
  if (shake > 0) { const fr = Math.floor(t * 24); pos.add(V(hash(fr) - .5, hash(fr + 99) - .5, 0).multiplyScalar(shake * .9)); }
  camera.position.copy(pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(look);
  const k = set.key, fc = focus || look;
  k.target.position.copy(fc); k.position.copy(fc).add(V(-60, 110, 50)); k.target.updateMatrixWorld();
  Object.assign(k.shadow.camera, { left: -span, right: span, top: span, bottom: -span }); k.shadow.camera.updateProjectionMatrix();
  post.dof.focus = camera.position.distanceTo(fc); post.dof.aper = aper; post.dof.maxCoc = 16;
}
// ============ 2D layer ============
const ov = document.getElementById('ov'), g = ov.getContext('2d');
let DURS = {};
try { const r = await fetch('voices/dur.json'); if (r.ok) DURS = await r.json(); } catch (e) { }
const voDur = v => DURS[v.id] ?? v.text.length * .065;
const proj = v => { camera.updateMatrixWorld(); const p = v.clone().project(camera); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H, p.z]; };
function brickIcon(x, y, s = 1, col = '#f2cd37') {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.roundRect(0, 8, 58, 26, 5); g.fill();
  g.beginPath(); g.roundRect(7, 0, 18, 10, 3); g.roundRect(33, 0, 18, 10, 3); g.fill(); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 28, 58, 6); g.restore();
}
function wrap(text, maxW) { const words = text.split(' '), lines = []; let cur = ''; for (const w of words) { const s = cur ? cur + ' ' + w : w; if (g.measureText(s).width > maxW && cur) { lines.push(cur); cur = w; } else cur = s; } lines.push(cur); return lines; }
function pill(text, yBottom) {
  g.font = '600 46px Fredoka'; const lines = wrap(text, 1300), tw = Math.max(...lines.map(l => g.measureText(l).width)), pw = tw + 150, ph = 30 + lines.length * 56, x = (W - pw) / 2, y = yBottom - ph;
  g.fillStyle = 'rgba(18,20,26,.62)'; g.beginPath(); g.roundRect(x, y, pw, ph, 40); g.fill();
  brickIcon(x + 30, y + ph / 2 - 17, 1, '#f2cd37');
  g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; lines.forEach((l, i) => g.fillText(l, x + 110, y + 15 + 28 + i * 56));
}
function stamp(t, t0, t1, text, col, w, y = 250) {
  if (!inn(t, t0, t1)) return;
  const u = seg(q(t), t0, t0 + .2), s = u < 1 ? 2.2 - 1.2 * u : 1, a = 1 - seg(t, t1 - .4, t1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, y); g.rotate(-.08); g.scale(s, s);
  g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.roundRect(-w / 2, -95, w, 190, 30); g.fill();
  g.lineWidth = 12; g.strokeStyle = col; g.stroke();
  g.fillStyle = col; g.font = '700 110px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 8); g.restore();
}
function burst(t, t0, x, y, text, fill = '#ffd23a', d = .9) {
  const u = seg(q(t), t0, t0 + d); if (u <= 0 || u >= 1) return;
  const s = u < .2 ? .4 + 3 * u : 1, a = 1 - seg(u, .75, 1);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(-.15 + hash(t0) * .3); g.scale(s, s);
  g.fillStyle = fill; g.strokeStyle = '#1b1b22'; g.lineWidth = 8; g.beginPath();
  for (let k = 0; k < 24; k++) { const r = k % 2 ? 86 : 150, an = k / 24 * PI * 2; g.lineTo(Math.cos(an) * r * 1.35, Math.sin(an) * r * .85); }
  g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#e4231b'; g.font = '700 74px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#fff'; g.strokeText(text, 0, 6); g.fillText(text, 0, 6); g.restore();
}
function star(x, y, r, fill) { g.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * .45 : r, a = -PI / 2 + k * PI / 5; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fillStyle = fill; g.fill(); g.lineWidth = 4; g.strokeStyle = '#fff'; g.stroke(); }
function fishIcon(x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, 40, 24, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-34, 0); g.lineTo(-62, -22); g.lineTo(-62, 22); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(20, -6, 7, 0, 7); g.fill(); g.fillStyle = '#141414'; g.beginPath(); g.arc(22, -6, 3.5, 0, 7); g.fill(); g.restore(); }
function nameTag(t, t0, t1, text, wp, col) {
  if (!inn(t, t0, t1)) return;
  const [x, y] = proj(wp), u = seg(q(t), t0, t0 + .25), a = 1 - seg(t, t1 - .3, t1);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(eo(u), eo(u)); g.font = '700 46px Fredoka'; const w = g.measureText(text).width + 60;
  g.fillStyle = col; g.beginPath(); g.roundRect(-w / 2, -40, w, 80, 40); g.fill(); g.lineWidth = 5; g.strokeStyle = '#fff'; g.stroke();
  g.beginPath(); g.moveTo(-14, 38); g.lineTo(0, 62); g.lineTo(14, 38); g.fillStyle = col; g.fill();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 3); g.restore();
}
function bigWord(t, t0, d, text, col) {
  const u = seg(q(t), t0, t0 + d); if (u <= 0 || u >= 1) return;
  const s = u < .15 ? 2.2 - 8 * u : 1, a = 1 - seg(u, .75, 1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, H / 2 - 80); g.scale(s, s); g.font = '700 200px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 22; g.strokeStyle = '#1b1b22'; g.strokeText(text, 0, 0); g.fillStyle = col; g.fillText(text, 0, 0); g.restore();
}
// sleepy z's over the sleepers
function zzzAt(t, wp, k) {
  const [x, y, z] = proj(wp); if (z > 1 || x < 0 || x > W) return;
  g.save(); g.font = '700 40px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let j = 0; j < 3; j++) { const ph = ((t * .5 + j / 3 + k * .13) % 1); g.globalAlpha = Math.sin(ph * PI); g.lineWidth = 6; g.strokeStyle = '#1b1b22'; g.strokeText('z', x + ph * 40, y - ph * 80); g.fillStyle = '#fff'; g.fillText('z', x + ph * 40, y - ph * 80); }
  g.restore();
}
const headOf = n => n === 'snaky' ? snaky.head.getWorldPosition(V()) : F_[n].head.getWorldPosition(V());
function sleepers(t) {
  if (!(t < T.wake + .2 && t >= .3)) return;
  ['ricky', 'gon', 'opm', 'snaky'].forEach((n, k) => { const o = n === 'snaky' ? snaky.root : F_[n].root; if (!o.visible) return; zzzAt(t, headOf(n).add(V(0, 2.4, 0)), k); });
}
function marks(t, names, t0, t1, text, col, dy = 3.2) {
  if (!inn(t, t0, t1)) return;
  names.forEach((n, k) => {
    const o = n.root ? n : n === 'snaky' ? snaky : F_[n]; if (!o.root.visible) return;
    const wp = (n.root ? n.head.getWorldPosition(V()) : headOf(n)).add(V(0, dy, 0)); const [x, y, z] = proj(wp); if (z > 1) return;
    const u = seg(q(t), t0 + k * .08, t0 + k * .08 + .2), s = u < 1 ? .3 + .9 * u : 1 + .06 * Math.sin(t * 14 + k);
    g.save(); g.globalAlpha = 1 - seg(t, t1 - .3, t1); g.translate(x, y); g.scale(s, s); g.font = '700 70px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 10; g.strokeStyle = '#1b1b22'; g.strokeText(text, 0, 0); g.fillStyle = col; g.fillText(text, 0, 0); g.restore();
  });
}
// the team's plan: a fireball over to the crates, and the guards run after the noise
function planCard(t) {
  const t0 = T.plan, t1 = T.throws[0] - .6; if (!inn(t, t0, t1)) return;
  const a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .35, t1)), u = eo(seg(q(t), t0, t0 + .35));
  const cx = 1380, cy = 380;
  g.save(); g.globalAlpha = a; g.translate(cx, cy); g.scale(u, u);
  g.fillStyle = '#26402e'; g.beginPath(); g.roundRect(-400, -260, 800, 520, 30); g.fill(); g.lineWidth = 16; g.strokeStyle = '#8a5a33'; g.stroke();
  g.fillStyle = '#f4f4f1'; g.font = '700 50px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('THE PLAN', 0, -200);
  g.strokeStyle = 'rgba(244,244,241,.9)'; g.lineWidth = 6;
  g.strokeRect(-340, -140, 300, 50); g.font = '600 26px Fredoka'; g.fillStyle = '#f4f4f1'; g.fillText('VENT', -190, -115);
  const p1 = seg(t, t0 + .6, t0 + 1.6);
  if (p1 > 0) { g.setLineDash([16, 14]); g.beginPath(); for (let k = 0; k <= 30 * p1; k++) { const s = k / 30, x = lerp(-190, 260, s), y = lerp(-90, 150, s) - Math.sin(s * PI) * 160; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]);
    const s = p1, fx = lerp(-190, 260, s), fy = lerp(-90, 150, s) - Math.sin(s * PI) * 160; g.fillStyle = '#ff7a1a'; g.beginPath(); g.arc(fx, fy, 22, 0, 7); g.fill(); g.fillStyle = '#ffe14a'; g.beginPath(); g.arc(fx, fy, 10, 0, 7); g.fill(); }
  g.fillStyle = '#c58a4a'; g.fillRect(220, 140, 80, 70); g.fillRect(300, 160, 60, 50); if (p1 >= 1) { star(260, 120, 50, '#ffae2a'); g.fillStyle = '#1b1b22'; g.font = '700 30px Fredoka'; g.fillText('BOOM', 260, 122); }
  const p2 = seg(t, t0 + 1.8, t0 + 2.8);
  [[-200, 120], [-120, 160]].forEach(([x, y], k) => { const gx = lerp(x, x + 260, p2 * .8); g.fillStyle = '#4a6ad0'; g.beginPath(); g.arc(gx, y - 34, 18, 0, 7); g.fill(); g.fillRect(gx - 16, y - 14, 32, 46); });
  if (p2 > 0) { g.strokeStyle = '#ffd23a'; g.lineWidth = 8; g.beginPath(); g.moveTo(-60, 210); g.lineTo(-60 + 200 * p2, 210); g.stroke(); g.beginPath(); g.moveTo(-60 + 200 * p2, 210); g.lineTo(-60 + 200 * p2 - 24, 194); g.moveTo(-60 + 200 * p2, 210); g.lineTo(-60 + 200 * p2 - 24, 226); g.stroke(); }
  g.restore();
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 13', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  flash(T.gone, .9); flash(T.home, .8, '200,120,255', .9); T.booms.forEach(b => flash(b, .5, '255,170,80', .5)); T.zaps.forEach(z => flash(z, .35, '255,150,60', .35)); flash(T.through + .6, .6, '200,120,255', .6);
  sleepers(t); planCard(t);
  marks(t, ['ricky', 'steve', 'gon', 'goku', 'snaky', 'opm'], T.look + .2, T.lookEnd, '!', '#ff4f4f', 3.0);
  marks(t, mins, T.huh, T.home - .2, '?', '#ffd23a', 4.6);
  nameTag(t, T.spot + .2, T.pop + .5, 'Air vent', F(DUCT.entry, DUCT.z1, DUCT.y1 + 2.5), '#2f9fe0');
  nameTag(t, T.guards, T.look - .4, 'Security guards', guards[0].root.position.clone().add(V(0, 11, 0)), '#1d4fa0');
  nameTag(t, T.creep + 1.0, T.rayOut - .2, 'Hulkbuster parts', F(PARTX[1], DUCT.zc, DUCT.y1 + 2.4), '#c91a09');
  if (t < T.end) { const v = VO.find(v => t >= v.t - .05 && t < v.t + voDur(v) + .45); if (v) pill(v.text, H - 70); }
  if (t >= T.title[0] && t < T.title[1]) {
    const u = seg(q(t), T.title[0], T.title[0] + .25), s = u < 1 ? .6 + .5 * Math.sin(u * PI * .75) : 1, a = 1 - seg(t, T.title[1] - .3, T.title[1]);
    g.save(); g.globalAlpha = a; g.translate(W / 2, 240); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(18,20,26,.55)'; g.beginPath(); g.roundRect(-700, -175, 1400, 330, 40); g.fill();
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
    brickIcon(26, 26, .8, '#ffae2a');
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#f2cd37'; g.font = '700 30px Fredoka'; g.fillText(ch[1], 90, 40);
    g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(ch[2], 90, 88); g.restore();
  }
  burst(t, T.sneak + .6, 1350, 330, 'SHHH...', '#c9d3ff', 1.3);
  burst(t, T.land, 1250, 330, 'CLANG!', '#ffd23a', 1.0);
  stamp(t, T.lift + .3, T.gone, 'KIDNAPPED!', '#e4231b', 960, 300);
  burst(t, T.wake + .3, 1300, 330, 'HUH?', '#ffffff', 1.2);
  stamp(t, T.team, T.team + 1.6, 'TEAMWORK!', '#2fbf4a', 940, 300);
  burst(t, T.squeeze + .3, 1250, 330, 'SQUEEZE!', '#7dff7a', 1.0);
  burst(t, T.grab, 1300, 320, 'GOT IT!', '#ffd23a', 1.0);
  burst(t, T.click, 1250, 330, 'CLICK!', '#ffd23a', .9);
  burst(t, T.pop, 1250, 330, 'POP!', '#c9d3ff', .8);
  burst(t, T.boost, 1350, 330, 'BOOST!', '#ffd23a', 1.0);
  burst(t, T.crawl + 1.2, 1300, 330, 'CRAWL...', '#c9d3ff', 1.4);
  burst(t, T.look + .2, 1300, 300, 'SHHH!', '#ff9a9a', 1.3);
  T.booms.forEach((b, k) => burst(t, b + .05, 1100 + k * 260, 300 + k * 50, 'BOOM!', '#ffae2a', .9));
  stamp(t, T.blocked, T.blocked + 2.0, 'BLOCKED!', '#e4231b', 860, 300);
  stamp(t, T.rayOut, T.rayOut + 1.9, 'MELT RAY!', '#e4731b', 900, 300);
  T.zaps.forEach((z, k) => burst(t, z + .05, 1250 + (k % 2) * 150, 300 + (k % 2) * 40, k ? 'MELT!' : 'ZAP!', '#ffae2a', .9));
  stamp(t, T.clear, T.clear + 1.6, 'PATH CLEAR!', '#2fbf4a', 960, 300);
  burst(t, T.kick, 1300, 330, 'KICK!', '#ffd23a', .9);
  burst(t, T.portal + .5, 1250, 330, 'PORTAL!', '#c58aff', 1.2);
  burst(t, T.huh + .1, 1300, 300, 'HUH?', '#ffd23a', 1.2);
  stamp(t, T.done, T.end - .2, 'MISSION COMPLETE!', '#2fbf4a', 1240, 300);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 14!', 0, H / 2 + 166);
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

// ============ sound events (for mix.py) ============
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0]));
  A('crickets', 1.0, { d: 12, v: .5 });
  A('creep', T.sneak, { d: 3 }); for (let k = 0; k < 10; k++) A('step', T.sneak + .3 + k * .28, { v: .3 });
  A('whoosh', T.cage); A('clang', T.land); A('crash', T.land + .05, { v: .6 }); A('boing', T.ride, { v: .4 }); A('jet', T.lift, { d: 2.4, v: .7 }); A('whoosh', T.lift + 1);
  A('whoosh', T.drop); A('clang', T.drop1); A('thud', T.drop1 + .05); [0, 1, 2].forEach(i => A('boing', T.off + i * .2, { v: .3 })); A('march', T.off + .6, { d: 1.6, v: .5 });
  A('ding', T.wake + .3, { v: .5 }); A('pop', T.stand, { v: .4 });
  A('clack', T.huddle); A('stamp', T.team); A('cheer', T.team + .1, { d: 1.6, v: .6 });
  A('wobble', T.squeeze, { d: 1.0 }); A('pop', T.out - .1, { v: .5 }); A('step', T.out, { d: 1.4, v: .25 }); A('clack', T.grab); A('ding', T.grab + .05, { v: .5 }); A('click', T.click, { v: 1 }); A('clunk', T.click + .1, { v: .6 }); A('creak', T.click + .2, { d: .9 });
  for (let k = 0; k < 6; k++) A('step', T.open + k * .3, { v: .35 }); A('ding', T.spot, { v: .4 }); A('clack', T.poke); A('pop', T.pop); A('clang', T.pop + .7, { v: .4 });
  for (let k = 0; k < 5; k++) { A('boing', T.boost + k * .8, { v: .5 }); A('thud', T.boost + k * .8 + .6, { v: .35 }); } A('boing', T.opmJump, { v: .6 }); A('thud', T.opmJump + .6, { v: .4 });
  for (let k = 0; k < 14; k++) A('clack', T.crawl + .1 + k * .34, { v: .25 }); A('creep', T.crawl, { d: 4.6 });
  A('step', T.crawl, { d: 10, v: .2 }); A('sting', T.guards, { v: .5 }); A('creep', T.look - 1.2, { d: 3.2 }); A('sting', T.look + .2, { v: .5 });
  A('pop', T.plan); A('ding', T.plan + .6, { v: .4 });
  T.throws.forEach((t, j) => { A('whoosh', t); A('power', t, { d: T.booms[j] - t }); }); T.booms.forEach(b => { A('boom', b); A('crash', b + .05, { v: .5 }); });
  A('alarm', T.booms[1] + .3, { d: 2.2 }); A('march', T.run, { d: 3 });
  for (let k = 0; k < 4; k++) A('clack', T.creep + .1 + k * .34, { v: .25 }); A('stamp', T.blocked); A('sting', T.blocked + .1, { v: .5 });
  A('zip', T.rayOut, { d: .4 }); A('stamp', T.rayOut); A('power', T.rayOut + .2, { d: 1.6 });
  [2.4, 1.2, 1.4].forEach((d, j) => { A('zap', T.zaps[j], { d }); A('beam', T.zaps[j], { d }); A('bubble', T.melts[j] + .4, { d: 1.6 }); }); A('stamp', T.clear); A('cheer', T.clear + .1, { d: 1.4, v: .5 });
  for (let k = 0; k < 10; k++) A('clack', T.dash + .1 + k * .3, { v: .25 });
  A('thwack', T.kick); A('clang', T.kick + .9, { v: .6 }); TEAMJ.forEach((tj, k) => { A('whoosh', tj, { v: .3 }); A('thud', tj + .7, { v: .4 }); });
  A('magic', T.portal); A('power', T.portal, { d: 1.2 }); A('shimmer', T.portalBig); for (let k = 0; k < 6; k++) A('boing', T.through + k * .18, { v: .3 }); A('suck', T.through + .4, { d: 1.4 });
  A('march', T.minIn, { d: 2.4, v: .5 }); A('crickets', T.huh - .8, { d: 1.6, v: .5 }); A('boing', T.huh, { v: .4 }); A('sad', T.huh + .3, { v: .4 });
  A('magic', T.home); for (let k = 0; k < 6; k++) A('pop', T.home + .4 + k * .22, { v: .4 }); A('stamp', T.done); A('cheer', T.done + .1, { d: 3.4 }); A('firework', T.done + .5, { v: .5 }); A('firework', T.done + 1.6, { v: .4 });
  return ev.sort((a, b) => a.t - b.t);
}
const TEAMJ = [0, 1, 2, 3, 4, 5].map(TJ);

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
