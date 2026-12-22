// The Galaxy Hulkbuster — season 19 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST } from './figs.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeIsland } from './figs7.js';
import { makeMoo, makeSnake } from './figs9.js';
import { makeBigBeam, makeConfettiAt } from './figs11.js';
import { makeDigiSky, makeTree } from './figs12.js';
import { makeNightSky } from './figs13.js';
import { makeSash, makeTopHat, makeBatman, makeBalcony, makeFlag } from './figs14m.js';
import { makeTower } from './figs16c.js';
import { makePal, KITTY } from './figs18.js';
import { makePlush, CHILL, WOLFY, makeGalaxyHulk, makeHospital, makeWard, WARD, wardX, makeBlobs, makeHammers, makeMoon } from './figs19.js';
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

// ============ places ============
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const dsky = makeDigiSky(320); dsky.position.copy(N(0, 0)); scene.add(dsky);
const nsky = makeNightSky(318); nsky.position.copy(N(0, 0)); scene.add(nsky);
const isl = makeIsland(104, 76, '#4f8a3a', '#3a3e43', COL.yellow); isl.position.copy(N(0, -6)); scene.add(sh(isl));
const balc = makeBalcony(); balc.root.position.copy(N(2, -30)); scene.add(balc.root);
const flags = [[-20, -38, '#f2cd37'], [22, -38, '#1d6fd6'], [44, -30, '#2fbf4a'], [48, 20, '#e4231b']].map(([x, z, c]) => { const f = makeFlag(c); f.position.copy(N(x, z)); scene.add(f); return f; });
[[-48, -34, 9], [-46, 26, 7], [36, -36, 10], [46, -18, 8], [-14, -36, 8], [47, 6, 7]].forEach(([x, z, h], i) => { const t = makeTree(h, i % 2 ? '#2f9e44' : '#2fbf4a'); t.position.copy(N(x, z)); t.scale.setScalar(1.3); scene.add(t); });
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 190, 160], [Nc(24, 30, 34), '#ffd0a0', 100, 120], [Nc(-32, 50, 14), '#ffe8d0', 60, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);
const TX = -32, TZ = -22, tower = makeTower(); tower.root.position.copy(N(TX, TZ)); scene.add(tower.root); const DK = tower.top;
const hosp = makeHospital(); hosp.position.copy(N(-37, 2)); scene.add(hosp); const DOOR = [-37, 9];
const moon = makeMoon(12); moon.position.copy(N(TX - 24, TZ - 96, DK + 14)); scene.add(moon);
// the hospital room, away from the island
const KP = V(0, 140, -520), KY = KP.y - 10;
const K = (x, z, y = 0) => V(KP.x + x, KY + y, KP.z + z), Kc = (x, y, z) => K(x, z, y);
const ward = makeWard(); ward.position.copy(K(0, 0)); scene.add(ward);
[[-14, 14, 14], [14, 14, 14]].forEach(([x, y, z]) => { const l = new THREE.PointLight('#fff4e4', 42, 70, 1.1); l.position.copy(Kc(x, y, z)); scene.add(l); });

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig') => ACT[name] = { f: add(f), k: kn++, type };
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); const h = makeTopHat(); h.position.y = 2; f.head.add(h); f.body.add(makeSash()); reg('ricky', f); }
reg('steve', makeFig(CAST.steve));
reg('kitty', makePal(KITTY), 'pet'); reg('snaky', makeSnake(), 'snake'); reg('moo', makeMoo(.24), 'moo'); reg('toast', makeDragon(), 'plush');
reg('chill', makePlush(CHILL), 'plush'); reg('wolfy', makePlush(WOLFY), 'plush');
reg('pet_botA', makePal({ col: '#e8ecef', col2: '#3ac4e8', kind: 'puppy', ear: '#3ac4e8', eyeBg: '#141820', eye: '#3af0ff', robot: true, S: .85 }), 'pet');
reg('pet_fus', makePal({ col: '#a83fd0', col2: '#ffd8a0', kind: 'bunny', S: .85 }), 'pet');
reg('pet_drag', makePal({ col: '#e4731b', col2: '#f2cd37', kind: 'puppy', ear: '#c91a09', horns: true, S: .9 }), 'pet');
reg('pet_pl0', makePal({ col: '#ff9ab0', col2: '#ffd0dc', kind: 'piggy', S: .9 }), 'pet');
reg('pet_pl1', makePal({ col: '#2fbf4a', col2: '#f2f7d8', kind: 'puppy', ear: '#1d6f2a', S: .85 }), 'pet');
reg('iron', makeIron()); reg('batman', makeBatman());
const hulk = makeGalaxyHulk(); scene.add(hulk.root);
// effects
const HB = [0, 1, 2, 3, 4].map(i => { const b = makeBigBeam(i > 2 ? '#ff4a4a' : '#7ff0ff', i === 0 ? .9 : i > 2 ? .35 : .6); scene.add(b); return b; });
const CB = [0, 1, 2].map(i => { const b = makeBigBeam('#ffb52a', i ? .8 : 1.3); scene.add(b); return b; });
const WB = [0, 1].map(() => { const b = makeBigBeam('#b35cff', .5); scene.add(b); return b; });
const FB = makeBigBeam('#ff7a1a', 1.0); scene.add(FB);
const blobs = makeBlobs(scene, 100), hammers = makeHammers(scene, 100);
const wave = new THREE.Mesh(new THREE.TorusGeometry(1, .06, 12, 64), new THREE.MeshBasicMaterial({ color: '#c08aff', transparent: true })); wave.rotation.x = PI / 2; scene.add(wave);
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfettiAt(scene, 110);

// ============ helpers ============
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const walkA = (p, t, k, amp = .6, f = 12) => { const s = Math.sin(t * f + k); p.legs = [s * amp, -s * amp]; p.armL = [-s * amp * .7, .1]; p.armR = [s * amp * .7, .1]; return p; };
const arc = (A, B, u, h) => { const v = A.clone().lerp(B, u); v.y += Math.sin(u * PI) * h; return v; };
const cheerA = (p, t, k) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y = (p.y || 0) + Math.abs(Math.sin(t * 6.5 + k)) * .6; return p; };
const glad = (p, n, t, k) => { const ty = ACT[n].type; if (ty === 'fig' || ty === 'plush') cheerA(p, t, k); else { p.y = (p.y || 0) + Math.abs(Math.sin(t * 8 + k)) * 1.0; p.rise = .8; } p.wag = t; p.flap = Math.sin(t * 9) * .6; return p; };
const move = (p, n, A, B, t, t0, t1, k, lazy) => { const u = clamp(seg(t, t0, t1), 0, 1); p.x = lerp(A[0], B[0], u); p.z = lerp(A[1], B[1], u); if (u > 0 && u < 1) { p.ry = faceTo(A[0], A[1], B[0], B[1]); const ty = ACT[n].type; if (ty === 'fig' || ty === 'plush') walkA(p, t, k, lazy ? .45 : .75, lazy ? 7 : 15); else { p.run = t; p.phase = t * 12; p.y = (p.y || 0) + Math.abs(Math.sin(t * 11 + k)) * .4; p.legs = [Math.sin(t * 13) * .6, -Math.sin(t * 13) * .6]; } } return u; };
const up = (t, a, b) => ss(clamp(seg(t, a, b), 0, 1));
const pulse = (t, a, d) => { const u = seg(t, a, a + d); return u > 0 && u < 1 ? Math.sin(u * PI) : 0; };
const OFF = { vis: false };
const EAST = PI / 2 - .35;
const IDLE = { ricky: [-7, -3], steve: [-14, -5], kitty: [-3, -4], moo: [-19, 0], snaky: [0, 6] };
const DEF = { ricky: [-5, 11], steve: [-11, 13.5], snaky: [2, 5.5], kitty: [-3, 6], moo: [-9.5, 8], wolfy: [-3, -2], chill: [-16, -5], toast: [-6, -13],
  pet_botA: [-15.5, 11], pet_fus: [-20, 12], pet_drag: [-17, 16], pet_pl0: [-23, 16], pet_pl1: [-27, 13] };
const FIGHT = { kitty: [6, 7], moo: [2, -4], chill: [1, 9], pet_botA: [5, -7], pet_fus: [8, 12], pet_drag: [3, 3], pet_pl0: [-10, 3], pet_pl1: [-4, -1] };
const HITTER = { pet_drag: 0, kitty: 1, chill: 2 };
const GIANT = 2.8, WT = [TX + 1, TZ + 3];

function hulkP(t) {
  const p = { x: 16, z: 2, y: 0, ry: -PI / 2 + .6, armL: -.15, armR: -.15, t, bob: Math.sin(t * 2) * .12 };
  if (t < T.land - .8 || t >= T.boom + 2.6) return { ...p, y: -500, vis: false };
  p.gal = t >= T.galaxy ? 1 : 0;
  if (t < T.land) { const u = seg(t, T.land - .8, T.land); p.y = 60 * (1 - u * u); p.armL = p.armR = -2.2; return p; }
  const lp = pulse(t, T.land, .5); p.bob -= lp * .8;
  if (inn(t, 16.6, 19.4)) { p.armL = -1.2 - Math.sin(t * 9) * .3; p.armR = -1.2 + Math.sin(t * 9) * .3; p.lean = -.06; }
  p.roll = pulse(t, T.bonk, .5) * .08;
  { const u = up(t, T.beams[0] - .7, T.beams[0] - .1) * (1 - up(t, T.beams[1], T.beams[1] + .4)); p.armL = lerp(p.armL, -1.45, u); p.armR = lerp(p.armR, -1.45, u); p.lean = (p.lean || 0) + u * .05; }
  if (inn(t, 31.6, 40)) { p.lean = -.08; p.armL = p.armR = -.7 - Math.sin(t * 5) * .15; }
  if (inn(t, T.mut, T.galaxy + 1.2)) { const u = up(t, T.mut, T.mut + .6) * (1 - up(t, T.galaxy + .6, T.galaxy + 1.2)); p.armL = p.armR = lerp(-.15, -2.7, u); p.y = u * 2.2; p.roll = Math.sin(t * 40) * .02 * u; p.flash = Math.sin(t * 14) * .5 + .5; }
  T.hits.forEach((h, i) => { p.roll += pulse(t, h, .4) * (i % 2 ? .1 : -.1); });
  if (inn(t, T.heal[0], T.heal[1])) { p.flash = .6 + .4 * Math.sin(t * 16); p.armL = p.armR = -.6; }
  { const u = up(t, T.wave - .9, T.wave - .25) * (1 - up(t, T.wave - .1, T.wave + .1)); if (u > 0) p.armL = p.armR = lerp(-.15, -2.8, u); p.bob -= pulse(t, T.wave, .5) * .7; }
  if (inn(t, T.punch, 88)) { const u = seg(t, T.punch, T.punch + 1.1), c = clamp(u, 0, 1), bk = up(t, T.crew, T.crew + 3.2); p.x = lerp(lerp(16, 30, 1 - (1 - c) * (1 - c)), 17, bk); p.y = Math.sin(c * PI) * 3; p.lean = -1.0 * Math.sin(clamp(seg(t, T.punch, T.punch + 2.4), 0, 1) * PI); p.armL = p.armR = -1.6 * (1 - up(t, T.punch + 1.4, T.punch + 2.6)) - .15; if (bk > 0 && bk < 1) p.walk = t * 7; if (inn(t, T.fire[0], T.fire[1])) { p.roll = Math.sin(t * 30) * .04; p.armL = p.armR = -1.5; } }
  if (t >= 88) p.x = 17;
  if (inn(t, T.spit[0] + .3, T.spit[1] + .6)) { p.armL = p.armR = -1.5 + Math.sin(t * 18) * .15; p.roll = Math.sin(t * 26) * .035; p.lean = -.06; }
  if (inn(t, T.heal2[0], T.heal2[1] + 1)) { const u = up(t, T.heal2[0], T.heal2[0] + .6); p.armL = p.armR = lerp(-1.5, -2.5, u); p.flash = .6 + .4 * Math.sin(t * 16); p.lean = -.05; }
  if (inn(t, T.chest[0], T.chest[1])) { p.x = lerp(17, 22, up(t, T.chest[0], T.chest[1])); p.armL = p.armR = -1.3 + Math.sin(t * 20) * .12; p.roll = Math.sin(t * 28) * .04; p.lean = -.18 * up(t, T.chest[0], T.chest[0] + .8); }
  if (t >= T.chest[1]) { p.x = 22; p.lean = .12; p.armL = p.armR = -.1; p.roll = Math.sin(t * 3) * .05; if (t > T.sky[0] + 1) p.lean = -.1; }
  if (inn(t, T.rain[0] + .3, T.boom)) { const u = seg(t, T.rain[0], T.boom); p.bob = -u * 2.6 - Math.abs(Math.sin(t * 22)) * .4; p.roll = Math.sin(t * 24) * .07; p.armL = p.armR = -2.2; p.lean = .1; }
  if (t >= T.boom) { p.breakU = seg(t, T.boom, T.boom + 2.6); p.bob = -2.6; p.gal = 1; }
  return p;
}
const HPT = [[0, 1], [T.galaxy, 1], [46, 1], [47.8, .62], [48, .62], [49.8, 1], [T.punch, 1], [T.punch + .4, .5], [T.fire[0], .5], [T.fire[1], .42], [T.crew, .5], [T.spit[0] + .4, .56], [T.spit[1] + .5, .12], [T.heal2[0], .12], [T.heal2[1], 1], [T.chest[0], 1], [T.chest[1], .3], [T.rain[0] + .3, .3], [T.boom, 0], [999, 0]];
const hpAt = t => { for (let i = 1; i < HPT.length; i++) if (t < HPT[i][0]) { const [a, b] = HPT[i - 1], [c, d] = HPT[i]; return lerp(b, d, seg(t, a, c)); } return 0; };

function chillSize(t) { let s = 1; T.grow.forEach((g, i) => { const u = clamp(seg(t, g, g + .45), 0, 1); s = lerp(s, 1 + (GIANT - 1) * (i + 1) / 3, u < 1 ? ss(u) + Math.sin(u * PI) * .18 : 1); }); return s; }
function chillPose(p, t, k) {
  if (t < T.chill - .6) return OFF;
  if (t < 40.2) { const u = move(p, 'chill', [-30, 14], [-8, 11], t, T.chill - .6, T.chill + 1.7, k, true); if (u >= 1) { p.ry = .35; p.armR = [-1.5 + Math.sin(t * 7) * .15, .5]; p.tilt = .12; } return p; }
  if (t >= T.back && t < T.grow[0]) { move(p, 'chill', DOOR, [-14, 3], t, T.back, T.grow[0] - .1, k); return p; }
  if (t >= T.grow[0]) {
    p.scale = chillSize(t); Object.assign(p, { x: -14, z: 3, ry: EAST });
    if (t < T.wind) { p.armL = p.armR = T.grow.some(g => inn(t, g - .1, g + .5)) ? [-.5, 1.3] : [-.3, .5]; if (t > 68) p.nod = -.1; return p; }
    if (t < 76) {
      const st = up(t, 71.7, T.punch - .1) * (1 - up(t, 74.2, 75.4)); p.x = lerp(-14, 1, st); p.y = Math.sin(st * PI) * 1.2 * (st < 1 && t < T.punch ? 1 : .3);
      const w = up(t, T.wind, T.wind + .7) * (1 - up(t, T.punch - .22, T.punch - .02)), h = up(t, T.punch - .22, T.punch) * (1 - up(t, 73.6, 74.3));
      p.armR = [w * 1.1 - h * 1.6, .1]; p.twist = -w * .5 + h * .45; p.fist = h; p.armL = [-.8 * w + .4 * h, .3]; p.lean = h * .16; return p;
    }
    const D = up(t, T.crew - .4, T.crew + .8); p.x = lerp(-14, DEF.chill[0], D); p.z = lerp(3, DEF.chill[1], D); p.armL = p.armR = [-.4 + Math.sin(t * 2) * .05, .35];
    { const u = up(t, T.chest[0] - .8, T.chest[0] - .1) * (1 - up(t, T.chest[1], T.chest[1] + .5)); p.armL = p.armR = [lerp(-.4, -1.5, u), lerp(.35, .1, u)]; p.lean = -.05 * u; if (inn(t, T.chest[0], T.chest[1])) p.y = Math.sin(t * 30) * .06; }
    if (inn(t, T.sky[0], T.rain[0])) p.nod = -.3; if (t >= T.boom + .6) { p.ry = t > 131 ? .25 : EAST; cheerA(p, t, k); p.y *= .8; } return p;
  }
  return null;
}
function toastPose(p, t, k) {
  if (t < T.toast[0]) return OFF; p.flap = Math.sin(t * 15) * .9; const H = [-6, -4, 13];
  if (t < T.toast[1]) { const u = up(t, T.toast[0], T.toast[1]); return Object.assign(p, { x: lerp(-44, H[0], u), z: lerp(-26, H[1], u), y: lerp(34, H[2], u), ry: PI / 2 - .2, lean: .3 * (1 - u) }); }
  const D = up(t, T.crew - .6, T.crew + .6); Object.assign(p, { x: lerp(H[0], DEF.toast[0], D), z: lerp(H[1], DEF.toast[1], D), y: lerp(H[2], 12, D) + Math.sin(t * 4) * .5, ry: EAST + .1 });
  if (inn(t, T.fire[0] - .3, T.fire[1])) p.lean = .15; if (inn(t, T.fire3[0], T.fire3[1])) p.lean = .15;
  if (t >= 131) { const u = up(t, 131, 131.6); p.x = 4; p.z = -1; p.y = 0; p.ry = .1; cheerA(p, t, k); void u; }
  return p;
}
function wolfPose(p, t, k) {
  if (t < T.howl - .8) return OFF; p.wag = t;
  if (t < T.leap) { Object.assign(p, { x: WT[0], z: WT[1], y: DK, ry: -PI / 2 + .45 }); if (inn(t, T.howl, T.howl + 2.1)) { const u = Math.sin(clamp(seg(t, T.howl, T.howl + 2.1), 0, 1) * PI); p.nod = -.75 * Math.min(1, u * 2); p.jaw = .5 * Math.min(1, u * 2); p.armL = p.armR = [.4, .5]; } return p; }
  const u = clamp(seg(t, T.leap, T.leap + .9), 0, 1), v = arc(V(WT[0], DK, WT[1]), V(DEF.wolfy[0], 0, DEF.wolfy[1]), u, 7); Object.assign(p, { x: v.x, y: v.y, z: v.z, ry: EAST });
  if (u < 1) { p.armL = p.armR = [-2.2, .4]; p.legs = [.7, .5]; p.lean = .4; return p; }
  if (inn(t, T.eyes2[0] - .5, T.eyes2[1])) { p.lean = .1; p.armL = p.armR = [.5, .5]; p.wag = 0; }
  if (inn(t, T.sky[0], T.rain[0])) p.nod = -.4; if (t >= T.boom + .6) { glad(p, 'wolfy', t, k); if (t > 131) { p.ry = .1; p.x = .5; p.z = 10; } } return p;
}
function flyerPose(n, p, t, k) {
  const s = n === 'iron' ? 0 : 1, H = [27 + s * 7, -9 + s * 3, 14 + s * 3];
  Object.assign(p, { ry: -PI / 2 + .6, armL: [-1.2, .5], armR: [-1.2, .5] });
  if (inn(t, T.land + .2, T.enter + .5)) { const u = up(t, T.land + .2, T.land + 1.1), v = up(t, T.enter, T.enter + .5); p.x = lerp(H[0], 16, v); p.z = lerp(H[1], 1, v); p.y = lerp(lerp(46, H[2], u), 9, v) + Math.sin(t * 3 + k) * .3; p.scale = 1 - v * .6; return p; }
  if (t < T.pop || t > T.cheer) return OFF;
  const G = [27 + s * 7, 9 - s * 6];
  if (t < T.fly) { const u = clamp(seg(t, T.pop, T.pop + 1.7), 0, 1), v = arc(V(22, 8, 2), V(G[0], 0, G[1]), u, 20); Object.assign(p, { x: v.x, y: v.y, z: v.z, roll: 0 }); if (u < 1) { p.lean = u * PI * 4; p.armL = p.armR = [-2.7, .7]; } else { p.armL = p.armR = [-.5, .5]; p.legs = [-1.45, -1.45]; p.y = -2.1; p.tilt = Math.sin(t * 6 + k) * .2; } return p; }
  const u = seg(t, T.fly + s * .3, T.fly + 4.4 + s * .3), c = clamp(u, 0, 1), e = c * c; Object.assign(p, { x: lerp(G[0], 34 + s * 9, e), z: lerp(G[1], -60, e), y: e * 62, ry: PI * .9, armL: [-.2, .3], armR: [-2.9, .1], lean: .5 * Math.min(1, c * 4) }); return p;
}
function actorPose(n, t) {
  const k = ACT[n].k, p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.2, .15], armR: [-.2, .15], legs: [0, 0], vis: true, wag: t * .6 };
  if (n === 'toast') return toastPose(p, t, k); if (n === 'wolfy') return wolfPose(p, t, k);
  if (n === 'iron' || n === 'batman') return flyerPose(n, p, t, k);
  if (n === 'chill') { const r = chillPose(p, t, k); if (r) return r; }
  const human = n === 'ricky' || n === 'steve', other = n.startsWith('pet_'), ty = ACT[n].type;
  // ---- in the hospital
  if (t >= T.ward[0] && t < T.ward[1]) {
    p.ward = true; if (human) { const s = n === 'ricky' ? -1 : 1; Object.assign(p, { x: s * 10.5 + Math.sin(t * .8 + k) * 1.2, z: 2.6, ry: PI + s * .5, armR: [-1.4 + Math.sin(t * 5) * .15, .2], armL: [-1.1, .3] }); return p; }
    const i = WARD.indexOf(n); if (i < 0) return OFF;
    Object.assign(p, { x: wardX(i), z: -3.6, y: 1.5, ry: 0, hurt: true }); if (ty === 'pet') { p.lie = 1; p.blink = true; } if (ty === 'snake') { p.coil = 1; p.scale = .8; } if (ty === 'moo') { p.nod = .3; p.z = -4; }
    if (n === 'chill') { p.z = -3.2; p.legs = [-1.35, -1.35]; p.bob = -.5; const u = up(t, T.rise, T.rise + .4); p.blink = t < T.rise - .3; p.nod = .3 * (1 - u); p.hurt = t < T.rise + .7; if (u > 0) { const v = up(t, T.rise + .5, T.rise + 1.0); p.legs = [-1.35 * (1 - v), -1.35 * (1 - v)]; p.z = lerp(-3.2, 2.4, v); p.y = lerp(1.5, 0, v) + Math.sin(v * PI) * 2; p.bob = -.5 * (1 - v); p.armR = [-2.6, .3]; p.armL = [-.6, .7]; } }
    return p;
  }
  // ---- the full crew
  if (t >= T.crew - .4 || (human && t >= T.ward[1])) {
    const D = DEF[n], HS = n === 'ricky' ? [-31, 13] : [-28, 16];
    if (human && t < T.crew - .4) { Object.assign(p, { x: HS[0], z: HS[1], ry: PI / 2 }); if (t > 66 || inn(t, 64, 66)) cheerA(p, t, k); return p; }
    const A = human ? HS : [D[0] - 24, D[1] + 4]; const u = move(p, n, A, D, t, T.crew - .4 + (k % 4) * .08, T.crew + 1.1 + (k % 4) * .1, k); if (u >= 1) p.ry = EAST;
    if (n === 'snaky') { p.rise = .8; p.phase = t * 3; if (inn(t, T.spit[0] - .1, T.spit[1])) { p.rise = 1.1; p.nod = .25 + Math.sin(t * 40) * .12; p.tongue = false; p.lunge = Math.abs(Math.sin(t * 24)) * .5; } }
    if (inn(t, T.sky[0], T.rain[0])) { p.nod = ty === 'snake' ? .5 : -.45; if (n === 'ricky') { p.armR = [-2.9, .1]; p.armL = [-.5, .5]; } }
    if (n === 'ricky' && inn(t, T.rain[0] - .4, T.boom)) p.armR = [t < T.rain[0] ? -2.9 : -1.4 + Math.sin(t * 12) * .3, .1];
    if (inn(t, T.heal2[0], T.heal2[1] + 1) && human) p.armL = p.armR = [-2.4, .7];
    if (inn(t, 85.2, 87) || (inn(t, T.chest[0] + 1, T.chest[1]) && n !== 'snaky')) glad(p, n, t, k);
    if (t >= T.boom + .6) { glad(p, n, t, k); if (t > 131) p.ry = .1 - p.x * .012; }
    return p;
  }
  if (t >= T.ward[1]) return OFF;
  // ---- running away to the hospital
  if (t >= T.wave) {
    const A0 = n === 'snaky' ? [-11, 10] : human ? [-20, n === 'ricky' ? 14 : 18] : FIGHT[n], B = human || n === 'snaky' ? A0 : [A0[0] - 13, A0[1] + 3];
    if (t < T.retreat + (k % 5) * .12) { const u = human || n === 'snaky' ? 1 : clamp(seg(t, T.wave, T.wave + .8), 0, 1); Object.assign(p, { x: lerp(A0[0], B[0], u), z: lerp(A0[1], B[1], u), y: Math.sin(u * PI) * 7, ry: EAST, roll: u < 1 ? u * PI * 2 : 0 }); if (u >= 1 && !human) { p.lie = 1; p.blink = true; if (ty === 'plush') { p.lean = -1.3; p.y = 1.3; } } return p; }
    const s = T.retreat + (k % 5) * .12, u = move(p, n, B, DOOR, t, s, s + 2.2 + (k % 3) * .2, k); p.hurt = true; return u >= 1 ? OFF : p;
  }
  if (human) {
    const A = IDLE[n], B = [-20, n === 'ricky' ? 14 : 18]; if (t < T.shake) { Object.assign(p, { x: A[0], z: A[1], ry: .2 }); if (inn(t, 1, 3.6)) p.armR = [-2.6 + Math.sin(t * 8) * .3, .3]; return p; }
    const u = move(p, n, A, B, t, T.land + 1, T.land + 3, k); if (u <= 0 || u >= 1) { p.ry = EAST; if (t > T.land) p.armL = p.armR = [-2.2 + Math.sin(t * 13 + k) * .12, .7]; } return p;
  }
  if (n === 'snaky') {
    Object.assign(p, { x: IDLE.snaky[0], z: IDLE.snaky[1], ry: EAST, phase: t * 2.5, rise: .35, tongue: Math.floor(t * 2) % 3 === 0 });
    if (inn(t, 8.4, T.shake)) { p.x = Math.sin((t - 8.4) * .75) * 5; p.ry = Math.cos((t - 8.4) * .75) > 0 ? 1.2 : -1.2; p.look = 0; }
    if (t >= T.shake && t < T.land) { p.rise = .9; p.y = Math.abs(Math.sin(t * 24)) * .15; }
    if (t < T.charge) { if (t > T.land) p.rise = 1; return p; }
    if (t < 24.2) { const u = up(t, T.charge, T.bonk - .3), v = up(t, T.bonk + .15, T.bonk + 1); p.x = lerp(lerp(0, 9, u), 3, v); p.z = 5; p.phase = t * 14; p.rise = .9; p.lunge = pulse(t, T.bonk - .3, .55) * 2.6; p.y = pulse(t, T.bonk - .35, .6) * 3; return p; }
    if (t < T.knock) { p.x = 3 - up(t, 25.4, 29) * 4; p.z = 5 + Math.sin(t * 5) * 2.6 * up(t, 25.4, 26.2); p.phase = t * 12; p.rise = .3; return p; }
    const u = clamp(seg(t, T.knock, T.down), 0, 1); return Object.assign(p, { x: lerp(-1, -11, u), z: lerp(5, 10, u), y: Math.sin(u * PI) * 7 + (u >= 1 ? .3 : 0), roll: u < 1 ? u * PI * 3 : PI * .5, rise: 0, wiggle: .5, phase: 0, lean: 0, blink: true });
  }
  // the pets
  if (t < T.help - .4) { if (other || t > T.shake) { if (other) return OFF; const A = IDLE[n]; if (t > T.land + 2.6) return OFF; move(p, n, A, [-36, 14], t, T.land + .6, T.land + 2.6, k); if (p.ry === 0) p.ry = EAST; return p; } const A = IDLE[n]; return Object.assign(p, { x: A[0], z: A[1], ry: .25 }); }
  const F = FIGHT[n]; if (n !== 'chill') { const u = move(p, n, [F[0] - 42, F[1] + 3], [F[0] - 7, F[1] + 1], t, T.help - .4 + (k % 4) * .15, T.help + 2.3 + (k % 4) * .15, k); if (u < 1) return p; }
  else Object.assign(p, { x: -8, z: 11 });
  p.ry = EAST; const X = n === 'chill' ? [-8, 11] : [F[0] - 7, F[1] + 1];
  if (inn(t, T.mut, 45)) { p.lie = ty === 'pet' ? .4 : 0; p.armL = p.armR = [-2.2, .7]; p.x += Math.sin(t * 24 + k) * .05; }
  { const u = up(t, 45, 45.7); p.x = lerp(X[0], F[0], u); p.z = lerp(X[1], F[1], u); if (u > 0) p.y = Math.abs(Math.sin(t * 7 + k)) * .7; if (u > 0 && u < 1) p.run = t; }
  if (HITTER[n] != null) { const h = T.hits[HITTER[n]], u = seg(t, h - .3, h + .35); if (u > 0 && u < 1) { const w = Math.sin(u * PI); p.x = lerp(p.x, 12.5, w); p.z = lerp(p.z, 4, w); p.y = w * 7; p.paw = 1.6; p.armR = [-1.6, .1]; p.lean = .25; } }
  return p;
}
const W3 = p => { if (p.vis === false) return HIDE; const v = p.ward ? K(p.x, p.z, p.y || 0) : N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };

// ============ state ============
function state(t0) {
  const t = q(t0), st = shotAt(t0), gal = t >= T.galaxy && t < T.boom + .5, dark = gal && !inn(t, T.ward[0], T.ward[1]);
  setDusk(set, scene, dark ? 1 : .25); set.sky.key.color.set(dark ? '#d0c4ff' : '#fff4e8'); set.sky.key.intensity = dark ? 1.75 : 2.3; set.sky.softKey.intensity = dark ? 2.6 : 3.2;
  scene.environmentIntensity = dark ? .34 : .42; HL.forEach(l => l.intensity = l.userData.i * (dark ? .75 : 1));
  dsky.visible = !gal; nsky.visible = gal; moon.visible = gal;
  flags.forEach((f, i) => f.userData.flag.rotation.y = Math.sin(t0 * 3 + i) * .25);
  const hp = hulkP(t), hw = N(hp.x, hp.z, hp.y); hulk.pose({ ...hp, x: hw.x, y: hw.y, z: hw.z }); hulk.root.updateMatrixWorld(true);
  Object.entries(ACT).forEach(([n, a]) => { const p = W3(actorPose(n, t)); a.f.pose({ ...p, blink: p.blink || blink(t, a.k) }); a.f.root.updateMatrixWorld(true); });
  const on = (a, b, r = .15) => clamp(seg(t0, a, a + r), 0, 1) * (1 - clamp(seg(t0, b - r, b), 0, 1));
  // the Hulkbuster's lasers: chest, both hands, both eyes
  { const [b0, b1] = T.beams, sn = ACT.snaky.f.root.position.clone().add(V(0, 1.2, 0)), g = V(sn.x, sn.y, sn.z), sweep = t0 < T.knock ? 1.8 * Math.sin(t0 * 6) : 0;
    const src = [hulk.body.localToWorld(V(0, 10.6, 3)), ...hulk.arms.map(a => a.localToWorld(V(0, -8.8, 0))), hulk.head.localToWorld(V(-.5, 1.3, 1.6)), hulk.head.localToWorld(V(.5, 1.3, 1.6))];
    HB.forEach((b, i) => { const k = on(i === 0 ? b0 : i < 3 ? T.hands : T.eyes, b1); if (k > 0 && hp.vis !== false) b.update(src[i], g.clone().add(V(sweep + (i - 2) * .5, -.4, (i - 2) * .8)), k, t0); else b.update(V(), V(1, 0, 0), 0); }); }
  const HC = N(hp.x - 2, hp.z + 1, 10.5 + hp.y);
  { const f = ACT.chill.f, k = on(T.chest[0], T.chest[1]), src = [f.body.localToWorld(V(0, 3.4, 2)), ...f.arms.map(a => a.hand.getWorldPosition(V()))]; CB.forEach((b, i) => k > 0 ? b.update(src[i], HC.clone().add(V(0, i ? 1.5 : -1, i === 1 ? -2.2 : i === 2 ? 2.2 : 0)), k, t0) : b.update(V(), V(1, 0, 0), 0)); }
  { const h = ACT.wolfy.f.head, k = on(T.eyes2[0], T.eyes2[1]); WB.forEach((b, i) => k > 0 ? b.update(h.localToWorld(V(i ? .64 : -.64, 1.6, 1.6)), HC.clone().add(V(0, -3.5, i ? 1.2 : -1.2)), k, t0) : b.update(V(), V(1, 0, 0), 0)); }
  { const k = Math.max(on(T.fire[0], T.fire[1]), on(T.fire3[0], T.fire3[1])); if (k > 0) FB.update(ACT.toast.f.head.localToWorld(V(0, .7, 2.6)), HC.clone().add(V(0, 2.5, -1)), k, t0); else FB.update(V(), V(1, 0, 0), 0); }
  { const h1 = on(T.beams[0], T.beams[1]), c = on(T.chest[0], T.chest[1]), f = on(T.fire[0], T.fire[1]), m = on(T.mut, T.galaxy + 1); fxLight.color.set(h1 > 0 ? '#7fd8ff' : m > 0 ? '#c08aff' : '#ffb060'); fxLight.intensity = 260 * Math.max(h1, c, f, m) * (1 + .2 * Math.sin(t0 * 40)); fxLight.position.copy(h1 > 0 ? N(4, 14, 9) : N(8, 16, 14)); }
  // the galaxy wave
  { const u = seg(t0, T.wave, T.wave + 1.1); wave.visible = u > 0 && u < 1; if (wave.visible) { wave.position.copy(N(16, 2, 1.5)); const r = 3 + u * 44; wave.scale.set(r, r, 14 * (1 - u) + 4); wave.material.opacity = 1 - u; } }
  // a hundred spits
  { const m = ACT.snaky.f.root.children[0].getWorldPosition(V()).add(V(.8, 0, .4)); blobs.forEach((b, i) => { const s = T.spit[0] + i * (T.spit[1] - T.spit[0]) / 100, u = seg(t0, s, s + .5), stick = i % 2 === 0; b.visible = u > 0 && t0 < T.heal2[1] - .4 && (u < 1 || stick); if (!b.visible) return; const e = hulk.body.localToWorld(V((hash(i) - .5) * 7, 4.5 + hash(i + 40) * 9, 2.9)); if (u < 1) { b.position.copy(arc(m, e, u, 3 + hash(i + 9) * 3)); b.scale.setScalar(1); } else { b.position.copy(e); const f = 1 - up(t0, T.heal2[0] + hash(i) * 1.2, T.heal2[0] + 1 + hash(i) * 1.2); b.scale.set(1.5 * f + .001, 1.5 * f + .001, .5 * f + .001); } }); }
  // a hundred hammers
  { const show = t0 >= T.sky[0]; if (show) for (let i = 0; i < 100; i++) {
      const born = T.sky[0] + i * (T.sky[1] - T.sky[0]) / 100, X = 19 + (i % 10 - 4.5) * 4.6 + (hash(i) - .5) * 1.5, Z = 0 + (Math.floor(i / 10) - 4.5) * 4 + (hash(i + 5) - .5) * 1.5, Y = 30 + hash(i + 11) * 9, tf = T.rain[0] + ((i * 37) % 100) * (T.rain[1] - T.rain[0] - .4) / 100;
      const s = clamp(seg(t0, born, born + .3), 0, 1), an = hash(i + 3) * PI * 2, rr = hash(i + 60) * 5, H = N(22 + Math.cos(an) * rr, 2 + Math.sin(an) * rr, 4 + hash(i + 70) * 11);
      let gx = 22 + Math.cos(an) * (8 + hash(i + 80) * 15), gz = 2 + Math.sin(an) * (7 + hash(i + 81) * 11); gx = clamp(gx, 7, 48); const G = N(gx, gz, 1.5), P0 = N(X, Z, Y + Math.sin(t0 * 2 + i) * .4);
      if (t0 < tf) hammers.set(i, P0, new THREE.Euler(.1 * Math.sin(t0 * 3 + i), hash(i + 7) * 6, .1), s * (1 + Math.sin(s * PI) * .3) * .85);
      else { const a = clamp(seg(t0, tf, tf + .32), 0, 1), b = clamp(seg(t0, tf + .32, tf + .95), 0, 1); hammers.set(i, b > 0 ? arc(H, G, b, 6) : P0.lerp(H, a * a), new THREE.Euler(b * PI * 2.5, hash(i + 7) * 6 + b * 2, 0), .85); }
    } hammers.done(show); }
  confetti.update(t0, T.boom + .4, t0 >= T.boom + .4, N(-6, 0, 0));
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.land, N(16, 3, .5), 34, '#d8c8a8', 2.8); pf(T.bonk, N(12, 5, 5), 14, '#ffd23a', 1.4); [26, 27, 28, 29].forEach((x, i) => pf(x, N(-1 + i, 5 + (i % 2) * 3, .5), 10, '#c8f0ff', 1.3)); pf(T.knock, N(-1, 5, 1), 24, '#7ff0ff', 2.2); pf(T.down, N(-11, 10, .5), 14, '#e8e8e8', 1.4);
  for (let i = 0; i < 6; i++) pf(T.mut + .3 + i * .33, N(16 + Math.cos(i * 2) * 6, 2 + Math.sin(i * 2) * 6, 4 + i * 1.5), 8, i % 2 ? '#c08aff' : '#7ff0ff', 1.4); pf(T.galaxy, N(16, 4, 9), 36, '#c08aff', 3);
  T.hits.forEach(h => pf(h, N(12.6, 5, 8), 14, '#ffd23a', 1.5)); pf(T.wave, N(16, 3, 1), 26, '#c08aff', 2.4); Object.values(FIGHT).forEach(([x, z]) => pf(T.wave + .8, N(x - 13, z + 3, .5), 8, '#e8e8e8', 1.1));
  T.grow.forEach((g, i) => pf(g, N(-14, 5, 2 + i * 3), 20, '#ffd23a', 1.8 + i * .5)); pf(T.punch, N(13, 5, 11), 40, '#ffd23a', 3); pf(T.punch + 1.1, N(30, 4, .5), 26, '#d8c8a8', 2.4); [78.1, 78.6].forEach(x => pf(x, N(27, 4, 11), 14, '#ff9a3a', 1.8)); pf(T.leap + .9, N(-3, -2, .5), 16, '#e8e8e8', 1.5);
  for (let i = 0; i < 12; i++) pf(T.spit[0] + .5 + i * .38, N(13.5, 5, 6 + (i * 5) % 9), 7, '#8fdc3a', 1.1); for (let i = 0; i < 20; i++) pf(T.chest[0] + .2 + i * .55, N(15 + i * .25, 4 + (i % 3) * 1.5, 7 + (i * 3) % 7), 8, i % 2 ? '#ffb060' : '#c08aff', 1.5);
  for (let i = 0; i < 24; i++) pf(T.rain[0] + .35 + i * .19, N(20 + hash(i) * 5, 4 + hash(i + 3) * 3, 5 + hash(i + 6) * 10), 8, i % 3 ? '#ffd23a' : '#f4f4f1', 1.5); pf(T.boom, N(22, 4, 8), 46, '#c08aff', 3.4); pf(T.boom + .15, N(22, 5, 5), 30, '#ffd23a', 3);
  pf(T.fly, N(27, 9, .5), 14, '#e8e8e8', 1.5); pf(T.fly + .3, N(34, 3, .5), 14, '#e8e8e8', 1.5);
}

// ============ camera ============
function cam(t, st) {
  const [t0, t1, name] = st, u = clamp(seg(t, t0, t1), 0, 1);
  let pos, look, fov = 46, focus = null, aper = 14, span = 55, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 8.2)); pos = Nc(-6, 58, 112).lerp(Nc(-8, 20, 46), w); look = Nc(-8, 5, -6); span = 80; focus = Nc(-6, 4, 0); break; }
    case 'guard': pos = L(Nc(1, 7, 23), Nc(1, 6, 20)); look = Nc(0, 3.6, 4); focus = Nc(0, 2, 6); shake = t > T.shake ? .28 : 0; break;
    case 'land': pos = L(Nc(4, 9, 40), Nc(2, 9, 37)); look = L(Nc(13, 10, 0), Nc(15, 9.5, 0)); focus = Nc(14, 8, 3); shake = sk([T.land], .6, .9); break;
    case 'charge': pos = L(Nc(-4, 8, 29), Nc(4, 9, 32)); look = L(Nc(5, 5, 3), Nc(10, 7, 3)); focus = Nc(8, 5, 4); shake = sk([T.bonk]); break;
    case 'beams': pos = L(Nc(4, 11, 40), Nc(5, 11, 37)); look = Nc(8, 7.5, 2); focus = Nc(10, 7, 3); shake = t > T.beams[0] ? .14 : 0; break;
    case 'knock': pos = L(Nc(-6, 11, 38), Nc(-7, 9, 31)); look = L(Nc(1, 6.5, 4), Nc(-4, 4, 6)); focus = Nc(-6, 3, 7); shake = sk([T.knock, T.down], .4, .45); break;
    case 'help': pos = L(Nc(-6, 10, 36), Nc(-3, 11, 37)); look = L(Nc(-10, 4, 4), Nc(-1, 5, 3)); focus = Nc(-8, 3, 6); break;
    case 'chill': pos = L(Nc(-8, 6, 29), Nc(-8, 5.6, 24)); look = L(Nc(-12, 4.4, 10), Nc(-8, 4.6, 10)); focus = Nc(-8, 4, 11); break;
    case 'mutate': pos = L(Nc(2, 9, 36), Nc(6, 7, 30)); look = L(Nc(14, 9, 2), Nc(15.5, 10, 2)); focus = Nc(15, 9, 3); shake = inn(t, T.mut, T.galaxy + .5) ? .3 : 0; break;
    case 'heal': pos = L(Nc(6, 11, 37), Nc(8, 10, 34)); look = Nc(11, 8, 3); focus = Nc(12, 7, 4); shake = sk(T.hits, .2); break;
    case 'retreat': pos = L(Nc(-4, 14, 42), Nc(-24, 11, 38)); look = L(Nc(4, 6, 3), Nc(-30, 6, 6)); focus = L(Nc(4, 5, 4), Nc(-30, 4, 9)); shake = sk([T.wave], .6, .7); break;
    case 'ward': pos = L(Kc(-9, 10, 27), Kc(3, 9.5, 25)); look = L(Kc(-5, 5, -4), Kc(3, 5, -4)); focus = Kc(0, 4, -3); aper = 12; break;
    case 'rise': pos = L(Kc(-5, 6.5, 18), Kc(-6, 6, 17)); look = Kc(-7, 5, -1); focus = Kc(-7, 5, 0); aper = 25; break;
    case 'grow': pos = L(Nc(-8, 7, 30), Nc(-2, 8, 42)); look = L(Nc(-16, 5, 4), Nc(-11, 10.5, 3)); focus = Nc(-14, 8, 4); shake = sk(T.grow, .3, .4); break;
    case 'bigger': pos = L(Nc(-2, 5, 45), Nc(0, 4.5, 43)); look = Nc(1, 11, 2); focus = Nc(0, 10, 3); aper = 8; break;
    case 'punch': pos = L(Nc(3, 10, 43), Nc(9, 9, 42)); look = L(Nc(4, 10, 2), Nc(13, 8.5, 2)); focus = Nc(9, 9, 3); shake = sk([T.punch], .6, 1.1); break;
    case 'toast': pos = L(Nc(4, 12, 40), Nc(8, 12, 40)); look = L(Nc(-4, 14, -2), Nc(10, 10.5, 0)); focus = Nc(4, 12, -2); aper = 8; break;
    case 'howl': pos = L(Nc(TX + 7, DK + 3.5, TZ + 24), Nc(TX + 6, DK + 3.5, TZ + 20)); look = Nc(TX + 1, DK + 5, TZ + 2); fov = 42; focus = Nc(TX + 1, DK + 5, TZ + 3); aper = 10; break;
    case 'crew': pos = L(Nc(13, 9, 41), Nc(10, 9, 38)); look = Nc(-7, 9.5, 2); fov = 50; focus = Nc(-6, 5, 4); aper = 9; span = 62; break;
    case 'spit': pos = L(Nc(2, 8, 31), Nc(5, 9, 34)); look = L(Nc(6, 6, 4), Nc(10, 7.5, 3)); focus = Nc(9, 7, 4); aper = 10; break;
    case 'heal2': pos = L(Nc(6, 6, 31), Nc(9, 7, 33)); look = Nc(15, 9.5, 2); focus = Nc(16, 9, 3); break;
    case 'chest': pos = L(Nc(1, 9, 46), Nc(2, 9, 43)); look = Nc(1, 10, 0); fov = 48; focus = Nc(-6, 9, 0); aper = 7; span = 62; shake = t > T.chest[0] ? .14 : 0; break;
    case 'eyes': { const w = ss(clamp(seg(t, 105.2, 107), 0, 1)); pos = Nc(9, 7, 14).lerp(Nc(12, 9, 36), w); look = Nc(-3, 5.8, -2).lerp(Nc(8, 8, 0), w); } focus = L(Nc(-2, 6, -1), Nc(6, 7, 0)); aper = 12; break;
    case 'all': pos = L(Nc(5, 13, 47), Nc(7, 12, 45)); look = Nc(5, 10, -1); fov = 50; focus = Nc(6, 9, 0); aper = 7; span = 64; shake = .22; break;
    case 'sky': pos = L(Nc(-9, 6, 34), Nc(-6, 5, 36)); look = L(Nc(2, 10, 4), Nc(12, 21, 0)); fov = 56; focus = Nc(12, 22, 0); aper = 6; span = 70; break;
    case 'rain': pos = L(Nc(8, 12, 47), Nc(10, 11, 44)); look = L(Nc(18, 15, 1), Nc(20, 10, 1)); fov = 50; focus = Nc(21, 9, 2); aper = 8; span = 66; shake = .3; break;
    case 'boom': pos = L(Nc(12, 11, 45), Nc(12, 12, 47)); look = Nc(20, 9, 1); fov = 50; focus = Nc(22, 7, 2); aper = 8; span = 66; shake = sk([T.boom], .7, 1.2); break;
    case 'fly': { const w = ss(clamp(seg(t, T.fly, 130.6), 0, 1)); pos = Nc(18, 6, 36).lerp(Nc(16, 7, 40), w); look = Nc(30, 4, 4).lerp(Nc(36, 44, -40), w); fov = 50; focus = look; aper = 5; span = 70; break; }
    case 'cheer': pos = L(Nc(-8, 11, 46), Nc(-8, 11, 42)); look = Nc(-9, 11, 2); fov = 48; focus = Nc(-8, 5, 5); aper = 8; span = 62; break;
    case 'endcard': pos = Nc(-8, 11, 42).lerp(Nc(-4, 34, 78), eio(u)); look = Nc(-9, 11, 2).lerp(Nc(-4, 8, -4), eio(u)); fov = 48; focus = Nc(-8, 5, 5); aper = 6; span = 80; break;
    default: pos = Nc(0, 18, 50); look = Nc(0, 5, 0);
  }
  if (shake > 0) { const fr = Math.floor(t * 24); pos.add(V(hash(fr) - .5, hash(fr + 99) - .5, 0).multiplyScalar(shake * .9)); }
  camera.position.copy(pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(look);
  const k = set.key, fc = focus || look;
  k.target.position.copy(fc); k.position.copy(fc).add(V(-60, 110, 50)); k.target.updateMatrixWorld();
  Object.assign(k.shadow.camera, { left: -span, right: span, top: span, bottom: -span }); k.shadow.camera.updateProjectionMatrix();
  post.dof.focus = camera.position.distanceTo(fc); post.dof.aper = aper; post.dof.maxCoc = 14;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 19', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const headOf = (n, dy = 9.4) => ACT[n].f.root.position.clone().add(V(0, dy, 0));
function hpBar(t) {
  if (!(inn(t, 16.4, T.ward[0]) || inn(t, 66.9, 79.2) || inn(t, 87.0, T.boom + 1.2))) return;
  const h = clamp(hpAt(t), 0, 1), gal = t >= T.galaxy, w = 760, x = W / 2 - w / 2, y = 62, col = gal ? '#b35cff' : '#e4231b';
  g.save(); g.fillStyle = 'rgba(18,20,26,.72)'; g.beginPath(); g.roundRect(x - 24, y - 34, w + 48, 112, 30); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = '700 34px Fredoka'; g.fillText(gal ? 'GALAXY HULKBUSTER' : 'HULKBUSTER', W / 2, y - 6);
  g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.roundRect(x, y + 20, w, 34, 17); g.fill();
  if (h > .01) { g.fillStyle = col; g.beginPath(); g.roundRect(x, y + 20, Math.max(34, w * h), 34, 17); g.fill(); }
  if (inn(t, ...T.heal) || inn(t, ...T.heal2)) { g.strokeStyle = '#7dff7a'; g.lineWidth = 6; g.beginPath(); g.roundRect(x, y + 20, w, 34, 17); g.stroke(); }
  g.restore();
}
function counter(t, a, b, n, label, col) { if (!inn(t, a, b)) return; const s = 1 + .12 * Math.abs(Math.sin(t * 18)) * (n < 100 ? 1 : 0); g.save(); g.translate(1640, 330); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = '700 150px Fredoka'; g.lineWidth = 26; g.strokeStyle = '#1b1b22'; g.strokeText('x' + n, 0, 0); g.fillStyle = col; g.fillText('x' + n, 0, 0); g.font = '700 44px Fredoka'; g.lineWidth = 14; g.strokeText(label, 0, 104); g.fillStyle = '#fff'; g.fillText(label, 0, 104); g.restore(); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  flash(T.land, .3, '255,240,200', .4); flash(T.knock, .3, '160,230,255', .6); flash(T.galaxy, .6, '200,150,255', .85); flash(T.wave, .4, '200,150,255', .5); flash(T.punch, .35, '255,255,255', .8); flash(T.boom, .6, '255,255,255', .85);
  hpBar(t);
  nameTag(t, 8.8, 11.6, 'Snaky', headOf('snaky', 5.4), '#2f9e44');
  nameTag(t, 16.8, 19.4, 'Iron Man', headOf('iron', 8.6), '#b3121b'); nameTag(t, 16.8, 19.4, 'Batman', headOf('batman', 8.6), '#2a2d31');
  nameTag(t, 38.2, 40.3, 'Chill Bro', headOf('chill', 9.2), '#8a5a33');
  nameTag(t, 76.2, 78.0, 'Mr. Toast', headOf('toast', 9.6), '#55595f'); nameTag(t, 79.6, 82.2, 'Mr. Wolfy', headOf('wolfy', 9.8), '#46526a');
  [['ricky', 'Ricky', '#1d6fd6', 10.6], ['snaky', 'Snaky', '#2f9e44', 5.6], ['chill', 'Chill Bro', '#8a5a33', 23], ['toast', 'Mr. Toast', '#55595f', 9.8], ['wolfy', 'Mr. Wolfy', '#46526a', 9.4]].forEach(([n, l, c, d], i) => nameTag(t, 84.5 + i * .12, 86.9, l, headOf(n, d), c));
  // healing plus signs around the Hulkbuster, and in the hospital
  const plus = (x, y, s, a, c) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); g.fillStyle = c; g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.moveTo(-8, -26); g.lineTo(8, -26); g.lineTo(8, -8); g.lineTo(26, -8); g.lineTo(26, 8); g.lineTo(8, 8); g.lineTo(8, 26); g.lineTo(-8, 26); g.lineTo(-8, 8); g.lineTo(-26, 8); g.lineTo(-26, -8); g.lineTo(-8, -8); g.closePath(); g.stroke(); g.fill(); g.restore(); };
  if (inn(t, T.heal[0] - .2, T.heal[1] + .4) || inn(t, T.heal2[0], T.heal2[1] + .5)) for (let i = 0; i < 9; i++) { const ph = (t * .8 + i * .37) % 1, [x, y] = proj(hulk.root.position.clone().add(V(-6 + (i * 5) % 13, 3 + (i * 7) % 9 + ph * 5, 4))); plus(x, y, 1.5, Math.sin(ph * PI), '#3aff7a'); }
  if (inn(t, T.ward[0] + .3, T.rise)) WARD.forEach((n, i) => { const ph = (t * .6 + i * .23) % 1, [x, y] = proj(K(wardX(i) + 1.6, -3, 7 + ph * 3)); plus(x, y, 1, Math.sin(ph * PI), '#22b45a'); });
  counter(t, T.spit[0], T.spit[1] + .5, Math.min(100, Math.max(1, Math.ceil(seg(t, ...T.spit) * 100))), 'POISON SPITS', '#8fdc3a');
  counter(t, T.sky[0] + .3, T.rain[0] - .4, Math.min(100, Math.max(1, Math.ceil(seg(t, ...T.sky) * 100))), 'MEGA HAMMERS', '#f2cd37');
  if (t < T.end) { const v = VO.find(v => t >= v.t - .05 && t < v.t + voDur(v) + .45); if (v) pill(v.text, H - 70); }
  if (t >= T.title[0] && t < T.title[1]) {
    const u = seg(q(t), T.title[0], T.title[0] + .25), s = u < 1 ? .6 + .5 * Math.sin(u * PI * .75) : 1, a = 1 - seg(t, T.title[1] - .3, T.title[1]);
    g.save(); g.globalAlpha = a; g.translate(W / 2, 240); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(18,20,26,.55)'; g.beginPath(); g.roundRect(-760, -175, 1520, 330, 40); g.fill();
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 26; g.shadowOffsetY = 6; titleBlock(0, 1);
    g.shadowBlur = 0; g.shadowOffsetY = 0; g.font = '600 36px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, 116); g.restore();
  }
  const ch = CHAPTERS.find(c => t >= c[0] && t < c[0] + 3.2);
  if (ch) {
    const u = seg(q(t), ch[0], ch[0] + .25), a = 1 - seg(t, ch[0] + 2.8, ch[0] + 3.2), dx = (1 - eo(u)) * -500;
    g.save(); g.globalAlpha = a; g.translate(70 + dx, inn(t, 40, 45) || inn(t, 86, 91) ? 200 : 70);
    g.font = '700 30px Fredoka'; const w1 = g.measureText(ch[1]).width; g.font = '600 44px Fredoka'; const w2 = g.measureText(ch[2]).width;
    g.fillStyle = 'rgba(18,20,26,.66)'; g.beginPath(); g.roundRect(0, 0, Math.max(w1, w2) + 120, 124, 26); g.fill(); brickIcon(26, 26, .8, '#ffae2a');
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#f2cd37'; g.font = '700 30px Fredoka'; g.fillText(ch[1], 90, 40);
    g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(ch[2], 90, 88); g.restore();
  }
  burst(t, T.shake + .2, 500, 300, 'RUMBLE!', '#d8c8a8', 1.1); burst(t, T.land, 720, 380, 'BOOM!', '#ffae2a', 1.1); burst(t, T.bonk, 1050, 420, 'BONK!', '#7dff7a', .9);
  burst(t, T.beams[0], 620, 330, 'ZAP!', '#7ff0ff', .8); burst(t, T.hands, 480, 420, 'ZAP!', '#7ff0ff', .7); burst(t, T.eyes, 640, 300, 'ZAP!', '#ff9a9a', .8); burst(t, T.knock, 560, 330, 'OOF!', '#ffd23a', 1.1);
  stamp(t, T.galaxy + .3, 45.3, 'GALAXY MUTATION!', '#7a3fd0', 1060, 720); T.hits.forEach((h, i) => burst(t, h, 660 + i * 60, 330 + (i % 2) * 90, ['BONK!', 'SCRATCH!', 'BOP!'][i], '#ffd23a', .6)); stamp(t, T.heal[0] + .3, 50.2, 'IT HEALED!', '#22b45a', 760, 730);
  burst(t, T.wave, 700, 330, 'WHOOSH!', '#d8b0ff', 1);
  T.grow.forEach((x, i) => burst(t, x, 1300 + i * 40, 420 - i * 70, ['BIG!', 'BIGGER!', 'GIANT!'][i], '#ffd23a', .85)); burst(t, T.punch, 960, 360, 'BOOM!', '#ffae2a', 1.4); stamp(t, T.punch + 1.3, 75.2, 'COLOSSAL PUNCH!', '#e4731b', 1060, 290);
  burst(t, T.fire[0] + .1, 1180, 330, 'ROAR!', '#ffae2a', 1); burst(t, T.howl + .2, 560, 300, 'AWOOOO!', '#c8d8f0', 1.8);
  stamp(t, T.heal2[0] + 1.2, 98, 'STILL STANDING!', '#7a3fd0', 1000, 730);
  burst(t, T.chest[0] + .1, 1000, 330, 'BZZZAP!', '#ffd23a', 1.2); burst(t, T.eyes2[0] + .1, 1100, 330, 'GALAXY EYES!', '#d8b0ff', 1.5);
  for (let i = 0; i < 8; i++) burst(t, T.rain[0] + .35 + i * .58, 620 + (i * 353) % 760, 260 + (i * 97) % 230, ['BONK!', 'BAM!', 'CLONK!', 'POW!'][i % 4], ['#ffd23a', '#ff9a9a', '#7ff0ff'][i % 3], .6);
  burst(t, T.boom, 1000, 360, 'KABOOM!', '#ffae2a', 1.4); stamp(t, T.cheer + .3, T.end - .2, 'WE WON!', '#2fbf4a', 700, 120);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 20!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0]));
  A('creep', T.shake, { d: 3, v: .5 }); for (let k = 0; k < 4; k++) A('thud', T.shake + k * .5, { v: .5 }); A('fall', T.land - .8, { v: .6 }); A('boom', T.land); A('thud', T.land + .1); A('power', 16.6, { d: 2, v: .5 }); A('jet', T.land + .3, { d: 1.6, v: .3 });
  A('zip', T.charge + .2, { v: .6 }); A('whoosh', T.bonk - .3, { v: .6 }); A('bonk', T.bonk); A('sting', 24.5, { v: .6 }); A('beam', T.beams[0], { d: 5.3, v: .7 }); A('zap', T.beams[0]); A('zap', T.hands); A('zap', T.eyes); A('boom', T.knock, { v: .8 }); A('fall', T.knock + .1, { v: .5 }); A('thud', T.down); A('sad', T.down + .5, { v: .5 });
  A('march', T.help - .3, { d: 2.8, v: .6 }); A('horn', T.help, { v: .5 }); for (let k = 0; k < 4; k++) A('step', T.chill + k * .5, { v: .5 }); A('ding', 39.0, { v: .6 });
  A('alarm', 40.6, { d: 1.6, v: .4 }); A('power', T.mut, { d: 2.4, v: .8 }); A('magic', T.mut + .6); A('boom', T.galaxy); A('shimmer', T.galaxy + .2, { v: .9 }); A('stamp', T.galaxy + .3); T.hits.forEach(h => { A('whoosh', h - .25, { v: .4 }); A('thwack', h); }); A('magic', T.heal[0]); A('shimmer', T.heal[0] + .4, { v: .7 }); A('stamp', T.heal[0] + .3);
  A('power', T.wave - .9, { d: .9, v: .6 }); A('boom', T.wave); A('whoosh', T.wave + .1); A('thud', T.wave + .8, { v: .7 }); A('march', T.retreat, { d: 2.7, v: .7 }); A('sad', T.ward[0] + .3, { v: .4 }); for (let k = 0; k < 5; k++) A('ding', T.ward[0] + .6 + k * .8, { v: .22 });
  A('boing', T.rise + .5, { v: .7 }); A('march', T.back, { d: .9, v: .5 }); T.grow.forEach((x, i) => { A('power', x, { d: .5, v: .6 + i * .15 }); A('boing', x, { v: .6 }); A('thud', x + .3, { v: .5 + i * .2 }); }); A('stomp', 67, { d: .6 }); A('roar', 69.2, { v: .5 });
  A('power', T.wind, { d: 1.4, v: .7 }); A('whoosh', T.punch - .3); A('boom', T.punch); A('thwack', T.punch); A('fall', T.punch + .1, { v: .4 }); A('boom', T.punch + 1.1, { v: .7 }); A('stamp', T.punch + 1.3); A('cheer', T.punch + 1.4, { d: 1.8, v: .3 });
  A('horn', T.toast[0], { v: .6 }); A('whoosh', T.toast[0] + .3); A('whoosh', T.toast[0] + 1.1); A('roar', T.fire[0] - .3, { v: .8 }); A('beam', T.fire[0], { d: 1.1, v: .7 }); A('howl', T.howl, { v: .9 }); A('whoosh', T.leap); A('thud', T.leap + .9);
  A('march', T.crew - .2, { d: 1.4, v: .5 }); A('stamp', 83.8); A('cheer', 84.6, { d: 2.2, v: .5 });
  for (let k = 0; k < 24; k++) { A('pop', T.spit[0] + k * .19, { v: .45 }); if (k % 2) A('splat', T.spit[0] + .5 + k * .19, { v: .4 }); } A('ding', T.spit[1] + .1, { v: .8 });
  A('magic', T.heal2[0]); A('shimmer', T.heal2[0] + .5, { v: .8 }); A('power', T.heal2[0], { d: 2.2, v: .5 }); A('stamp', T.heal2[0] + 1.2); A('sad', 97, { v: .4 });
  A('power', T.chest[0] - .8, { d: .8, v: .6 }); A('beam', T.chest[0], { d: 11, v: .55 }); A('zap', T.chest[0]); A('zap', T.eyes2[0]); A('beam', T.eyes2[0], { d: 3, v: .5 }); A('roar', T.fire3[0] - .2, { v: .7 }); for (let k = 0; k < 6; k++) A('boom', T.chest[0] + .8 + k * 1.8, { v: .35 }); A('crack', 110.6, { d: .6, v: .6 });
  A('horn', T.sky[0] - .2, { v: .6 }); for (let k = 0; k < 22; k++) A('pop', T.sky[0] + k * .18, { v: .35 }); A('ding', T.sky[1] + .1, { v: .9 }); A('fall', T.rain[0] - .5, { v: .6 });
  for (let k = 0; k < 26; k++) A(['bonk', 'thwack', 'bonk', 'thud'][k % 4], T.rain[0] + .3 + k * .175, { v: .55 + (k % 3) * .15 });
  A('boom', T.boom); A('crack', T.boom, { d: 1, v: .9 }); A('boom', T.boom + .3, { v: .7 }); A('fall', T.pop + .3, { v: .5 }); A('thud', T.pop + 1.7); A('dizzy', T.pop + 1.9, { v: .5 }); A('jet', T.fly, { d: 3.6, v: .6 }); A('whoosh', T.fly + .2);
  A('stamp', T.cheer + .3); A('cheer', T.cheer, { d: 4, v: .7 }); A('firework', T.cheer + .4, { v: .5 }); A('firework', T.cheer + 1.8, { v: .5 }); A('firework', T.cheer + 3.4, { v: .4 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
