// The Big Meltdown — season 14 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeCrown } from './figs3.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeIsland, makeBlaster } from './figs7.js';
import { makeSnake, makeMoo } from './figs9.js';
import { makeGon, makeGoku, makeLava, makeNetherFort, makeNetherSky, makeFireball } from './figs10.js';
import { makeOPM, makeShield, makeBigBeam, makeConfettiAt } from './figs11.js';
import { makeVault, makeBridge, makeMegaRay, makeShield2, makeGlove, makeMeltHulk } from './figs14.js';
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

// ============ one giant server: home (the Nether island) + a bridge + the vault island ============
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const VX = 130;   // the vault island centre (x)
const nsky = makeNetherSky(300); nsky.position.copy(N(65, 0)); scene.add(nsky);
const nethW = new THREE.Group(); scene.add(nethW);
const nw = (m, p, ry = 0) => { m.position.copy(p); m.rotation.y = ry; nethW.add(m); sh(m); return m; };
nw(makeIsland(88, 68, '#5a1a14', '#3a0f0d', '#ff5a1a'), N(0, 0));
nw(makeIsland(80, 64, '#6b7075', '#3a3e43', '#62e0ff'), N(VX, 0));
const lights = [[N(-10, 30, 40), '#ff6a2a', 650, 160], [N(20, 24, -10), '#ffb070', 380, 120], [N(-6, 34, 20), '#ffe8d0', 260, 90],
  [N(VX - 6, 32, 34), '#ffe8d0', 420, 170], [N(VX + 26, 20, 6), '#ffb070', 200, 120], [N(VX - 30, 16, 10), '#cfe8ff', 300, 100], [N(66, 18, 16), '#ffd0a0', 260, 90]];
lights.forEach(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); });
const LAV = [makeLava(9, 11), makeLava(11, 8)]; nethW.add(LAV[0]); LAV[0].position.copy(N(-34, 14, .05)); nethW.add(LAV[1]); LAV[1].position.copy(N(-31, -26, .05));
const fort = makeNetherFort(); nw(fort.root, N(0, -24)); fort.root.rotation.y = PI; fort.doors.forEach((d, i) => d.rotation.y = (i ? -1 : 1) * 1.6);
const bridge = makeBridge(46, 7, 16); bridge.root.position.copy(N(44, 0)); scene.add(bridge.root);
const vault = makeVault(); vault.root.position.copy(N(VX, -14)); scene.add(vault.root);
const RACKY = 6.5, RACKZ = -14 - 14.2;   // weapons on the lower rack
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ricky = add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }));
const rCrown = makeCrown(); rCrown.position.y = 2 + PLATE; ricky.head.add(rCrown);
const steve = add(makeFig(CAST.steve)), goku = add(makeGoku()), gon = add(makeGon()), opm = add(makeOPM());
const snaky = add(makeSnake()), toast = add(makeDragon()), moo = add(makeMoo(.24));
const iron = add(makeIron());
const hulk = add(makeMeltHulk()); scene.add(hulk.puddle);
const F_ = { ricky, steve, gon, goku, opm };
const ORDER = ['ricky', 'steve', 'gon', 'goku', 'opm', 'snaky', 'toast', 'moo'];
// weapons: held copies and flying copies
const shield = makeShield(); shield.position.set(-.2, -.2, .6); steve.arms[0].hand.add(shield);
const held = {
  goku: (() => { const b = makeBlaster('#ff7a2a', '#1d4fa0'); b.position.set(0, -.3, .2); b.rotation.set(PI / 2, 0, 0); goku.arms[1].hand.add(b); return [b]; })(),
  gon: (() => { const b = makeBlaster('#2fbf4a', '#e4731b'); b.position.set(0, -.3, .2); b.rotation.set(PI / 2, 0, 0); gon.arms[1].hand.add(b); return [b]; })(),
  steve: (() => { const s = makeShield2(); s.position.set(-.2, -.2, .7); steve.arms[0].hand.add(s); return [s]; })(),
  opm: [0, 1].map(i => { const gl = makeGlove(); gl.position.set(0, -.4, 0); opm.arms[i].hand.add(gl); return gl; }),
  ricky: (() => { const r = makeMegaRay(); r.position.set(0, -.1, 0); ricky.arms[1].hand.add(r); return [r]; })(),
};
const mega = held.ricky[0];
const flyer = {
  goku: makeBlaster('#ff7a2a', '#1d4fa0'), gon: makeBlaster('#2fbf4a', '#e4731b'), steve: makeShield2(),
  opm: (() => { const g = new THREE.Group(); [-1, 1].forEach(s => { const gl = makeGlove(); gl.position.x = s * 1.2; g.add(gl); }); return g; })(),
  ricky: makeMegaRay(),
};
Object.values(flyer).forEach(f => scene.add(f));
const RACKX = { goku: -9, gon: -4.5, steve: 0, opm: 4.5, ricky: 10 };
const GET = { goku: T.gets[0], gon: T.gets[1], steve: T.gets[2], opm: T.gets[3], ricky: T.getRay };
// effects
const beam = makeBigBeam('#ffb52a', 1.3); scene.add(beam);
const fballs = [...Array(14)].map(() => { const f = makeFireball(.9); scene.add(f); return f; });
const streak = new THREE.Mesh(new THREE.SphereGeometry(1.2, 12, 10), glow('#ff4f2a', 3)); scene.add(streak);
const jet = makeBigBeam('#8ad8ff', .35); scene.add(jet);
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfettiAt(scene);

// ============ helpers ============
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const both = (p, t, k, h = .7) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const walk = (p, t, k, amp = .6, f = 12) => { const s = Math.sin(t * f + k); p.legs = [s * amp, -s * amp]; p.armL = [-s * amp * .7, .1]; p.armR = [s * amp * .7, .1]; return p; };
function path(pts, t, t0, t1) {
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  const u = clamp(seg(t, t0, t1), 0, 1); let s = ss(u) * tot;
  for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const a = pts[i], b = pts[i + 1], f = L[i] ? clamp(s / L[i], 0, 1) : 1; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[0] - a[0], b[1] - a[1]), u > 0 && u < 1]; } s -= L[i]; }
  const e = pts[pts.length - 1]; return [e[0], e[1], 0, false];
}
const arc = (A, B, u, h) => { const v = A.clone().lerp(B, u); v.y += Math.sin(u * PI) * h; return v; };

// —— where everyone stands ——
const HOME = { ricky: [0, 6], steve: [-5, 7], gon: [5, 7], goku: [-10, 8.5], opm: [10, 8.5], snaky: [-15.5, 10], toast: [15.5, 10], moo: [-20, 11] };
const EDGE = {}; ORDER.forEach((n, k) => EDGE[n] = [38 - Math.floor(k / 2) * 4.2, k % 2 ? 1.7 : -1.7]);
const VPOS = { ricky: [VX, -5], goku: [VX - 5, -5.5], gon: [VX + 5, -5.5], steve: [VX - 10, -3.5], opm: [VX + 10, -3.5], snaky: [VX - 15, -1.5], toast: [VX + 15, -2], moo: [VX - 19.5, 0] };
const BPOS = { steve: [VX, 7.5], ricky: [VX, -1], goku: [VX - 6.5, 1], gon: [VX + 6.5, 1], opm: [VX + 13, 2], snaky: [VX - 13, 3], toast: [VX + 18, -1], moo: [VX - 18.5, 0] };
const FPOS = { ...BPOS, ricky: [VX, 3], steve: [VX - 3.5, 7.5] };
const HB = [VX, 20], HB2 = [VX, 28];
const DOORF = { goku: [VX - 3, -10.6], gon: [VX + 3, -10.6] };
const TC = k => T.cross + k * .3;
const hulkZ = t => t < T.slide ? HB[1] : lerp(HB[1], HB2[1], eo(seg(t, T.slide, T.slideEnd)));
// a pose at (x, z) on the island
const NP = (x, z, ry = 0) => { const v = N(x, z); return { x: v.x, y: v.y, z: v.z, ry }; };

// where a team member is (x, z, heading, moving) before the battle setup
function spot(name, t) {
  const k = ORDER.indexOf(name);
  if (t < T.toEdge + k * .12) { const [x, z] = HOME[name]; return [x, z, t < T.look ? 0 : faceTo(x, z, 20, 40), false]; }
  if (t < TC(k)) { const [x, z, hd, mv] = path([HOME[name], EDGE[name]], t, T.toEdge + k * .12, T.toEdge + 2.6 + k * .12); return [x, z, mv ? hd : PI / 2, mv]; }
  if (t < T.turn) {
    const [x, z, hd, mv] = path([EDGE[name], [44, EDGE[name][1]], [90, EDGE[name][1]], VPOS[name]], t, TC(k), TC(k) + T.crossD);
    if (mv) return [x, z, hd, mv];
    return [x, z, faceTo(x, z, VX, -14), false];
  }
  const [x, z, hd, mv] = path([VPOS[name], BPOS[name]], t, T.turn + k * .08, T.turn + 1.4 + k * .08);
  if (mv) return [x, z, hd, true];
  return [x, z, faceTo(x, z, VX, hulkZ(t)), false];
}
const crossing = (name, t) => { const k = ORDER.indexOf(name); return inn(t, TC(k), TC(k) + T.crossD); };

function teamPose(name, t) {
  const k = ORDER.indexOf(name);
  let [x, z, hd, mv] = spot(name, t);
  const fast = crossing(name, t);
  // the battle line (after the punch the line moves up for the big finish)
  if (t >= T.line) { const [ax, az] = BPOS[name], [bx, bz] = FPOS[name], u = ss(seg(t, T.line, T.line + 1)); x = lerp(ax, bx, u); z = lerp(az, bz, u); mv = u > 0 && u < 1; hd = faceTo(x, z, VX, hulkZ(t)); }
  const v = N(x, z), p = { x: v.x, y: v.y, z: v.z, ry: hd, mode: mv ? 'walk' : 'stand' };
  if (mv) walk(p, t, k, fast ? .9 : .6, fast ? 16 : 12); else { p.armL = p.armR = [-.3, .25]; }
  if (fast && mv) p.lean = .15;
  if (t < T.look && !mv) p.look = Math.sin(t * 1.1 + k) * .3;
  // waving when named
  if (inn(t, T.names[k], T.names[k] + 1.0) && !mv) { p.armR = [-2.7 + Math.sin(t * 14) * .25, .2]; p.y += hop(t, T.names[k], .4, .8); }
  // the vault door gasp
  if (inn(t, T.wow, T.wow + 1.2) && !mv) { p.armL = p.armR = [-2.6, .5]; p.y += hop(t, T.wow, .45, .7); }
  // got a weapon: hold it up
  if (GET[name] && inn(t, GET[name] + .7, GET[name] + 2.0)) { p.armR = [-2.9, .1]; if (name === 'steve') { p.armL = [-1.6, .1]; p.armR = [-.3, .25]; } if (name === 'opm') p.armL = [-2.9, .1]; p.y += hop(t, GET[name] + .7, .4, .7); }
  // the battle: weapons ready
  const ready = t >= T.turn + 1.6 && t < T.cheer;
  if (ready && !mv) {
    if (name === 'goku' || name === 'gon') p.armR = [-1.5, .05];
    if (name === 'steve') p.armL = [-1.4, .1];
    if (name === 'opm') { p.armL = [-1.2, .25]; p.armR = [-1.5, .25]; }
    if (name === 'ricky') p.armR = [-1.3, .05];
  }
  return p;
}
// extra action on top of teamPose
function act(name, t) {
  const p = teamPose(name, t);
  if (name === 'ricky') {
    if (inn(t, T.look, T.look + 3.6)) { p.nod = -.45; p.look = .35; }
    if (inn(t, T.idea, T.idea + 1.4)) { p.armL = [-2.9, .1]; p.y += hop(t, T.idea, .4, .7); }
    if (inn(t, T.rayUp, T.rayUp + 1.6)) { p.armR = [-2.1, .05]; }
    if (inn(t, T.beam - .4, T.beamEnd)) { p.armR = [-1.57, .02]; p.armL = [-1.4, -.25]; p.lean = -.08; p.x += (hash(Math.floor(t * 24)) - .5) * .15; }
  }
  if (name === 'goku' || name === 'gon') {
    // pushing the vault door
    const [dx, dz] = DOORF[name], [x0, z0] = VPOS[name];
    if (inn(t, T.push - .9, T.opened + 1.0)) {
      const u = ss(seg(t, T.push - .9, T.push - .2)) * (1 - ss(seg(t, T.opened, T.opened + 1.0)));
      const v = N(lerp(x0, dx, u), lerp(z0, dz, u)); p.x = v.x; p.z = v.z; p.ry = PI;
      if (inn(t, T.push - .2, T.opened)) { p.armL = p.armR = [-1.6, .15]; p.lean = .3; p.z -= seg(t, T.open, T.opened) * 2.0; p.legs = [Math.sin(t * 10) * .3, -Math.sin(t * 10) * .3]; }
      else if (u > 0 && u < 1) walk(p, t, 1);
    }
    const shots = name === 'goku' ? [T.shots[0], T.shots[2]] : [T.shots[1], T.shots[3]];
    shots.forEach(s => { if (inn(t, s - .1, s + .35)) { p.armR = [-1.75, .05]; p.lean = -.08; } });
    if (inn(t, T.fire, T.fireEnd)) { p.armR = [-1.6 - (Math.floor(t * 4 + (name === 'gon')) % 2) * .2, .05]; }
  }
  if (name === 'steve' && t >= T.turn + 1.6) {
    // block the giant fist
    if (inn(t, T.swing - .4, T.swingEnd + .5)) { p.armL = [-1.5, .05]; p.lean = .15; p.legs = [.35, -.35]; }
    if (inn(t, T.block, T.block + .6)) { const u = seg(t, T.block, T.block + .6); p.z += Math.sin(u * PI) * 1.4; p.lean = -.1; }
  }
  if (name === 'opm' && inn(t, T.dash, T.dash + 3.6)) {
    const A = BPOS.opm, B = [VX + 2.5, HB[1] - 7];
    let x = A[0], z = A[1];
    if (t < T.punch) { const u = ss(seg(t, T.dash, T.punch)); x = lerp(A[0], B[0], u); z = lerp(A[1], B[1], u); }
    else if (t < T.punch + 1.6) { x = B[0]; z = B[1] + (t > T.punch ? 1.2 * eo(seg(t, T.punch, T.punch + .5)) : 0); }
    else { const u = ss(seg(t, T.punch + 1.6, T.punch + 2.8)); x = lerp(B[0], A[0], u); z = lerp(B[1] + 1.2, A[1], u); }
    const v = N(x, z); p.x = v.x; p.z = v.z; p.ry = t < T.punch + 1.6 ? faceTo(x, z, VX, hulkZ(t)) : faceTo(x, z, A[0], A[1]);
    if (t < T.punch) { walk(p, t, 2, 1.0, 18); p.lean = .3; }
    else if (t < T.punch + .9) { p.armR = [-1.6, .05]; p.armL = [-.6, .3]; p.lean = .25; p.legs = [.5, -.4]; }
    else if (t >= T.punch + 1.6 && t < T.punch + 2.8) walk(p, t, 2);
  }
  if (t >= T.cheer && name !== 'snaky') { both(p, t, k0(name), .8); p.ry = faceTo(0, 0, 0, 1); }
  return p;
}
const k0 = n => ORDER.indexOf(n);

function snakyPose(t) {
  const tongue = Math.floor(t * 4) % 5 === 0;
  const fp = teamPose('snaky', t);
  const p = { x: fp.x, y: fp.y, z: fp.z, ry: fp.ry, rise: .6, wiggle: .6, phase: t * 1.6, tongue, coil: .3 };
  if (fp.mode === 'walk') { p.coil = 0; p.wiggle = 1.3; p.phase = t * 10; p.rise = .4; }
  if (inn(t, T.names[5], T.names[5] + 1.0)) { p.rise = 1.2; p.tongue = true; }
  if (inn(t, T.wow, T.wow + 1.2)) { p.rise = 1.3; }
  if (t >= T.turn + 1.6 && t < T.cheer) { p.rise = .9; p.coil = .15; }
  if (t >= T.cheer) {
    // slither to the warm puddle and curl up for a nap
    const A = BPOS.snaky, B = [VX - 1, HB2[1] - 1];
    if (t < T.nap) { p.rise = 1.0 + Math.abs(Math.sin(t * 6)) * .4; p.wiggle = 1.3; p.phase = t * 7; p.tongue = true; }
    else {
      const [x, z, hd, mv] = path([A, [VX - 6, 14], B], t, T.nap, T.napped), v = N(x, z);
      p.x = v.x; p.z = v.z; p.ry = mv ? hd : -.6; p.coil = mv ? 0 : ss(seg(t, T.napped, T.napped + .8)); p.wiggle = mv ? 1.3 : .1; p.phase = t * (mv ? 10 : .5); p.rise = mv ? .3 : 0;
      if (!mv) { p.y += .35; p.blink = t > T.napped + .8; p.tongue = false; }
    }
  }
  return p;
}
function toastPose(t) {
  const fp = teamPose('toast', t), p = { x: fp.x, y: fp.y, z: fp.z, ry: fp.ry, flap: .15 };
  if (fp.mode === 'walk') { p.flap = .5 + .5 * Math.sin(t * 14); p.y += Math.abs(Math.sin(t * 8)) * .8; p.legs = [Math.sin(t * 12) * .4, -Math.sin(t * 12) * .4]; }
  if (inn(t, T.names[6], T.names[6] + 1.0)) { p.armL = [-2.7, .4]; p.flap = .5 + .5 * Math.sin(t * 12); p.y += hop(t, T.names[6], .4, .8); }
  if (inn(t, T.fire, T.fireEnd)) { p.lean = .25; p.nod = .2; p.flap = .5 + .5 * Math.sin(t * 14); }
  if (t >= T.cheer) { p.armL = [-2.7 + Math.sin(t * 9) * .3, .4]; p.armR = [-1.9, .15]; p.y += Math.abs(Math.sin(t * 6.5)) * .9; p.flap = .5 + .5 * Math.sin(t * 12); p.ry = 0; }
  return p;
}
function mooPose(t) {
  const fp = teamPose('moo', t), p = { x: fp.x, y: fp.y, z: fp.z, ry: fp.ry };
  if (fp.mode === 'walk') { p.y += Math.abs(Math.sin(t * 9)) * .6; p.roll = Math.sin(t * 9) * .1; }
  if (inn(t, T.names[7], T.names[7] + 1.0)) { p.y += hop(t, T.names[7], .4, 1.2); p.nod = -.2; }
  if (t >= T.cheer) { p.y += Math.abs(Math.sin(t * 6.5 + 2)) * 1.0; p.roll = Math.sin(t * 6) * .12; p.ry = 0; }
  return p;
}
function hulkPose(t) {
  if (t < T.hulkIn) return { ...HIDE, t };
  const v = N(VX, hulkZ(t)), p = { x: v.x, y: v.y, z: v.z, ry: PI, t };
  if (t < T.hulkLand) { const u = seg(t, T.hulkIn, T.hulkLand); p.y += (1 - u * u) * 50; p.armL = p.armR = -.6; }
  p.bob = inn(t, T.hulkLand, T.hulkLand + .4) ? -.9 * Math.sin(seg(t, T.hulkLand, T.hulkLand + .4) * PI) : 0;
  p.armL = p.armL ?? -.2; p.armR = p.armR ?? -.2;
  if (inn(t, T.hulkLand + .8, T.hulkLand + 2.2)) { p.armL = p.armR = -.9; p.lean = .1; }
  if (inn(t, T.swing - .8, T.swingEnd + .3)) {
    const u = t < T.swing ? -ss(seg(t, T.swing - .8, T.swing)) : t < T.block ? lerp(-1, 1, ss(seg(t, T.swing, T.block))) : 1 - ss(seg(t, T.block + .3, T.swingEnd + .3));
    p.armR = u < 0 ? -.2 + u * 1.2 : -.2 - u * 1.25; p.lean = u > 0 ? .5 * u : -.12 * -u;
    if (inn(t, T.block, T.block + .5)) p.roll = Math.sin(t * 40) * .03;
  }
  T.shots.forEach(s => { const h = s + T.hit; if (inn(t, h, h + .5)) { p.lean = -.12 * (1 - seg(t, h, h + .5)); p.roll = Math.sin(t * 35) * .03; } });
  if (inn(t, T.slide, T.slideEnd + .6)) { p.lean = -.25 * (1 - seg(t, T.slideEnd, T.slideEnd + .6)); p.walk = 0; }
  if (inn(t, T.roar, T.roar + 1.6)) { p.armL = p.armR = -2.7; p.lean = -.1; p.bob = hop(t, T.roar, .4, .6); }
  if (t >= T.fire) { p.roll = Math.sin(t * 25) * .035; p.lean = .1; p.armL = p.armR = -.5; }
  p.heat = clamp((t - T.fire) / (T.heat[0] - T.fire), 0, 1) * .12 + ss(seg(t, T.heat[0], T.heat[1])) * .88;
  if (t < T.fire) p.heat = 0;
  p.melt2 = ss(seg(t, T.melt, T.meltEnd));
  p.cool = .55 * ss(seg(t, T.melted + 2, T.melted + 9));
  p.eyeOn = t < T.melt;
  return p;
}
function ironPose(t) {
  if (t < T.pop || t >= T.gone) return HIDE;
  const base = N(VX, HB2[1]);
  if (t < T.fly) { const u = seg(t, T.pop, T.pop + .5); const p = { x: base.x, y: base.y + Math.sin(Math.min(u, 1) * PI * .5) * 2.2, z: base.z, ry: PI, armL: [-.8, .7], armR: [-.8, .7], legs: [.3, -.3] }; p.look = Math.sin(t * 12) * .5; return p; }
  const u = seg(t, T.fly, T.gone), v = base.clone().add(V(40 * u * u, 2.2 + 70 * u * u + 3 * u, 70 * u * u));
  return { x: v.x, y: v.y, z: v.z, ry: faceTo(0, 0, 40, 70), lean: .5, armL: [-.2, .3], armR: [-.2, .3], legs: [.2, .2], scale: 1 };
}

// ============ state ============
const chest = (y = 9.5) => N(VX, hulkZ(curT), y);
let curT = 0;
function state(t0) {
  const t = q(t0), st = shotAt(t0); curT = t;
  setDusk(set, scene, .85);
  LAV.forEach((l, i) => { l.userData.tex.offset.set(t0 * .02 * (i ? -1 : 1), t0 * .015); });
  Object.entries(F_).forEach(([k, f], i) => { const p = act(k, t); f.pose({ ...p, blink: p.blink ?? blink(t, i + 3) }); });
  const sp = snakyPose(t); snaky.pose({ ...sp, blink: sp.blink ?? blink(t, 1) });
  toast.pose({ ...toastPose(t), blink: blink(t, 0) }); moo.pose(mooPose(t));
  hulk.pose(hulkPose(t)); iron.pose({ ...ironPose(t), blink: blink(t, 9) });
  // the bridge pops in tile by tile
  bridge.tiles.forEach((b, k) => { const u = seg(t, T.bridge + k * (T.bridgeEnd - T.bridge - .3) / 16, T.bridge + k * (T.bridgeEnd - T.bridge - .3) / 16 + .3); b.visible = u > 0; b.scale.setScalar(u < 1 ? Math.max(.01, eo(u) * 1.15 - .15 * u) : 1); });
  // the vault door
  vault.door.rotation.y = 1.75 * eo(seg(t, T.open, T.opened));
  vault.wheel.rotation.z = -3 * ss(seg(t, T.push - .2, T.open + .4));
  vault.lamp.intensity = 600 * ss(seg(t0, T.open, T.opened));
  // weapons fly from the rack to their owners
  ricky.root.updateMatrixWorld(true); [steve, goku, gon, opm].forEach(f => f.root.updateMatrixWorld(true));
  Object.entries(GET).forEach(([n, tg]) => {
    const f = flyer[n], hs = held[n], u = seg(t, tg, tg + .7);
    hs.forEach(h => h.visible = t >= tg + .7);
    if (n === 'steve') shield.visible = t < tg + .7;
    f.visible = t < tg + .7 && t >= T.open - 2 && t < T.turn;
    if (!f.visible) return;
    const A = N(VX + RACKX[n], RACKZ + 1, RACKY + 1.2), B = F_[n].arms[n === 'steve' ? 0 : 1].hand.getWorldPosition(V());
    if (u <= 0) { f.position.copy(A); f.rotation.set(0, 0, n === 'ricky' ? PI / 2 : 0); if (n === 'goku' || n === 'gon') f.rotation.set(0, PI / 2, 0); f.scale.setScalar(1); }
    else { f.position.copy(arc(A, B, ss(u), 6)); f.rotation.y = u * PI * 4; f.scale.setScalar(1 + Math.sin(u * PI) * .3); }
  });
  mega.scale.setScalar(t < T.rayUp ? 1 : 1 + .08 * hop(t, T.rayUp, .4, 1));
  // the red streak in the sky (Iron Man is still out there)
  const su = seg(t0, T.streak, T.streak + 1.8); streak.visible = su > 0 && su < 1; streak.position.copy(N(lerp(-90, 120, su), -120, 60 + 20 * Math.sin(su * PI)));
  // fireballs: the four battle shots, then a storm of fire for the finish
  const C = chest(10);
  let fi = 0;
  const shoot = (from, u, sz = 1.4, h = 3) => { const f = fballs[fi++]; if (!f) return; f.visible = u > 0 && u < 1; if (!f.visible) return; f.position.copy(arc(from, C, u, h)); f.rotation.set(t0 * 5, t0 * 4, 0); f.scale.setScalar(sz + .2 * Math.sin(t0 * 30 + fi)); };
  const tipOf = n => held[n][0].userData.tip.getWorldPosition(V());
  T.shots.forEach((s, j) => shoot(tipOf(j % 2 ? 'gon' : 'goku'), seg(t0, s, s + T.hit)));
  for (let j = 0; j < 8; j++) { const s = T.fire + j * .36, who = j % 3; const from = who === 0 ? tipOf('goku') : who === 1 ? tipOf('gon') : toast.root.position.clone().add(V(0, 5.5, 2).applyAxisAngle(V(0, 1, 0), toast.root.rotation.y)); shoot(from, seg(t0, s, s + .7), 1.6, 2); }
  for (; fi < fballs.length; fi++) fballs[fi].visible = false;
  // the mega melt beam
  const bOn = ss(seg(t0, T.beam, T.beam + .3)) * (1 - ss(seg(t0, T.beamEnd - .4, T.beamEnd)));
  beam.update(mega.tip.getWorldPosition(V()), C.clone().add(V(0, -1.5 * ss(seg(t0, T.melt, T.meltEnd)) * 5, 0)), bOn, t0);
  // a warm light for fire, the beam and the glowing armor
  const heat = hulkPose(t).heat ?? 0, pud = hulk.puddle.visible ? (1 - .6 * seg(t0, T.melted + 2, T.melted + 9)) : 0;
  fxLight.intensity = 500 * bOn + 200 * heat * (1 - seg(t0, T.meltEnd, T.meltEnd + 1)) + 110 * pud + (inn(t0, T.fire, T.fireEnd) ? 260 : 0);
  fxLight.position.copy(N(VX, hulkZ(t) - 6, 8));
  // Iron Man's jet flames
  const ip = ironPose(t);
  if (ip.vis !== false && t >= T.fly) { const feet = V(ip.x, ip.y, ip.z); jet.update(feet, feet.clone().add(V(-6, -9, -10)), .8, t0); } else jet.update(V(), V(1, 0, 0), 0);
  confetti.update(t0, T.cheer, inn(t0, T.cheer, T.end + 1), N(VX, 8));
  puffs.update(t);
  return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.opened, N(VX, -12, 2), 16, '#e8e8e8', 1.4);
  T.stomps.forEach(s => pf(s, N(VX + 30, 40, 1), 8, '#cfd3d6', 1));
  pf(T.hulkLand, N(VX, HB[1], 1), 34, '#e8e8e8', 3);
  pf(T.block, N(VX, 9, 5), 14, '#bfe8ff', 1.3);
  T.shots.forEach(s => pf(s + T.hit, N(VX, HB[1] - 2, 10), 18, '#ffae2a', 1.8));
  pf(T.punch, N(VX + 1, HB[1] - 3, 9), 20, '#ffd23a', 2);
  for (let k = 0; k < 6; k++) pf(T.slide + k * .2, N(VX + (k % 2 ? 3 : -3), HB[1] + k * 1.4, .6), 6, '#cfd3d6', 1);
  for (let j = 0; j < 8; j++) pf(T.fire + j * .36 + .7, N(VX, HB[1] + 6, 10), 12, '#ffae2a', 1.4);
  for (let k = 0; k < 8; k++) pf(T.melt + k * .4, N(VX + (hash(k) - .5) * 8, HB2[1] + (hash(k + 5) - .5) * 6, 1), 8, '#bcb4ae', 1.3);
  pf(T.pop, N(VX, HB2[1], 1), 16, '#ffae2a', 1.4);
}

// ============ camera ============
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 46, focus = null, aper = 100, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  const sk = (list, d = .35, a = .25) => list.some(h => inn(t, h, h + d)) ? a : 0;
  switch (name) {
    case 'open': { const w = eio(seg(t, .5, 8.0)); pos = Nc(10, 30, 64).lerp(Nc(4, 16, 42), w); look = Nc(0, 0, -6).lerp(Nc(-2, 3, 7), w); fov = 44; focus = Nc(-2, 3, 8); aper = 50; span = 70; break; }
    case 'recap': pos = L(Nc(40, 62, 150), Nc(70, 58, 146)); look = Nc(65, -4, 0); fov = 44; focus = Nc(65, 0, 0); aper = 20; span = 120; break;
    case 'lineup': pos = L(Nc(1, 9, 42), Nc(-3, 8.5, 39)); look = Nc(-2, 4, 8); focus = Nc(-2, 4, 8); aper = 50; span = 45; break;
    case 'ricky': fov = 30; pos = L(Nc(1.5, 5, 23), Nc(1.2, 5, 22)); look = Nc(0, 7, 6); focus = Nc(0, 5, 6); aper = 120; span = 40; break;
    case 'bridge': pos = L(Nc(18, 24, 44), Nc(22, 23, 42)); look = Nc(58, 0, 0); focus = Nc(50, 0, 0); aper = 30; span = 70; break;
    case 'cross': { const mx = clamp(ricky.root.position.x - SP.x, 30, VX); pos = Nc(mx - 4, 13, 32); look = Nc(mx + 8, 2, 0); focus = Nc(mx + 2, 3, 0); aper = 40; span = 50; break; }
    case 'door': pos = L(Nc(VX + 3, 10, 24), Nc(VX + 2, 9.5, 21)); look = Nc(VX, 6, -10); focus = Nc(VX, 5, -8); aper = 50; span = 50; break;
    case 'push': pos = L(Nc(VX + 14, 10, 11), Nc(VX + 13, 10, 10)); look = Nc(VX, 6.5, -13); focus = Nc(VX, 6, -12); aper = 60; span = 40; break;
    case 'rack': pos = L(Nc(VX + 3, 16, 17), Nc(VX + 2.5, 15, 15)); look = Nc(VX, 5, -16); focus = Nc(VX, 5, -8); aper = 40; span = 50; break;
    case 'mega': pos = L(Nc(VX + 1.8, 6.5, -16.5), Nc(VX + 1.5, 6.5, -16)); look = Nc(VX - 1.5, 6, -5); focus = Nc(VX, 5, -5); aper = 120; span = 40; break;
    case 'shake': pos = L(Nc(VX - 4, 13, -12), Nc(VX - 4.5, 13, -12.5)); look = hulk.root.visible ? hulk.root.position.clone().add(V(0, 7, 0)) : Nc(VX, 22, 20); focus = Nc(VX, 6, 4); aper = 40; span = 55; shake = sk(T.stomps, .4, .3) + sk([T.hulkLand], .6, .6); break;
    case 'hulk': pos = L(Nc(VX + 13, 4, 5), Nc(VX + 12, 4, 4)); look = Nc(VX, 9.5, 20); focus = Nc(VX, 9, 20); aper = 60; span = 55; break;
    case 'block': pos = L(Nc(VX - 28, 9, 5), Nc(VX - 27, 9, 6)); look = Nc(VX, 7, 13); focus = Nc(VX, 6, 10); aper = 50; span = 50; shake = sk([T.block], .4, .4); break;
    case 'blasters': pos = L(Nc(VX - 15, 8, -8), Nc(VX - 15.5, 8, -9)); look = Nc(VX, 8, 18); focus = Nc(VX - 5, 5, 2); aper = 40; span = 55; shake = sk(T.shots.map(s => s + T.hit), .25, .15); break;
    case 'punch': pos = L(Nc(VX + 32, 9, 15), Nc(VX + 31, 9, 16)); look = Nc(VX + 3, 7, 18); focus = Nc(VX + 2, 7, 18); aper = 40; span = 55; shake = sk([T.punch], .5, .5); break;
    case 'still': pos = L(Nc(VX + 6, 4, 9), Nc(VX + 5.5, 3.8, 10)); look = Nc(VX, 11, 28); focus = Nc(VX, 10, 28); aper = 50; span = 50; shake = sk([T.roar], .6, .3); break;
    case 'idea': pos = L(Nc(VX + 5, 6, 14), Nc(VX + 4.5, 6, 13)); look = Nc(VX, 5, 2); focus = Nc(VX, 5, 3); aper = 80; span = 45; break;
    case 'fireAll': pos = L(Nc(VX + 36, 14, 6), Nc(VX + 35, 14, 7)); look = Nc(VX, 6, 15); focus = Nc(VX, 6, 15); aper = 30; span = 60; break;
    case 'beam': pos = L(Nc(VX - 3.5, 8.5, -7), Nc(VX - 3.2, 8.4, -6.4)); look = Nc(VX, 9, 28); focus = Nc(VX, 9, 26); aper = 30; span = 55; shake = .12; break;
    case 'glow': pos = L(Nc(VX + 11, 9, 13), Nc(VX + 10, 9, 14)); look = Nc(VX, 9, 28); focus = Nc(VX, 9, 28); aper = 60; span = 45; shake = .1; break;
    case 'melt': pos = L(Nc(VX + 17, 13, 9), Nc(VX + 16, 12, 10)); look = Nc(VX, 3, 28); focus = Nc(VX, 3, 28); aper = 50; span = 50; break;
    case 'popout': { const ip = iron.root.visible ? iron.root.position.clone() : N(VX, HB2[1], 2); pos = Nc(VX + 14, 6, 10); look = N(VX, HB2[1], 3).lerp(ip, clamp(seg(t, T.fly, T.fly + 1.4), 0, .8)); focus = look; aper = 50; span = 60; break; }
    case 'cheer': pos = L(Nc(VX + 24, 11, 22), Nc(VX + 23, 10.5, 21)); look = Nc(VX - 2, 3, 13); focus = Nc(VX - 2, 3, 12); aper = 40; span = 55; break;
    case 'final': case 'endcard': pos = L(Nc(50, 60, 150), Nc(70, 66, 156)); look = Nc(65, -4, 0); fov = 44; focus = Nc(65, 0, 0); aper = 20; span = 120; break;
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
const headOf = n => n === 'snaky' ? snaky.head.getWorldPosition(V()) : F_[n].head.getWorldPosition(V());
function zzzAt(t, wp, k) {
  const [x, y, z] = proj(wp); if (z > 1 || x < 0 || x > W) return;
  g.save(); g.font = '700 40px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let j = 0; j < 3; j++) { const ph = ((t * .5 + j / 3 + k * .13) % 1); g.globalAlpha = Math.sin(ph * PI); g.lineWidth = 6; g.strokeStyle = '#1b1b22'; g.strokeText('z', x + ph * 40, y - ph * 80); g.fillStyle = '#fff'; g.fillText('z', x + ph * 40, y - ph * 80); }
  g.restore();
}
// two servers slide together into one giant server
function mergeCard(t) {
  const t0 = T.merge, t1 = T.merge + 6.4; if (!inn(t, t0, t1)) return;
  const a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .4, t1)), j = eio(seg(q(t), t0 + .8, T.merged));
  g.save(); g.globalAlpha = a; g.translate(W / 2, 330);
  const tile = (x, col, label, w = 380) => { g.fillStyle = col; g.beginPath(); g.roundRect(x - w / 2, -110, w, 220, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = '#fff'; g.stroke();
    g.fillStyle = '#fff'; g.font = '700 54px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, x, 0); };
  if (t < T.merged) {
    const gap = lerp(260, 190, j);
    tile(-gap, '#2f8a4a', 'OUR SERVER'); tile(gap, '#a3261a', 'NETHER');
    g.fillStyle = '#ffd23a'; g.font = '700 110px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 12; g.strokeStyle = '#1b1b22'; g.strokeText('+', 0, 4); g.fillText('+', 0, 4);
  } else {
    const s = 1 + .25 * hop(t, T.merged, .35, 1), w = 900 * s;
    g.fillStyle = '#5a3aa0'; g.beginPath(); g.roundRect(-w / 2, -125 * s, w, 250 * s, 34); g.fill(); g.lineWidth = 10; g.strokeStyle = '#ffd23a'; g.stroke();
    g.fillStyle = '#fff'; g.font = `700 ${Math.round(70 * s)}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ONE GIANT SERVER!', 0, 4);
  }
  g.restore();
}
// the Hulkbuster's health bar, top right
function hpBar(t) {
  const t0 = T.hulkLand + .6, t1 = T.meltEnd + .8; if (!inn(t, t0, t1)) return;
  const v = 1 - .02 * ss(seg(t, T.block, T.block + .3)) - T.shots.reduce((s, h) => s + .07 * ss(seg(t, h + T.hit, h + T.hit + .3)), 0) - .12 * ss(seg(t, T.punch, T.punch + .4))
    - .2 * ss(seg(t, T.fire, T.fireEnd)) - .38 * ss(seg(t, T.beam + .4, T.melt + 1)) - .02 * ss(seg(t, T.melt + 1, T.meltEnd));
  const a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .4, t1));
  const hitNow = [T.block, ...T.shots.map(s => s + T.hit), T.punch].some(h => inn(t, h, h + .3)) || inn(t, T.beam, T.meltEnd);
  const x = W - 640, y = 60, w = 580, sx = hitNow ? (hash(Math.floor(t * 24)) - .5) * 10 : 0;
  g.save(); g.globalAlpha = a; g.translate(sx, 0);
  g.fillStyle = 'rgba(18,20,26,.72)'; g.beginPath(); g.roundRect(x, y, w, 130, 26); g.fill();
  g.fillStyle = '#fff'; g.font = '700 40px Fredoka'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('HULKBUSTER', x + 30, y + 38);
  g.fillStyle = 'rgba(255,255,255,.15)'; g.beginPath(); g.roundRect(x + 30, y + 72, w - 60, 36, 18); g.fill();
  if (v > .005) { g.fillStyle = '#e4231b'; g.beginPath(); g.roundRect(x + 30, y + 72, (w - 60) * v, 36, 18); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x + 44, y + 78, (w - 88) * v, 8); }
  if (inn(t, T.block, T.block + 1.4)) { g.fillStyle = '#7ff0ff'; g.font = '700 30px Fredoka'; g.textAlign = 'right'; g.fillText('BLOCKED', x + w - 30, y + 38); }
  if (inn(t, T.stand, T.line)) { g.fillStyle = '#ffd23a'; g.font = '700 30px Fredoka'; g.textAlign = 'right'; g.fillText('ARMOR TOO THICK', x + w - 30, y + 38); }
  g.restore();
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 14', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const LABEL = { ricky: 'Ricky', steve: 'Steve', gon: 'Gon', goku: 'Goku', opm: 'One Punch Man', snaky: 'Snaky', toast: 'Mr. Toast', moo: 'Mr. Moo Moo' };
const LCOL = { ricky: '#e4a31b', steve: '#1d8ac9', gon: '#2f9e44', goku: '#ff7a1a', opm: '#c9a21a', snaky: '#3aa04a', toast: '#6b7076', moo: '#d0457a' };
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  flash(T.merged, .6, '200,160,255', .6); flash(T.opened, .6, '255,220,140', .5); flash(T.hulkLand, .5); flash(T.block, .3, '180,240,255', .5); flash(T.punch, .4);
  flash(T.beam, .5, '255,200,100', .6); flash(T.melted - .2, .7, '255,170,80', .6);
  mergeCard(t); hpBar(t);
  // name tags during the roll call
  ORDER.forEach((n, k) => {
    const o = n === 'snaky' ? snaky.root : n === 'toast' ? toast.root : n === 'moo' ? moo.root : F_[n].root;
    const dy = n === 'moo' ? 4.4 : n === 'toast' ? 8.6 : n === 'snaky' ? 6.0 : 9.6;
    nameTag(t, T.names[k], T.names[k] + 2.0 + (7 - k) * .15, LABEL[n], o.position.clone().add(V(0, dy, 0)), LCOL[n]);
  });
  nameTag(t, T.opened + .4, T.gets[0] - .2, 'Weapon vault', N(VX, -14, 18.5), '#1d4fa0');
  nameTag(t, T.hulkLand + .8, T.swing - .6, 'Hulkbuster', N(VX, HB[1], 18.5), '#c91a09');
  if (t >= T.napped + .8 && t < T.end) zzzAt(t, snaky.head.getWorldPosition(V()).add(V(0, 2, 0)), 0);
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
  burst(t, T.streak + .6, 1350, 300, '?!', '#ff9a9a', 1.2);
  burst(t, T.bridge + 1.2, 1300, 330, 'NEW BRIDGE!', '#7ff0ff', 1.6);
  burst(t, T.wow, 1300, 300, 'WOW!', '#ffd23a', 1.2);
  burst(t, T.gets[0] + .7, 1400, 320, 'BLASTER!', '#ffae2a', .9);
  burst(t, T.gets[1] + .7, 650, 300, 'BLASTER!', '#7dff7a', .9);
  burst(t, T.gets[2] + .7, 1350, 320, 'SHIELD!', '#7ff0ff', 1.0);
  burst(t, T.gets[3] + .7, 1300, 300, 'GLOVES!', '#ff8a8a', 1.0);
  stamp(t, T.rayUp, T.rayUp + 2.2, 'MEGA MELT RAY!', '#e4731b', 1180, 300);
  T.stomps.forEach((s, k) => burst(t, s, 1100 + k * 220, 300 + (k % 2) * 60, 'BOOM!', '#ffae2a', .8));
  burst(t, T.block, 1350, 320, 'CLANG!', '#7ff0ff', 1.0);
  T.shots.forEach((s, k) => burst(t, s + T.hit, 1150 + (k % 2) * 300, 300 + (k % 2) * 40, k % 2 ? 'BAM!' : 'FWOOSH!', '#ffae2a', .7));
  burst(t, T.punch, 1300, 330, 'POW!', '#ffd23a', 1.1);
  bigWord(t, T.roar, 1.4, 'ROAR!', '#e4231b');
  stamp(t, T.idea, T.idea + 2.4, 'ALL TOGETHER!', '#2fbf4a', 1100, 300);
  stamp(t, T.beam, T.beam + 1.8, 'MEGA MELT!', '#e4731b', 960, 300);
  stamp(t, T.melted - .2, T.melted + 1.8, 'COMPLETELY MELTED!', '#ff7a1a', 1320, 300);
  burst(t, T.pop + .1, 1300, 330, 'POP!', '#ffd23a', .9);
  burst(t, T.fly + .4, 1350, 300, 'BYE!', '#c9d3ff', 1.2);
  stamp(t, T.cheer, T.end - .2, 'SERVER SAVED!', '#2fbf4a', 1040, 300);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 15!', 0, H / 2 + 166);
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
  A('whoosh', T.merge + .8); A('clack', T.merged - .2); A('magic', T.merged); A('cheer', T.merged + .1, { d: 1.4, v: .4 });
  T.names.forEach((n, k) => A('pop', n, { v: .45 }));
  A('sting', T.streak + .4, { v: .5 }); A('whoosh', T.streak + .6, { v: .5 });
  for (let k = 0; k < 8; k++) A('step', T.toEdge + .2 + k * .3, { v: .3 });
  for (let k = 0; k < 16; k++) A('clack', T.bridge + k * (T.bridgeEnd - T.bridge - .3) / 16, { v: .35 }); A('shimmer', T.bridgeEnd - .2);
  A('step', T.cross, { d: T.crossD + 2, v: .35 });
  A('clunk', T.push - .2, { v: .6 }); A('creak', T.push, { d: 2.4 }); A('thud', T.opened, { v: .6 }); A('magic', T.opened + .1); A('cheer', T.wow, { d: 1.2, v: .5 });
  Object.values(GET).forEach(g0 => { A('whoosh', g0, { v: .5 }); A('ding', g0 + .7, { v: .6 }); });
  A('power', T.rayUp - .2, { d: 1.4 }); A('stamp', T.rayUp);
  T.stomps.forEach(s => A('boom', s, { v: .6 })); A('whoosh', T.hulkIn + .4); A('boom', T.hulkLand, { v: 1 }); A('crash', T.hulkLand + .1); A('sting', T.hulkLand + .5, { v: .6 });
  A('whoosh', T.swing); A('clang', T.block, { v: 1 }); A('thud', T.block + .05, { v: .5 });
  T.shots.forEach(s => { A('whoosh', s, { v: .6 }); A('boom', s + T.hit, { v: .55 }); });
  A('whoosh', T.dash, { v: .6 }); A('thwack', T.punch); A('boom', T.punch + .05, { v: .6 }); A('creak', T.slide, { d: 1.2, v: .6 });
  A('stamp', T.stand + 1.6, { v: .5 }); A('boom', T.roar, { v: .5 }); A('sad', T.roar + .8, { v: .4 });
  A('ding', T.idea, { v: .6 }); A('stamp', T.idea + .1);
  for (let j = 0; j < 8; j++) { A('whoosh', T.fire + j * .36, { v: .4 }); A('boom', T.fire + j * .36 + .7, { v: .35 }); }
  A('zap', T.beam, { d: T.beamEnd - T.beam }); A('beam', T.beam, { d: T.beamEnd - T.beam }); A('power', T.heat[0], { d: T.heat[1] - T.heat[0] });
  A('bubble', T.melt, { d: 4.2 }); A('stamp', T.melted - .2); A('cheer', T.melted, { d: 1.2, v: .5 });
  A('pop', T.pop, { v: .7 }); A('jet', T.fly, { d: 2.6, v: .7 }); A('whoosh', T.fly + 1.2);
  A('cheer', T.cheer, { d: 4 }); A('firework', T.cheer + .5, { v: .5 }); A('firework', T.cheer + 1.6, { v: .4 }); A('step', T.nap, { d: 1.6, v: .25 }); A('stamp', T.cheer);
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
