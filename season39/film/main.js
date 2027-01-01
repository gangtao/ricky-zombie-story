// Four New Friends, season thirty-nine (film 40) of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, makeSword, CAST } from './figs.js';
import { makeStars } from './figs2.js';
import { makeBigBeam } from './figs11.js';
import { makePuddle, makeLavaMan, makeLavaMini, makeGuardian, makeWaterKing, makeMonsterTruck, makeEmptyMarket } from './figs38.js';
import { makeAuraFx } from './figs18.js';
import { NORMAL, COOL, makeSky } from './figs21.js';
import { makeConfettiBlast } from './figs22.js';
import { makeSlash, makeChampCrown } from './figs26.js';
import { label } from './figs29.js';
import { makePartyHat } from './figs30.js';
import { makeJohn, makeAnissa, makePandaMaster } from './figs35.js';
import { makeWild } from './figs36.js';
import { makeJosh, makeJack, makeBuffVillager, makeKangaroo, makeBuilding37, makeTownGround, makeDetector, makeMemoStage, makeStand } from './figs37.js';
import { diamondArmor, makeVersusStage } from './figs39.js';
import { makeRockMan, makeRockMini, makeRuins, makeHypno, makeHypnoRings, makeGrassArm, makeSafari, makeDojo, makeScience, makeNinjaKit, makeNinjaSuit, makeFeast, makeHomeServer, makeRemote40 } from './figs40.js';
import * as P from './props.js';
const QS = new URLSearchParams(location.search), LQ = QS.has('lq');
const W = 1920, H = 1080;
await document.fonts.load('600 46px Fredoka'); await document.fonts.load('700 104px Fredoka');
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(LQ ? +QS.get("lq") || 1 : 2); renderer.setSize(W, H);
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, W / H, .5, 4000);
const post = makePost(renderer, scene, camera, W, H, { ssaa: LQ ? +QS.get("lq") || 1 : 2, ao: true, aoRadius: 3.5, aoThickness: 3, aoAmt: .9 });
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
const RC8 = ['#ff4f6a', '#ff9a2a', '#ffd83a', '#3fd05a', '#2a9aff', '#a85aff', '#ff6ad0'];
const DESK = scene.children.filter(o => { let l = false; o.traverse(m => l ||= m.isLight || m.isCamera); return !l; });   // the real desk far below, hidden here
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const PP = [...Array(40)].map((_, i) => i && i < 35 ? +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2) : 0);
const WORLD = {}, put = (pl, m, x, z, y = 0) => { const o = m.root || m; if (!WORLD[pl]) { WORLD[pl] = new THREE.Group(); WORLD[pl].position.copy(N(0, 0)); scene.add(WORLD[pl]); } o.position.set(x, y, z); WORLD[pl].add(o); return m; };
const day = makeSky(480, [[0, '#3a86d8'], [.3, '#6ab4ee'], [.46, '#bfe4f8'], [.54, '#e8f4f4'], [1, '#b8d8b0']], 16), dusk = makeSky(480, [[0, '#2a5aa8'], [.35, '#7a9ad8'], [.5, '#f8d0a0'], [.56, '#fbe4c0'], [1, '#d8c8a0']], 8);
[day, dusk].forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const wildG = put('wild', makeWild(), 0, 0), truckW = put('wild', makeMonsterTruck(), 0, 0); wildG.children.forEach(o => { const { x, z } = o.position; if (x === 15.5 && z === -3) { o.position.x = -27; o.position.z = -12; o.rotation.y = .25; } else if (x && z < 12 && z > -30 && Math.abs(x) > 8 && Math.abs(x) < 50) o.visible = false; });
const vsG = put('vs', makeVersusStage(), 0, 0), hypno = put('vs', makeHypno(), -4.5, 8.5), grass = [0, 1, 2, 3, 4, 5].map(i => put('vs', makeGrassArm(i), 0, 0)); hypno.rotation.y = .8;
const ruin = put('ruin', makeRuins(), 0, 0), puds = [0, 1, 2, 3].map(() => put('ruin', makePuddle(), 0, 0, .3));
const memo = put('memo', makeMemoStage(), 0, 0), dojo = put('memo', makeDojo(), 0, 0), lab40 = put('memo', makeScience(), 0, 0);
const saf = put('saf', makeSafari(), 0, 0), truckS = put('saf', makeMonsterTruck(), 0, 0), srv = put('srv', makeHomeServer(), 0, 0);
const ground = put('city', makeTownGround(), 0, 0), BCOL = [['#e8604a', '#d8503a'], ['#f2b83a', '#e8a82a'], ['#4a9ad8', '#3a8ac8'], ['#5ab86a', '#4aa85a'], ['#a86ad0', '#985ac0'], ['#e87a3a', '#d86a2a'], ['#3ab8b0', '#2aa8a0']]; ground.prints.visible = false; { const s = ground.sign, p = s.parent; p.position.set(-24, 0, -14); p.scale.setScalar(1.3); const l = label(16, 3.4, 'JOHN CITY', '#1d6fd6', '#ffffff'); l.position.set(0, 0, .5); s.add(l); ground.children.forEach(o => { if (o !== p && Math.abs(o.position.x) > 55 && Math.abs(o.position.x) < 62) o.visible = false; }); }
const BX = [-52, -34.5, -17, 0, 17, 34.5, 52]; [[4, 13], [6, 12], [5, 13], [7, 13], [5, 13], [6, 12], [4, 13]].forEach(([n, w], i) => put('city', makeBuilding37(w, 11, n, ...BCOL[i], i), BX[i], -24).set(1, 0)); [6, 8, 7, 9, 7, 8].forEach((n, i) => put('city', makeBuilding37(13, 10, n, ...BCOL[(i + 3) % 7], i + 9), -44 + i * 17.6, -46).set(1, 0));
const MX = -44, market = put('city', makeEmptyMarket(), MX, 5), detS = put('city', makeStand(), 2.6, 21), det = makeDetector(); det.position.y = 2.6; detS.add(det);
const feast = put('city', makeFeast(), MX, 5, 0);
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const crownC = makeChampCrown(); { const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownC.position.y = 2; f.head.add(crownC); reg('ricky', f); }
const first = makeSword(true); first.scale.setScalar(1.8); ACT.ricky.f.arms[1].hand.add(first);
const steveF = makeFig(CAST.steve), armr = diamondArmor(steveF), kit = makeNinjaKit(), suit = makeNinjaSuit(steveF); steveF.head.add(kit); reg('steve', steveF);
reg('john', makeJohn()); reg('jack', makeJack()); reg('josh', makeJosh()); reg('alyssa', makeAnissa()); reg('buff', makeBuffVillager()); reg('kanga', makeKangaroo(), 'fig', { sc: 1.25 }); reg('panda', makePandaMaster(), 'fig', { sc: 1.12 });
const FAM = ['pa', 'ma', 'gpa', 'kid1', 'kid2'], FSC = [1.12, 1.05, 1.05, .8, .74]; ['dad', 'mom', 'gpa', 'kid', 'kid'].forEach((k, i) => reg(FAM[i], makeLavaMan(k, ...[['#ff4a08', '#c8301a'], ['#ff6208', '#e0402a'], ['#e85a1a', '#8a4a3a'], ['#ff7a0a', '#e8501a'], ['#ff900a', '#e8401a']][i]), 'fig', { sc: FSC[i] })); const MIN = ['m1', 'm2']; MIN.forEach((n, i) => reg(n, makeLavaMini(['#ff7000', '#ff4a00'][i]), 'fig', { sc: .62 }));
const GUA = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6']; GUA.forEach((n, i) => reg(n, makeGuardian(i), 'fig', { sc: [1.12, 1.12, 1.05, 1.05, .7, .7][i] })); reg('wk', makeWaterKing(), 'fig', { sc: 1.5 });
const ROCK = ['r1', 'r2', 'r3', 'r4', 'r5']; ROCK.forEach((n, i) => reg(n, i < 3 ? makeRockMan(i, !i) : makeRockMini(i), 'fig', { sc: [1.3, 1.12, 1.1, .64, .6][i] }));
const fr0 = A => makeFig(A);
const FRS = [['#e8b98c', '#e4231b', '#1d2a5a', '#2a1a12'], ['#8a5a3a', '#ffd23a', '#2a4a8a', '#1a1210'], ['#f0c8a0', '#3fa84a', '#5a4632', '#e8a83a'], ['#c99a6e', '#ff6ad0', '#ffffff', '#6a3a1a'], ['#7ac85a', '#2a6a3a', '#26402a', null], ['#e8b98c', '#a85aff', '#26282d', '#3a2a5a'], ['#6a4430', '#ff8a2a', '#26282d', '#1a1210'], ['#b8c4d0', '#5a6a7a', '#3a4450', null], ['#f0c8a0', '#2a9aff', '#8a5a33', '#c8401a'], ['#c99a6e', '#ffffff', '#1f8f8a', '#26282d']], TEN = FRS.map((_, i) => 'f' + i), fSw = [];
FRS.forEach(([s, a, p, h], i) => { const f = makeFig({ skin: s, shirt: a, shirt2: a, sleeves: a, arms: s, pants: p, hair: h, eyes: i === 5 ? 'glasses' : i === 7 ? 'goggles' : 'dots', belt: i % 2 ? '#ffd23a' : '#26282d', shoes: '#26282d', cape: i === 6 ? '#ffd23a' : i === 3 ? '#a85aff' : null, beard: i === 8 ? '#c8401a' : null, beanie: i === 4 ? '#e4231b' : null }); const w = makeSword(i % 3 === 0); w.scale.setScalar(1.1); w.rotation.x = PI / 2 + .3; f.arms[1].hand.add(w); fSw.push(w); reg('f' + i, f, 'fig', { sc: .94 }); });
const CRO = [...COOL, ...NORMAL, CAST.janda, { ...CAST.crewA, shirt: '#2f9e44' }, { ...CAST.ricky, shirt: '#ff6ad0', shirt2: '#ff6ad0', hair: '#c8401a', chest: '#ffffff' }], CR = CRO.map((_, i) => 'c' + i); CRO.forEach((s, i) => reg('c' + i, makeFig(s), 'fig', { sc: .92 }));
reg('spider', makeFig(CAST.spider)); reg('own1', makeFig(CAST.owner)); reg('own2', makeFig({ ...CAST.owner, shirt: '#2f9e44', pants: '#1f4a2a', cape: '#f2cd37', skin: '#c99a6e' })); reg('own3', makeFig({ ...CAST.owner, shirt: '#d8691a', pants: '#5a2a14', cape: '#1d6fd6', skin: '#8a5a3a' }));
const hats = {}; ['kanga', 'buff', 'c0', 'c1', 'c2', 'c3'].forEach((n, i) => { const h = makePartyHat(RC8[i]); h.position.y = n === 'kanga' ? 2.2 : 2; h.scale.setScalar(.8); ACT[n].f.head.add(h); hats[n] = h; });
const diaS = makeSword(true); diaS.scale.setScalar(1.5); diaS.rotation.x = PI / 2 + .25; steveF.arms[1].hand.add(diaS); const remote = makeRemote40(); ACT.john.f.arms[1].hand.add(remote);
const beams6 = ['#ff6ad0', '#7ff0ff', '#3fd05a', '#a85aff', '#5ad0ff', '#ffd23a'].map(c => add(makeBigBeam(c, .6))), fireB = [0, 1, 2, 3, 4].map(() => add(makeBigBeam('#ff7a1a', .8))), jets = [0, 1, 2, 3, 4].map(() => add(makeBigBeam('#3aa8ff', .7))), sciB = add(makeBigBeam('#6aff4a', .5)), beamA = add(makeBigBeam('#ffb52a', 1.5));
const hypR = add(makeHypnoRings()), slash = add(makeSlash('#7ff0ff')), starS = [0, 1, 2, 3].map(() => add(makeStars()));
const auraR = makeAuraFx('#ffd23a', 6), auraS = makeAuraFx('#ff5ad0', 6.4); scene.add(auraR, auraS); [auraR, auraS].forEach(a => a.children[0].material.opacity = .08);
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']), blasts = [0, 1, 2].map(() => makeConfettiBlast(scene, 480));

// ============ helpers ============
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const walkA = (p, t, k, amp = .6, f = 12) => { const s = Math.sin(t * f + k); p.legs = [s * amp, -s * amp]; p.armL = [-s * amp * .7, .1]; p.armR = [s * amp * .7, .1]; return p; };
const arc = (A, B, u, h) => { const v = A.clone().lerp(B, u); v.y += Math.sin(u * PI) * h; return v; };
const cheerA = (p, t, k) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y = (p.y || 0) + Math.abs(Math.sin(t * 6.5 + k)) * .6; return p; };
const glad = (p, n, t, k) => { const ty = ACT[n].type; if (ty === 'fig' || ty === 'plush') cheerA(p, t, k); else { p.y = (p.y || 0) + Math.abs(Math.sin(t * 8 + k)) * 1.0; p.rise = .8; } p.wag = t; p.flap = Math.sin(t * 9) * .6; return p; };
const up = (t, a, b) => ss(clamp(seg(t, a, b), 0, 1));
const pulse = (t, a, d) => { const u = seg(t, a, a + d); return u > 0 && u < 1 ? Math.sin(u * PI) : 0; };
const OFF = { vis: false };
// a timed path through the servers: [t, x, z]; gives the spot, the heading and if it is moving
function path(pts, t) {
  let i = pts.findIndex(p => p[0] > t); if (i < 0) return { x: pts.at(-1)[1], z: pts.at(-1)[2], mv: false }; if (i === 0) return { x: pts[0][1], z: pts[0][2], mv: false };
  const a = pts[i - 1], b = pts[i], u = ss(clamp(seg(t, a[0], b[0]), 0, 1)), d = Math.hypot(b[1] - a[1], b[2] - a[2]); return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), mv: d > .3, dir: Math.atan2(b[1] - a[1], b[2] - a[2]), u };
}



// ============ where everybody is ============
const scared = (p, t, k) => { p.armL = p.armR = [-2.5, -.35]; p.x += Math.sin(t * 38 + k) * .07; p.look = Math.sin(t * 7 + k) * .35; return p; };
const run = (p, t, k) => walkA(p, t * 1.7, k, .95), wave = (p, t, k) => { p.armR = [-2.6 + Math.sin(t * 8 + k) * .3, .35]; return p; }, champ = p => { p.armR = [-2.85, .2]; p.armL = [-.5, .95]; return p; };
const clap = (p, t, k) => { p.armL = p.armR = [-1.25 + Math.sin(t * 13 + k) * .12, -.5 + Math.abs(Math.sin(t * 13 + k)) * .3]; return p; }, crossed = p => { p.armL = p.armR = [-1.15, -.75]; return p; }, huh = p => { p.armL = p.armR = [-1.9, 1]; return p; };
const work = (p, t, k) => { const s = Math.abs(Math.sin(t * 7 + k)); p.armR = [-1.1 - 1.5 * s, -.1]; p.armL = [-1.1, -.3]; p.lean = .1; p.nod = .15; return p; };
const discoP = (p, t, k) => { const b = t * 7.8 + (k % 3), s = Math.sin(b); p.y = (p.y || 0) + Math.abs(Math.sin(b)) * .9; p.roll = (p.roll || 0) + s * .12; p.ry += Math.sin(b / 2) * .5; p.armL = [s > 0 ? -2.8 : -.6, .5]; p.armR = [s > 0 ? -.6 : -2.8, .5]; p.legs = [s * .3, -s * .3]; return p; };
const pl = t => placeAt(t), face = (p, x, z, k = 1) => { p.ry = lerp(0, faceTo(p.x, p.z, x, z), k); return p; };
const raiseP = (p, t, k) => { p.armR = [-2.75 + Math.sin(t * 7 + k) * .12, .1]; p.armL = [-.5, .9]; p.y = (p.y || 0) + Math.abs(Math.sin(t * 7 + k)) * .4; return p; }, joy = (p, n, t, k) => [cheerA, clap, wave, raiseP][k % 4](p, t, k);
const joyM = (p, t, k) => { p.y = (p.y || 0) + Math.abs(Math.sin(t * 7 + k)) * 1.2; p.armL = p.armR = [-2.6 + Math.sin(t * 9 + k) * .2, .5]; return p; };
const hop = (p, a, b, t, t0, d, h) => { const u = clamp(seg(t, t0, t0 + d), 0, 1); p.x = lerp(a[0], b[0], u); p.z = lerp(a[1], b[1], u); p.y = lerp(a[2] || 0, b[2] || 0, u) + Math.sin(u * PI) * h; return u; };
const walkTo = (p, a, b, t, t0, t1, k, f = walkA) => { const u = clamp(seg(t, t0, t1), 0, 1); p.x = lerp(a[0], b[0], u); p.z = lerp(a[1], b[1], u); if (u > 0 && u < 1) { p.ry = faceTo(...a, ...b); f(p, t, k); } return u; };
const swingArm = (p, t, x) => { const a = clamp(seg(t, x - .35, x - .13), 0, 1), b = clamp(seg(t, x - .13, x), 0, 1), c = up(t, x + .15, x + .4); p.armR = [lerp(lerp(lerp(-.6, -3.05, a), -.9, b), -.6, c), 0]; p.lean = (p.lean || 0) + lerp(-.12 * a, .3, b) * (1 - c); return p; };
const throwP = (p, t, x) => { const a = up(t, x - .5, x - .1), b = up(t, x - .06, x + .1); p.armR = [lerp(lerp(-1, -3.3, a), -1.2, b), .1]; p.armL = [-1.2 * a, .3]; p.lean = lerp(-.18 * a, .22, b); return p; };
const S2 = (p, a) => { p.x = a[0]; p.z = a[1]; return p; };
const pop40 = (p, t, x, sc = 1) => { if (t < x) return false; const u = clamp(seg(t, x, x + .45), 0, 1); if (u < 1) { p.scale = Math.max(.01, sc * eo(u)); p.y = (p.y || 0) + Math.sin(u * PI) * 4; } return true; };
const S3 = (p, a, b, t, t0, t1, k, f = walkA) => walkTo(p, a, b, t, t0, t1, k, f);
const SEATS = { john: [2.6, 9, 1.9], ricky: [-.8, 9, -1.6], pa: [-7, 9.6, 1.4], r1: [-10.4, 9.6, -1.4] }, inTruck = (p, n, t, X, Z, base) => { const q = SEATS[n]; p.x = X + q[0]; p.z = Z + q[2]; p.y = q[1] + .9 + Math.sin(t * 11) * .25; p.sit = 1; p.ry = PI / 2; p.scale = (ACT[n].sc || 1) * (n === 'r1' ? .82 : 1); void base; if (n === 'john') p.armL = p.armR = [-1.4, .1]; else { p.armR = [-2.7 + Math.sin(t * 8 + q[0]) * .2, .3]; p.ry = PI / 2 - .5; } return p; };
// ---- out in the wild: the title, and three friends so far
const WF = { ricky: [0, 15.5], john: [-8.5, 13], pa: [8.5, 13], r1: [18, 11.5], m1: [13.5, 18], r4: [24.5, 16] }, TRW = t => lerp(-34, 46, clamp(seg(t, PP[29] - .1, T.safari), 0, 1));
function wildP(p, n, t, k) {
  if (!(n in WF)) return OFF; if (ACT[n].sc) p.scale = ACT[n].sc; S2(p, WF[n]);
  if (t < PP[2]) { if (n[0] === 'r' && n !== 'ricky') return OFF; if (t < 3.3) { const i = { ricky: 0, john: 1, pa: 2, m1: 3 }[n], u = S3(p, [WF[n][0] - 30, WF[n][1] - 8], WF[n], t, .1 + i * .1, 2.9 + i * .1, k); if (u < 1) return p; } p.ry = -p.x * .02; if (t < T.title[1]) return n === 'ricky' ? champ(p) : n === 'm1' ? joyM(p, t, k) : joy(p, n, t, k); return n === 'ricky' ? wave(p, t, k) : p; }
  if (t > PP[29]) return n in SEATS ? inTruck(p, n, t, TRW(t), 0) : OFF; p.ry = -p.x * .02; if (t < T.onemore) { if (n === 'ricky') return t < T.fj ? cheerA(p, t, k) : clap(p, t, k); const x = { john: T.fj, pa: T.fl, m1: T.fl + .2, r1: T.fr, r4: T.fr + .2 }[n]; p.y = 2.2 * pulse(t, x, .45); return t > x ? (MIN.includes(n) || n === 'r4' ? joyM(p, t, k) : wave(p, t, k)) : p; } if (n === 'ricky') { p.armR = [-2.9, .1]; p.armL = [-.5, .95]; return p; } return huh(p);
}
// ---- lava versus sea
const VL = { ricky: [-8, 15], john: [-14, 16.5], pa: [-20, 11], ma: [-26.5, 13], gpa: [-33, 11], kid1: [-20.5, 18.5], kid2: [-27.5, 19], m1: [-34, 18.5], m2: [-15, 21.5] }, VR = { steve: [8, 15], g1: [15, 11], g2: [22, 13], g3: [29, 11], g4: [36, 13.5], g5: [16, 18.5], g6: [24, 19.5], f0: [12, 6.5], f1: [18.5, 6], f2: [25.5, 6.5], f3: [32, 5.5], f4: [38.5, 7.5], f5: [43.5, 12], f6: [30, 17.5], f7: [36.5, 19.5], f8: [9.5, 20.5], f9: [43, 18] };
const JOIN = { ricky: 0, steve: T.now - .25, john: T.against + .75 }; TEN.forEach((n, i) => JOIN[n] = T.ten + .05 + i * .11); GUA.forEach((n, i) => JOIN[n] = T.sea + .05 + i * .14); [...FAM, ...MIN].forEach((n, i) => JOIN[n] = T.lava + .05 + i * .14);
const PAIR = [['steve', 'f0'], ['g1', 'f1'], ['g2', 'f2'], ['g3', 'f3'], ['g4', 'f4'], ['g5', 'f8'], ['g6', 'f6'], ['f7', 'f9']], MATE = {}; PAIR.forEach(([a, b]) => { MATE[a] = [b, 0]; MATE[b] = [a, 1]; }); MATE.f5 = ['f4', 1];
const BK = [...T.bonk, T.bonk[2] + .75, T.bonk[2] + 1.4, T.bonk[2] + 2.05, T.bonk[2] + 2.7], CUT = [0, 1, 2, 3, 4, 5].map(i => T.cut + i * .36), SX = [20.5, 23.5], RX = [-3, 14], TOSS = ['f0', 'f8', 'f1'];
function vsP(p, n, t, k) {
  const l = n in VL, r = n in VR; if (!l && !r) return OFF; const sc = ACT[n].sc || 1; p.scale = sc; S2(p, l ? VL[n] : VR[n]); p.ry = l ? .4 : -.4; const mini = MIN.includes(n), J = () => mini ? joyM(p, t, k) : joy(p, n, t, k); if (!pop40(p, t, JOIN[n], sc)) return OFF; if (t < JOIN[n] + .45 && n !== 'ricky') return p;
  if (t < PP[3]) { if (n === 'ricky') { if (t < T.left) { p.ry = .1; return wave(p, t, k); } if (t < T.now) { p.ry = .1; return huh(p); } if (t < T.seewho) { p.ry = .9; p.y = 1.2 * pulse(t, T.now, .4); return p; } } if (t < T.seewho) return cheerA(p, t, k); p.ry = l ? 1.1 : -1.1; return t > T.seewho + 1.5 ? crossed(p) : (p.armL = p.armR = [-1.3, -.2], p); }
  if (t < PP[4]) { if (t < T.against) return r ? J() : p; if (r) return p; return n === 'ricky' ? champ(p) : J(); }
  if (t < PP[5]) { if (t < T.but4) return r ? J() : (p.look = Math.sin(t * 3 + k) * .5, p); if (r) return huh(p); if (n === 'ricky') { p.y = .6 * Math.abs(Math.sin(t * 5)); return champ(p); } return J(); }
  // the hypnosis machine
  if (n === 'john' && t < PP[7]) { S3(p, VL.john, [-10, 9.5], t, PP[5] - .1, T.dev + .5, k); if (t < T.dev + .5) return p; p.ry = .9; p.armR = [-1.5 + .15 * Math.sin(t * 9), -.1]; if (t > T.own) return cheerA(p, t, k); return p; }
  if (n === 'ricky' && t < PP[7]) { S2(p, [-13.5, 15]); p.ry = .5; return t < T.hyp ? p : t < T.own ? clap(p, t, k) : joy(p, n, t, 0); }
  if (l && t < PP[7]) return t > T.own ? J() : p;
  if (t < T.own) { if (t < T.hyp + .4) { p.y = t > T.hyp ? .8 * pulse(t, T.hyp, .35) : 0; return huh(p); } p.ry = -.5; p.roll = .16 * Math.sin(t * 2.6 + k * .2); p.armL = p.armR = [-1.45, .05]; p.look = 0; p.nod = .1; return p; }
  if (t < PP[7]) { const [m, s] = MATE[n], M = VR[m], A0 = VR[n], u = up(t, T.own, T.bonk[0] - .35), d = Math.hypot(M[0] - A0[0], M[1] - A0[1]); p.x = lerp(A0[0], (A0[0] + M[0]) / 2 + (A0[0] - M[0]) / d * 1.7, n === 'f5' ? u * .4 : u); p.z = lerp(A0[1], (A0[1] + M[1]) / 2 + (A0[1] - M[1]) / d * 1.7, u); face(p, ...M, 1); if (u < 1) { p.armL = p.armR = [-1.45, .05]; return walkA(p, t, k); } const i = BK.findIndex(x => t < x + .2), j = i < 0 ? BK.length - 1 : i; if ((j + s) % 2 === 0) return swingArm(p, t, BK[j]); p.y = 1.6 * pulse(t, BK[j], .3); p.roll = .3 * pulse(t, BK[j], .35); return p; }
  // they fire their beams, and the strongest sword cuts them
  if (t < PP[9]) { if (r) { if (t < T.beams) { p.ry = -.3; p.look = Math.sin(t * 15 + k) * .6 * (t < T.snap + .8 ? 1 : 0); return huh(p); } p.ry = -1.15; if (t > CUT[5] + .1) return scared(p, t, k); p.armR = [-1.55, -.05]; p.armL = [-1.3, -.2]; p.lean = .08; return p; }
    if (n === 'ricky') { if (t < T.sword - .1) { p.ry = .8; if (t > T.beams) p.x += Math.sin(t * 40) * .06; return t > T.beams ? huh(p) : p; } if (t < PP[8]) { p.ry = t < T.sword + .9 ? .15 : .9; if (t < T.sword + .9) return champ(p); p.armR = [-1.5, -.15]; p.armL = [-1.3, -.3]; return p; } p.ry = 1; if (t < T.cut - .3) { p.armR = [-1.5, -.15]; p.armL = [-1.3, -.3]; p.lean = .1; return p; } if (t > CUT[5] + .3) { p.ry = .2; return champ(p); } const x = CUT.find(h => t < h + .12) ?? CUT[5]; return swingArm(p, t, x); } if (t > CUT[5] + .2) return J(); if (t < T.snap + .6 && t < T.beams) return huh(p); return t < T.sword ? scared(p, t, k) : t > PP[8] ? clap(p, t, k) : p; }
  // fire, and the grass that fights
  if (t < PP[10]) { if (FAM.includes(n)) { if (t < T.sci - .2) { p.ry = 1.05; p.armR = [-1.55, -.1]; p.armL = [-1.55, .1]; p.lean = .12; return p; } return J(); } if (n === 'john') { if (t < T.sci) return clap(p, t, k); S3(p, VL.john, [-4, 17.5], t, T.sci - .6, T.sci + .2, k); p.ry = .9; p.armR = [-1.6, -.1]; return p; } if (l) return n === 'ricky' ? (t < T.sci ? champ(p) : cheerA(p, t, k)) : J();
    if (GUA.includes(n) && t > T.grass) { p.ry = -.2; p.armL = p.armR = [-2.7 + .3 * Math.sin(t * 14 + k), .5]; p.roll = .15 * Math.sin(t * 9 + k); p.y = .5 * Math.abs(Math.sin(t * 8 + k)); return p; } if (t < T.sci - .1 && t > T.fire + .5) { p.y = 1.5 * Math.abs(Math.sin(t * 11 + k)); p.legs = [Math.sin(t * 22) * .6, -Math.sin(t * 22) * .6]; p.armL = p.armR = [-2.2, .8]; return p; } return huh(p); }
  // tired friends fly, and the aura
  const ti = TOSS.indexOf(n); if (n === 'steve') { S3(p, VR.steve, SX, t, PP[10] - .1, PP[10] + 1, k, run); if (t < PP[10] + 1) return p; p.ry = -1; if (t < PP[11]) { const h = T.toss.find(x => inn(t, x + .5, x + .95)); if (h) { p.roll = -.5 * pulse(t, h + .5, .45); p.y = 1.5 * pulse(t, h + .5, .4); p.armL = p.armR = [-2.6, .8]; return p; } return t < T.pick ? (p.lean = .3, p.nod = .2, p.armL = p.armR = [-.1, .05], p) : scared(p, t, k); } if (t < PP[12]) { if (t < T.aura + .4) return scared(p, t, k); p.ry = -.3 + t * 2.4; p.y = 1.8 + .6 * Math.sin(t * 9); p.armL = p.armR = [-2.4 + .3 * Math.sin(t * 21), .9]; p.x += Math.sin(t * 43) * .14; return p; } p.ry = -.25; if (t < T.start + .6) { p.sit = 1; p.y = .2; p.roll = .1 * Math.sin(t * 3); p.look = Math.sin(t * 3) * .4; p.armL = p.armR = [-.3, .5]; return p; } p.y = 1.3 * pulse(t, T.start + .6, .4); return raiseP(p, t, k); }
  if (ti >= 0 && t > (ti ? T.toss[ti - 1] + .2 : T.pick + .35)) { const a = ti ? T.toss[ti - 1] + .2 : T.pick + .35, x = T.toss[ti], R = [RX[0] - .1, RX[1], 10.2]; p.scale = sc; if (t < x) { const u = up(t, a, a + .3); p.x = lerp(VR[n][0], R[0] + 2.6, u); p.z = lerp(VR[n][1], R[1], u); p.y = lerp(0, R[2], u) + Math.sin(u * PI) * 2; p.roll = PI / 2 * u; p.ry = 0; return p; } const u = clamp(seg(t, x, x + .5), 0, 1), E_ = [[12, 22], [28.5, 23], [33.5, 21]][ti]; if (u < 1) { p.x = lerp(R[0] + 2.6, SX[0] - 1, u); p.z = lerp(R[1], SX[1], u); p.y = lerp(R[2], 4, u) + Math.sin(u * PI) * 5; p.roll = PI / 2 + u * 9; return p; } S2(p, E_); const v = clamp(seg(t, x + .5, x + .8), 0, 1); p.y = 3.5 * Math.sin(v * PI); p.sit = v; p.ry = -.3; p.roll = .1 * Math.sin(t * 3 + k); return p; }
  if (r) { if (t > PP[12] && t > T.start) { p.ry = -.2; p.sit = 1; return clap(p, t, k); } p.ry = -.25; p.sit = up(t, PP[10] + .1 + (k % 5) * .1, PP[10] + .7 + (k % 5) * .1); p.nod = .25 * p.sit; p.armL = p.armR = [-.35, .35]; p.y = .12 * Math.sin(t * 4 + k); return p; }
  if (n === 'ricky') { if (t < PP[11]) { if (t < T.pick) return champ(p); const u = S3(p, VL.ricky, RX, t, T.pick - .35, T.pick + .25, k, run); if (u < 1) return p; p.ry = .9; const x = T.toss.find(h => t < h + .15) ?? 1e9; if (x > 1e8) return cheerA(p, t, k); const b = up(t, x - .08, x + .1); p.armL = p.armR = [lerp(-3.05, -1.4, b), .15]; p.lean = lerp(-.1, .25, b); return p; } S2(p, RX); if (t < PP[12]) { p.y = 1.5 * up(t, T.anime, T.anime + .7) + .2 * Math.sin(t * 6); p.ry = t < T.aura - .2 ? .15 : .95; if (t < T.aura - .2) { p.armL = p.armR = [-.5 + .1 * Math.sin(t * 30), .75]; return p; } p.armL = p.armR = [-1.55, -.2]; p.lean = .1; return p; } if (t < T.start) { p.ry = .1; p.y = Math.abs(Math.sin(t * 6)) * .7; return champ(p); } const u = S3(p, RX, [14.5, 24], t, T.start - .1, T.start + .7, k); if (u < 1) return p; p.ry = .5; p.armR = [-1.5, .2]; return p; }
  if (n === 'john') p.x = -14; return J();
}
// ---- the ancient ruins
const RT = { ricky: [-13, 16], john: [-19.5, 18], pa: [-19, 10], ma: [-26, 12], kid1: [-26.5, 18], m1: [-32, 15] }, RK = { r1: [6, 6], r2: [14.5, 9.5], r3: [-2.5, 9.5], r4: [10.5, 15], r5: [2, 15.5] }, RW = { g1: [28, 9], g2: [35, 12.5], g3: [29, 17], g4: [42, 8.5], wk: [37, 3] }, DEF = { g1: T.defeat, g3: T.defeat + .45, g2: T.defeat + .9, g4: T.defeat + 1.35 }, KH = T.king + 1, RRY = T.rock - .1;
const RE = { ricky: [-3.5, 16], john: [-10, 17.5], pa: [-9, 10.5], ma: [-16, 12], kid1: [-16.5, 18], m1: [-22, 15], r1: [5, 13], r2: [12.5, 11], r3: [19.5, 12.5], r4: [11.5, 17.5], r5: [17.5, 18] };
function ruinP(p, n, t, k) {
  const a = n in RT, b = n in RK, c = n in RW; if (!a && !b && !c) return OFF; const sc = ACT[n].sc || 1; p.scale = sc; const mini = MIN.includes(n) || n === 'r4' || n === 'r5', J = () => mini ? joyM(p, t, k) : joy(p, n, t, k);
  if (t > PP[16]) { if (c) return OFF; S2(p, RE[n]); p.ry = -p.x * .03; if (n === 'ricky' || n === 'r1') { p.ry = n === 'ricky' ? .9 : -.9; if (t > T.friends + .9) { p.ry *= .2; return n === 'ricky' ? champ(p) : cheerA(p, t, k); } p.armR = [-1.5 + .2 * Math.sin(t * 12), n === 'ricky' ? -.1 : .1]; return p; } return J(); }
  if (a) { const i = Object.keys(RT).indexOf(n); S2(p, RT[n]); if (t < PP[14]) { const u = S3(p, [RT[n][0] - 32, RT[n][1] + 3], RT[n], t, PP[13] - .4 + i * .08, T.famous - .1 + i * .08, k); if (u < 1) return p; if (t < T.noone) { p.ry = PI - .5 - p.x * .01; return n === 'ricky' ? raiseP(p, t, k) : i % 2 ? huh(p) : p; } if (t < RRY + .2) { p.ry = .3; p.look = Math.sin(t * 4 + k) * .6; return p; } p.ry = .7; p.y = 1.4 * pulse(t, RRY + .2, .4); return n === 'ricky' ? huh(p) : scared(p, t, k); }
    const lav = n !== 'ricky' && n !== 'john'; p.ry = .9; if (t < T.both) { p.armR = [-1.6, -.2]; return t < T.water + .8 ? huh(p) : p; } if (t < PP[15]) { if (lav) { p.ry = .5; p.armL = p.armR = [-2, -.5]; p.x += Math.sin(t * 36 + k) * .1 - 1.5 * up(t, T.both, T.both + .5); p.lean = -.15; return p; } return t > T.trouble ? (n === 'ricky' ? (p.armR = [-1.6, -.2], p) : huh(p)) : huh(p); }
    if (n === 'ricky') { const tg = [T.help, ...Object.values(DEF).map(x => x - .1)], X = [[-13, 16], [23.5, 11], [24, 17.5], [30.5, 14], [37.5, 10]]; if (t < T.defeat - .6) { S3(p, RT.ricky, [18, 14], t, PP[15], T.defeat - .7, k, run); return p; } void tg; if (t < T.king - .2) { const E_ = Object.values(DEF), j = E_.findIndex(x => t < x + .2), q = j < 0 ? 3 : j, x = E_[q], A0 = q ? X[q] : [18, 14]; hop(p, A0, X[q + 1], t, x - .32, .26, 3); p.ry = PI / 2; return swingArm(p, t, x); } if (t < KH + .5) { const u = hop(p, [37.5, 10], [30.5, 7], t, T.king - .1, .6, 3); if (u >= 1) { const v = hop(p, [30.5, 7], [33, 7], t, KH - .6, .6, 11); void v; } p.ry = PI / 2 + .2; return swingArm(p, t, KH); } S2(p, [33, 9]); p.ry = -.2; return champ(p); }
    S3(p, RT[n], [RT[n][0] + 22, RT[n][1] + (lav ? -1 : 0)], t, PP[15] + .1 + i * .05, T.defeat - .4, k, run); if (t < T.defeat - .4) return p; p.ry = 1.15; if (t > KH + .4) { p.ry = .2; return J(); } p.armR = [-1.55, -.1]; p.armL = [-1.5, .1]; return p; }
  if (b) { const i = ROCK.indexOf(n), x = RRY + i * .13; S2(p, RK[n]); if (t < x) return OFF; p.y = lerp(-12, 0, eo(clamp(seg(t, x, x + .6), 0, 1))); p.ry = -.5; if (t < PP[14]) { if (t < x + .7) return p; p.armL = p.armR = [-2.5 + .15 * Math.sin(t * 9 + k), .9]; return p; } p.ry = .9; if (t < T.both) return huh(p); if (t < PP[15]) { p.x += Math.sin(t * 34 + k) * .1 - 1.2 * up(t, T.both, T.both + .5); p.lean = -.2; p.armL = p.armR = [-2, -.5]; if (t > T.trouble) { p.ry = -.5; p.armR = [-2.8 + Math.sin(t * 12) * .3, .3]; } return p; } if (t < KH + .3) { p.ry = .8; return clap(p, t, k); } p.ry = .1; return J(); }
  const i = Object.keys(RW).indexOf(n); S2(p, RW[n]); if (t < PP[14]) return OFF; if (t < T.water + .9) { const u = S3(p, [RW[n][0] + 26, RW[n][1]], RW[n], t, PP[14] + i * .08, T.water + .7 + i * .04, k); if (u < 1) return p; } p.ry = -1.15; const x = DEF[n]; if (x && t > x) { const u = clamp(seg(t, x, x + .55), 0, 1); if (u >= 1) return OFF; p.y = Math.sin(u * PI) * 7; p.x += u * 7; p.roll = -u * 9; p.scale = sc * (1 - u * .8); return p; } if (n === 'wk' && t > KH) { const u = up(t, KH, KH + .5); p.scale = lerp(1.5, .42, u); if (t < KH + .9) { p.roll = .3 * Math.sin(t * 20) * (1 - u); p.ry = -.4; return huh(p); } p.x += 30 * seg(t, KH + .9, KH + 2.6); p.ry = PI / 2; return run(p, t, k); }
  if (t < T.both - .1) { if (n === 'wk') return champ(p); return p; } p.armR = [-1.55, -.05]; p.armL = [-1.2, -.3]; p.lean = .08; return p;
}
// ---- John City and the lie detector
const HOT = [-6.5, 20], SUS = [['josh', PP[18], PP[20], T.tr1], ['jack', PP[20], PP[21], T.tr2], ['kanga', PP[21], PP[22], T.tr3], ['buff', PP[22], PP[23], T.tr4], ['steve', PP[23], 1e9, 1e9]], WT = [[-14.5, 15], [-14.5, 15], [-21.5, 18], [-28.5, 14], [-35, 18]], CL = [[26, 15.5], [32.5, 18], [39.5, 13.5], [46.5, 17], [0, 0]], CMK = { ricky: [MX - .5, 16], john: [MX + 5, 18], josh: [MX - 7, 19], jack: [MX - 13.5, 16], kanga: [MX + 11.5, 16], buff: [MX + 18.5, 18], steve: [MX + 24, 15], alyssa: [MX - 19, 19] };
const RCH = [3, 25.5];
function cityP(p, n, t, k) {
  if (!(n in CMK)) return OFF; if (ACT[n].sc) p.scale = ACT[n].sc;
  if (inn(t, T.mag, PP[27])) { if (n !== 'steve') return OFF; const u = seg(t, T.mag + .2, PP[27] - .5), s = clamp(u, 0, 1) * 5, j = Math.floor(s), f = s - j, D = j % 2 ? -1 : 1; p.x = MX + D * lerp(-19, 19, f); p.z = 10.6; p.y = 1.4 * Math.abs(Math.sin(t * 13)); p.ry = D * 1.25; p.lean = .35; p.armR = [-2 + .5 * Math.sin(t * 26), -.3]; p.armL = [-2 - .5 * Math.sin(t * 26), -.3]; p.legs = [Math.sin(t * 24) * .9, -Math.sin(t * 24) * .9]; if (u > 1) { S2(p, [MX, 15]); p.ry = 0; p.lean = 0; p.y = 0; p.armL = p.armR = [-.7, -.5 + .1 * Math.sin(t * 9)]; p.legs = [0, 0]; } return p; }
  if (t < T.det - .3) { S2(p, CMK[n]); if (t < T.who) { face(p, MX, 4, .55); return n === 'ricky' ? huh(p) : p; } p.ry = -(p.x - MX) * .01; if (n === 'steve') { p.look = Math.sin(t * 9) * .7; p.armL = p.armR = [-.1, .1]; return p; } return n === 'ricky' ? huh(p) : scared(p, t, k); }
  if (n === 'alyssa') { S2(p, [-42, 15]); p.ry = .6; return t > PP[27] ? clap(p, t, k) : p; }
  const gr = SUS.some(s => inn(t, s[3], s[2])), won = t > PP[27];
  if (n === 'ricky') { if (inn(t, PP[24], PP[25])) { S2(p, RCH); p.ry = .05; if (t < T.champ) return p; const h = [T.champ, ...T.rk].reduce((a, x) => a + pulse(t, x, .35), 0); p.y = 1.2 * h; return champ(p); } S2(p, [12.5, 20]); face(p, ...HOT, .65); if (gr) return cheerA(p, t, k); if (inn(t, T.itwas, PP[26])) { p.armR = [-1.65, -.35]; p.lean = .12; p.y = 1.4 * pulse(t, T.itwas, .4); return p; } if (won) { p.ry = .05; return raiseP(p, t, k); } return t > PP[26] ? huh(p) : p; }
  if (n === 'john') { S2(p, [19, 20]); face(p, 0, 20, .7); if (gr || won) return joy(p, n, t, 1); if (inn(t, T.sciency, T.memo[8])) { p.ry = -.2; p.armR = [-2.4, .4]; p.armL = [-.5, .9]; return p; } return p; }
  const i = SUS.findIndex(s => s[0] === n), s = SUS[i]; if (t < s[1]) { const j = SUS.findIndex(q => t < q[2]), w = Math.max(0, i - Math.max(0, j)); S2(p, WT[Math.min(4, Math.max(1, w))]); p.ry = .5; if (n === 'steve') p.look = Math.sin(t * 8) * .6; return p; }
  if (t > s[2]) { S2(p, CL[i]); p.ry = -.5; if (inn(t, T.itwas, PP[26])) { p.y = 1.3 * pulse(t, T.itwas + .1, .4); return huh(p); } return gr || won ? joy(p, n, t, k) : t < s[2] + 1 ? cheerA(p, t, k) : p; }
  S2(p, HOT); p.ry = .15; if (t > s[3]) return cheerA(p, t, k);
  if (n === 'josh') { if (t < T.okay) { p.armR = [-1.2 + .3 * Math.sin(t * 7), .8]; p.look = Math.sin(t * 5) * .3; return p; } if (t < PP[19]) { p.armL = p.armR = [-2.3, .7]; p.y = .7 * pulse(t, T.okay, .4); return p; } p.nod = .1 * Math.sin(t * 9); if (t > T.healthy) { p.armL = p.armR = [-2.3, 1.1]; return p; } return wave(p, t, k); }
  if (n === 'jack') { p.armR = [-1.3 + .2 * Math.sin(t * 7), .8]; p.armL = [-1.3, .8]; p.nod = .1 * Math.sin(t * 8); return p; } if (n === 'kanga') { p.y = t < T.party - .7 ? 0 : 1.6 * Math.abs(Math.sin(t * 7)); return huh(p); } if (n === 'buff') { if (t > T.imbuff) { const q = Math.floor(t * 2.5) % 2; p.armL = p.armR = q ? [-2.6, 1.1] : [-1.9, 1.35]; p.y = .4 * Math.abs(Math.sin(t * 7)); return p; } return wave(p, t, k); }
  if (t < PP[24]) { p.look = Math.sin(t * 9) * .55; p.armL = p.armR = [-1.3, .8]; p.y = 1.2 * pulse(t, T.steve, .35); return p; } if (t < T.itwas) { p.look = Math.sin(t * 7) * .6; p.x += Math.sin(t * 30) * .05; return p; } if (t < PP[26]) { p.y = 1.6 * pulse(t, T.itwas, .4); return huh(p); } if (won) { p.nod = .25; p.armL = p.armR = [-1.4, -.5]; p.ry = .35; return p; } if (t < T.sciency) { p.nod = .2; p.armL = p.armR = [-.9, -.5]; return p; } p.ry = .9; p.armR = [-1.6, -.3]; return p;
}
// ---- memories
const CHOPS = [T.karate + .9, T.karate + 1.7, T.karate + 2.5, T.karate + 3.3, T.karate + 4.1], DN40 = { kanga: [-5, 8], buff: [5, 8], c0: [-13, 5], c1: [13, 5], c2: [-10, 13], c3: [11, 13] };
const dance = (p, t, k) => { const b = t * 2.3 + k * .5, i = Math.floor(b) % 4, f = b % 1; p.y = 1.3 * Math.sin(f * PI); p.ry = [0, .6, 0, -.6][i]; p.armL = i % 2 ? [-2.8, .4] : [-.6, 1]; p.armR = i % 2 ? [-.6, 1] : [-2.8, .4]; p.roll = [.12, -.12][i % 2]; return p; };
function memoP(p, n, t, k) {
  const M = T.memo, i = [0, 2, 4, 6, 8].findIndex(j => inn(t, M[j], M[j + 1])); if (ACT[n].sc) p.scale = ACT[n].sc;
  if (i === 0) { if (n !== 'jack') return OFF; S2(p, [-13, 9]); p.ry = .7; p.y = .8 * Math.abs(Math.sin(t * 9)); p.legs = [.2, -.2]; p.armL = p.armR = [-.9, -.5]; p.look = Math.sin(t * 6) * .4; return p; }
  if (i === 1 || i === 2) { if (!(n in DN40) || i === 1 && n === 'buff') return OFF; S2(p, DN40[n]); return dance(p, t, k); } if (n !== 'steve') return OFF;
  const kar = (p, L_) => { const x = L_.find(h => t < h + .3) ?? L_.at(-1), j = L_.indexOf(x), s = j % 2; if (t > L_.at(-1) + .3) { p.ry = .1; p.armL = [-1.2, -.6]; p.armR = [-1.2, .6]; return p; } if (t < x - .4) { p.armL = [-1.5, -.3]; p.armR = [-1, .5]; p.legs = [.3, -.3]; return p; } const u = clamp(seg(t, x - .4, x), 0, 1); if (s) { p.legs = [0, -1.7 * pulse(t, x - .3, .6)]; p.roll = -.2 * pulse(t, x - .3, .6); p.armL = [-1.4, .6]; p.armR = [-1.2, .9]; p.ry += u * PI * 2 * (L_.length > 4 && j === 3 ? 1 : 0); return p; } return swingArm(p, t, x); };
  if (i === 3) { S2(p, [3.6, 7]); p.ry = PI / 2 - .25; if (t > T.powers + 1.6) { p.x = 0; p.ry = .1; } return kar(p, CHOPS); }
  if (t < T.gave) { S2(p, [1, 9.5]); p.ry = .3; const s = Math.sin(t * 9); p.armR = [-1.5 + .4 * s, -.2]; p.armL = [-1.5 - .4 * s, .1]; p.nod = .1; return p; } if (t < T.ninja - .12) { S2(p, [-1, 11]); p.ry = .05; if (t < T.gave + .5) { p.y = 2 * pulse(t, T.gave, .4); return huh(p); } p.look = Math.sin(t * 12) * .5; p.armL = p.armR = [-.9, .9]; return p; }
  S2(p, [0, 9]); const a = T.ninja; if (t < a + .6) { p.ry = (t - a) * 14; p.armL = p.armR = [-1.5, .9]; return p; } p.ry = .2; if (t < T.better) return kar(p, [a + 1]); p.armL = [-1.5, t % .8 < .4 ? .9 : .2]; p.armR = [-1.5, t % .8 < .4 ? .2 : .9]; p.look = Math.sin(t * 5) * .6; return p;
}
// ---- the safari and the Panda Master
const TRS = t => lerp(-74, -10, eo(clamp(seg(t, T.safari - .1, PP[30] - .6), 0, 1))), SF = { ricky: [1, 14], john: [-6, 16], pa: [-12.5, 13], r1: [-20, 15.5] }, PDA = [11.5, 12];
function safP(p, n, t, k) {
  if (ACT[n].sc) p.scale = ACT[n].sc; if (n in SF) { if (t < PP[30]) return inTruck(p, n, t, TRS(t), 1); S2(p, SF[n]); const i = Object.keys(SF).indexOf(n), u = clamp(seg(t, PP[30] + i * .06, PP[30] + .5 + i * .06), 0, 1); p.y = 7 * (1 - u) * (1 - u); p.ry = .8; if (t < T.main) return t < T.panda + 1 ? p : wave(p, t, k); if (t < T.four) { return i % 2 ? cheerA(p, t, k) : clap(p, t, k); } p.ry = -p.x * .012; if (n === 'ricky') { p.y = 1.5 * pulse(t, T.four, .4); return raiseP(p, t, k); } return joy(p, n, t, i % 2 ? 3 : 0); }
  if (n !== 'panda') return OFF; const u = clamp(seg(t, T.panda - .2, T.panda + .9), 0, 1); p.x = lerp(20, PDA[0], u); p.z = lerp(-9, PDA[1], u); p.y = Math.sin(u * PI) * 9; if (t < T.panda - .2) { p.y = -14; return OFF; } if (u < 1) { p.ry = -.5; p.roll = 0; p.armL = p.armR = [-2.4, 1]; return p; } p.ry = -.45; if (t < T.main) { p.armL = p.armR = [-1.3, -.55]; p.lean = .2 * pulse(t, T.panda + 1.1, .8); return p; } p.ry = -.15; if (t < T.four) { const q = Math.floor((t - T.main) * 1.6) % 3; p.y = .7 * Math.abs(Math.sin((t - T.main) * 1.6 * PI)); p.armL = [[-1.5, .2], [-2.6, .9], [-.4, 1.1]][q]; p.armR = [[-2.6, .6], [-1.4, -.2], [-1.5, 1.2]][q]; p.legs = q === 1 ? [-1, 0] : [0, 0]; return p; } return raiseP(p, t, k);
}
// ---- Ricky's server
const HS = { spider: [7, 13], own1: [-7.5, 11.5], own2: [-13.5, 13], own3: [13.5, 11.5] }, CRP = CR.map((_, i) => { const s = i % 2 ? 1 : -1, j = i >> 1; return [s * (20 + (j % 3) * 7), 5 + Math.floor(j / 3) * 7 + (j % 3) * 1.6]; }), CRF = CR.map((_, i) => i % 4 === 0 ? [-45, -11] : i % 4 === 1 ? [45, -11] : i % 4 === 2 ? [-26.5, -21] : [26.5, -21]), NEWF = { john: [-5, 19], pa: [5.5, 19.5], r1: [14, 18.5], panda: [-12.5, 19], m1: [20, 21], r4: [-18.5, 21.5] }, NFT = { john: 0, panda: .15, pa: .3, r1: .45, m1: .6, r4: .7 };
function srvP(p, n, t, k) {
  const sc = ACT[n].sc || 1; p.scale = sc; const on = (x, z) => x * x + (z - 4) * (z - 4) < 210 ? 1.1 : 0;
  if (n === 'ricky') { const u = S3(p, [-30, 24], [0, 14], t, PP[31] - .2, T.old - .1, k); p.y = on(p.x, p.z); if (u < 1) return p; p.ry = .1; if (t < T.spider - .2) { p.ry = .7; return cheerA(p, t, k); } if (t < T.owners) { p.ry = .9; p.armR = [-1.9, .2]; return p; } if (t < PP[32]) { p.ry = -.7; return wave(p, t, k); } if (t < T.vstrong) { p.ry = .1; p.look = Math.sin(t * 2) * .7; return huh(p); } if (t < PP[33]) { p.y += .8 * Math.abs(Math.sin(t * 5)); return champ(p); } return t > T.see ? wave(p, t, k) : t < T.join + 1.2 ? clap(p, t, k) : champ(p); }
  if (n in HS) { S2(p, HS[n]); p.ry = -p.x * .04; const x = n === 'spider' ? T.spider : T.owners + (n.charCodeAt(3) - 49) * .15; if (n === 'spider') { const a = [7, 13, 22], u = clamp(seg(t, x - .35, x + .25), 0, 1); if (t < x - .35) return OFF; p.y = lerp(a[2], 1.1, u * u); if (u < 1) { p.armL = p.armR = [-2.8, .3]; return p; } if (t < T.owners) { p.ry = -.9; p.armL = [-1.9, .2]; return p; } } else { p.y = 1.1; if (!pop40(p, t, x, sc)) return OFF; if (t < x + .5) return p; } p.y = on(p.x, p.z); if (t > T.see) return wave(p, t, k); return inn(t, T.vstrong, PP[33]) ? champ(p) : joy(p, n, t, k); }
  const ci = CR.indexOf(n); if (ci >= 0) { const a = PP[32] + .1 + ci * .14, u = S3(p, CRF[ci], CRP[ci], t, a, a + 1.9, k, run); if (t < a) return OFF; if (u < 1) return p; p.ry = -p.x * .012; if (inn(t, T.vstrong, PP[33])) { const q = Math.floor((t - T.vstrong) * 2.2 + ci * .5) % 2; p.armL = p.armR = q ? [-2.6, 1.1] : [-1.9, 1.35]; p.y = .8 * Math.abs(Math.sin(t * 7 + ci)); return p; } return t > T.see ? wave(p, t, k) : joy(p, n, t, k); }
  if (n in NEWF) { const B = NEWF[n], a = PP[33] + NFT[n], A0 = [B[0] > 0 ? 44 : -44, 29], u = S3(p, A0, B, t, a, a + 1.5, k, run); if (t < a) return OFF; if (u < 1) return p; p.ry = -p.x * .015; p.y = 0; return t > T.see ? (sc < .7 ? joyM(p, t, k) : wave(p, t, k)) : sc < .7 ? joyM(p, t, k) : joy(p, n, t, k); } return OFF;
}
const PLP = { wild: wildP, vs: vsP, ruin: ruinP, city: cityP, memo: memoP, saf: safP, srv: srvP };
function actorPose(n, t, pl_) { const A = ACT[n], k = A.k; const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25; return PLP[pl_](p, n, t, k); }
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return (f.arms[i].hand).localToWorld(V(0, dy, 0)); };

// ============ state ============
const LOOK = { wild: ['#fff0d0', 2.8, 2.5, .55, .5], vs: ['#fff0e8', 2.5, 2.4, .5, .5], ruin: ['#fff0d0', 2.8, 2.5, .55, .5], city: ['#fff4e0', 2.8, 2.6, .55, .55], memo: ['#fff0e0', 2.4, 2.4, .5, .6], saf: ['#ffe8b8', 2.9, 2.5, .55, .5], srv: ['#fff4e0', 2.8, 2.6, .55, .55] };
const verdict = t => { if (inn(t, T.itwas, PP[26])) return 3; if (t > PP[27]) return 2; for (const s of SUS) if (inn(t, s[3], s[2])) return 2; return t > PP[18] ? 1 : t > T.det ? 1 : 0; };
function state(t0) {
  const t = q(t0), st = shotAt(t0), P_ = pl(t0), [kc, ki, so, env, hl] = LOOK[P_], in_ = k => P_ === k;
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = so; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl); dusk.visible = in_('saf'); day.visible = !dusk.visible; for (const k in WORLD) WORLD[k].visible = k === P_; DESK.forEach(o => o.visible = false);
  if (in_('wild')) { const on = t0 > PP[29]; truckW.visible = on; truckW.position.x = TRW(t); truckW.set(t0, TRW(t0), .35 * Math.sin(t0 * 11)); }
  if (in_('vs')) { vsG.set(t0); const k = eo(clamp(seg(t0, T.dev - .1, T.dev + .25), 0, 1)) * (1 - up(t0, PP[7], PP[7] + .3)); hypno.visible = k > .01 && t0 > T.dev - .1; hypno.scale.setScalar(Math.max(.01, k)); hypno.set(t0, up(t0, T.hyp - .3, T.hyp)); grass.forEach((g, i) => { const A = VR[GUA[i]]; g.position.set(A[0], 0, A[1]); g.set(t0, up(t0, T.grass - .1 + i * .12, T.grass + .8 + i * .12) * (1 - up(t0, PP[10], PP[10] + .5)) * (i > 3 ? .7 : 1), up(t0, T.grass + .7, T.grass + 1.3)); }); }
  if (in_('ruin')) puds.forEach((o, i) => { const n = GUA[i], x = DEF[n] + .5; o.visible = t0 > x; o.position.set(RW[n][0] + 6, .15, RW[n][1]); o.scale.setScalar(Math.max(.01, 1.1 * up(t0, x, x + .35))); });
  if (in_('memo')) { const M = T.memo, kar = inn(t0, M[6], M[7]) || t0 > T.ninja - .12, sc_ = t0 > M[8] && !kar; memo.show(t0 < M[1] ? 'jack' : t0 < M[5] ? 'josh' : 'none', t0); dojo.visible = kar; lab40.visible = sc_; if (kar) { const c = CHOPS.filter(x => t0 > x).pop(), u = t0 > T.ninja - .12 ? up(t0, T.ninja + 1, T.ninja + 1.15) : c === undefined ? 0 : up(t0, c, c + .1) * (1 - up(t0, c + .45, c + .6)); dojo.set(u); } if (sc_) lab40.set(t0); memo.sets.jack.door.rotation.y = -.05 * Math.abs(Math.sin(t0 * 17)) * (Math.sin(t0 * 3) > .2 ? 1 : 0); }
  if (in_('saf')) { saf.set(t0); truckS.position.x = TRS(t); truckS.position.z = 1; truckS.set(t0, TRS(t0), t0 < PP[30] - .6 ? .35 * Math.sin(t0 * 11) : 0); } if (in_('srv')) srv.set(t0);
  if (in_('city')) { const fl = inn(t0, T.mag, PP[27]); ground.visible = true; market.visible = true; feast.visible = fl; market.traverse(o => { if (o.isMesh && o.position.y === 2 && Math.abs(o.position.z - 2.56) < .001) o.visible = !fl; }); feast.set(Math.ceil(feast.n * (1 - clamp(seg(t0, T.mag + .3, PP[27] - .6), 0, 1)))); const dk = eo(clamp(seg(t0, T.det - .3, T.det + .05), 0, 1)); detS.visible = t0 > T.det - .3 && !fl; detS.scale.setScalar(Math.max(.01, dk)); det.set(t0, verdict(t0)); }
  // what everybody wears and holds
  crownC.visible = true; remote.visible = in_('vs') && (inn(t0, T.dev, PP[7]) || inn(t0, T.sci - .4, PP[10])); armr.set(in_('vs'), in_('vs')); const nin = t0 > T.ninja - .12 && inn(t0, T.memo[8], PP[28]); suit.set(nin && !(in_('city') && t0 > PP[27])); kit.band.visible = nin || in_('memo') && inn(t0, T.memo[6], T.memo[7]); kit.mask.visible = nin && !(in_('city') && t0 > PP[27]);
  diaS.visible = in_('vs') && t0 < PP[10]; fSw.forEach(w => w.visible = in_('vs') && t0 < PP[10]); for (const n in hats) hats[n].visible = in_('memo') || in_('srv') && n[0] === 'c'; first.visible = in_('vs') && inn(t0, T.sword - .1, PP[10] - .1) || in_('ruin') && inn(t0, PP[15], PP[16] - .2); const fw = in_('vs') && (inn(t0, T.sword + .9, CUT[5] + .3)) || in_('ruin') && t0 < KH + .5; first.rotation.x = fw ? PI / 2 + .35 : PI + .15;
  Object.entries(ACT).forEach(([n, a]) => { const r = actorPose(n, t, P_); a.f.pose({ ...W3(r), t: t0, blink: r.blink || blink(t, a.k) }); if (a.f.tick) a.f.tick(t0); if (a.f.stone) a.f.stone(in_('ruin') && !GUA.includes(n) && n !== 'wk' && inn(t0, T.both + .2, PP[15] + .2) ? .45 : 0); }); { const kf = ACT.kanga.f; kf.tail.rotation.y = Math.sin(t0 * 5) * .3; kf.joeys.forEach((j, i) => { j.position.y = 1.25 + (Math.max(0, Math.sin(t0 * 5 + i * 2.4)) * .35 - .1); }); } GUA.forEach(n => ACT[n].f.tri.visible = t0 < T.grass || in_('ruin')); ACT.josh.f.coat.visible = ACT.josh.f.gog.visible = true;
  // beams
  const chest = (n, h = 4.4) => ACT[n].f.root.position.clone().add(V(0, h * (ACT[n].sc || 1), 0)), O = V(0, 0, 0), Z1 = V(0, 0, 1), offB = b => b.update(O, Z1, 0), SWD = () => ACT.ricky.f.root.position.clone().add(V(3.2, 6, 1.4)), R0 = ACT.ricky.f.root.position, S0 = ACT.steve.f.root.position;
  [...beams6, ...fireB, ...jets, sciB, beamA].forEach(offB);
  if (in_('vs')) { const who = ['steve', 'g1', 'f1', 'g5', 'g2', 'f8'];
    if (inn(t0, T.beams + .15, CUT[5] + .1)) beams6.forEach((b, i) => { const x = CUT[i], a = T.beams + .15 + i * .07; if (t0 < a || t0 > x + .12) return; const A = handOf(who[i], 1, -.8), held = t0 > T.sword - .1 && t0 < PP[8] - .3, E1 = t0 < PP[8] ? N(-4.5, 17 - i * 1.6, 1.2 + i * .8) : SWD().add(V(0, (i - 2.5) * .5, 0)), g_ = eo(clamp(seg(t0, a, a + .3), 0, 1)) * (1 - clamp(seg(t0, x, x + .12), 0, 1)), h = held ? .45 + .1 * Math.sin(t0 * 30 + i) : 1; b.update(A, A.clone().lerp(E1, g_), h, t0 + i); });
    if (inn(t0, T.fire, T.sci - .15)) FAM.forEach((n, i) => { const a = T.fire + i * .12, g_ = eo(clamp(seg(t0, a, a + .35), 0, 1)) * Math.min(1, (T.sci - .15 - t0) / .15); if (g_ <= 0) return; const A = handOf(n, 1, -.7).lerp(handOf(n, 0, -.7), .5); fireB[i].update(A, A.clone().lerp(N([10, 20, 27, 15, 24][i], [13, 8, 8, 19, 16][i], .8), g_), .9, t0 + i); });
    if (inn(t0, T.sci + .2, T.grass + 1)) { const A = handOf('john', 1, -3), g_ = eo(clamp(seg(t0, T.sci + .2, T.sci + .6), 0, 1)); sciB.update(A, A.clone().lerp(N(21 + 7 * Math.sin(t0 * 3), 14, .4), g_), Math.min(1, (T.grass + 1 - t0) / .2), t0); }
    if (inn(t0, T.aura - .1, PP[12])) { const A = handOf('ricky', 1, -.7).lerp(handOf('ricky', 0, -.7), .5), g_ = eo(clamp(seg(t0, T.aura - .1, T.aura + .3), 0, 1)); beamA.update(A, A.clone().lerp(chest('steve'), g_), Math.min(1, (T.aura + 1.5 - t0) / .2) > 0 ? Math.min(1, (T.aura + 1.5 - t0) / .2) : 0, t0); } }
  if (in_('ruin')) { if (inn(t0, T.both, PP[15] + .25)) { const J_ = [['g1', 'r1'], ['g2', 'r2'], ['g3', 'pa'], ['g4', 'r3'], ['wk', 'ma']]; J_.forEach(([a, b], i) => { const x = T.both + i * .18, g_ = eo(clamp(seg(t0, x, x + .35), 0, 1)) * Math.min(1, (PP[15] + .25 - t0) / .2); if (g_ <= 0) return; const A = handOf(a, 1, -1).add(V(-1.4, .4, .3)); jets[i].update(A, A.clone().lerp(chest(b, 3.6), g_), a === 'wk' ? 1.5 : 1, t0 + i); }); }
    if (inn(t0, T.defeat - .3, KH + .2)) ['pa', 'ma', 'kid1'].forEach((n, i) => { const tg = Object.entries(DEF).find(x => t0 < x[1] + .05)?.[0] ?? 'wk', k = .7 + .3 * Math.sin(t0 * 20 + i); const A = handOf(n, 1, -.7).lerp(handOf(n, 0, -.7), .5); fireB[i].update(A, chest(tg, 3.4 + i * .5), k, t0 + i); }); }
  hypR.set(N(-4.5 + 2, 8.5 + 1.5, 9.4), N(30, 13, 5), t0, in_('vs') ? up(t0, T.hyp - .1, T.hyp + .4) * (1 - up(t0, T.own + .2, T.own + .9)) : 0);
  // slashes and dizzy stars
  { slash.visible = false; const L_ = in_('vs') ? CUT.map((x, i) => [x, -3.6, 16, 6, i % 2]) : in_('ruin') ? [...Object.entries(DEF).map(([n, x], i) => [x, RW[n][0], RW[n][1] + 1.5, 5.4, i % 2]), [KH, 37, 6, 9, 0]] : in_('memo') ? CHOPS.filter((_, i) => i % 2 === 0).map(x => [x, 8, 8, 6, 0]) : []; const s = L_.find(x => inn(t0, x[0] - .06, x[0] + .16)); if (s) { const u = seg(t0, s[0] - .06, s[0] + .16); slash.visible = true; slash.position.copy(N(s[1], s[2], s[3])); slash.rotation.set(0, 0, (s[4] ? -1 : 1) * lerp(1.2, -1.2, u)); slash.scale.setScalar(s[0] === KH ? 1.3 : .75); slash.fade(1 - u); }
    const who = in_('vs') ? inn(t0, T.bonk[0], PP[7]) ? ['steve', 'g2', 'f4', 'f1'] : t0 > PP[12] && t0 < T.start + .6 ? ['steve', 'f0', 'f8', 'f1'] : inn(t0, T.toss[0] + .8, PP[12]) ? ['f0', t0 > T.toss[1] + .8 ? 'f8' : null, t0 > T.toss[2] + .8 ? 'f1' : null] : [] : in_('ruin') && inn(t0, KH + .4, KH + 1.4) ? ['wk'] : []; starS.forEach((s, i) => { const n = who[i]; s.visible = !!n; if (!n) return; const a = ACT[n].f, v = V(0, 2.9, 0); a.root.updateMatrixWorld(true); a.head.localToWorld(v); s.position.copy(v); s.rotation.y = t0 * 5 + i; s.scale.setScalar(.9); }); }
  auraR.set(t0, in_('vs') ? inn(t0, T.anime, PP[12]) ? up(t0, T.anime, T.anime + .4) * .9 : inn(t0, T.but4, PP[5]) ? .6 : 0 : in_('srv') && inn(t0, T.vstrong, PP[33]) ? .8 : in_('city') && inn(t0, T.champ, PP[25]) ? .7 : 0); auraR.position.copy(R0).add(V(0, 4.5, 0)); auraS.set(t0, in_('vs') && inn(t0, T.aura + .2, PP[12] + .2) ? Math.min(1, (t0 - T.aura - .2) / .25, (PP[12] + .2 - t0) / .2) : 0); auraS.position.copy(S0).add(V(0, 4.5, 0));
  { const CT = [[T.vic, 'vs', 0], [T.solved, 'city', 0], [T.see, 'srv', 0]], C2 = [[T.friends, 'ruin', 4], [T.four, 'saf', 2], [T.done, 'srv', 0]]; blasts.forEach((b, i) => { const c = in_(CT[i][1]) && t0 >= CT[i][0] - .05 && !(i === 2 && t0 < T.see) ? CT[i] : in_(C2[i][1]) ? C2[i] : null; b.update(t0, c ? c[0] : 1e9, 0, Nc(c ? c[2] : 0, 4, 12), V(0, 1.05, 0)); }); }
  { let c = '#fff0d8', v = 120, p = Nc(0, 18, 34); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }; if (in_('city')) { SUS.forEach(s => F(s[3], s[2], '#a8ffb0', 170, Nc(2, 16, 34))); F(T.itwas, PP[26], '#ff8a7a', 200, Nc(-2, 16, 34)); F(PP[27], PP[28], '#a8ffb0', 150, Nc(2, 16, 34)); } if (in_('vs')) { F(T.hyp, T.own, '#c08aff', 360, Nc(14, 16, 26)); F(T.fire, T.sci, '#ff8a3a', 420, Nc(0, 16, 26)); F(T.grass, PP[10], '#a8ff8a', 200, Nc(20, 16, 26)); F(T.anime, PP[12], '#ffd070', 360, Nc(4, 16, 26)); } if (in_('ruin')) F(T.both, PP[15], '#6ac0ff', 260, Nc(8, 16, 26)); if (in_('memo') && t0 < T.memo[5] && t0 > T.memo[1]) { c = RC8[Math.floor(t0 * 3) % 7]; v = 380; p = Nc(0, 18, 20); } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  Object.entries(JOIN).forEach(([n, x]) => { if (!x) return; const A = VL[n] || VR[n]; pf(x, N(...A, 3), 12, n in VL ? '#ffb04a' : GUA.includes(n) ? '#8adcff' : '#ffffff', 1.5); }); pf(T.dev, N(-4.5, 8.5, 4), 26, '#ffffff', 2); BK.forEach((x, i) => PAIR.forEach(([a, b], j) => { if ((i + j) % 2) return; pf(x, N((VR[a][0] + VR[b][0]) / 2, (VR[a][1] + VR[b][1]) / 2, 6), 7, RC8[(i + j) % 7], 1.1); }));
  for (let i = 0; i < 9; i++) pf(T.beams + .5 + i * .18, N(-4.5, 17 - (i % 6) * 1.6, 1.4), 9, RC8[i % 7], 1.2); pf(T.sword, N(-6, 15.6, 8), 30, '#7ff0ff', 2); CUT.forEach((x, i) => { pf(x, N(-4, 16, 6), 24, RC8[i], 1.8); pf(x + .08, N(1, 15, 7), 12, '#ffffff', 1.5); }); for (let i = 0; i < 16; i++) pf(T.fire + .35 + i * .15, N([10, 20, 27, 15, 24][i % 5], [13, 8, 8, 19, 16][i % 5], 1), 10, i % 2 ? '#ff8a2a' : '#ffd23a', 1.6); GUA.forEach((n, i) => pf(T.grass + i * .12, N(...VR[n], .8), 14, '#6ad04a', 1.5));
  T.toss.forEach(x => { pf(x + .5, N(SX[0], SX[1] + .5, 5), 26, '#ffffff', 2); }); pf(T.anime, N(...RX, 4), 34, '#ffd23a', 2.4); for (let i = 0; i < 8; i++) pf(T.aura + .5 + i * .5, N(SX[0] + Math.sin(i * 2) * 3, SX[1] + 1, 5 + (i % 3) * 2), 12, i % 2 ? '#ff5ad0' : '#ffd23a', 1.5); pf(PP[12] + .1, N(...SX, 1), 20, '#e8e0d8', 1.8);
  ROCK.forEach((n, i) => { const x = RRY + i * .13; pf(x + .05, N(...RK[n], .6), 20, '#b0a890', 2); pf(x + .35, N(...RK[n], 1), 12, '#6ab04c', 1.4); }); for (let i = 0; i < 24; i++) pf(T.both + .5 + i * .28, N(...[RK.r1, RK.r2, RT.pa, RK.r3, RT.ma][i % 5], 4), 9, i % 2 ? '#8adcff' : '#ffffff', 1.4); Object.entries(DEF).forEach(([n, x]) => { pf(x, N(...RW[n], 5), 24, '#8adcff', 2); pf(x + .5, N(RW[n][0] + 6, RW[n][1], 1), 24, '#d8f6ff', 1.8); }); pf(KH, N(37, 5, 8), 44, '#8adcff', 3); pf(KH + .4, N(37, 5, 3), 20, '#ffffff', 2); pf(T.friends, N(1, 15, 6), 24, '#ffd23a', 1.8);
  pf(T.det, N(2.6, 21, 3), 24, '#ffffff', 2); SUS.slice(0, 4).forEach(s => pf(s[3], N(2.6, 21.5, 8), 16, '#7dff9a', 1.3)); pf(T.itwas, N(2.6, 21.5, 8), 22, '#ff5a4a', 1.6); CHOPS.forEach((x, i) => pf(x, N(i % 2 ? 7 : 8, 6.5, 6), 12, '#e8c088', 1.3)); pf(T.gave, N(6, 6, 8), 50, '#8aff6a', 3); pf(T.gave + .15, N(3, 9, 7), 30, '#6a6a78', 2.6); pf(T.ninja - .1, N(0, 10, 4), 46, '#ffffff', 2.8); [T.champ, ...T.rk].forEach((x, i) => pf(x, N(...RCH, 9), 14, RC8[i + 1], 1.5));
  for (let i = 0; i < 20; i++) { const a = T.mag + .35 + i * (PP[27] - T.mag - 1) / 20, s = clamp((a - T.mag - .2) / (PP[27] - .5 - T.mag - .2), 0, 1) * 5, j = Math.floor(s), f = s - j; pf(a, N(MX + (j % 2 ? -1 : 1) * lerp(-19, 19, f), 10, 5), 8, ['#e8b06a', '#e4231b', '#ffd0e4'][i % 3], 1); } pf(T.mag + .2, N(MX - 19, 10.6, 4), 24, '#ffffff', 2);
  for (let i = 0; i < 8; i++) { pf(PP[29] + .2 + i * .35, N(TRW(PP[29] + .2 + i * .35) - 11, 5, 1), 10, '#c8b080', 1.8); pf(T.safari + .1 + i * .25, N(TRS(T.safari + .1 + i * .25) - 11, 6, 1), 10, '#e8c880', 2); } ['ricky', 'john', 'pa', 'r1'].forEach((n, i) => pf(PP[30] + .5 + i * .06, N(...SF[n], .5), 10, '#e8c880', 1.3)); pf(T.panda - .1, N(20, -8, 8), 30, '#7ac050', 2.2); pf(T.panda + .9, N(...PDA, .6), 20, '#e8c880', 1.8); pf(T.four, N(PDA[0], PDA[1], 8), 20, '#ffd23a', 1.8);
  pf(T.spider + .25, N(7, 13, 1.6), 18, '#ffffff', 1.5); [0, .15, .3].forEach((d, i) => pf(T.owners + d, N(...HS['own' + (i + 1)], 4), 18, '#ffd23a', 1.6)); CR.forEach((n, i) => pf(PP[32] + .1 + i * .14, N(...CRF[i], 5), 10, ['#a85aff', '#2ad4ff', '#ff6ad0', '#3fd05a'][i % 4], 1.6)); CR.forEach((n, i) => pf(T.vstrong + (i % 4) * .1, N(...CRP[i], 8), 6, RC8[i % 7], 1.1));
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; }, c3 = a => Nc(...a), Q = (p0, p1, l0, l1, f, fc, ap, sp) => S(c3(p0), c3(p1), c3(l0), c3(l1), f, c3(fc), ap, sp);
  switch (name) {
    case 'open': Q([-9, 8, 47], [0, 6.8, 38], [-5, 9, 0], [0, 8.8, 9], 52, [-1, 5, 14], 2.6, 90); break;
    case 'back': Q([-3, 8.6, 44], [-5, 8, 38], [-5, 8, 6], [-6, 8, 9], 50, [-8, 6, 15], 3.4, 64); break;
    case 'now': Q([6, 8.4, 46], [3, 8, 42], [4, 7.6, 8], [2, 7.6, 10], 50, [6, 6, 15], 3.4, 64); shake = sk([T.now], .3, .6); break;
    case 'face': Q([0, 8.6, 44], [0, 7.4, 36], [0, 7.8, 10], [0, 7.2, 12], 48, [0, 6, 15], 4, 56); break;
    case 'teamS': Q([14, 9.4, 50], [20, 10, 52], [17, 8, 6], [22, 8.4, 6], 56, [20, 6, 12], 2.6, 90); break;
    case 'teamG': Q([22, 9, 47], [24, 9, 49], [22, 7.8, 8], [24, 7.8, 8], 56, [22, 6, 13], 2.8, 84); break;
    case 'teamR': Q([-10, 8.6, 46], [-20, 9.2, 50], [-11, 7.6, 9], [-20, 7.8, 8], 56, [-16, 6, 14], 2.8, 84); break;
    case 'count': Q([0, 12, 60], [0, 11.6, 58], [0, 10.6, 2], [0, 10.6, 2], 60, [0, 7, 12], 1.9, 120); break;
    case 'strong': Q([-6, 8, 50], [-13, 7.6, 44], [-12, 8.4, 8], [-15, 8.4, 9], 56, [-12, 6, 15], 3, 80); break;
    case 'dev': Q([-3, 9, 44], [-5, 9.4, 40], [-6, 8.4, 8], [-6, 8.8, 8], 52, [-6, 7, 10], 3.4, 64); shake = sk([T.dev], .3, .6); break;
    case 'hyp': Q([2, 12.6, 54], [6, 12, 54], [7, 7.8, 6], [12, 7.6, 7], 58, [8, 6, 12], 2.2, 104); break;
    case 'ownw': Q([21, 11, 54], [21, 10.4, 50], [21, 7.6, 6], [21, 7.4, 8], 58, [20, 6, 12], 2.4, 92); break;
    case 'bonk': Q([12, 9, 42], [25, 9.4, 46], [14, 6.6, 9], [25, 6.8, 9], 54, [18, 6, 13], 3, 74); shake = sk(BK, .12, .8); break;
    case 'snap': Q([14, 8.4, 44], [17, 8.2, 42], [15, 7.4, 9], [18, 7.4, 9], 54, [16, 6, 13], 3, 74); break;
    case 'beams': Q([4, 11, 56], [0, 10.4, 53], [4, 7.8, 6], [1, 7.6, 8], 58, [2, 6, 14], 2.2, 104); shake = sk([T.beams + .2], 1.4, .35); break;
    case 'grab': Q([-6, 6.4, 37], [-6, 6.8, 31.5], [-7, 8.8, 13], [-6.4, 8.6, 14], 50, [-7, 7, 15], 4.6, 46); shake = sk([T.sword], .3, .5); break;
    case 'cut': Q([0, 7.4, 41], [-2, 7.2, 36], [-1, 7.4, 13], [-3, 7.2, 14], 52, [-5, 6.4, 15], 4, 52); break;
    case 'cut2': Q([2, 9.4, 47], [0, 8.8, 44], [1, 7.4, 10], [-2, 7.6, 11], 56, [-3, 6, 15], 3, 72); shake = sk(CUT, .14, .8); break;
    case 'fire': Q([-4, 11, 57], [2, 11, 56], [-4, 7.4, 6], [3, 7.2, 6], 58, [0, 6, 13], 2, 110); shake = sk([T.fire + .3], 2, .35); break;
    case 'sci': Q([0, 8.6, 44], [1, 8.2, 40], [-1, 7, 12], [0, 7, 12], 52, [-3, 6, 17], 3.6, 60); break;
    case 'grass': Q([18, 8.6, 50], [23, 8.2, 43], [20, 6.6, 9], [23, 6.6, 11], 56, [21, 6, 13], 2.8, 80); shake = sk([T.grass], .8, .3); break;
    case 'tired': Q([20, 9.6, 49], [24, 9, 46], [20, 5.6, 8], [24, 5.4, 9], 56, [22, 4, 12], 2.8, 82); break;
    case 'pick': Q([0, 8.4, 44], [1, 8.6, 42], [1, 8.4, 10], [1, 9, 10], 54, [-1, 7, 14], 3.4, 64); break;
    case 'throw': Q([8, 10, 52], [11, 9.6, 49], [9, 8, 9], [12, 7.4, 10], 58, [10, 7, 14], 2.6, 88); shake = sk(T.toss.map(x => x + .5), .25, .9); break;
    case 'anime': Q([-4, 6.4, 40], [-3, 6.2, 34], [-3, 8.2, 12], [-3, 8, 13], 50, [-3, 7, 14], 4.4, 48); shake = sk([T.anime], 2, .4); break;
    case 'aura': Q([8, 9.6, 54], [13, 9, 52], [9, 7.6, 12], [14, 7.4, 14], 56, [14, 7, 19], 2.8, 82); shake = sk([T.aura + .3], .5, .9); break;
    case 'vic': Q([-9, 7.4, 47], [-11, 8, 51], [-9, 8.4, 8], [-12, 8.6, 8], 56, [-8, 6, 14], 2.8, 84); break;
    case 'notso': Q([19, 7.4, 47], [20, 6.8, 42.5], [20.4, 4.6, 20], [20.6, 4.2, 21], 48, [20.5, 4, 24], 4.6, 46); break;
    case 'start': Q([17, 7.4, 46], [17, 8, 51], [18, 6, 18], [18, 6.6, 16], 52, [18, 5, 23], 3.6, 60); break;
    case 'ruin': Q([-12, 9, 54], [0, 11, 58], [-8, 11, -6], [0, 19, -24], 60, [-8, 8, 8], 1.7, 130); break;
    case 'fam': Q([-18, 8.4, 46], [-19, 8.2, 43], [-18, 8.4, 6], [-19, 8.2, 8], 54, [-18, 6, 14], 3, 74); break;
    case 'noone': Q([4, 8.8, 52], [2, 9.4, 54], [-2, 9, 0], [-3, 9, 0], 56, [-6, 7, 10], 2.4, 96); break;
    case 'rock': Q([6, 8, 50], [6, 8.6, 46], [5, 7.4, 5], [5.5, 7.6, 7], 56, [6, 6, 9], 2.8, 84); shake = sk([RRY], 1, .9); break;
    case 'water': Q([26, 9, 50], [32, 9.6, 51], [27, 8.4, 6], [33, 9, 6], 56, [32, 7, 10], 2.6, 90); break;
    case 'both': Q([4, 12, 58], [4, 12, 57], [5, 7.8, 6], [4, 7.6, 6], 60, [6, 6, 11], 2, 118); shake = sk([T.both + .2], 4, .3); break;
    case 'trouble': Q([6, 8.4, 47], [5, 7.8, 41], [6, 7, 8], [6, 6.6, 9], 54, [6, 6, 9], 3.2, 72); shake = sk([T.trouble], 3.4, .3); break;
    case 'help': Q([14, 10.6, 55], [28, 9.6, 50], [14, 7.4, 8], [29, 7.2, 9], 58, [24, 6, 12], 2.4, 96); shake = sk(Object.values(DEF), .15, 1); break;
    case 'king': Q([33, 7.6, 46], [35, 7.8, 46], [35, 9.4, 6], [36, 8, 7], 56, [35, 8, 6], 3, 76); shake = sk([KH], .5, 1.2); break;
    case 'rfr': Q([0, 8.8, 50], [-1, 9.4, 53], [0, 8, 8], [-1, 8.4, 6], 56, [0, 6, 14], 2.6, 92); break;
    case 'city': Q([MX - 6, 14, 58], [MX + 4, 10.4, 50], [MX - 2, 11, -10], [MX + 3, 8, 4], 56, [MX, 7, 10], 2, 110); break;
    case 'who': Q([MX + 4, 9.4, 47], [MX + 5, 9, 45], [MX + 3, 7.4, 8], [MX + 4, 7.4, 8], 55, [MX + 3, 6, 16], 3, 76); break;
    case 'det': Q([3, 9.6, 50], [0, 9, 46], [1, 6.8, 18], [-2, 6.6, 18], 52, [0, 5.6, 20], 3.6, 62); shake = sk([T.det], .25, .6); break;
    case 'josh': Q([-1, 9, 46], [-4, 8, 40], [-1.6, 6.4, 18], [-4, 6.4, 19], 48, [-5, 5.8, 20], 4.4, 50); break;
    case 'mjosh': Q([-3, 9.4, 48], [-1, 9, 41], [-1, 8.6, 0], [0, 8.4, 0], 52, [-2, 7, 6], 3.2, 66); break;
    case 'why': Q([0, 9.4, 48], [-1, 9, 42], [1, 6.6, 18], [-.6, 6.6, 19], 50, [0, 5.8, 21], 4, 56); break;
    case 'jack': Q([-3, 8.6, 45], [-1, 8.6, 41], [-3, 6.4, 18], [-1, 6.6, 19], 48, [-3, 5.8, 20], 4.4, 52); break;
    case 'kang': case 'ktr': Q([1, 9.2, 47], [-1, 9, 44], [-.4, 7, 18], [-1.6, 7, 18], 50, [-2, 6, 20], 4, 56); break;
    case 'mkang': Q([-6, 9, 46], [-3, 8.6, 42], [-1, 8.4, 2], [-1, 8, 4], 54, [0, 6, 8], 3, 72); break;
    case 'buff': Q([-3, 8.6, 44], [-4, 8.2, 41], [-3, 6.4, 18], [-3.6, 6.4, 19], 48, [-4, 5.8, 20], 4.4, 52); break;
    case 'mbuff': Q([5, 9, 46], [0, 9.4, 48], [1, 8.4, 2], [0, 8.4, 2], 54, [0, 6, 8], 3, 74); break;
    case 'bbuff': Q([0, 9, 46], [-2, 8.6, 42], [-.4, 6.6, 18], [-2, 6.6, 19], 49, [-3, 5.8, 20], 4.2, 54); break;
    case 'onem': Q([-2, 8.6, 45], [-4.6, 7.6, 38], [-2.6, 6.4, 18], [-5, 6.4, 19], 48, [-6, 5.8, 20], 4.6, 48); break;
    case 'stv': Q([-5.4, 7.2, 35], [-5.6, 7, 33], [-5.8, 6.6, 19], [-6, 6.6, 19], 46, [-6.5, 6, 20], 5, 42); break;
    case 'mkar': Q([-2, 8.6, 41], [2, 7.4, 32], [2, 8.6, 2], [3.6, 7.2, 5], 52, [4, 6, 7], 3.2, 66); shake = sk(CHOPS, .12, .6); break;
    case 'champ': Q([3, 7.4, 52], [3, 6.8, 46], [3, 8, 22], [3, 8.2, 24], 48, [3, 7, 25.5], 4.2, 54); break;
    case 'rank': Q([-5, 9, 56], [-6, 8.6, 54], [-5, 8.8, 20], [-6, 8.8, 20], 50, [3, 7, 25.5], 3.8, 62); break;
    case 'know': Q([8, 9.6, 50], [3, 9, 45], [5, 6.8, 18], [1, 6.8, 18], 52, [2, 6, 20], 3.8, 60); break;
    case 'itwas': Q([-4, 8.4, 42], [-5, 7.6, 37], [-4, 6.6, 18], [-5, 6.6, 19], 48, [-5, 6, 20], 4.6, 48); shake = sk([T.itwas], .4, 1.1); break;
    case 'jeal': Q([-4, 7.8, 40], [-5.6, 7, 35], [-5, 6.2, 19], [-6, 6.2, 19], 46, [-6, 5.8, 20], 4.8, 44); break;
    case 'sciy': Q([14, 8.4, 44], [15, 8, 41], [14.6, 6.6, 18], [15.4, 6.6, 18], 48, [16, 6, 20], 4.4, 50); break;
    case 'msci': Q([-3, 8.8, 41], [0, 8, 35], [-1, 8.6, 2], [1.5, 7.6, 4], 53, [3, 6, 8], 3.2, 66); break;
    case 'mgave': Q([3, 8.2, 38], [2, 7.8, 34], [1.6, 7.8, 6], [1, 7.8, 8], 52, [1, 6, 9], 3.6, 58); shake = sk([T.gave], .4, 1.2); break;
    case 'mnin': Q([2, 7.4, 40], [0, 6.8, 34], [1.4, 8, 5], [.4, 7.2, 7], 52, [0, 6, 9], 3.8, 54); break;
    case 'ate': Q([MX - 4, 9.4, 42], [MX + 3, 8.8, 39], [MX - 3, 7.2, 5], [MX + 1, 6.8, 6], 56, [MX, 6, 9], 2.8, 80); shake = sk([T.mag + .2], .3, .5); break;
    case 'solved': Q([3, 9, 49], [2, 10, 54], [2, 7.2, 18], [1, 7.6, 16], 52, [2, 6, 21], 3.2, 78); break;
    case 'three': Q([6, 8.6, 46], [7, 8.8, 47], [6, 8, 6], [7, 8, 6], 55, [6, 6, 13], 2.8, 82); break;
    case 'onemore': Q([2, 7.6, 42], [1, 7.4, 38], [2, 8.8, 8], [1, 9, 10], 50, [1, 6, 15], 3.8, 58); break;
    case 'drive': { const x = TRW(t); Q([x + 10, 8, 50], [x + 2, 9, 46], [x + 4, 9.4, 0], [x + 1, 9.6, 0], 54, [x, 9, 3], 2.6, 92); break; }
    case 'saf': Q([-22, 11, 58], [-8, 11.4, 56], [-18, 12, -10], [-4, 11.4, -8], 60, [-12, 9, 0], 1.7, 130); break;
    case 'pan': Q([10, 9, 50], [8, 8.4, 43], [14, 10, 0], [9.4, 7.4, 9], 54, [11, 7, 10], 3, 76); shake = sk([T.panda + .9], .3, .9); break;
    case 'main': Q([12, 6.6, 42], [11, 6.8, 36], [11, 8, 9], [11, 7.6, 11], 48, [11.5, 6, 12], 4.4, 48); break;
    case 'four': Q([-3, 8.6, 47], [-4, 9.6, 53], [-4, 7.8, 9], [-4, 9, 6], 56, [-4, 6, 14], 2.8, 86); break;
    case 'srv': Q([-16, 10, 58], [-4, 11, 60], [-8, 13, -10], [-2, 17, -20], 60, [-8, 9, 8], 1.7, 130); break;
    case 'old': Q([1, 9, 46], [4, 8.2, 40], [2, 8.6, 8], [4, 7.8, 10], 53, [3, 7, 14], 3.4, 64); break;
    case 'own3': Q([0, 9.4, 48], [-2, 9, 46], [0, 8, 8], [-2, 8, 8], 54, [-2, 7, 13], 3, 74); shake = sk([T.owners, T.owners + .15, T.owners + .3], .1, .6); break;
    case 'many': Q([-5, 12.6, 54], [5, 12, 55], [-4, 9, -4], [4, 9, -2], 60, [0, 7, 6], 1.7, 130); break;
    case 'vstr': Q([8, 9.6, 54], [-2, 9, 50], [6, 9, 4], [-1, 9, 6], 58, [0, 7, 10], 2.2, 108); break;
    case 'join': Q([0, 10.4, 57], [0, 9.2, 51], [0, 8.4, 6], [0, 8, 9], 57, [0, 6, 17], 2.4, 100); break;
    case 'done': Q([-4, 10, 58], [0, 11, 62], [0, 11, 0], [0, 15, -14], 60, [0, 7, 14], 1.9, 124); break;
    case 'see': Q([0, 9.4, 56], [0, 10.4, 62], [0, 9.4, 8], [0, 12, -6], 58, [0, 7, 15], 2, 120); break;
    case 'endcard': pos = Nc(0, 14, 50).lerp(Nc(0, 34, 104), eio(u)); look = Nc(0, 12, 0).lerp(Nc(0, 26, -20), eio(u)); fov = 56; focus = Nc(0, 10, 4); aper = 2; span = 120; break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 39', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc, 1420 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const headOf = (n, dy = 9.4) => ACT[n].f.root.position.clone().add(V(0, dy, 0));
const heart = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.6, y - r * .2, x - r * .8, y - r * 1.3, x, y - r * .4); g.bezierCurveTo(x + r * .8, y - r * 1.3, x + r * 1.6, y - r * .2, x, y + r); g.fill(); };
// a bright swirl wipe when we go through the portal
function wipe(t, c) { const u = seg(t, c - .35, c + .45); if (u <= 0 || u >= 1) return; const a = Math.sin(u * PI); g.save(); g.globalAlpha = Math.min(1, a * 1.5); const gr = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 1150); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, '#e0b0ff'); gr.addColorStop(1, '#6b2ad0'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.translate(W / 2, H / 2); g.rotate(t * 5); g.lineCap = 'round'; for (let k = 0; k < 6; k++) { g.strokeStyle = ['rgba(255,255,255,.7)', 'rgba(255,79,216,.6)', 'rgba(95,224,255,.6)'][k % 3]; g.lineWidth = 34; g.beginPath(); for (let q0 = .2; q0 < 5; q0 += .1) g.lineTo(Math.cos(q0 + k * 1.05) * q0 * 250, Math.sin(q0 + k * 1.05) * q0 * 250); g.stroke(); } g.restore(); }
// long lines are shown in two parts, split at a full stop, so the caption never covers the picture
function part(v, t) { g.font = '600 46px Fredoka'; if (wrap(v.text, 1300).length < 3) return v.text; const cut = [...v.text.matchAll(/[.!?] /g)].map(m => m.index + 1).sort((a, b) => Math.abs(a - v.text.length / 2) - Math.abs(b - v.text.length / 2))[0]; return t < v.t + voDur(v) * cut / v.text.length ? v.text.slice(0, cut) : v.text.slice(cut + 1); }
// the tracking frame that follows whoever is being aimed at
function reticle(wp, k, col, r = 110, lab) { const [x, y, z] = proj(wp); if (z > 1 || k <= .01) return; g.save(); g.globalAlpha = Math.min(1, k); g.translate(x, y); g.scale(1.6 - .6 * Math.min(1, k), 1.6 - .6 * Math.min(1, k)); g.strokeStyle = col; g.lineWidth = 9; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { g.save(); g.rotate(i * PI / 2); g.beginPath(); g.moveTo(-r, -r + 46); g.lineTo(-r, -r); g.lineTo(-r + 46, -r); g.stroke(); g.restore(); } g.lineWidth = 5; g.beginPath(); g.arc(0, 0, r * .42, 0, 7); g.stroke(); for (let i = 0; i < 4; i++) { g.rotate(PI / 2); g.beginPath(); g.moveTo(r * .3, 0); g.lineTo(r * .62, 0); g.stroke(); } if (lab) { g.font = '700 40px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(lab).width + 40; g.fillStyle = col; g.beginPath(); g.roundRect(-w / 2, r + 16, w, 58, 14); g.fill(); g.fillStyle = '#fff'; g.fillText(lab, 0, r + 47); } g.restore(); }
const RBH = ['#ffd23a', '#7dff7a', '#ff9af0', '#7ff0ff', '#ff9a6a', '#ffffff'];
const pill35 = (x, y, w, h, c, bg = 'rgba(16,20,60,.88)', r = 34, lw = 8) => { g.fillStyle = bg; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.lineWidth = lw; g.strokeStyle = c; g.stroke(); };
const txt = (s, x, y, f, c, al = 'center', mw) => { g.textAlign = al; g.textBaseline = 'middle'; g.font = `700 ${f}px Fredoka`; g.fillStyle = c; g.fillText(s, x, y, mw); };
const fade = (t, a, b) => Math.min(1, (t - a) / .2, (b - t) / .2), pop = (t, x) => eo(clamp((t - x) / .3, 0, 1)), tick_ = (x, y, s, c) => { g.strokeStyle = c; g.lineWidth = s * .34; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - s * .55, y); g.lineTo(x - s * .1, y + s * .45); g.lineTo(x + s * .65, y - s * .5); g.stroke(); };
// what happened before: Steve went away to make his own season
function prev40(t) { const a = T.left, b = T.now - .05; if (!inn(t, a, b)) return; g.save(); g.globalAlpha = fade(t, a, b); g.translate(1380, 330); const k = pop(t, a); g.scale(k, k); g.rotate(.03); pill35(-330, -190, 660, 380, '#ffd23a', '#1f8f8a'); txt("STEVE'S OWN", 0, -95, 92, '#fff'); txt('SEASON', 0, 0, 92, '#fff'); txt('1', 0, 110, 120, '#ffd23a'); g.restore(); }
// how many on each side
function count40(t) { const a = PP[4], b = PP[5] - .05; if (!inn(t, a, b)) return; const s = t > T.but4; g.save(); g.globalAlpha = fade(t, a, b); for (const [x, n, c, l] of [[480, 9, '#e4461b', "RICKY'S TEAM"], [1440, 17, '#0f7ac8', "STEVE'S TEAM"]]) { if (s && x > 900) continue; g.save(); g.translate(s ? 1400 : x, 170); const k = pop(t, a) * (n === 17 ? 1 + .1 * pulse(t, T.more, .4) : 1); g.scale(k, k); pill35(-320, -115, 640, 230, '#fff', c); txt(String(s ? 'STRONGER!' : Math.min(n, Math.ceil(clamp((t - a) / .7, 0, 1) * n))), 0, -24, s ? 110 : 140, '#ffe9a0', 'center', 590); txt(l, 0, 70, 54, '#fff'); g.restore(); } g.restore(); }
// hypnotized: a little spiral over each head
function spiral40(t) { if (!inn(t, T.hyp + .3, PP[7])) return; const a = Math.min(1, (t - T.hyp - .3) / .3, (PP[7] - t) / .2); ['steve', ...TEN, ...GUA].forEach((n, i) => { const [x, y] = proj(headOf(n, 9.3 * (ACT[n].sc || 1))); g.save(); g.globalAlpha = a; g.translate(x, y); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, 25, 0, 7); g.fill(); g.rotate(-t * 6 + i); g.strokeStyle = '#7a2ad0'; g.lineWidth = 5; g.beginPath(); for (let q = 0; q < 12; q += .3) g[q ? 'lineTo' : 'moveTo'](Math.cos(q) * q * 1.8, Math.sin(q) * q * 1.8); g.stroke(); g.restore(); }); }
function vs40(t) { const a = PP[3], b = T.ten - .1; void a; if (!inn(t, T.seewho + .1, PP[3])) return; g.save(); g.globalAlpha = fade(t, T.seewho + .1, PP[3]); const k = pop(t, T.seewho + .1); g.translate(960, 190); g.scale(k, k); void b; g.lineWidth = 24; g.strokeStyle = '#1b1b22'; g.font = '700 170px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText('VS', 0, 0); txt('VS', 0, 0, 170, '#ffd23a'); for (const [x, s, c] of [[-420, 'RICKY', '#1d6fd6'], [420, 'STEVE', '#1f8f8a']]) { pill35(x - 240, -80, 480, 160, '#fff', c); txt(s, x, 6, 120, '#fff'); } g.restore(); }
// the friend cards: John, the lava people, the rock people, and one more
const FC = [['JOHN', '#e4731b'], ['LAVA', '#c8301a'], ['ROCK', '#6a747e'], ['PANDA', '#d8202a']];
function face40(i) { const r = (x, y, w, h, c, q = 10) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, q); g.fill(); }; if (i === 3) { for (const s of [-1, 1]) { g.fillStyle = '#16181c'; g.beginPath(); g.arc(s * 46, -76, 24, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.beginPath(); g.arc(0, -28, 62, 0, 7); g.fill(); r(-60, -72, 120, 18, '#d8202a', 6); for (const s of [-1, 1]) { g.fillStyle = '#16181c'; g.beginPath(); g.ellipse(s * 26, -26, 16, 20, s * .4, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(s * 25, -28, 6, 0, 7); g.fill(); } g.fillStyle = '#16181c'; g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fill(); return; } r(-54, -82, 108, 104, ['#e8b98c', '#ff8a2a', '#8f959c'][i], 16); if (i === 0) { r(-58, -94, 116, 32, '#c98a2a'); } else if (i === 1) { g.fillStyle = '#ffd23a'; for (const x of [-34, 0, 34]) { g.beginPath(); g.moveTo(x - 18, -76); g.lineTo(x, -122 + Math.abs(x) * .5); g.lineTo(x + 18, -76); g.fill(); } } else { r(-50, -96, 46, 24, '#6ab04c', 12); r(4, -100, 42, 26, '#6ab04c', 12); g.fillStyle = '#767c84'; g.beginPath(); g.moveTo(20, 20); g.lineTo(52, -6); g.lineTo(52, 20); g.fill(); } for (const s of [-1, 1]) r(s * 24 - 8, -46, 16, 24, '#1b2a34', 4); r(-18, -6, 36, 8, '#7a3d2a', 4); }
function cards40(t, a, b, on, dx = 0, y = 165) { if (!inn(t, a, b)) return; g.save(); g.globalAlpha = fade(t, a, b); for (let i = 0; i < 4; i++) { const k = pop(t, a + i * .07), o = t > on[i]; g.save(); g.translate(540 + dx + i * 280, y); g.scale(k * (1 + .18 * pulse(t, on[i], .35)), k * (1 + .18 * pulse(t, on[i], .35))); pill35(-118, -128, 236, 256, o ? '#ffd23a' : '#8a94b0', o ? FC[i][1] : 'rgba(16,20,60,.85)'); if (!o) txt('?', 0, -10, 150, '#ffd23a'); else { face40(i); txt(FC[i][0], 0, 82, 58, '#fff', 'center', 216); } g.restore(); } g.restore(); }
// the suspects, one by one
function sus40(t) { const a = T.det + .5, b = PP[27] - .05; if (!inn(t, a, b) || pl(t) !== 'city' || inn(t, PP[24], PP[25]) || t > T.mag) return; const N_ = ['JOSH', 'JACK', 'KANGA', 'BUFF', 'STEVE'], tr = [T.tr1, T.tr2, T.tr3, T.tr4]; g.save(); g.globalAlpha = Math.min(1, (t - a) / .2); g.translate(250, 474); pill35(-190, -270, 380, 540, '#ffd23a'); txt('SUSPECTS', 0, -222, 58, '#ffd23a'); N_.forEach((n, i) => { const y = -142 + i * 86, act = inn(t, SUS[i][1], SUS[i][2]), ok = i < 4 && t > tr[i], bad = i === 4 && t > T.itwas; if (act) { g.fillStyle = bad ? 'rgba(228,35,27,.9)' : 'rgba(255,210,58,.25)'; g.beginPath(); g.roundRect(-172, y - 40, 344, 80, 18); g.fill(); } txt(n, -150, y + 2, 54, ok ? '#8aff9a' : '#fff', 'left', 210); if (ok) tick_(125, y, 40, '#4ae06a'); else if (bad) txt('!', 125, y, 74, '#ffe9a0'); else txt('?', 125, y, 56, act ? '#ffd23a' : '#8a94b0'); }); g.restore(); }
// better than better than better: the ladder
const LAD = [['CHAMPION', '#ffd23a', '#7a4a00'], ['CDO', '#7a2ad0', '#fff'], ['MAYOR', '#e4731b', '#fff'], ['OWNER', '#1d6fd6', '#fff'], ['ADMIN', '#2fa84a', '#fff']];
function ladder40(t) { const a = T.champ, b = PP[25] - .05; if (!inn(t, a, b)) return; const X = [T.champ, ...T.rk]; g.save(); g.globalAlpha = fade(t, a, b); LAD.forEach(([n, c, f], i) => { if (t < X[i]) return; const k = pop(t, X[i]), w = 640 - i * 74, y = 140 + i * 112; g.save(); g.translate(i ? 420 : 420, y); g.scale(k, k); pill35(-w / 2, -48, w, 96, i ? 'rgba(255,255,255,.85)' : '#fff', c, 24, i ? 6 : 10); txt(i ? n : 'UNMATCHED CHAMPION', 0, 4, i ? 66 : 58, f, 'center', w - 50); g.restore(); }); g.restore(); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } }, rt = (dx, dy, ...a) => { g.save(); g.translate(dx, dy); stamp(...a); g.restore(); }, NT = (a, b, s, n, dy, c) => nameTag(t, a, b, s, headOf(n, dy), c);
  for (let i = 2; i < 35; i++) flash(PP[i], .3, '255,255,255', .4); T.memo.slice(0, 9).forEach(x => flash(x, .4, '255,240,200', .85)); flash(T.mag, .4, '255,240,200', .85); flash(T.safari - .1, .35, '255,240,190', .8); BK.forEach(x => flash(x, .08, '255,255,255', .25)); flash(T.sword, .25, '170,240,255', .7); CUT.forEach(x => flash(x, .12, '210,250,255', .45)); flash(T.fire + .2, .3, '255,190,120', .5); flash(T.grass, .25, '190,255,160', .4); T.toss.forEach(x => flash(x + .5, .15, '255,255,255', .5)); flash(T.anime, .3, '255,230,140', .7); flash(T.aura + .2, .25, '255,190,240', .7); flash(KH, .25, '190,235,255', .8); flash(T.gave, .25, '200,255,190', .8); flash(T.itwas, .3, '255,110,90', .6); SUS.slice(0, 4).forEach(s => flash(s[3], .2, '170,255,190', .35));
  if (inn(t, PP[2], PP[3])) { vs40(t); } prev40(t); spiral40(t); count40(t); sus40(t); ladder40(t); cards40(t, T.friends, PP[17] - .05, [0, 0, T.friends + .7, 1e9]); cards40(t, T.three + .2, PP[29] - .05, [T.fj, T.fl, T.fr, 1e9], 130); cards40(t, T.four - .1, PP[31] - .05, [0, 0, 0, T.four + .45]);
  NT(T.dev + .9, T.hyp - .15, 'John', 'john', 10, '#e4731b'); NT(T.rock + 1.1, PP[14] - .1, 'Rock Guardian', 'r1', 14.5, '#5a646e'); NT(T.king + .1, KH - .1, 'Water King', 'wk', 16.5, '#0f6ab0'); NT(T.panda + 1.1, T.main - .15, 'Panda Master', 'panda', 12.5, '#d8202a'); NT(T.spider + .4, T.owners - .15, 'Spider-Man', 'spider', 10, '#c91a09');
  if (t < T.end) { const v = VO.find(v => t >= v.t - .05 && t < v.t + voDur(v) + .45); if (v) pill(part(v, t), H - 70); }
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
    g.save(); g.globalAlpha = a; g.translate(70 + dx, 70);
    g.font = '700 30px Fredoka'; const w1 = g.measureText(ch[1]).width; g.font = '600 44px Fredoka'; const w2 = g.measureText(ch[2]).width;
    g.fillStyle = 'rgba(18,20,26,.66)'; g.beginPath(); g.roundRect(0, 0, Math.max(w1, w2) + 120, 124, 26); g.fill(); brickIcon(26, 26, .8, '#ffae2a');
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#f2cd37'; g.font = '700 30px Fredoka'; g.fillText(ch[1], 90, 40);
    g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(ch[2], 90, 88); g.restore();
  }

  burst(t, T.now, 1280, 330, "I'M BACK!", '#7ff0ff', 1); stamp(t, T.ten, T.sea - .1, '10 FRIENDS!', '#a85aff', 800, 165); stamp(t, T.sea, T.against - .1, 'SEA GUARDIANS!', '#0f6ab0', 980, 165); stamp(t, T.against, T.lava - .1, 'AGAINST...', '#4a5a8a', 720, 165); stamp(t, T.lava, PP[4] - .05, 'THE LAVA PEOPLE!', '#e4461b', 1120, 165);
  stamp(t, T.dev, T.hyp - .1, 'A DEVICE BY JOHN!', '#e4731b', 1160, 165); stamp(t, T.hyp, T.own - .1, 'HYPNOTIZED!', '#7a2ad0', 860, 165); stamp(t, T.own, T.bonk[0] - .1, 'WRONG TEAM!', '#e4231b', 860, 165); BK.forEach((x, i) => burst(t, x, [620, 1240, 900, 1380, 560, 1100, 760][i], [330, 260, 380, 360, 290, 250, 350][i], 'BONK!', RC8[i % 7], .5));
  burst(t, T.snap + .2, 900, 300, 'HUH?!', '#ffffff', .9); stamp(t, T.beams, T.sword - .1, 'BEAMS!', '#c81f7a', 600, 165); stamp(t, T.sword, PP[8] - .05, 'SEASON 1 SWORD!', '#0f8ac8', 1080, 165); stamp(t, T.strong, T.cut - .15, 'SO STRONG!', '#0f8ac8', 760, 165); CUT.forEach((x, i) => burst(t, x, [1180, 1320, 1120, 1380, 1200, 1300][i], [330, 430, 280, 320, 420, 290][i], i % 2 ? 'CUT!' : 'SLASH!', RC8[i], .4));
  stamp(t, T.fire, T.sci - .1, 'FIRE!', '#e4461b', 540, 165); stamp(t, T.sci, T.grass - .1, 'SCIENCE!', '#2fa84a', 660, 165); stamp(t, T.grass, PP[10] - .05, 'THE GRASS ATTACKS!', '#3f9a30', 1200, 165); stamp(t, T.tired, T.pick - .1, 'SO TIRED...', '#4a5a8a', 740, 165); stamp(t, T.pick, T.throw - .4, 'PICK THEM UP!', '#1d6fd6', 940, 165); T.toss.forEach((x, i) => { burst(t, x, [700, 660, 720][i], 300, 'THROW!', '#ffd23a', .4); burst(t, x + .5, [1300, 1380, 1260][i], [360, 300, 400][i], ['BOOF!', 'BONK!', 'OOF!'][i], RC8[i * 2], .5); });
  stamp(t, T.anime, T.aura - .1, 'ANIME POWER!', '#e4731b', 900, 165); stamp(t, T.aura + .2, PP[12] - .05, 'AURA!', '#c81f7a', 560, 165); stamp(t, T.vic, T.notso - .1, 'VICTORIOUS!', '#e4731b', 840, 165); stamp(t, T.notso, T.start - .1, 'NOT SO MUCH', '#4a5a8a', 860, 165); stamp(t, T.start, PP[13] - .05, 'WE ALL START SOMEWHERE!', '#2fa84a', 1610, 165);
  rt(330, 0, t, T.ruins, T.famous - .1, 'THE ANCIENT RUINS', '#8a7a4a', 1160, 165); stamp(t, T.famous, T.noone - .1, 'VERY FAMOUS!', '#e4591b', 900, 165); stamp(t, T.noone, T.rock - .1, 'NO ONE GOES THERE', '#4a5a8a', 1160, 165); stamp(t, T.rock, PP[14] - .05, 'ROCK GUARDIANS!', '#5a646e', 1060, 165); stamp(t, T.water, T.both - .1, 'THE WATER PEOPLE', '#0f7ac8', 1120, 165); stamp(t, T.both, T.trouble - .1, 'BOTH AT THE SAME TIME!', '#0f6ab0', 1380, 165); stamp(t, T.trouble, PP[15] - .05, 'IN TROUBLE!', '#e4231b', 800, 165); burst(t, T.trouble + 1.1, 1180, 340, 'HELP!', '#ffffff', 1.4);
  stamp(t, T.help, T.defeat - .7, 'WE WILL HELP!', '#e4731b', 940, 165); Object.values(DEF).forEach((x, i) => burst(t, x, [820, 1120, 900, 1260][i], [330, 260, 380, 320][i], 'SPLASH!', RC8[(i * 2 + 4) % 7], .45)); bigWord(t, KH, 1, 'SPLOOSH!', '#7ff0ff'); stamp(t, KH + 1.3, PP[16] - .05, 'DEFEATED!', '#0f8ac8', 740, 165);
  rt(330, 0, t, T.city, T.who - .1, 'ONE MORE MYSTERY', '#1d6fd6', 1120, 165); stamp(t, T.who, T.det - .35, 'WHO ATE ALL THE FOOD?', '#e4231b', 1360, 165); rt(100, 0, t, T.det, PP[18] - .05, 'LIE DETECTOR!', '#4a5a8a', 920, 165);
  rt(120, 0, t, T.josh, T.okay - .1, 'JUST BEING JOSH?', '#2f8a3a', 1080, 165); rt(120, 0, t, T.okay, T.memo[0] - .05, 'OKAY, FINE!', '#e4731b', 780, 165); stamp(t, T.poop, PP[19] - .05, 'I WAS POOPING!', '#8a5a33', 1020, 165); rt(120, 0, t, T.healthy, T.tr1 - .1, 'HEALTHY!', '#2fa84a', 660, 165); SUS.slice(0, 4).forEach(s => rt(120, 0, t, s[3], s[2] - .05, 'TRUTH!', '#2fa84a', 620, 165)); rt(120, 0, t, T.jack, T.tr2 - .1, 'FOOD AT HOME!', '#7a3fc0', 980, 165);
  stamp(t, T.memo[2] + .1, T.memo[3], 'PARTYING!', '#c81f7a', 740, 165); stamp(t, T.party2, T.memo[5] - .05, 'PARTYING, TOO!', '#c81f7a', 1000, 165); rt(120, 0, t, T.imbuff, T.tr4 - .1, 'BUFF AND HEALTHY!', '#c8501a', 1140, 165); rt(120, 0, t, T.one, T.steve - .1, 'ONE MORE SUSPECT...', '#4a5a8a', 1240, 165); burst(t, T.steve, 1340, 330, 'STEVE!', '#7ff0ff', .9);
  CHOPS.forEach((x, i) => burst(t, x, [1260, 1180, 1300, 1220, 1260][i], [330, 420, 300, 380, 340][i], i % 2 ? 'KICK!' : 'HI-YAH!', RC8[i + 1], .5)); stamp(t, T.powers + 1.2, PP[24] - .05, 'TO BEAT RICKY!', '#1f8f8a', 1000, 165); rt(260, 0, t, T.know, T.itwas - .1, 'NOW WE KNOW...', '#7a2ad0', 1000, 165); bigWord(t, T.itwas, 1.3, 'IT WAS STEVE!', '#ff6a4a'); rt(120, 0, t, T.jeal, T.sciency - .1, 'JEALOUS...', '#2f8a3a', 760, 165); rt(120, 0, t, T.sciency, T.memo[8] - .05, 'SO SCIENCY!', '#1d6fd6', 860, 165);
  stamp(t, T.sguy, T.gave - .1, 'SCIENCE GUY?', '#1d6fd6', 880, 165); burst(t, T.gave, 1250, 330, 'POOF!', '#8aff6a', .9); stamp(t, T.gave + .5, T.ninja - .15, 'GAVE UP', '#4a5a8a', 620, 165); stamp(t, T.ninja, T.better - .1, 'NINJA!', '#1b1b22', 560, 165); stamp(t, T.better, T.mag - .05, 'WHICH IS BETTER?', '#7a2ad0', 1080, 165); stamp(t, T.ate + .1, PP[27] - .05, 'ATE EVERYTHING!', '#e4231b', 1080, 165); stamp(t, T.solved, PP[28] - .05, 'MYSTERY SOLVED!', '#2fa84a', 1080, 165);
  stamp(t, T.drive, T.safari - .15, "JOHN'S MONSTER TRUCK!", '#1d6fd6', 1340, 165); stamp(t, T.safari, PP[30] - .05, 'THE SAFARI!', '#c8691a', 820, 165); stamp(t, T.main, T.four - .15, 'A DIFFERENT STORY!', '#d8202a', 1180, 165);
  stamp(t, T.server, T.old - .1, 'BACK HOME!', '#1d6fd6', 780, 165); stamp(t, T.old, T.spider - .1, 'OLD FRIENDS!', '#e4731b', 860, 165); stamp(t, T.owners + .3, PP[32] - .05, 'THE THREE OWNERS!', '#6b3fa0', 1180, 165); stamp(t, T.many, T.vstrong - .1, 'SO MANY PEOPLE!', '#a85aff', 1060, 165); stamp(t, T.vstrong, PP[33] - .05, 'SO STRONG!', '#e4731b', 760, 165); stamp(t, T.join, T.done - .1, 'WELCOME, NEW FRIENDS!', '#2fa84a', 1480, 165); stamp(t, T.done, T.see - .1, 'JOURNEY COMPLETE!', '#e4731b', 1160, 165);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 40!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6, d = .26) => { for (let x = a; x < b; x += d) A('step', x, { v }); }, ST = (...x) => x.forEach(y => A('stamp', y)), CH = (t, d = 2, v = .6) => A('cheer', t, { d, v });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('wind', .1, { d: 3, v: .4 }); W0(.3, 3, .5, .2); A('shing', T.title[0] - .1); A('horn', T.title[0], { v: .5 }); A('boom', T.title[0], { v: .5 }); CH(4.4, 2.6, .5);
  A('whoosh', T.left, { v: .6 }); A('pop', T.left + .05); A('sting', T.now - .1, { v: .5 }); A('whoosh', T.now - .25); A('thud', T.now + .2); A('pop', T.now); A('crickets', T.left + .6, { d: 1.2, v: .3 }); A('rumble', T.seewho, { d: 3.6, v: .5 }); A('boom', T.seewho + .1, { v: .8 }); A('shing', T.seewho + .2);
  TEN.forEach(n => A('pop', JOIN[n], { v: .6 })); GUA.forEach(n => A('splash', JOIN[n], { v: .35 })); FAM.forEach(n => { A('pop', JOIN[n], { v: .5 }); }); A('crackle', T.lava, { d: 2.4, v: .7 }); A('pop', JOIN.john); ST(T.ten, T.sea, T.against, T.lava); CH(T.lava + 1, 2.2, .5);
  for (let i = 0; i < 9; i++) A('tick', PP[4] + i * .08, { v: .5 }); A('ding', T.more, { v: .5 }); A('power', T.but4, { d: 1.6, v: .6 }); A('horn', T.but4 + .1, { v: .6 }); ST(T.but4); CH(T.but4 + .8, 2.2, .6);
  ST(T.dev, T.hyp, T.own); W0(PP[5], T.dev + .4, .5, .14); A('clunk', T.dev); A('ding', T.dev + .2, { v: .5 }); A('click', T.hyp - .2, { v: 1 }); A('wobble', T.hyp, { d: 2, v: .7 }); A('wobble', T.hyp + 2, { d: 2, v: .55 }); A('dizzy', T.hyp + .6, { v: .5, d: 1.6 }); A('magic', T.hyp, { v: .6 }); A('march', T.own, { d: 1.6, v: .4 });
  BK.forEach((x, i) => { A('whoosh', x - .2, { v: .5 }); A('bonk', x); A('thwack', x + .02, { v: .4 }); A('boing', x + .05, { v: .3 }); void i; }); A('dizzy', T.bonk[2] + 1, { d: 1.6, v: .4 }); A('unfreeze', T.snap, { v: .6 }); A('pop', T.snap + .2); A('rattle', T.snap + .3, { v: .5 });
  ST(T.beams, T.sword, T.strong); A('power', T.beams - .5, { d: .6, v: .6 }); for (let i = 0; i < 4; i++) A('beam', T.beams + .15 + i * .5, { d: .55, v: .5 }); A('beam', T.sword + .2, { d: 3.4, v: .22 }); A('shing', T.sword); A('clang', T.sword + .05, { v: .4 }); A('horn', T.sword + .1, { v: .7 }); A('shimmer', T.sword + .2); A('beam', PP[8] - .2, { d: 2.8, v: .35 }); CUT.forEach(x => { A('whoosh', x - .15, { v: .7 }); A('shing', x, { v: .6 }); A('zap', x + .02, { d: .2, v: .5 }); A('snap', x + .04, { v: .6 }); }); CH(CUT[5] + .3, 2, .6);
  ST(T.fire, T.sci, T.grass); A('jet', T.fire, { d: .9, v: .8 }); A('jet', T.fire + .8, { d: 1, v: .7 }); A('jet', T.fire + 1.6, { d: 1, v: .7 }); A('crackle', T.fire, { d: 2.8, v: 1 }); for (let i = 0; i < 6; i++) A('boing', T.fire + .6 + i * .35, { v: .25 }); A('click', T.sci + .1); A('zap', T.sci + .2, { d: .7, v: .5 }); A('magic', T.sci + .3, { v: .7 }); A('zap', T.grass - .1, { d: .8, v: .4 }); A('strain', T.grass, { d: 1, v: .5 }); A('creak', T.grass + .2, { d: 1, v: .5 }); GUA.forEach((n, i) => A('pop', T.grass + .1 + i * .12, { v: .6 })); for (let i = 0; i < 8; i++) A('boing', T.grass + 1.2 + i * .45, { v: .28 }); CH(T.grass + 2.2, 2.4, .4);
  ST(T.tired, T.pick, T.notso, T.start, T.vic); A('groan', PP[10] + .4, { v: .5 }); A('sad', T.tired + .5, { v: .4 }); TEN.slice(0, 6).forEach((n, i) => A('thud', PP[10] + .3 + i * .1, { v: .3 })); W0(T.pick - .35, T.pick + .25, .7, .11); A('strain', T.pick + .35, { d: .8, v: .5 }); T.toss.forEach((x, i) => { A('whoosh', x); A('zip', x, { d: .45, v: .5 }); A('fall', x + .02, { v: .25 }); A('bonk', x + .5); A('thud', x + .52); A('boing', x + .6, { v: .5 }); if (i < 2) A('pop', x + .25, { v: .5 }); });
  A('power', T.anime, { d: 2, v: .9 }); ST(T.anime, T.aura + .2); A('magic', T.anime + .1); A('rumble', T.anime, { d: 2.4, v: .7 }); A('beam', T.aura - .1, { d: 1.6, v: .7 }); A('boom', T.aura + .2); A('wobble', T.aura + .3, { d: 2, v: .5 }); A('zap', T.aura + .6, { d: .5, v: .4 }); A('zap', T.aura + 1.7, { d: .5, v: .35 }); A('zap', T.aura + 2.9, { d: .5, v: .35 }); A('dizzy', T.aura + 2.2, { d: 1.8, v: .4 }); A('horn', T.vic, { v: .8 }); A('firework', T.vic + .1, { v: .7 }); CH(T.vic + .1, 2.2, .8); A('sad', T.notso, { v: .5 }); A('dizzy', T.notso, { d: 1.2, v: .5 }); A('boing', T.start + .6, { v: .4 }); A('ding', T.start + .7); CH(T.start + 1.2, 2.4, .5);
  W0(PP[13] - .2, T.famous - .1, .5, .22); A('wind', PP[13], { d: 4, v: .6 }); A('wind', T.noone - .3, { d: 3, v: .8 }); A('crickets', T.famous + .4, { d: 1.4, v: .4 }); ST(T.ruins, T.famous, T.noone, T.rock); A('shimmer', T.ruins, { v: .6 }); A('creep', T.noone, { d: 1.6, v: .7 }); A('rumble', RRY - .2, { d: 1.8, v: 1 }); ROCK.forEach((n, i) => { A('crack', RRY + i * .13, { d: .4, v: .7 }); A('thump', RRY + .35 + i * .13, { v: .8 }); }); A('beast', RRY + .9, { v: .5 });
  ST(T.water, T.both, T.trouble); A('wave', PP[14], { v: .7 }); A('wave', PP[14] + 1, { v: .6 }); A('march', PP[14] + .1, { d: 1.5, v: .4 }); for (let x = T.both; x < PP[15] - .3; x += 1.1) { A('jet', x, { d: 1.1, v: .45 }); A('splash', x + .25, { v: .4 }); A('wave', x + .1, { v: .4 }); } A('strain', T.both + .6, { d: 1.2, v: .4 }); A('groan', T.trouble, { v: .6 }); A('alarm', T.trouble + .6, { d: 1.2, v: .25 }); A('pop', T.trouble + 1.1);
  ST(T.help, KH + 1.3, T.friends + .1); W0(PP[15], T.defeat - .5, .8, .11); A('horn', T.help, { v: .6 }); A('crackle', T.defeat - .3, { d: 3, v: .7 }); A('jet', T.defeat - .3, { d: 1, v: .4 }); Object.values(DEF).forEach(x => { A('whoosh', x - .2, { v: .7 }); A('shing', x - .03, { v: .5 }); A('splash', x); A('bubble', x + .4, { d: .5, v: .5 }); }); A('sting', T.king, { v: .6 }); A('beast', T.king + .15, { v: .5 }); A('whoosh', KH - .4); A('boom', KH); A('splash', KH); A('splash', KH + .12); A('wave', KH + .1); A('suck', KH + .15, { d: .6, v: .5 }); W0(KH + .9, KH + 2.4, .4, .09); CH(KH + 1.3, 2.4, .7); A('ding', T.friends + .7); A('horn', T.friends, { v: .6 }); A('firework', T.friends, { v: .6 }); CH(T.friends + .6, 3, .7); [T.friends, T.friends + .3].forEach(x => A('thwack', x, { v: .3 }));
  A('motor', PP[17], { d: 3, v: .3 }); ST(T.city, T.who, T.det); A('sad', T.who, { v: .5 }); A('sting', T.who, { v: .4 }); A('pop', T.det - .2); A('thud', T.det); A('buzz', T.det + .1, { v: .5 }); SUS.forEach((s, i) => { A('click', s[1] + .1); A('pop', s[1] + .2, { v: .5 }); const e = i < 4 ? s[3] : T.itwas; for (let x = Math.max(s[1] + .3, e - 2.2); x < e; x += .28) if (pl(x) === 'city') A('tick', x, { v: .5 }); if (i < 4) { A('ding', s[3]); A('ding', s[3] + .12, { v: .6 }); A('horn', s[3] + .05, { v: .5 }); ST(s[3]); CH(s[3] + .2, 1.8, .5); } });
  T.memo.slice(0, 9).forEach((x, i) => { if (i % 2 === 0) A('magic', x, { v: .5 }); else A('whoosh', x, { v: .4 }); }); ST(T.josh, T.okay, T.poop, T.healthy, T.jack, T.party, T.party2, T.imbuff, T.one); A('clunk', T.poop + .2); A('rattle', T.poop + .5, { v: .5 }); A('boing', T.poop + .1, { v: .5 }); A('splash', T.poop + 1.5, { v: .35 }); A('suck', T.poop + 1.9, { d: .8, v: .35 }); [[T.memo[2], T.memo[3]], [T.memo[4], T.memo[5]]].forEach(([a, b]) => { for (let x = a, i = 0; x < b; x += .435, i++) { A('thump', x, { v: .7 }); A('snap', x + .217, { v: .4 }); } CH(a + .2, Math.min(2, b - a), .5); }); A('power', T.imbuff, { d: .8, v: .5 });
  A('sting', T.steve, { v: .7 }); A('pop', T.steve); CHOPS.forEach((x, i) => { A('whoosh', x - .2); A('thwack', x); if (i % 2 === 0) A('crack', x + .02, { d: .3, v: .8 }); }); ST(T.powers + 1.2); A('horn', T.champ, { v: .7 }); A('shimmer', T.champ); A('firework', T.champ + .1, { v: .6 }); CH(T.champ + .4, 2, .6); T.rk.forEach((x, i) => { A('ding', x, { v: .5 + i * .1 }); A('stamp', x, { v: .5 }); A('boing', x + .05, { v: .25 }); }); CH(T.rk[3] + .9, 2.4, .7); A('shimmer', T.rk[3] + .6);
  ST(T.know, T.jeal, T.sciency); A('creep', T.know, { d: 1.6, v: .6 }); A('buzz', T.itwas); A('buzz', T.itwas + .5, { v: .7 }); A('sting', T.itwas + .05); A('boom', T.itwas); A('alarm', T.itwas + .9, { d: 1.2, v: .3 }); A('sad', T.jeal + .2, { v: .6 }); ST(T.sguy, T.gave + .5, T.ninja, T.better, T.ate + .1); A('bubble', T.sguy, { d: 1.9, v: .8 }); A('boom', T.gave, { v: .7 }); A('poof', T.gave + .05); A('dizzy', T.gave + .3, { d: 1, v: .3 }); A('poof', T.ninja - .1); A('shing', T.ninja); A('whoosh', T.ninja + .15); A('thwack', T.ninja + 1); A('crack', T.ninja + 1.02, { d: .3, v: .7 });
  for (let x = T.mag + .35; x < PP[27] - .6; x += .21) A('chomp', x, { v: .7 }); W0(T.mag + .2, PP[27] - .5, .6, .09); [0, 1, 2, 3, 4].forEach(i => A('zip', T.mag + .2 + i * (PP[27] - T.mag - .7) / 5, { d: .25, v: .4 })); A('groan', PP[27] - .5, { v: .35 }); ST(T.solved); A('horn', T.solved, { v: .7 }); A('firework', T.solved + .1, { v: .7 }); A('ding', T.solved); CH(T.solved + .3, 3, .8);
  A('wind', PP[28], { d: 3, v: .3 }); [T.fj, T.fl, T.fr].forEach((x, i) => { A('pop', x); A('ding', x + .05, { v: .6 + i * .1 }); A('boing', x, { v: .3 }); }); A('sting', T.onemore, { v: .3 }); A('tick', T.onemore + .5); A('tick', T.onemore + 1); A('motor', PP[29], { d: 3.4, v: .9 }); A('motor', T.safari - .1, { d: 3.6, v: .8 }); A('whoosh', T.safari - .2); ST(T.drive, T.safari, T.main); A('horn', T.drive + .5, { v: .5 }); [0, .7, 1.4, 2.1].forEach(d => A('thump', PP[29] + .4 + d, { v: .5 })); A('crickets', T.safari + 1, { d: 2, v: .5 }); A('beast', T.safari + 1.6, { v: .25 }); ['a', 'b', 'c', 'd'].forEach((q_, i) => A('thud', PP[30] + .5 + i * .06, { v: .4 }));
  A('creak', T.panda - .5, { d: .6, v: .6 }); A('whoosh', T.panda); A('thud', T.panda + .9); A('clang', T.panda + 1, { v: .5 }); A('ding', T.panda + 1.1); [0, .62, 1.25, 1.87].forEach(d => { A('whoosh', T.main + .2 + d, { v: .5 }); A('thwack', T.main + .35 + d, { v: .4 }); }); A('ding', T.four + .45); A('ding', T.four + .6); A('pop', T.four + .45); A('horn', T.four + .45, { v: .8 }); A('firework', T.four + .3, { v: .7 }); CH(T.four + .5, 3.2, .8); A('shimmer', T.four + .6);
  A('magic', PP[31] - .1, { v: .6 }); W0(PP[31], T.old - .1, .5, .22); ST(T.server, T.old, T.owners + .3, T.many, T.vstrong, T.join, T.done); A('horn', T.old, { v: .5 }); A('zip', T.spider - .3, { d: .4, v: .6 }); A('thud', T.spider + .25); CH(T.spider + .4, 1.4, .4); [0, .15, .3].forEach(d => A('pop', T.owners + d)); A('horn', T.owners + .4, { v: .6 }); CH(T.owners + .8, 2.4, .6); CR.forEach((n, i) => { A('magic', PP[32] + .1 + i * .14, { v: .2 }); A('pop', PP[32] + .15 + i * .14, { v: .5 }); }); W0(PP[32] + .2, T.vstrong, .5, .1); CH(T.many + 1, 2.6, .6); A('power', T.vstrong, { d: 1.8, v: .8 }); A('boom', T.vstrong, { v: .6 }); CH(T.vstrong + .8, 3, .7);
  W0(PP[33], PP[33] + 2.2, .6, .12); A('thump', PP[33] + 1, { v: .7 }); A('thump', PP[33] + 1.5, { v: .7 }); A('ding', T.join, { v: .6 }); A('horn', T.join + 1.6, { v: .6 }); CH(T.join + 1.6, 3, .8); A('horn', T.done, { v: .7 }); A('firework', T.done, { v: .8 }); A('firework', T.see, { v: .8 }); A('firework', T.see + .8, { v: .6 }); CH(T.done + .4, 3, .8); CH(T.see + .4, 3.4, .8); A('shimmer', T.see);
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
