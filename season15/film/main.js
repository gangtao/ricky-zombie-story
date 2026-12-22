// The Great Cage Escape — season 15 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeCrown } from './figs3.js';
import { makeIron } from './figs5.js';
import { makeIsland, makePortal, makeSky } from './figs7.js';
import { makeSnake, makeBed } from './figs9.js';
import { makeGon, makeGoku, makeLava, makeNetherFort, makeNetherSky, makeFireball } from './figs10.js';
import { makeOPM, makeShield, makeMinion, makeBigBeam, makeConfettiAt } from './figs11.js';
import { makeJail, makeNightSky, makeFactory, DUCT } from './figs13.js';
import { makeSash, makeTopHat, makeBatman } from './figs14m.js';
import { makeHammer, makeMultiRay, makeBag, makeGohan, makePuddle } from './figs15c.js';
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
post.vig.uniforms.amt.value = .36; post.vig.uniforms.warm.value = -.1; post.vig.uniforms.contrast.value = .22; post.vig.uniforms.sat.value = 1.12;
const set = await buildSet(scene, renderer);
set.bigSword.visible = false; set.town.visible = false;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const inn = (t, a, b) => t >= a && t < b;
const HIDE = { x: 0, y: -500, z: -900, vis: false };
const PI = Math.PI;
const LINES = await (await fetch('lines.json')).json();
VO.forEach(v => v.text = LINES.find(l => l.id === v.id).text);
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };

// ============ places: home (the Nether island), the villains' factory, the banned zone ============
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const FPp = V(0, 140, -520), FY = FPp.y - 10;
const F = (x, z, y = 0) => V(FPp.x + x, FY + y, FPp.z + z);
const Fc = (x, y, z) => V(FPp.x + x, FY + y, FPp.z + z);
const BPp = V(700, 140, 0), BYy = BPp.y - 10;
const B = (x, z, y = 0) => V(BPp.x + x, BYy + y, BPp.z + z);
const Bc = (x, y, z) => V(BPp.x + x, BYy + y, BPp.z + z);
const nsky = makeNetherSky(170); nsky.position.copy(SP); scene.add(nsky);
const nw = (m, p, ry = 0) => { m.position.copy(p); m.rotation.y = ry; scene.add(sh(m)); return m; };
nw(makeIsland(88, 68, '#5a1a14', '#3a0f0d', '#ff5a1a'), N(0, 0));
[[N(-10, 30, 40), '#ff6a2a', 650, 160], [N(20, 24, -10), '#ffb070', 380, 120], [N(-6, 34, 20), '#ffe8d0', 260, 90]].forEach(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); });
const LAV = [makeLava(9, 11), makeLava(11, 8)]; scene.add(LAV[0]); LAV[0].position.copy(N(34, -14, .05)); scene.add(LAV[1]); LAV[1].position.copy(N(-33, -26, .05));
const fort = makeNetherFort(); nw(fort.root, N(0, -24)); fort.root.rotation.y = PI; fort.doors.forEach((d, i) => d.rotation.y = (i ? -1 : 1) * 1.6);
const homePortal = makePortal(5); homePortal.root.position.copy(N(30, 6, 6.2)); homePortal.root.rotation.y = -PI / 2; scene.add(homePortal.root);
const newPortal = makePortal(4.4); newPortal.root.position.copy(N(-34, 6, 5.6)); newPortal.root.rotation.y = PI / 2; scene.add(newPortal.root);
const bag = makeBag(); bag.position.copy(N(-16, 14)); bag.rotation.y = .3; scene.add(bag);
const BEDX = [-20, -12, -4, 4, 12, 20], BEDZ = 10;
const beds = BEDX.map((x, k) => { const b = makeBed(['#1d6fd6', '#2f9e44', '#e4a31b', '#3aa04a', '#ff7a1a', '#c9a21a'][k]); b.position.copy(N(x, BEDZ)); scene.add(b); return b; });
// the factory
const fsky = makeNightSky(175); fsky.position.copy(FPp); scene.add(fsky);
const fi = makeIsland(156, 76, '#6b7075', '#3a3e43', COL.yellow); fi.position.copy(F(0, 0)); scene.add(sh(fi));
const fac = makeFactory(); fac.root.position.copy(F(0, 0)); scene.add(fac.root);
[[F(0, 34, 20), '#fff4e0', 700, 170], [F(40, 28, 10), '#cfe0ff', 340, 120], [F(-30, 24, 4), '#ffe8c8', 300, 90]].forEach(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); });
const ductLight = new THREE.PointLight('#ffe2b0', 0, 40, 1.4); scene.add(ductLight);
const meltLight = new THREE.PointLight('#ff6a1a', 0, 40, 1.3); scene.add(meltLight);
const CX = [-46, -38, -30, -22, -14, -6], CZ = 4;
const cages = CX.map(x => { const j = makeJail(7, 7, 8); scene.add(j.root); j.parts = j.root.children.map((m, i) => ({ m, p: m.position.clone(), r: m.rotation.clone(), d: V(Math.sin(i * 12.9), .5 + Math.abs(Math.sin(i * 7.3)), Math.cos(i * 4.1)).normalize() })); return j; });
// the banned zone
const bsky = makeSky(120); bsky.root.position.copy(BPp); bsky.space.visible = false; scene.add(bsky.root);
const bi = makeIsland(30, 22, '#26292c', '#1b1b22', '#b35cff'); bi.position.copy(B(0, 0)); scene.add(sh(bi));
const banL = new THREE.PointLight('#b35cff', 500, 80, 1.1); banL.position.copy(B(0, 0, 20).add(V(0, 0, 14))); scene.add(banL);
const banL2 = new THREE.PointLight('#ff3a2a', 200, 50, 1.2); banL2.position.copy(B(-10, 12, 6)); scene.add(banL2);

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ricky = add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }));
const rHat = makeTopHat(); rHat.position.y = 2; ricky.head.add(rHat);
ricky.body.add(makeSash());
const steve = add(makeFig(CAST.steve)), goku = add(makeGoku()), gon = add(makeGon()), opm = add(makeOPM()), snaky = add(makeSnake());
const gohan = add(makeGohan());
const shield = makeShield(); shield.position.set(-.2, -.2, .6); steve.arms[0].hand.add(shield);
const hammer = makeHammer(); hammer.rotation.x = PI / 2; hammer.position.set(0, -.1, .3); ricky.arms[1].hand.add(hammer);
const mray = makeMultiRay(); mray.position.set(0, -.1, 0); ricky.arms[1].hand.add(mray);
const batman = add(makeBatman()), iron = add(makeIron());
const robots = [0, 1, 2, 3, 4, 5].map(() => add(makeMinion()));
const puddles = robots.map(() => { const p = makePuddle(); scene.add(p); return p; });
const F_ = { ricky, steve, gon, goku, opm };
const ORDER = ['steve', 'gon', 'ricky', 'snaky', 'goku', 'opm'];   // cage order, left to right
const CLIMB = ['steve', 'gon', 'goku', 'opm', 'snaky', 'ricky'];  // into the vent, Ricky last
const FREE = { snaky: T.crack, goku: T.frees[0], opm: T.frees[1], gon: T.frees[2], steve: T.frees[3], ricky: -1 };
const fballs = [0, 1].map(() => { const f = makeFireball(.9); scene.add(f); return f; });
const beams = [0, 1, 2].map(() => { const b = makeBigBeam('#7ff0ff', .5); scene.add(b); return b; });
const jets = [0, 1].map(() => { const b = makeBigBeam('#8ad8ff', .3); scene.add(b); return b; });
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfettiAt(scene);

// ============ helpers ============
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const walk = (p, t, k, amp = .6, f = 12) => { const s = Math.sin(t * f + k); p.legs = [s * amp, -s * amp]; p.armL = [-s * amp * .7, .1]; p.armR = [s * amp * .7, .1]; return p; };
const arc = (A, B, u, h) => { const v = A.clone().lerp(B, u); v.y += Math.sin(u * PI) * h; return v; };
function path(pts, t, t0, t1) {
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  const u = clamp(seg(t, t0, t1), 0, 1); let s = ss(u) * tot;
  for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const a = pts[i], b = pts[i + 1], f = L[i] ? clamp(s / L[i], 0, 1) : 1; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[0] - a[0], b[1] - a[1]), u > 0 && u < 1]; } s -= L[i]; }
  const e = pts[pts.length - 1]; return [e[0], e[1], 0, false];
}
const world = t => t < T.fac ? 'home' : t < T.home ? 'fac' : t < T.banned ? 'home' : 'ban';
// --- home, the evening: positions and beds
const HOMEAT = { steve: [-12, 20], gon: [-6, 22], ricky: [0, 18], snaky: [6, 22], goku: [12, 20], opm: [18, 22] };
const bedPos = k => N(BEDX[k], BEDZ + 2.0, BRICK + .1);
const CAGEFALL = k => T.drop + k * .15;
const cageHome = (k, t) => { const b = N(BEDX[k], BEDZ); const u = seg(t, CAGEFALL(k) - .9, CAGEFALL(k)); let v = b.clone(); v.y += (1 - u * u) * 40;
  if (t >= T.lift) { const w = seg(t, T.lift + k * .1, T.gone - .6 + k * .1); v.y += ss(clamp(w * 3, 0, 1)) * 6 + w * w * 40; v.x += w * w * 120; } return v; };
// --- factory positions
const inCage = k => F(CX[k], CZ);
const VENT = (x, k) => F(x, DUCT.zc + (k % 2 ? .8 : -.8), DUCT.y0);
const ventX0 = k => DUCT.entry + (5 - CLIMB.indexOf(ORDER[k])) * 3.0;
const FLOOR = k => { const c = CLIMB.indexOf(ORDER[k]); return [ventX0(k) + 18, -9 + (c % 3) * 3.2 - (c > 2 ? 1.2 : 0)]; };
const VB = [[33, -7], [37, -1.5]];
const RB = robots.map((_, k) => [29 + (k % 3) * 4.2, -11 + Math.floor(k / 3) * 6 + (k % 3) * .6]);
const meltAt = k => T.melt + (k % 3) * .55 + Math.floor(k / 3) * .25;
const rk0 = () => FLOOR(2);
// Ricky's hammer trips on the factory floor
function rickyFloor(t) {
  const [x0, z0] = rk0(), b1 = [VB[0][0] - 3, VB[0][1]], b2 = [VB[1][0] - 3, VB[1][1]], r0 = [RB[0][0] - 3.2, RB[0][1]];
  if (inn(t, T.hammer + .6, T.bonks[0] + .1)) return path([[x0, z0], b1], t, T.hammer + .6, T.bonks[0] - .1);
  if (inn(t, T.bonks[0] + .1, T.bonks[1] + .1)) { const r = path([b1, b2], t, T.bonks[0] + .4, T.bonks[1] - .1); return r[3] ? r : [r[0], r[1], PI / 2, false]; }
  if (inn(t, T.bonks[1] + .1, T.proofBonk - .8)) return path([b2, [x0, z0]], t, T.bonks[1] + .8, T.bonks[1] + 2.0);
  if (inn(t, T.proofBonk - .8, T.fight[0])) { const a = path([[x0, z0], r0], t, T.proofBonk - .8, T.proofBonk - .1); if (t < T.proofBonk + .4) return a; return path([r0, [x0, z0]], t, T.proofBonk + .4, T.fight[0]); }
  return [x0, z0, PI / 2, false];
}
// where a team member is: [position, heading, mode]
function where(name, t) {
  const k = ORDER.indexOf(name), c = CLIMB.indexOf(name), w = world(t);
  if (w === 'home' && t < T.fac) {
    const [hx, hz] = HOMEAT[name], tb = T.toBed + c * .15;
    if (t < tb) return [N(hx, hz), name === 'ricky' ? 0 : faceTo(hx, hz, 0, 18) + (t > T.powerEnd ? 0 : 0), 'stand'];
    if (t < tb + 1.0) return [arc(N(hx, hz), bedPos(k), ss(seg(t, tb, tb + 1.0)), 5), PI, 'jump'];
    const off = t >= T.lift ? cageHome(k, t).sub(N(BEDX[k], BEDZ)) : V(0, 0, 0);
    if (t >= T.gone) return [null];
    return [bedPos(k).add(off), PI, 'lie'];
  }
  if (w === 'fac') {
    const C = inCage(k);
    if (t < T.wake + c * .2) return [C.clone().add(V(0, .1, 2.2)), PI, 'lie'];
    let pos = C.clone().add(V(0, 0, 1)), hd = 0, mode = 'stand';
    if (name === 'ricky') {
      if (t >= T.walk) { const u = ss(seg(t, T.walk, T.walkEnd)); pos = F(lerp(CX[2], CX[3] - 1.4, u), CZ + 1); hd = u > 0 && u < 1 ? PI / 2 : 0; mode = u > 0 && u < 1 ? 'walk' : 'stand'; }
      if (t >= T.coil) { pos = F(CX[3] - 1.6, CZ + 2.2); hd = 0; mode = 'stand'; }
    }
    if (name === 'snaky' && t >= T.coil - .6) pos = F(CX[3] - .6, CZ + 2.6);
    // out of the cage: step to the front
    const fr = FREE[name] > 0 ? FREE[name] : T.crack + .6;
    const front = [name === 'ricky' ? CX[3] - 2.5 : name === 'snaky' ? CX[3] + 2 : CX[k], 12.5];
    if (t >= fr + .3) { const r = path([[pos.x - FPp.x, pos.z - FPp.z], front], t, fr + .3, fr + 1.5); pos = F(r[0], r[1]); hd = r[3] ? r[2] : 0; mode = r[3] ? 'walk' : 'stand'; }
    // climb into the vent, crawl, fall out
    const tc = T.climb + c * T.climbK;
    if (t >= tc) {
      if (t < tc + .6) return [arc(F(front[0], front[1]), VENT(DUCT.entry, c), ss(seg(t, tc, tc + .6)), 6), PI, 'jump'];
      let x = lerp(DUCT.entry, ventX0(k), ss(seg(t, tc + .6, tc + 1.5)));
      if (t >= T.crawl) x = ventX0(k) + 18 * ss(seg(t, T.crawl, T.crawl + 3.0));
      const crawling = inn(t, tc + .6, tc + 1.5) || inn(t, T.crawl, T.crawl + 3.0);
      if (t < T.fall + c * .08) { const p = VENT(x, c); if (inn(t, T.clang, T.fall)) p.y += Math.sin(t * 60) * .15; return [p, PI / 2, crawling ? 'crawl' : 'crawlStop']; }
      const [fx, fz] = FLOOR(k), tf = T.fall + c * .08;
      if (t < tf + .9) return [arc(VENT(x, c), F(fx, fz), seg(t, tf, tf + .9) ** 1.5, 1.5), PI / 2, 'jump'];
      if (name === 'ricky') { const r = rickyFloor(t); return [F(r[0], r[1]), r[3] ? r[2] : PI / 2, r[3] ? 'walk' : 'stand']; }
      if (name === 'opm' && inn(t, T.fight[1] - .6, T.fight[1] + 1.6)) { const tg = [RB[0][0] - 2.6, RB[0][1]]; const r = t < T.fight[1] ? path([[fx, fz], tg], t, T.fight[1] - .6, T.fight[1] - .05) : path([tg, [fx, fz]], t, T.fight[1] + .6, T.fight[1] + 1.5); return [F(r[0], r[1]), r[3] && t > T.fight[1] ? r[2] : PI / 2, r[3] ? 'run' : 'stand']; }
      return [F(fx, fz), PI / 2, 'stand'];
    }
    return [pos, hd, mode];
  }
  if (w === 'home') {
    // home again: out of the portal
    const T0 = T.home + .3 + c * .3, P0 = N(30, 6, 1);
    const SPOT = { ricky: [6, 16], steve: [-4, 10], opm: [0, 9], gon: [-2, 22], snaky: [4, 24], goku: [-19.6, 18.2] };
    let [sx, sz] = SPOT[name];
    if (t < T0) return [null];
    if (t < T0 + .9) return [arc(P0, N(sx, sz), ss(seg(t, T0, T0 + .9)), 4), -PI / 2, 'jump'];
    if (name === 'steve' || name === 'opm') { const r = path([[sx, sz], [-30, 6]], t, 86.8 + (name === 'opm' ? .5 : 0), 89.0 + (name === 'opm' ? .5 : 0)); if (t > 89.0 + (name === 'opm' ? .5 : 0)) return [null]; return [N(r[0], r[1]), r[3] ? r[2] : 0, r[3] ? 'walk' : 'stand']; }
    if (name === 'ricky') { const r = path([[sx, sz], [0, -10]], t, T.fortress - .2, T.fortress + 2.2); return [N(r[0], r[1]), r[3] ? r[2] : 0, r[3] ? 'walk' : 'stand']; }
    if (name === 'gon' || name === 'snaky') { const a = t * 1.3 + (name === 'snaky' ? -.9 : 0), cx = 0, cz = 20; return [N(cx + Math.cos(a) * 5, cz + Math.sin(a) * 4), -a, t > T0 + 1.2 ? 'run' : 'stand']; }
    if (name === 'goku') return [N(sx, sz), faceTo(sx, sz, -16, 14), 'stand'];
  }
  return [null];
}
// ---- poses
function teamPose(name, t) {
  const [pos, hd, mode] = where(name, t), k = ORDER.indexOf(name);
  if (!pos) return HIDE;
  const p = { x: pos.x, y: pos.y, z: pos.z, ry: hd };
  if (mode === 'walk') walk(p, t, k); else if (mode === 'run') { walk(p, t, k, .9, 17); p.lean = .2; }
  else if (mode === 'jump') { p.legs = [.6, -.6]; p.armL = p.armR = [-2.6, .3]; }
  else if (mode === 'lie') { p.lean = -PI / 2 + .05; p.armL = p.armR = [-.1, .1]; p.blink = true; }
  else if (mode === 'crawl' || mode === 'crawlStop') { p.lean = 1.25; p.y += 1.1; const s = mode === 'crawl' ? Math.sin(t * 10 + k) : 0; p.armL = [-1.5 + s * .4, .1]; p.armR = [-1.5 - s * .4, .1]; p.legs = [1.1 - s * .4, 1.1 + s * .4]; p.nod = -.9; }
  else { p.armL = [-.3, .2]; p.armR = [-.3, .2]; }
  if (mode !== 'stand') return p;
  // home, the evening: watching Ricky's powers
  if (t < T.fac && name !== 'ricky' && inn(t, T.power + .6, T.toBed)) { p.armL = p.armR = [-2.7 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6 + k)) * .5; }
  if (t < T.fac && name === 'ricky' && inn(t, T.power, T.powerEnd)) { p.armL = p.armR = [-2.5 + Math.sin(t * 8) * .25, .5]; p.y += hop(t, T.power, .5, .6); }
  if (t < T.fac && name === 'ricky' && inn(t, T.powerEnd, T.toBed)) { p.armL = [-2.8, .3]; p.armR = [-.3, .2]; p.nod = .1; }
  // factory: waking, trying, the idea, pushing
  const w = world(t);
  if (w === 'fac') {
    const ws = T.wake + ORDER.indexOf(name) * .2;
    if (t < T.stand + .4 && t > ws) { const u = ss(seg(t, ws, ws + .9)); p.lean = (-PI / 2 + .05) * (1 - u); p.z += 2.2 * (1 - u) - 1 * (1 - u); p.look = Math.sin(t * 3) * .5 * u; }
    if (name === 'ricky' && inn(t, T.tryP, T.proof)) { p.armL = p.armR = [-1.6 - .2 * Math.sin(t * 20), .2]; p.lean = -.05; }
    if (name === 'ricky' && inn(t, T.proof, T.proof + 1.2)) { p.lean = -.3 * Math.sin(seg(t, T.proof, T.proof + 1.2) * PI); p.armL = p.armR = [-2.4, .6]; }
    if (name !== 'ricky' && inn(t, T.look, T.climb) && t < (FREE[name] > 0 ? FREE[name] : 99)) { p.armL = p.armR = [-1.4, .1]; p.y += Math.abs(Math.sin(t * 4 + k)) * .2; }
    if (name === 'ricky' && inn(t, T.idea, T.idea + 1.4)) { p.armR = [-2.9, .1]; p.y += hop(t, T.idea, .4, .8); }
    if (name === 'ricky' && inn(t, T.push - .4, T.crack + .3)) { p.armL = p.armR = [-1.55, .05]; p.lean = .3; p.legs = [.45, -.45]; p.x += Math.sin(t * 30) * .05; }
    const fr = FREE[name];
    if (fr > 0 && inn(t, fr + .1, fr + 1.5) && name !== 'snaky') { p.armL = p.armR = [-2.7, .4]; p.y += hop(t, fr + .1, .4, .8); }
    if (t >= T.landed && t < T.cheer) {
      if (inn(t, T.landed - .2, T.villains + .5)) { p.look = Math.sin(t * 2 + k) * .4; }
      if (inn(t, T.villainsIn, T.hammer) && name !== 'ricky') { p.armL = p.armR = [-1.0, .3]; }
      if (name === 'goku' && inn(t, T.fight[0] - .3, T.fight[0] + .5)) { p.armR = p.armL = [-1.55, .05]; p.lean = -.06; }
      if (name === 'opm' && inn(t, T.fight[1] - .05, T.fight[1] + .6)) { p.armR = [-1.6, .05]; p.armL = [-.6, .3]; p.lean = .25; }
      if (name === 'gon' && inn(t, T.fight[2] - .3, T.fight[2] + .5)) { p.legs = [-1.5, .2]; p.lean = -.25; p.y += .6; p.x += 1.5; }
      if (name === 'steve' && inn(t, T.fight[3] - .3, T.fight[3] + .7)) { p.armL = [-1.5, .05]; p.lean = .15; p.legs = [.35, -.35]; }
      if (name === 'ricky') {
        if (inn(t, T.hammer, T.hammer + .6)) { p.armR = [-2.8, .1]; p.y += hop(t, T.hammer, .4, .7); }
        [...T.bonks, T.proofBonk].forEach(b => { if (inn(t, b - .45, b + .35)) { const u = seg(t, b - .45, b); p.armR = [t < b ? -2.9 * ss(u * 2) : -1.0, .05]; p.lean = t < b ? -.1 : .3; } });
        if (inn(t, T.rayUp, T.rayUp + 1.0)) { p.armR = [-2.8, .1]; p.y += hop(t, T.rayUp, .4, .7); }
        if (inn(t, T.ray - .3, T.rayEnd)) { p.armR = [-1.57, .02]; p.armL = [-1.4, -.25]; p.lean = -.08; p.x += (hash(Math.floor(t * 24)) - .5) * .12; }
      }
    }
    if (t >= T.cheer) { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * .7; p.ry = 0; }
  }
  if (w === 'home' && t >= T.home) {
    if (name === 'goku') { const ph = Math.floor((t - T.bag) * 2.5) % 2; if (t >= T.bag && ph === 0) { p.armR = [-1.6, .05]; p.lean = .15; } else if (t >= T.bag) { p.armL = [-1.6, .05]; p.lean = .15; } else { p.armL = p.armR = [-1.2, .2]; } }
    if (name === 'ricky' && t >= T.fortress + 2.2) { p.ry = 0; if (inn(t, T.yawn, T.yawn + 1.6)) { p.armL = p.armR = [-2.9, .5]; p.nod = -.25; } }
    if (name === 'ricky' && inn(t, T.home + 1.5, T.fortress - .2)) { p.armR = [-2.7 + Math.sin(t * 7) * .3, .2]; }
  }
  return p;
}
function snakyPose(t) {
  const fp = teamPose('snaky', t); if (fp.vis === false) return fp;
  const [pos, hd, mode] = where('snaky', t);
  const p = { x: pos.x, y: pos.y, z: pos.z, ry: hd, rise: .5, wiggle: .7, phase: t * 1.6, tongue: Math.floor(t * 4) % 5 === 0, coil: .3 };
  if (mode === 'walk' || mode === 'run' || mode === 'crawl') { p.coil = 0; p.wiggle = 1.3; p.phase = t * 10; p.rise = .3; }
  if (mode === 'lie') { p.coil = 1; p.rise = 0; p.wiggle = .1; p.blink = true; p.y += .1; }
  if (mode === 'jump') { p.coil = 0; p.rise = .6; }
  if (mode === 'crawlStop') { p.coil = 0; p.rise = .1; }
  if (world(t) === 'fac' && inn(t, T.coil, T.crack + .2)) { p.coil = 1; p.rise = .9 + .3 * Math.sin(t * 8); p.ry = PI / 2; p.y += .8 + Math.sin(t * 6) * .3; }
  if (world(t) === 'fac' && inn(t, T.fight[4] - .2, T.fight[4] + .6)) { p.lunge = 2.4 * Math.sin(seg(t, T.fight[4] - .2, T.fight[4] + .6) * PI); p.rise = 1.2; p.tongue = true; }
  if (t >= T.cheer && world(t) === 'fac') { p.rise = 1.0 + Math.abs(Math.sin(t * 6)) * .4; p.wiggle = 1.2; p.phase = t * 7; }
  return p;
}
function gohanPose(t) {
  if (t < T.home + 2 || t >= T.banned) return HIDE;
  const v = N(-12.6, 17.8), p = { x: v.x, y: v.y, z: v.z, ry: faceTo(-12.6, 17.8, -16, 14), scale: .8, armL: [-1.2, .2], armR: [-1.2, .2] };
  if (t >= T.bag) { const ph = Math.floor((t - T.bag) * 2.5 + 1) % 2; if (ph) p.armR = [-1.6, .05]; else p.armL = [-1.6, .05]; p.lean = .15; }
  return p;
}
function villainPose(who, t) {
  const k = who === 'batman' ? 0 : 1, w = world(t);
  if (w === 'home' && t < T.fac) {
    if (t < T.sneak) return HIDE;
    const A = [44 + k * 3, 24 - k * 4], Bp = [30 - k * 2, 20 - k * 5];
    const r = path([A, Bp], t, T.sneak + k * .2, T.drop - .6);
    if (t < T.lift + .4) { const p = { ...(() => { const v = N(r[0], r[1]); return { x: v.x, y: v.y, z: v.z }; })(), ry: r[3] ? r[2] : -PI / 2 + .4 }; if (r[3]) { walk(p, t, k, .5, 9); p.lean = .15; } else { p.armL = p.armR = [-2.0, .5]; } if (inn(t, T.drop - .4, T.drop + 1)) { p.armL = p.armR = [-2.6, .3]; } return p; }
    const u = seg(t, T.lift + .4, T.gone), v = N(Bp[0], Bp[1]).add(V(u * u * 120, 3 + u * u * 46, 0));
    return { x: v.x, y: v.y, z: v.z, ry: PI / 2, lean: .4, armL: [-.2, .3], armR: [-.2, .3], legs: [.2, .2] };
  }
  if (w === 'fac') {
    if (t < T.villains || t >= T.bonks[k]) return HIDE;
    const r = path([[68 + k * 3, VB[k][1]], VB[k]], t, T.villains + k * .3, T.villainsIn);
    const v = F(r[0], r[1]), p = { x: v.x, y: v.y, z: v.z, ry: -PI / 2 };
    if (r[3]) walk(p, t, k, .6, 10); else { p.armL = [-1.0, .9]; p.armR = [-1.0, .9]; }
    if (t > T.bonks[k] - .5) { p.armL = p.armR = [-2.6, .6]; p.lean = -.1; }
    return p;
  }
  if (w === 'ban') { const v = B(k ? 3 : -3, 0); return { x: v.x, y: v.y, z: v.z, ry: k ? -.2 : .2, armL: [-1.1, .9], armR: [-1.1, .9], nod: .15, look: Math.sin(t * .8 + k) * .2 }; }
  return HIDE;
}
function robotPose(k, t) {
  if (world(t) !== 'fac' || t < T.robots + k * .15) return HIDE;
  const [rx, rz] = RB[k], r = path([[78 + (k % 3) * 3, rz], [rx, rz]], t, T.robots + k * .15, T.robotsIn + k * .1);
  const v = F(r[0], r[1]), p = { x: v.x, y: v.y, z: v.z, ry: -PI / 2 };
  if (r[3]) walk(p, t, k, .5, 11); else { p.armL = p.armR = [-1.5, .05]; p.y += Math.abs(Math.sin(t * 7 + k)) * .15; }
  const hits = [[T.proofBonk, 0], [T.fight[0] + .45, 1], [T.fight[1], 0], [T.fight[2], 3], [T.fight[4], 2]];
  hits.forEach(([h, j]) => { if (j === k && inn(t, h, h + .6)) { const u = seg(t, h, h + .6); p.lean = -.3 * Math.sin(u * PI); p.x += Math.sin(u * PI) * 1.0; } });
  if (t >= meltAt(k)) { p.armL = p.armR = [-2.4, .6]; p.roll = Math.sin(t * 30) * .05; }
  return p;
}

// ============ state ============
let curT = 0;
const chestW = f => f.body.getWorldPosition(V()).add(V(0, 4, 0));
function breakCage(j, u) {
  j.parts.forEach(({ m, p, r, d }) => { m.position.copy(p); m.rotation.copy(r); if (u > 0) { m.position.addScaledVector(d, u * 9); m.position.y += Math.sin(Math.min(u, 1) * PI) * 3 - u * u * 6; m.rotation.x += u * 4 * d.z; m.rotation.z += u * 4 * d.x; } m.visible = u < 1.6; });
}
function state(t0) {
  const t = q(t0), st = shotAt(t0), w = world(t); curT = t;
  setDusk(set, scene, w === 'fac' ? .55 : .85);
  LAV.forEach((l, i) => { l.userData.tex.offset.set(t0 * .02 * (i ? -1 : 1), t0 * .015); });
  // cages: dropping on the beds, flying off, then in the factory, then broken
  cages.forEach((j, k) => {
    const name = ORDER[k];
    if (w === 'home' && t < T.fac) { j.root.visible = t >= CAGEFALL(k) - .9 && t < T.gone + 1; j.root.position.copy(cageHome(k, t)); j.root.rotation.y = 0; breakCage(j, 0); }
    else if (w === 'fac') { j.root.visible = true; j.root.position.copy(inCage(k)); const fr = FREE[name]; breakCage(j, fr > 0 ? seg(t, fr, fr + 1.0) * 1.6 : 0); }
    else j.root.visible = false;
    j.door.rotation.y = 0;
  });
  Object.entries(F_).forEach(([n, f], i) => f.pose({ ...teamPose(n, t), blink: teamPose(n, t).blink ?? blink(t, i + 3) }));
  snaky.pose({ ...snakyPose(t), blink: snakyPose(t).blink ?? blink(t, 1) });
  gohan.pose({ ...gohanPose(t), blink: blink(t, 8) });
  batman.pose({ ...villainPose('batman', t), blink: blink(t, 9) }); iron.pose({ ...villainPose('iron', t), blink: false });
  robots.forEach((r, k) => { r.pose(robotPose(k, t)); const m = ss(seg(t, meltAt(k), meltAt(k) + 1.2)); if (r.root.visible) r.root.scale.set(.85 * (1 + .5 * m), .85 * Math.max(.06, 1 - m), .85 * (1 + .5 * m)); r.root.visible = r.root.visible && m < .98;
    const pd = puddles[k]; pd.visible = w === 'fac' && t >= meltAt(k) + .6; if (pd.visible) { pd.position.copy(F(RB[k][0], RB[k][1], .12)); pd.scale.set(1.2 + 1.4 * ss(seg(t, meltAt(k) + .6, meltAt(k) + 1.4)), 1, 1.2 + 1.4 * ss(seg(t, meltAt(k) + .6, meltAt(k) + 1.4))); pd.material.emissiveIntensity = .9 * (1 - .7 * seg(t, meltAt(k) + 1, meltAt(k) + 6)); } });
  hammer.visible = w === 'fac' && inn(t, T.hammer, T.rayUp); mray.visible = w === 'fac' && t >= T.rayUp && t < T.home;
  bag.piv.rotation.x = t >= T.bag ? Math.sin((t - T.bag) * 5) * .25 : 0;
  // portals
  homePortal.root.visible = w === 'home' && t >= T.home - .2 && t < T.home + 4; homePortal.root.scale.setScalar(ss(seg(t, T.home - .2, T.home + .3)) * (1 - ss(seg(t, T.home + 3.2, T.home + 4))) + .001);
  newPortal.root.visible = w === 'home' && t >= T.home; homePortal.disk.rotation.z = -t0 * 2; newPortal.disk.rotation.z = -t0 * 2;
  [ricky, steve, gon, goku, opm, batman, iron, ...robots].forEach(f => f.root.updateMatrixWorld(true));
  // fireballs: Goku's shot at a robot
  const fb = fballs[0], fu = seg(t0, T.fight[0], T.fight[0] + .45); fb.visible = fu > 0 && fu < 1; if (fb.visible) { fb.position.copy(arc(goku.arms[1].hand.getWorldPosition(V()), chestW(robots[1]), fu, 1)); fb.rotation.set(t0 * 5, t0 * 4, 0); }
  fballs[1].visible = false;
  // the multi-ray
  const on = ss(seg(t0, T.ray, T.ray + .25)) * (1 - ss(seg(t0, T.rayEnd - .3, T.rayEnd)));
  beams.forEach((b, j) => { if (on <= 0) return b.update(V(), V(1, 0, 0), 0); const tg = [j, j + 3].map(k => robots[k]).find(r => r.root.visible) || robots[j]; b.update(mray.tips[j].getWorldPosition(V()), tg.root.visible ? chestW(tg).add(V(0, -2, 0)) : F(RB[j][0], RB[j][1], 1), on, t0 + j); });
  meltLight.intensity = 420 * on + (w === 'fac' && t > T.melt && t < T.home ? 120 * (1 - seg(t, T.meltEnd, T.meltEnd + 4)) : 0); meltLight.position.copy(F(32, -8, 6));
  // Iron Man's jets as the villains fly off with the cages
  const ip = villainPose('iron', t);
  if (w === 'home' && t >= T.lift + .4 && ip.vis !== false) { const feet = V(ip.x, ip.y, ip.z); jets[0].update(feet, feet.clone().add(V(-6, -6, 0)), .8, t0); } else jets[0].update(V(), V(1, 0, 0), 0);
  jets[1].update(V(), V(1, 0, 0), 0);
  ductLight.intensity = w === 'fac' && inn(t, T.climb, T.fall + 1) ? 200 : 0; ductLight.position.copy(F(ventX0(0) - 4 + (t > T.crawl ? 18 * ss(seg(t, T.crawl, T.crawl + 3)) : 0), DUCT.zc + 3, DUCT.y0 + 3.4));
  fac.lamps.forEach((l, i) => l.material.emissiveIntensity = t > T.clang && t < T.cheer ? ((Math.floor(t * 2 + i) % 2) ? 2.4 : .6) : 1.2);
  confetti.update(t0, T.cheer, w === 'fac' && inn(t0, T.cheer, T.home), F(22, -6, 2));
  puffs.update(t);
  return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  for (let k = 0; k < 6; k++) pf(T.power + k * .4, N(0 + (hash(k) - .5) * 6, 18 + (hash(k + 2) - .5) * 4, 7 + k * .5), 10, '#ffd23a', 1.1);
  ORDER.forEach((n, k) => pf(CAGEFALL(k), N(BEDX[k], BEDZ, .5), 10, '#cfd3d6', 1.2));
  for (let k = 0; k < 3; k++) pf(T.tryP + .3 + k * .4, F(CX[2], CZ + 3.5, 4.5), 8, '#ffd23a', .9);
  pf(T.proof, F(CX[2], CZ + 3.5, 4.5), 14, '#9aa0a6', 1.2);
  pf(T.walk + .8, F(CX[2] + 3.5, CZ + 1, 4), 12, '#ffd23a', 1.1); pf(T.walk + 1.4, F(CX[3] - 3.5, CZ + 1, 4), 12, '#ffd23a', 1.1);
  [T.crack, ...T.frees].forEach((f, i) => pf(f, F(CX[[3, 4, 5, 1, 0][i]], CZ, 3), 20, '#cfd3d6', 1.8));
  pf(T.clang, F(14, DUCT.zc, DUCT.y0 + 2), 14, '#cfd3d6', 1.2);
  for (let k = 0; k < 6; k++) pf(T.fall + .9 + k * .08, F(FLOOR(ORDER.indexOf(CLIMB[k]))[0], FLOOR(ORDER.indexOf(CLIMB[k]))[1], .5), 6, '#cfd3d6', .9);
  T.bonks.forEach((b, k) => pf(b, F(VB[k][0], VB[k][1], 3.5), 24, '#b35cff', 2));
  pf(T.proofBonk, F(RB[0][0], RB[0][1], 5), 10, '#f2cd37', 1);
  pf(T.fight[0] + .45, F(RB[1][0], RB[1][1], 4), 12, '#ffae2a', 1.3); pf(T.fight[1], F(RB[0][0], RB[0][1], 4), 12, '#ffd23a', 1.3); pf(T.fight[2], F(RB[3][0], RB[3][1], 4), 10, '#7dff7a', 1);
  robots.forEach((r, k) => pf(meltAt(k) + .3, F(RB[k][0], RB[k][1], 2), 10, '#bcb4ae', 1.2));
  ORDER.forEach((n, k) => pf(T.home + .3 + CLIMB.indexOf(n) * .3, N(30, 6, 5), 6, '#c27aff', .8));
}

// ============ camera ============
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 46, focus = null, aper = 60, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  const sk = (list, d = .35, a = .25) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const lead = DUCT.entry + 15 + 18 * ss(seg(t, T.crawl, T.crawl + 3));
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 8.2)); pos = Nc(0, 44, 96).lerp(Nc(0, 22, 62), w); look = Nc(0, 5, 0); fov = 44; focus = Nc(0, 4, 12); aper = 15; span = 70; break; }
    case 'power': pos = L(Nc(5, 7, 34), Nc(4, 7, 33)); look = Nc(0, 6, 18); focus = Nc(0, 5, 18); aper = 60; span = 40; break;
    case 'beds': pos = L(Nc(0, 18, 42), Nc(0, 17, 40)); look = Nc(0, 2, 10); focus = Nc(0, 2, 10); aper = 25; span = 45; break;
    case 'sneak': pos = L(Nc(36, 10, 38), Nc(35, 10, 37)); look = Nc(18, 4, 14); focus = Nc(26, 4, 18); aper = 30; span = 50; break;
    case 'lift': pos = L(Nc(-16, 20, 52), Nc(-12, 22, 50)); look = Nc(14, 14, 10); fov = 50; focus = Nc(10, 10, 10); aper = 10; span = 70; break;
    case 'wake': pos = L(Fc(-31, 9, 31), Fc(-30.5, 9, 30)); look = Fc(-30, 3, 5); fov = 32; focus = Fc(-30, 3, 5); aper = 30; span = 40; break;
    case 'tryP': pos = L(Fc(-27, 7.5, 29), Fc(-27.5, 7.5, 28)); look = Fc(-30, 5, 5); fov = 28; focus = Fc(-30, 5, 5); aper = 30; span = 40; break;
    case 'cages': pos = L(Fc(-34, 15, 44), Fc(-22, 15, 44)); look = Fc(-26, 4, 4); fov = 48; focus = Fc(-26, 4, 4); aper = 15; span = 60; break;
    case 'idea': pos = L(Fc(-29, 7.5, 28), Fc(-29.5, 7.5, 27)); look = Fc(-30, 5.5, 5); fov = 26; focus = Fc(-30, 5.5, 5); aper = 30; span = 40; break;
    case 'walk': pos = L(Fc(-26, 10, 32), Fc(-25, 10, 31)); look = Fc(-26, 4, 5); fov = 34; focus = Fc(-26, 4, 5); aper = 25; span = 45; break;
    case 'squeeze': pos = L(Fc(-19, 8, 29), Fc(-19.5, 8, 28)); look = Fc(-23, 4, 6); fov = 30; focus = Fc(-23, 4, 6); aper = 30; span = 40; shake = sk([T.crack], .4, .3); break;
    case 'frees': pos = L(Fc(-26, 17, 46), Fc(-24, 16, 45)); look = Fc(-26, 4, 5); fov = 50; focus = Fc(-26, 4, 5); aper = 15; span = 60; break;
    case 'climb': pos = L(Fc(-8, 12, 34), Fc(-9, 12, 33)); look = Fc(-15, 8, -8); focus = Fc(-14, 8, -6); aper = 25; span = 50; break;
    case 'crawl': pos = Fc(lead - 8, 15, 12); look = Fc(lead + 2, 12.5, -20); focus = Fc(lead - 2, 12, -20); aper = 40; span = 40; break;
    case 'clang': pos = L(Fc(14, 10, 18), Fc(14, 9, 17)); look = Fc(14, 8, -16); focus = Fc(14, 8, -16); aper = 25; span = 45; shake = sk([T.clang], .5, .4) + sk([T.fall + .9], .4, .3); break;
    case 'villains': pos = L(Fc(8, 9, 26), Fc(9, 9, 25)); look = Fc(28, 5, -5); focus = Fc(30, 5, -5); aper = 25; span = 50; break;
    case 'bonk': pos = L(Fc(27, 8, 16), Fc(27.5, 8, 15)); look = Fc(33, 5, -4); focus = Fc(32, 5, -4); aper = 40; span = 40; shake = sk(T.bonks, .35, .3); break;
    case 'robots': pos = L(Fc(18, 10, 30), Fc(19, 10, 29)); look = Fc(34, 4, -6); focus = Fc(32, 4, -6); aper = 25; span = 50; shake = sk([T.proofBonk], .35, .3); break;
    case 'fight': pos = L(Fc(12, 9, 22), Fc(13, 9, 21)); look = Fc(26, 4, -6); focus = Fc(24, 4, -6); aper = 25; span = 50; break;
    case 'ray': pos = L(Fc(8, 9, 18), Fc(9, 9, 18)); look = Fc(28, 4, -6); focus = Fc(26, 4, -6); aper = 20; span = 50; shake = inn(t, T.ray, T.rayEnd) ? .08 : 0; break;
    case 'cheer': pos = L(Fc(32, 9, 18), Fc(31, 9, 17)); look = Fc(18, 4, -7); focus = Fc(18, 4, -7); aper = 30; span = 45; break;
    case 'homeWide': pos = L(Nc(14, 24, 66), Nc(10, 22, 62)); look = Nc(0, 4, 6); focus = Nc(0, 4, 10); aper = 15; span = 60; break;
    case 'bag': pos = L(Nc(-10, 9, 34), Nc(-11, 9, 33)); look = Nc(-16, 6, 15); focus = Nc(-16, 6, 15); aper = 40; span = 45; break;
    case 'fortress': pos = L(Nc(8, 9, 14), Nc(6, 9, 11)); look = Nc(0, 5.5, -10); focus = Nc(0, 5, -10); aper = 50; span = 45; break;
    case 'banned': case 'endcard': pos = L(Bc(0, 8, 26), Bc(0, 7, 21)); look = Bc(0, 5, 0); focus = Bc(0, 5, 0); aper = 40; span = 40; break;
    default: pos = Nc(0, 18, 50); look = Nc(0, 5, 0); focus = Nc(0, 4, 0); aper = 20; span = 60;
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
function zzzAt(t, wp, k) {
  const [x, y, z] = proj(wp); if (z > 1 || x < 0 || x > W) return;
  g.save(); g.font = '700 40px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let j = 0; j < 3; j++) { const ph = ((t * .5 + j / 3 + k * .13) % 1); g.globalAlpha = Math.sin(ph * PI); g.lineWidth = 6; g.strokeStyle = '#1b1b22'; g.strokeText('z', x + ph * 40, y - ph * 80); g.fillStyle = '#fff'; g.fillText('z', x + ph * 40, y - ph * 80); }
  g.restore();
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 15', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const above = (f, dy = 9.6) => f.root.position.clone().add(V(0, dy, 0));
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  flash(T.proof, .3, '255,255,255', .4); flash(T.crack, .3); T.bonks.forEach(b => flash(b, .4, '200,150,255', .6)); flash(T.ray, .4, '180,240,255', .5); flash(T.fac, .6, '0,0,0', 1);
  flash(T.home, .5, '200,150,255', .6); flash(T.banned, .6, '0,0,0', 1);
  nameTag(t, T.sneak + .6, T.drop - .2, 'Batman', above(batman, 9.4), '#3a3e43');
  nameTag(t, T.sneak + .9, T.drop - .2, 'Iron Man', above(iron, 9.4), '#b3121b');
  nameTag(t, T.look + .2, T.look + 2.8, 'Snaky', F(CX[3], CZ, 10.5), '#3aa04a');
  nameTag(t, T.climb - .6, T.climb + 2, 'Air vent', F(DUCT.entry, DUCT.z1, DUCT.y1 + 2.5), '#2f9fe0');
  nameTag(t, T.robots + 1.2, T.robotsIn + .6, 'Robots', F(36, -9, 9), '#b3121b');
  nameTag(t, T.hammer + .2, T.bonks[0] - .4, 'Mayor hammer', ricky.arms[1].hand.getWorldPosition(V()).add(V(0, 3, 0)), '#d9a31a');
  nameTag(t, T.home + 2.2, 90.4, 'New Nether server', N(-34, 6, 13), '#a3261a');
  nameTag(t, T.bag + .3, T.bag + 3.4, 'Gohan', N(-12.6, 17.8, 8.4), '#6b3fa0');
  nameTag(t, T.bag + .6, T.bag + 3.4, 'Goku', N(-19.6, 18.2, 10), '#ff7a1a');
  if (t < T.end) { const v = VO.find(v => t >= v.t - .05 && t < v.t + voDur(v) + .45); if (v) pill(v.text, H - 70); }
  if (t >= T.title[0] && t < T.title[1]) {
    const u = seg(q(t), T.title[0], T.title[0] + .25), s = u < 1 ? .6 + .5 * Math.sin(u * PI * .75) : 1, a = 1 - seg(t, T.title[1] - .3, T.title[1]);
    g.save(); g.globalAlpha = a; g.translate(W / 2, 240); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(18,20,26,.55)'; g.beginPath(); g.roundRect(-760, -175, 1520, 330, 40); g.fill();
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
  burst(t, T.power + .4, 1350, 300, 'MAYOR POWER!', '#ffd23a', 1.4);
  for (let k = 0; k < 6; k++) if (t > T.inBed + .4 && t < T.sneak) zzzAt(t, bedPos(k).add(V(0, 3, -2)), k);
  burst(t, T.drop + .2, 1300, 300, 'CLANG!', '#cfd3d6', .9);
  burst(t, T.lift + .6, 1350, 320, 'HEY!', '#ff9a9a', 1.0);
  stamp(t, T.proof, T.proof + 1.8, 'MAYOR-PROOF!', '#6b3fa0', 1060, 280);
  burst(t, T.idea, 1300, 300, 'IDEA!', '#ffd23a', 1.2);
  burst(t, T.walk + .8, 1250, 320, 'WHOOSH!', '#c9f0ff', .8);
  burst(t, T.coil + .8, 650, 300, 'SQUEEZE!', '#7dff7a', 1.0);
  burst(t, T.crack, 1300, 300, 'CRACK!', '#ffd23a', 1.0);
  T.frees.forEach((f, k) => burst(t, f, 500 + k * 300, 280 + (k % 2) * 60, 'CRACK!', '#ffd23a', .7));
  burst(t, T.clang, 1250, 300, 'CLANG!', '#cfd3d6', .8); burst(t, T.clang + .5, 1500, 360, 'BANG!', '#ffae2a', .8);
  stamp(t, T.villains + .4, T.villains + 2.2, 'UH OH!', '#e4231b', 760, 280);
  T.bonks.forEach((b, k) => { burst(t, b, 1200 + k * 200, 300, 'BONK!', '#ffd23a', .8); });
  stamp(t, T.bonks[1] + .4, T.bonks[1] + 2.4, 'BANNED!', '#6b3fa0', 820, 280);
  burst(t, T.proofBonk, 1300, 300, 'CLANG!', '#cfd3d6', .9);
  stamp(t, T.proofBonk + .5, T.proofBonk + 1.4, 'MAYOR-PROOF!', '#b3121b', 1060, 280);
  burst(t, T.fight[0] + .45, 1350, 300, 'FIRE!', '#ffae2a', .7); burst(t, T.fight[1], 1100, 340, 'PUNCH!', '#ffd23a', .7); burst(t, T.fight[2], 1450, 300, 'KICK!', '#7dff7a', .7);
  burst(t, T.fight[3], 700, 320, 'BLOCK!', '#7ff0ff', .7); burst(t, T.fight[4], 1250, 330, 'CHOMP!', '#7dff7a', .7);
  stamp(t, T.rayUp, T.rayUp + 1.4, 'MULTI-RAY!', '#1d6fd6', 920, 280);
  burst(t, T.ray + .2, 1350, 300, 'ZAP!', '#7ff0ff', 1.0);
  stamp(t, T.meltEnd, T.meltEnd + 2.0, 'ALL MELTED!', '#e4731b', 960, 280);
  burst(t, T.yawn, 1300, 300, 'YAWN!', '#c9d3ff', 1.4);
  stamp(t, T.banned + 3.4, T.end, 'TO BE CONTINUED...', '#6b3fa0', 1260, 280);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 16!', 0, H / 2 + 166);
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
  A('magic', T.power); A('shimmer', T.power + .6); A('cheer', T.power + .6, { d: 1.6, v: .35 });
  for (let k = 0; k < 6; k++) A('pop', T.toBed + k * .15 + 1.0, { v: .3 });
  A('crickets', T.inBed, { d: 3.6, v: .35 }); A('creep', T.sneak, { d: 1.8, v: .5 }); A('sting', T.sneak + .4, { v: .5 });
  for (let k = 0; k < 6; k++) A('clang', CAGEFALL(k), { v: .5 });
  A('jet', T.lift + .4, { d: 3.2, v: .7 }); A('whoosh', T.flyOff);
  A('thud', T.fac + .2, { v: .5 }); A('dizzy', T.wake, { d: 1.2, v: .4 });
  A('magic', T.tryP, { v: .5 }); A('clang', T.proof); A('stamp', T.proof); A('sad', T.proof + .4, { v: .4 });
  A('ding', T.idea, { v: .6 }); A('whoosh', T.walk + .8, { v: .5 }); A('whoosh', T.walk + 1.4, { v: .5 }); A('shimmer', T.walk + 1.0, { v: .5 });
  A('strain', T.coil, { d: 2.4, v: .5 }); A('crack', T.crack, { d: .5 }); A('crash', T.crack, { v: .7 });
  T.frees.forEach(f => { A('crack', f, { d: .3, v: .6 }); A('crash', f + .05, { v: .4 }); A('cheer', f + .2, { d: .6, v: .25 }); });
  for (let k = 0; k < 6; k++) A('boing', T.climb + k * T.climbK, { v: .3 });
  A('creep', T.crawl, { d: 3, v: .4 }); A('clang', T.clang, { v: 1 }); A('boom', T.clang + .5, { v: .6 }); A('alarm', T.fall, { d: 3, v: .4 }); A('thud', T.fall + 1.0, { v: .6 });
  A('sting', T.villains, { v: .7 }); A('stamp', T.villains + .4); A('step', T.villains, { d: 2, v: .4 });
  A('shimmer', T.hammer, { v: .6 }); T.bonks.forEach(b => { A('bonk', b, { v: .9 }); A('magic', b + .1, { v: .5 }); }); A('stamp', T.bonks[1] + .4);
  A('step', T.robots, { d: 2.2, v: .5 }); A('clang', T.proofBonk); A('stamp', T.proofBonk + .5);
  A('boom', T.fight[0] + .45, { v: .5 }); A('thwack', T.fight[1]); A('thwack', T.fight[2]); A('clang', T.fight[3], { v: .5 }); A('chomp', T.fight[4]);
  A('power', T.rayUp - .1, { d: 1.2 }); A('stamp', T.rayUp); A('zap', T.ray, { d: T.rayEnd - T.ray }); A('beam', T.ray, { d: T.rayEnd - T.ray });
  A('bubble', T.melt, { d: 2.8 }); A('stamp', T.meltEnd); A('cheer', T.cheer, { d: 2.4 });
  A('magic', T.home); A('whoosh', T.home + .3); A('shimmer', 88.6, { v: .4 });
  for (let k = 0; k < 12; k++) A('thwack', T.bag + k * .4, { v: .3 });
  A('step', T.fortress, { d: 2, v: .3 }); A('sad', T.yawn, { v: .3 });
  A('sting', T.banned + .2, { v: .6 }); A('stamp', T.banned + 3.4);
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
