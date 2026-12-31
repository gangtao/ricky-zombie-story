// Who Destroyed the City? — season 37 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { glow, makeFig, makeSword, CAST } from './figs.js';
import { makeStars } from './figs2.js';
import { makeGon, makeGoku } from './figs10.js';
import { makeAuraFx } from './figs18.js';
import { makeSky } from './figs21.js';
import { makeConfettiBlast } from './figs22.js';
import { makeSlash, makeChampCrown } from './figs26.js';
import { makeCore, makeComet, curve } from './figs27.js';
import { makeDumbbell } from './figs29.js';
import { makeBackpack, makeWild } from './figs36.js';
import { makeWicky } from './figs34.js';
import { makeJohn, makeAnissa } from './figs35.js';
import { makeCreation, makePowerSword, makeWrench, makeSquash, makeGrenade, makeSmoke37, makeJosh, makeJack, makeBuffVillager, makeKangaroo, makeBuilding37, makeTownGround, makeBigTable, makeDetector, makeMemoStage, makeSeats, makeStand } from './figs37.js';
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
const WILD2 = T.wild2, CITY = T.dcity, RP = T.rp, WORLD = {}, put = (pl, m, x, z, y = 0) => { const o = m.root || m; if (!WORLD[pl]) { WORLD[pl] = new THREE.Group(); WORLD[pl].position.copy(N(0, 0)); scene.add(WORLD[pl]); } o.position.set(x, y, z); WORLD[pl].add(o); return m; };
const day = makeSky(480, [[0, '#3a86d8'], [.3, '#6ab4ee'], [.46, '#bfe4f8'], [.54, '#e8f4f4'], [1, '#b8d8b0']], 16), dusk = makeSky(480, [[0, '#4a4a7a'], [.35, '#9a6a8a'], [.5, '#e89a6a'], [.56, '#f8c890'], [1, '#a88a6a']], 0);
[day, dusk].forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const CX = 27, CZ = -17, wildG = put('wild', makeWild(), 0, 0), creation = put('wild', makeCreation(), CX, CZ); wildG.children.forEach(o => { const { x, z } = o.position; if (x === 15.5 && z === -3) { o.position.x = -19; o.position.z = -9; o.rotation.y = .25; } else if (x && x > 9 && x < 47 && z > -40 && z < 8) o.visible = false; else if (x === -30 && z === 8) { o.position.x = -40; } });
const ground = put('city', makeTownGround(), 0, 0), BCOL = [['#e8604a', '#d8503a'], ['#f2b83a', '#e8a82a'], ['#4a9ad8', '#3a8ac8'], ['#5ab86a', '#4aa85a'], ['#a86ad0', '#985ac0'], ['#e87a3a', '#d86a2a'], ['#3ab8b0', '#2aa8a0']];
const BX = [-52, -34.5, -17, 0, 17, 34.5, 52], BL = [[4, 13], [6, 12], [5, 13], [7, 13], [5, 13], [6, 12], [4, 13]].map(([n, w], i) => put('city', makeBuilding37(w, 11, n, ...BCOL[i], i), BX[i], -24)), BL2 = [6, 8, 7, 9, 7, 8].map((n, i) => put('city', makeBuilding37(13, 10, n, ...BCOL[(i + 3) % 7], i + 9), -44 + i * 17.6, -46));
const TX = [-19, -11.4, -3.8, 3.8, 11.4, 19], TZ = 11, table = put('city', makeBigTable(), 0, TZ), seatsG = put('city', makeSeats(TX), 0, 0);
const detS = put('city', makeStand(), 2.6, 21), det = makeDetector(); det.position.y = 2.6; detS.add(det);
const memo = put('memo', makeMemoStage(), 0, 0);
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const crownC = makeChampCrown(), pack = makeBackpack(); { const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownC.position.y = 2; f.head.add(crownC); pack.position.set(0, 3.9, -1.25); pack.scale.setScalar(1.15); f.body.add(pack); reg('ricky', f); }
reg('john', makeJohn()); reg('alyssa', makeAnissa()); reg('goku', makeGoku()); reg('gon', makeGon()); reg('spider', makeFig(CAST.spider)); reg('wicky', makeWicky()); reg('steve', makeFig(CAST.steve)); reg('josh', makeJosh()); reg('jack', makeJack()); reg('buff', makeBuffVillager()); reg('kanga', makeKangaroo(), 'fig', { sc: 1.3 });
const first = makeSword(true); first.scale.setScalar(1.7); first.rotation.x = PI + .15; ACT.ricky.f.arms[1].hand.add(first); const power = makePowerSword(); power.rotation.x = PI + .15; ACT.john.f.arms[1].hand.add(power); const wrench = makeWrench(); wrench.rotation.x = PI + .3; wrench.scale.setScalar(.85); ACT.john.f.arms[1].hand.add(wrench);
const grenade = add(makeGrenade()), smoke = add(makeSmoke37()), squash = add(makeSquash()), bar = makeDumbbell(9); bar.position.set(0, -.5, 0); add(bar);
const slash = add(makeSlash()), slashP = add(makeSlash()), stars = add(makeStars()), hop = add(makeComet('#ffb02a', 1.1));
const ORB = [0, 1, 2, 3, 4, 5].map(() => add(makeCore('#ff9a2a', '#ffd23a', 1)));
const O3 = new THREE.Object3D(), auraR = makeAuraFx('#7ff0ff', 6), auraJ = makeAuraFx('#ff9a2a', 6); scene.add(auraR, auraJ); [auraR, auraJ].forEach(a => a.children[0].material.opacity = .06);
const MN = 110, motes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.4, 1), glow('#ffe8b0', 2.2), MN); motes.frustumCulled = false; scene.add(motes);
const setI = (m, i, v, s) => { O3.position.copy(v); O3.scale.setScalar(Math.max(1e-4, s)); O3.updateMatrix(); m.setMatrixAt(i, O3.matrix); };
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']), blasts = [0, 1].map(() => makeConfettiBlast(scene, 480));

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
const flipA = (p, th) => { p.lean = th; p.y = (p.y || 0) + 4 - 4 * Math.cos(th); p.x -= Math.sin(p.ry) * 4 * Math.sin(th); p.z -= Math.cos(p.ry) * 4 * Math.sin(th); return p; };
const raiseP = (p, t, k) => { p.armR = [-2.75 + Math.sin(t * 7 + k) * .12, .1]; p.armL = [-.5, .9]; p.y = (p.y || 0) + Math.abs(Math.sin(t * 7 + k)) * .4; return p; }, joy = (p, n, t, k) => [cheerA, clap, wave, raiseP][k % 4](p, t, k);
const move = (p, a, b, t, t0, d, k, h = 0) => { const u = clamp(seg(t, t0, t0 + d), 0, 1), e = ss(u); p.x = lerp(a[0], b[0], e); p.z = lerp(a[1], b[1], e); if (u > 0 && u < 1) { p.ry = faceTo(...a, ...b); run(p, t, k); if (h) p.y = (p.y || 0) + Math.sin(u * PI) * h; } return u; };
const pt = (p, x) => { p.armR = [-1.65, x > p.x ? .75 : -.55]; return p; }, swingArm = (p, t, x) => { const a = clamp(seg(t, x - .55, x - .18), 0, 1), b = clamp(seg(t, x - .18, x), 0, 1), c = up(t, x + .25, x + .6); p.armR = [lerp(lerp(lerp(-.6, -3.05, a), -.9, b), -.6, c), 0]; p.lean = (p.lean || 0) + lerp(-.12 * a, .3, b) * (1 - c); return p; };
const sitP = p => { p.sit = 1; p.y = (p.y || 0) + 3.4; return p; };
// ---- in the wild: they meet, and they fight
const RW = [-9, 15], JW = [8, 15];
function wildRicky(p, t, k) {
  const S = (x, z) => { p.x = x; p.z = z; return p; };
  if (t > WILD2) { if (t > T.see) { S(-4.5, 14); return wave(p, t, k); } const u = seg(t, WILD2, T.see); S(-4.5, lerp(-6, 14, u)); return walkA(p, t * .85, k, .7); }
  if (t < PP[3]) { const u = move(p, [-34, 22], [-13, 17], t, PP[2], T.john - PP[2] - .2, k); if (u < 1) return p; face(p, JW[0], 12, .8); return t < T.john + .9 ? huh(p) : wave(p, t, k); }
  if (t < PP[4]) { S(-9, 16); face(p, 4, 15, .8); return huh(p); }
  if (t < PP[5]) { S(-12, 15); face(p, 6, 13, .8); if (t > T.cre) { face(p, CX, CZ, .8); p.nod = -.35; return huh(p); } return t > T.hits[1] ? huh(p) : p; }
  if (t < PP[6]) { S(-11, 15); face(p, 7, 15, .8); return p; }
  if (t < PP[7]) { S(...RW); face(p, ...JW, .75); if (t > T.battle) { p.armR = [-1.65, .15]; p.armL = [-.5, .9]; p.y = 1.2 * pulse(t, T.battle, .4); } return p; }
  if (t < PP[8]) { S(-7, 16); face(p, ...JW, .45); if (t < T.s1) return p; const v = up(t, T.still - .3, T.still); p.armR = [lerp(-.6, -2.9, v), .08]; p.armL = [-.5, .95]; p.y = 1.6 * pulse(t, T.still, .5); return p; }
  if (t < T.flip) { S(-3, 15); face(p, ...JW); p.armR = [-1.1, .2]; for (const x of [T.sw1, T.sw2]) p.x -= 3.4 * pulse(t, x - .15, .5); p.lean = -.22 * (pulse(t, T.sw1 - .15, .5) + pulse(t, T.sw2 - .15, .5)); return p; }
  if (t < PP[9]) { const u = clamp(seg(t, T.flip, T.flip + 1.15), 0, 1); if (u < 1) { S(lerp(-3, 18, u), 15); p.y = Math.sin(u * PI) * 13; p.ry = PI / 2; flipA(p, u * PI * 2); p.armL = p.armR = [-2.5, .5]; return p; } S(18, 15); p.ry = -PI / 2; const g = T.gs; if (t < g + .5) { p.x -= 4.5 * up(t, g - .25, g); return swingArm(p, t, g); } p.x = 13.5; return t < T.hurt + .7 ? (face(p, 0, 16, .7), champ(p)) : (p.ry = -.7, huh(p)); }
  if (t < PP[10]) { S(...RW); face(p, ...JW, .8); return t > T.smoke ? scared(p, t, k) : p; }
  if (t < PP[11]) { S(...RW); face(p, ...JW, .8); if (t < T.dmg) { p.armR = [-1.5, -.3]; p.armL = [-1.3, -.3]; p.look = Math.sin(t * 4) * .5; return p; } const u = clamp(seg(t, T.dmg, T.dmg + .9), 0, 1); p.x = lerp(RW[0], -21, eo(u)); p.y = Math.sin(u * PI) * 6; if (u < 1) { p.armL = p.armR = [-2.6, .8]; p.lean = -1.1 * Math.sin(u * PI); return p; } p.sit = 1; p.look = Math.sin(t * 5) * .5; return p; }
  if (t < PP[12]) { S(-4, 15); face(p, 5, 15); p.x += Math.sin((t - PP[11]) * 6) * 1.2; if (t < T.stop) { T.fight.forEach(x => { if (inn(t, x - .5, x + .3)) swingArm(p, t, x); }); return p; } p.x = lerp(p.x, -9, up(t, T.stop, T.stop + .4)); p.ry *= .5; return huh(p); }
  return p;
}
function wildJohn(p, t, k) {
  const S = (x, z) => { p.x = x; p.z = z; return p; };
  if (t > WILD2) { if (t > T.see) { S(4.5, 14); return cheerA(p, t, k); } const u = seg(t, WILD2, T.see); S(4.5, lerp(-7, 14, u)); return walkA(p, t * .85, k, .7); }
  if (t < PP[3]) { S(14, -2); if (t < T.john + .8) { face(p, 20, -12); return work(p, t, k); } p.ry = -.5; return huh(p); }
  if (t < PP[4]) { S(5, 16); p.ry = -.1; return t < T.sci ? champ(p) : (p.armR = [-1.2, -.6], p.armL = [-1.9 + Math.sin(t * 6) * .1, .5], p); }
  if (t < PP[5]) { S(6, 14); p.ry = .15; if (t > T.cre) { p.ry = -.2; p.armL = p.armR = [-2.5, .7]; return p; } T.hits.forEach(x => { const u = pulse(t, x, .35); p.y -= 0; p.scale = 1; p.nod = (p.nod || 0) + .4 * u; p.lean = (p.lean || 0) + .18 * u; }); p.armL = p.armR = [-.4, .8]; if (T.hits.some(x => inn(t, x + .35, x + .85))) p.armR = [-2.6, .1]; return p; }
  if (t < PP[6]) { S(5, 16); if (t < T.want) { p.nod = .35; p.ry = -.15; p.armL = p.armR = [-.1, .1]; if (t < T.sad) p.nod = 0; p.look = Math.sin(t * 2) * .3; return p; } p.y = 1.6 * pulse(t, T.want, .45); p.armL = p.armR = [-2.7 + Math.sin(t * 14) * .08, .45]; return p; }
  if (t < PP[7]) { S(...JW); face(p, ...RW, .75); if (t > T.battle + .9) { p.armR = [-2.7, .1]; p.armL = [-.5, .9]; p.y = 1.1 * pulse(t, T.battle + .9, .4); } return p; }
  if (t < PP[8]) { S(...JW); face(p, ...RW, .7); return t > T.still ? huh(p) : crossed(p); }
  if (t < PP[9]) { S(6.5, 15); const beh = up(t, T.flip + .4, T.flip + 1); p.ry = -PI / 2; if (t < T.flip) { [T.sw1, T.sw2].forEach(x => { if (inn(t, x - .56, x + .5)) swingArm(p, t, x); p.x -= 1.6 * pulse(t, x - .2, .5); }); return p; } if (t < T.gs) { p.look = Math.sin(t * 6) * .8 * beh; return huh(p); } const u = clamp(seg(t, T.gs, T.gs + .95), 0, 1); p.x = lerp(6.5, -9, eo(u)); p.y = Math.sin(u * PI) * 9; if (u < 1) { p.armL = p.armR = [-2.6, .9]; flipA(p, u * PI * 2); return p; } p.ry = .2; p.sit = 1; p.look = Math.sin(t * 5) * .5; return p; }
  if (t < PP[10]) { S(...JW); face(p, ...RW, .55); const g = T.smoke; if (t < g - .55) { p.look = 0; p.armL = [-1.6 + Math.sin(t * 9) * 1.1, .7]; p.armR = [-1.6 - Math.sin(t * 9) * 1.1, .7]; p.y = Math.abs(Math.sin(t * 9)) * .6; return p; } return swingArm(p, t, g - .3); }
  if (t < PP[11]) { S(...JW); face(p, ...RW, t < T.dmg - .5 ? .5 : 1); if (t < T.grab) return p; if (t < T.dmg - .6) { const v = up(t, T.grab, T.grab + .4); p.armR = [lerp(-.6, -2.9, v), .08]; p.armL = [-.5, .95]; p.y = 1.5 * pulse(t, T.ps, .5); return p; } const u = clamp(seg(t, T.dmg - .5, T.dmg - .05), 0, 1); p.x = lerp(JW[0], -4, u); p.y = Math.sin(u * PI) * 5; swingArm(p, t, T.dmg); if (t > T.dmg + .7) return champ(p); return p; }
  if (t < PP[12]) { S(5, 15); face(p, -4, 15); p.x += Math.sin((t - PP[11]) * 6 + 1) * 1.2; if (t < T.stop) { T.fight.forEach(x => { if (inn(t, x - .5, x + .3)) swingArm(p, t, x); }); return p; } p.x = lerp(p.x, 9.5, up(t, T.stop, T.stop + .4)); p.ry *= .5; return huh(p); }
  return p;
}
const SAVE = { alyssa: [0, 17], spider: [-15, 11], goku: [16, 11], gon: [-3.5, 9], wicky: [4.5, 9] };
// ---- in the city: rebuild it, then the big table and the lie detector
const HOT = [-6.5, 20], SEAT = { josh: 0, jack: 1, steve: 2, buff: 3, john: 4 }, STAND = { goku: [-26, 6], gon: [-32, 9], spider: [27, 6], wicky: [33, 8] }, SUS = [['josh', PP[20], PP[22]], ['jack', PP[22], PP[23]], ['steve', PP[23], PP[25]], ['buff', PP[25], PP[27]], ['kanga', PP[28], PP[31]]];
const RUIN = { ricky: [0, 16], john: [9, 15], alyssa: [-9, 15], goku: [-18, 13], gon: [-26, 16], spider: [18, 13], wicky: [27, 15] };
const JOB = { ricky: [0, -13], john: [34, -13], alyssa: [-34, -13], goku: [-52, -12], gon: [-43, -8], spider: [52, -12], wicky: [44, -8] };
const FIN = { ricky: [-5, 18], john: [5, 18], alyssa: [-14, 14], goku: [-22, 12], gon: [-29, 16], spider: [14, 14], wicky: [23, 15], josh: [31, 12], jack: [38, 15], steve: [-37, 13], buff: [46, 12] };
function cityPose(p, n, t, k) {
  const S = a => { p.x = a[0]; p.z = a[1]; return p; }, J = () => joy(p, n, t, k), sus = n in SEAT && n !== 'john', kang = n === 'kanga'; if (ACT[n].sc) p.scale = ACT[n].sc;
  if (t < PP[2]) return OFF;
  if (kang) {
    if (inn(t, RP, PP[31])) { const B = T.bnc, i = B.findIndex(x => t < x), j = i < 0 ? 7 : i, X = [-68, ...BX, 74], H_ = m => m < 1 || m > 7 ? 0 : BL[m - 1].H, t0 = j ? B[j - 1] : RP, t1 = j < 7 ? B[j] : B[6] + .8, u = clamp(seg(t, t0, t1), 0, 1), h0 = j ? H_(j) * .15 : 0, h1 = H_(j + 1); p.x = lerp(X[j], X[j + 1], u); p.z = -18; p.y = lerp(h0, h1, u) + Math.sin(u * PI) * 12; p.scale = 2; p.ry = .55; p.armL = p.armR = [-2.3 + Math.sin(t * 18) * .3, .5]; p.legs = u < .3 ? [.5, .5] : [-.5, -.5]; return p; }
    if (t < PP[27]) return OFF; if (t < PP[28]) { S([t < T.why ? lerp(46, 38, ss(clamp(seg(t, PP[27], T.kang), 0, 1))) : 38, 16]); p.ry = -.15; discoP(p, t, k); p.y += Math.abs(Math.sin(t * 7.8)) * 1.6; return p; }
    if (t < T.baby) { S(HOT); p.ry = .15; return wave(p, t, k); } if (t < PP[31]) { S(HOT); p.ry = .2; if (t < T.no5) { p.look = Math.sin(t * 6) * .6; p.armL = p.armR = [-.5 + Math.sin(t * 20) * .06, .3]; return p; } if (t < T.lie[0] - .3) { p.look = Math.sin(t * 16) * .5; p.armL = p.armR = [-1.4, .9]; return p; } return scared(p, t, k); }
    if (t < PP[33]) { const S0 = [2, 18]; if (t < T.bonk) { S(S0); p.ry = -.1; return scared(p, t, k); } const u = clamp(seg(t, T.bonk, T.bonk + .8), 0, 1); S([2 + 5 * u, 18]); if (t > PP[32]) return OFF; p.y = Math.sin(u * PI) * 5; p.ry = .2; if (u < 1) { p.armL = p.armR = [-2.6, .8]; p.lean = -1 * Math.sin(u * PI); return p; } p.sit = 1; p.nod = .25; p.roll = Math.sin(t * 3) * .1; p.look = Math.sin(t * 4) * .4; return p; }
    return OFF;
  }
  if (inn(t, RP, PP[31])) return OFF;
  if (t < PP[13]) { if (sus) return OFF; S(RUIN[n]); if (t < T.ruin) { p.ry = PI; p.look = Math.sin(t * 2 + k) * .5; return t > PP[12] + 1 ? huh(p) : p; } p.ry = .1; return scared(p, t, k); }
  if (t < PP[14]) { if (sus) return OFF; if (n === 'ricky') { S([-6, 19]); face(p, 2, 17, .7); if (t < T.who - .2) { p.armR = [-2.7, .1]; return p; } p.nod = .5; p.lean = .25; p.armR = [-1.3, .1]; return p; } S({ john: [9, 18], alyssa: [-13, 14], goku: [-20, 12], gon: [-28, 15], spider: [16, 13], wicky: [24, 15] }[n]); face(p, 2, 17, .6); return t < T.who - .2 ? raiseP(p, t, k) : huh(p); }
  if (t < PP[15]) {
    if (sus) return OFF; if (n === 'ricky') { if (t < T.one[0] - .5) { const u = move(p, [-10, 16], [-17, -13], t, PP[14] + .2, T.fast - PP[14] - .2, k); if (u >= 1) { p.ry = PI; if (t > T.champ - .1) { p.ry = .1; return champ(p); } return work(p, t * 1.8, k); } return p; } const X = [-17, 0, 17], i = t < T.one[1] - .45 ? 0 : t < T.one[2] - .45 ? 1 : 2, x = T.one[i]; S([X[i], -13]); if (i) { const u = clamp(seg(t, x - .45, x - .1), 0, 1); p.x = lerp(X[i - 1], X[i], u); if (u < 1) { p.ry = PI / 2; p.y = Math.sin(u * PI) * 3; return run(p, t * 1.4, k); } } if (t < T.done - .1) { p.ry = PI; p.armL = p.armR = [-2.9 * eo(clamp(seg(t, x - .1, x + .15), 0, 1)), .3]; p.y = 1.4 * pulse(t, x, .4); return p; } S([lerp(17, 0, up(t, T.done - .1, T.done + .35)), lerp(-13, 2, up(t, T.done - .1, T.done + .35))]); p.y = 5 * pulse(t, T.done - .1, .5); return champ(p); }
    S(JOB[n]); p.ry = PI; if (t > T.done) { p.ry = .1; return J(); } return work(p, t, k);
  }
  if (t < PP[16]) { if (n === 'ricky') { S([0, 17]); const i = [T.admin, T.owner, T.mayor, T.ceo].filter(x => t > x).length; p.y = 1.3 * [T.admin, T.owner, T.mayor, T.ceo].reduce((a, x) => a + pulse(t, x, .35), 0); if (t > T.handle) return champ(p); p.armR = [-2.6, i % 2 ? .4 : .1]; p.armL = i % 2 ? [-.5, .9] : [-2.2, .6]; return p; } if (sus) return OFF; S({ john: [15, 11], alyssa: [-15, 11], goku: [-24, 9], gon: [-32, 12], spider: [24, 9], wicky: [32, 12] }[n]); return t > T.handle ? J() : clap(face(p, 0, 17, .7), t, k); }
  // the finish: a new friend
  if (t > PP[32]) { S(FIN[n]); if (n === 'ricky' || n === 'john') { const r = n === 'ricky'; p.ry = (r ? 1 : -1) * .55; if (inn(t, T.nf - .3, T.nf + .9)) { p.x += (r ? 2.6 : -2.6) * up(t, T.nf - .3, T.nf); p.ry = (r ? 1 : -1) * 1.1; p[r ? 'armR' : 'armL'] = [-2.1, r ? -.15 : -.15]; p.y = 1.2 * pulse(t, T.nf - .2, .5); return p; } if (t < T.nf) return p; if (t > PP[33]) { p.ry *= .3; if (r) { p.armR = [-2.5, .5]; return p; } } return J(); } face(p, 0, 19, .5); return t > T.nf ? J() : clap(p, t, k); }
  if (t > PP[31]) { S(n === 'ricky' ? [-7, 19] : n === 'john' ? [16, 20] : n === 'alyssa' ? [-16, 19] : STAND[n] || [TX[SEAT[n]], 6.6]); if (n === 'ricky') { face(p, 2, 18, .7); if (t < T.bonk - .56) return t < T.solved + 1.4 ? champ(p) : p; if (t < T.bonk + .5) { p.x = lerp(-7, -2.4, up(t, T.bonk - .4, T.bonk - .05)); p.ry = 1.3; return swingArm(p, t, T.bonk); } p.x = -2.4; return champ(p); } if (n in SEAT && n !== 'john') sitP(p); return t > T.bonk || t < T.solved + 1.2 ? J() : p; }
  // the table and the questions
  if (n === 'ricky') { if (t < PP[17]) { const u = move(p, [27, 24], [25, 15], t, PP[16], 1.2, k); if (u < 1) return p; face(p, 0, 14, .7); return t > T.oneof ? huh(p) : p; } if (t < PP[18]) { S([25, 15]); face(p, 0, 14, .5); if (inn(t, T.notr - .1, T.whow)) { p.look = Math.sin(t * 9) * .7; p.armL = p.armR = [-1.3, .9]; return p; } return t > T.josh ? (p.armR = [-1.65, -.35], p) : huh(p); } S([12.5, 20]); face(p, ...HOT, .65); if (t < T.nice + 2 && t > PP[20]) { S([11, 20]); return crossed(p); } const ask = SUS.some(([, a]) => inn(t, a, a + 1.9)) || inn(t, PP[18], PP[19]) || [T.q1, T.q2, T.q3, T.q4, T.q5].some(x => inn(t, x, x + 1.3)); if (ask) { p.armR = [-1.65, -.35]; p.lean = .1; return p; } if ([T.tr1, T.tr2, T.tr3, T.tr4].some(x => inn(t, x, x + 2.4))) { p.armR = [-2.6, .3]; return p; } if (inn(t, T.lie[0] - .1, RP)) { p.armR = [-1.65, -.35 + Math.sin(t * 20) * .08]; p.y = 1.2 * T.lie.reduce((a, x) => a + pulse(t, x, .35), 0); return p; } if (inn(t, T.wait, PP[24])) return huh(p); if (inn(t, PP[27], PP[28])) { face(p, 38, 16, .8); return huh(p); } return p; }
  if (n === 'alyssa') { S([-26, 15]); if (t > PP[18]) S([-17, 20]); face(p, 0, 16, .6); if (inn(t, T.aly, PP[17])) { p.ry = .5; p.armR = [-1.65, t > T.oneof ? .4 * Math.sin((t - T.oneof) * 2.2) : .3]; p.armL = [-.5, .9]; p.y = 1.2 * pulse(t, T.oneof, .4); return p; } if (t > T.lie[0] && t < RP) return scared(p, t, k); if (inn(t, PP[27], PP[28])) return huh(face(p, 38, 16, .8)); return [T.tr1, T.tr2, T.tr3, T.tr4].some(x => inn(t, x, x + 2)) ? clap(p, t, k) : inn(t, PP[20], PP[21]) ? crossed(p) : p; }
  const hot = SUS.find(([m, a, b]) => m === n && inn(t, a, b)); if (hot && t > PP[18]) { const i = SUS.indexOf(hot), no = [T.no1, T.no2, T.no3, T.no4][i], q0 = [T.q1, T.q2, T.q3, T.q4][i]; S(HOT); p.ry = .18; if (n === 'josh' && t < PP[21]) { if (t < T.nice) { p.armL = p.armR = [-1.3, .9]; return p; } p.nod = .3; p.look = Math.sin(t * 3) * .3; return p; } if (n === 'steve' && t < PP[24]) { p.nod = .3 * up(t, T.jeal, T.jeal + .5); p.look = Math.sin(t * 2) * .35; return p; } if (t < q0) { if (t < q0 - 1.4 && n !== 'josh') return wave(p, t, k); return p; } if (t < no) { p.look = Math.sin(t * 5) * .3; return p; } if (t < no + .6) { p.look = Math.sin(t * 16) * .55; p.armL = p.armR = [-1.3, .8]; return p; } return cheerA(p, t, k); }
  if (t < T.sit + .3) { const to = n in SEAT ? [TX[SEAT[n]], 6.6] : STAND[n], u = move(p, [to[0] * 1.35, to[1] - 9], to, t, PP[16] + k * .06, 1.3, k); if (u < 1) return p; if (n in SEAT) sitP(p); return p; }
  if (n in SEAT) { S([TX[SEAT[n]], 6.6]); sitP(p); } else S(STAND[n]); const sx = { josh: T.josh, jack: T.jack, steve: T.steve, buff: T.buff }[n];
  if (t < PP[18]) { if (inn(t, T.oneof, PP[17])) { p.look = Math.sin(t * 5 + k * 2) * .8; return huh(p); } if (n === 'john' && inn(t, T.notj - .1, T.whow)) { p.look = Math.sin(t * 9) * .7; p.armL = p.armR = [-1.3, .9]; return p; } if (sx && t > sx - .1) { if (n === 'buff' && t > T.weird - .1) { p.look = Math.sin(t * 13) * .9; p.roll = Math.sin(t * 9) * .22; p.armL = [-1.4 + Math.sin(t * 11), .9]; p.armR = [-1.4 - Math.sin(t * 11), .9]; return p; } if (t < sx + .7) { p.y += 1.6 * pulse(t, sx - .1, .45); return huh(p); } p.look = Math.sin(t * 6) * .6; return p; } return p; }
  if (n === 'john' && inn(t, PP[20], PP[21])) { p.y += .5; p.armR = [-1.7, -.4]; p.armL = [-1.7, .1]; p.lean = .1; return p; } if ([T.tr1, T.tr2, T.tr3, T.tr4].some(x => inn(t, x, x + 2))) return J(); if (inn(t, T.lie[0], RP)) return scared(p, t, k); if (inn(t, PP[27], PP[28])) return huh(face(p, 38, 16, .7)); return p;
}
// ---- memories: what everybody did in season one
const MEM = [['josh', PP[19], PP[20]], ['jack', T.memoJ, T.q2], ['steve', T.memoS, PP[25]], ['buff', T.memoB, PP[26]], ['kanga', T.baby, PP[29]]], memAt = t => MEM.find(m => inn(t, m[1], m[2]))?.[0];
function memoPose(p, n, t, k) {
  const m = memAt(t); if (ACT[n].sc) p.scale = ACT[n].sc;
  if (m === 'josh' && n === 'john' && t > T.fun - .3) { p.x = -13; p.z = 7; p.ry = .5; p.nod = .25; return crossed(p); } if (m === 'josh' && n === 'gon' && t > T.fun - .3) { p.x = -20; p.z = 4; p.ry = .5; p.nod = .25; return p; }
  if (n !== m) return OFF; p.x = 0; p.z = 5;
  if (n === 'josh') { if (t < T.scig - .1) return discoP(p, t, k); if (t < T.fun - .2) { p.x = lerp(0, 8, up(t, T.scig - .1, T.scig + .5)); p.z = 4; p.ry = .5; p.armR = [-1.9 + Math.sin(t * 9) * .2, .1]; p.armL = [-1.4, -.2]; return p; } p.x = 3; p.z = 7; if (t < T.best - .2) { p.ry = -.9; p.armR = [-1.65, .1]; p.armL = [-1.2, -.7]; p.y = Math.abs(Math.sin(t * 9)) * .5; p.nod = -.1 + Math.sin(t * 16) * .12; return p; } p.ry = .1; return champ(p); }
  if (n === 'jack') { const c = T.pee; if (t < c) { p.x = 0; p.z = 8; p.armL = p.armR = [-.9, -.8]; p.legs = [Math.sin(t * 16) * .35, -Math.sin(t * 16) * .35]; p.y = Math.abs(Math.sin(t * 16)) * .5; p.look = Math.sin(t * 8) * .5; return p; } const v = clamp(seg(t, c, c + .7), 0, 1); p.x = 0; p.z = lerp(8, 1, v); if (v >= 1) return OFF; p.ry = PI; return run(p, t, k); }
  if (n === 'steve') { p.x = 0; p.z = 7; p.ry = .15; const c = T.memoS + 1.2; if (t < c) return raiseP(p, t, k); return champ(p); }
  if (n === 'buff') { const r = Math.sin((t - T.memoB) * 5) * .5 + .5; if (t < T.name - .1) { p.armL = p.armR = [lerp(-1.6, -3.05, r), .05]; p.legs = [.12, -.12]; p.y = -.2 + .2 * r; return p; } p.armL = [-2.5, 1.1]; p.armR = [-2.5, 1.1]; p.y = 1.4 * pulse(t, T.name, .45); p.roll = Math.sin(t * 5) * .05; return p; }
  p.z = 7; p.ry = Math.sin(t * 2) * .3; p.armL = p.armR = [-.9 + Math.sin(t * 5) * .15, -.75]; p.roll = Math.sin(t * 2.6) * .1; p.nod = .25; return p;
}
function actorPose(n, t) {
  const A = ACT[n], k = A.k, W_ = pl(t); const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25;
  if (W_ === 'memo') return memoPose(p, n, t, k); if (W_ === 'city') return cityPose(p, n, t, k);
  if (n === 'ricky') return wildRicky(p, t, k); if (n === 'john') return wildJohn(p, t, k);
  if (n in SAVE && inn(t, T.stop - .8, PP[12])) { const Q = SAVE[n], u = move(p, [Q[0] * 1.8, Q[1] - 26], Q, t, T.stop - .75, .75, k); if (n === 'alyssa' && u < 1) { p.y = Math.sin(u * PI) * 5; } if (u < 1) return p; p.ry = 0; p.armL = p.armR = n === 'alyssa' ? [-1.6, 1.35] : [-1.7, .3 + .4 * (k % 2)]; p.y = 1.3 * pulse(t, T.stop, .4); return p; } return OFF;
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return f.arms ? (f.arms[i].hand).localToWorld(V(0, dy, 0)) : f.root.position.clone().add(V(0, 5, 0)); };
// ---- how much of every building is standing, and how squashed it is
const RISE = i => i >= 2 && i <= 4 ? [T.one[i - 2] - .05, .62] : [T.fast, T.done - T.fast];
function build(i, t, back) {
  const c = back === undefined ? i : back; const dn = x => { const s = clamp(seg(t, x, x + .22), 0, 1); return s >= 1 ? [0, 0] : [1, s]; };
  if (t < PP[2]) return dn(T.crash[[1, 4, 2, 0, 5, 3, 6][i % 7]] + (back !== undefined ? .3 : 0)); if (inn(t, RP, PP[31])) return dn(T.bnc[i % 7] + (back !== undefined ? .25 : 0)); if (t < CITY) return [0, 0];
  if (back !== undefined) return [clamp(seg(t, T.fast + .4, T.done), 0, 1), 0]; const [a, d] = RISE(i), u = clamp(seg(t, a, a + d), 0, 1); return [i >= 2 && i <= 4 ? u : u * u * .999 + (u >= 1 ? .001 : 0), 0]; void c;
}

// ============ state ============
const LOOK = { city: ['#fff4e0', 2.8, 2.6, .55, .55], ruin: ['#ffc8a0', 2.0, 2.0, .46, .4], wild: ['#ffd8a8', 2.7, 2.3, .55, .45], memo: ['#ffe0b8', 2.3, 2.3, .5, .7], alarm: ['#ff9a8a', 1.7, 1.8, .4, .4] };
const hitK = t => { const b = pulse; let k = 0; [...T.hits.map(x => x + .8), T.gs + .9, T.dmg + .7, ...T.fight.map(x => x + .7)].forEach(x => k += b(t, x, .4)); return Math.min(1, k); }, LEVEL = [[0, .12], [T.hits[0] + .8, .2], [T.hits[1] + .8, .28], [T.hits[2] + .8, .36], [T.gs + .9, .55], [T.dmg + .7, .68], ...T.fight.map((x, i) => [x + .7, .74 + i * .06]), [WILD2, .4]], level = t => { let v = LEVEL[0][1]; LEVEL.forEach(([x, k], i) => { if (i && t >= x) v = lerp(LEVEL[i - 1][1], k, clamp((t - x) / .35, 0, 1)); }); return v; };
const verdict = t => { const V_ = [[T.q1, T.tr1, 2], [T.q2, T.tr2, 2], [T.q3, T.tr3, 2], [T.q4, T.tr4, 2], [T.q5, T.lie[0], 3]], E = [PP[22], PP[23], PP[25], PP[27], PP[31]], i = V_.findIndex((v, j) => inn(t, v[0], E[j])); return i < 0 ? 0 : t < V_[i][1] ? 1 : V_[i][2]; };
function state(t0) {
  const t = q(t0), st = shotAt(t0), P_ = pl(t0), C_ = P_ === 'city', B_ = P_ === 'wild', M_ = P_ === 'memo', ru = C_ && (inn(t0, T.crash[3], PP[2]) || inn(t0, CITY, T.fast) || inn(t0, T.bnc[3], PP[31])), al = C_ && inn(t0, T.lie[0], RP), [kc, ki, so, env, hl] = LOOK[al ? 'alarm' : ru ? 'ruin' : P_], R0 = ACT.ricky.f.root.position, J0 = ACT.john.f.root.position;
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = so; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl); day.visible = !(dusk.visible = ru || M_); for (const k in WORLD) WORLD[k].visible = k === P_; DESK.forEach(o => o.visible = false);
  if (B_) { creation.set(t0, level(t0), hitK(t0)); }
  if (C_) { BL.forEach((b, i) => b.set(...build(i, t0))); BL2.forEach((b, i) => b.set(...build(i, t0, 1))); const tb = inn(t0, PP[16], RP) || inn(t0, PP[31], PP[32]); table.visible = seatsG.visible = tb; detS.visible = inn(t0, PP[21] , RP) || inn(t0, T.wait, RP) && 0; const dk = eo(clamp(seg(t0, T.det - .4, T.det), 0, 1)); detS.scale.setScalar(Math.max(.01, t0 < T.det + 1 ? dk : 1)); det.set(t0, verdict(t0)); ground.prints.visible = t0 > T.crash[1] && t0 < PP[2] || inn(t0, CITY, T.done) || inn(t0, T.bnc[2], PP[31]); ground.sign.rotation.z = inn(t0, T.crash[2], PP[2]) || inn(t0, CITY, T.fast) || inn(t0, T.bnc[1], PP[31]) ? -.32 : 0; }
  const mk = memAt(t0); if (M_) { memo.show(mk, t0); const c = T.pee; memo.sets.jack.door.rotation.y = -1.5 * up(t0, T.memoJ + .5, T.memoJ + .8) * (1 - up(t0, c + .7, c + 1)); memo.sets.steve.clap.rotation.z = .5 * (1 - up(t0, T.memoS + .75, T.memoS + .87)); }
  // what they hold
  first.visible = B_ && inn(t0, T.still - .3, T.stop + .4) && !inn(t0, T.dmg + .3, PP[11]) || C_ && inn(t0, PP[31], PP[32]); first.scale.setScalar(1.6 + 1.3 * up(t0, T.gs - .5, T.gs - .1) * (1 - up(t0, T.gs + .5, T.gs + .9))); first.rotation.x = inn(t0, T.gs - .6, T.gs + .5) || T.fight.some(x => inn(t0, x - .5, x + .3)) || inn(t0, T.bonk - .5, T.bonk + .4) ? PI / 2 + .3 : PI + .15; pack.visible = B_ && (t0 < PP[6] || t0 > WILD2);
  power.visible = B_ && inn(t0, T.grab - .05, T.stop + .4); power.rotation.x = inn(t0, T.dmg - .5, T.dmg + .5) || T.fight.some(x => inn(t0, x - .5, x + .3)) ? PI / 2 + .3 : PI + .15; wrench.visible = B_ && t0 < T.gs + .1 && t0 > PP[2] && !inn(t0, PP[4], PP[5]) && !inn(t0, PP[7], T.sw1 - .7); wrench.rotation.x = inn(t0, T.sw1 - .6, T.flip) ? PI / 2 + .3 : PI + .3;
  // the cast
  Object.entries(ACT).forEach(([n, a]) => { const r = actorPose(n, t); a.f.pose({ ...W3(r), t: t0, blink: r.blink || blink(t, a.k) }); }); { const kf = ACT.kanga.f; kf.tail.rotation.y = Math.sin(t0 * 5) * .3; kf.joeys.forEach((j, i) => { j.position.y = 1.25 + (Math.max(0, Math.sin(t0 * 5 + i * 2.4)) * .35 - .1); j.rotation.z = Math.sin(t0 * 4 + i) * .15; j.visible = !inn(t0, RP, PP[31]); }); } const lab = mk === 'josh' && t0 > T.scig - .1; ACT.josh.f.coat.visible = ACT.josh.f.gog.visible = M_ ? lab : true;
  bar.visible = mk === 'buff' && t0 < T.name - .1; if (bar.visible) { const a = handOf('buff', 0, -.5), b = handOf('buff', 1, -.5); bar.position.copy(a).add(b).multiplyScalar(.5); bar.rotation.set(0, 0, 0); }
  // the squashy hammer that bonks John, on purpose
  squash.visible = B_ && inn(t0, PP[4], T.cre); if (squash.visible) { let a = 0; T.hits.forEach(x => { const w = clamp(seg(t0, x - .5, x - .15), 0, 1), h = clamp(seg(t0, x - .15, x), 0, 1), r = up(t0, x + .1, x + .4); if (inn(t0, x - .5, x + .4)) a = lerp(lerp(0, -.5, w), 1.32, h) * (1 - r); }); const pv = N(1, 14, 7); squash.position.copy(pv); squash.rotation.set(0, 0, -a); squash.scale.setScalar(.95); }
  // the power of every hit flies into the creation
  { const H_ = [...T.hits.map(x => [x, J0]), [T.gs, J0], [T.dmg, R0], ...T.fight.map(x => [x, null])].slice(0, 9), tank = N(CX, CZ + 5, 16); ORB.forEach(o => o.visible = false); hop.visible = false; let j = 0; H_.forEach(([x, f], i) => { if (!B_ || !inn(t0, x, x + .85) || j > 5) return; const u = (t0 - x) / .85, A = f ? N(i < 3 ? 6 : i === 3 ? 4 : -9, 15, 7) : N(.5, 15, 6), o = ORB[j++]; o.visible = true; o.position.copy(A).lerp(tank, u * u * (3 - 2 * u)); o.position.y += Math.sin(u * PI) * 10; o.scale.setScalar(1.3 - .5 * u); o.set(t0, .6); if (j === 1) hop.draw(curve([A, A.clone().lerp(tank, .35).add(V(0, 9, 0)), A.clone().lerp(tank, .7).add(V(0, 9, 0)), tank]), u, .4, .8, t0); }); }
  // smoke
  grenade.visible = B_ && inn(t0, T.smoke - .33, T.smoke); if (grenade.visible) { const u = seg(t0, T.smoke - .33, T.smoke); grenade.position.copy(N(lerp(8, 0, u), 16, lerp(8, 1, u) + Math.sin(u * PI) * 5)); grenade.rotation.set(t0 * 14, 0, t0 * 11); grenade.scale.setScalar(1.3); }
  smoke.visible = false; if (B_ && t0 > T.smoke) { smoke.position.copy(N(0, 11)); smoke.set(eo(clamp(seg(t0, T.smoke, T.smoke + .8), 0, 1)), 1 - .75 * up(t0, PP[10], T.grab + .3) - .25 * up(t0, T.ps - .3, T.ps + .5), t0); }
  { const go = (s, x, d, pos, k, r0) => { if (!inn(t0, x, x + d)) { s.visible = false; return; } const u = seg(t0, x, x + d); s.visible = true; s.position.copy(pos); s.rotation.set(0, r0, lerp(1.2, -1.2, eo(u))); s.scale.setScalar(k); s.fade(Math.min(1, (1 - u) * 1.6)); }, fx = T.fight.find(x => inn(t0, x - .1, x + .35)); if (B_ && inn(t0, T.gs - .15, T.gs + .4)) go(slash, T.gs - .15, .5, N(8, 16, 6), 1.5, 0); else if (B_ && fx) go(slash, fx - .1, .42, N(0, 16, 6), .9, 0); else if (C_) go(slash, T.bonk - .1, .4, N(2, 20, 6), .9, 0); else slash.visible = false; if (B_) go(slashP, T.dmg - .1, .5, N(-6, 16, 6), 1.3, PI); else slashP.visible = false; }
  { let v = null; if (B_ && inn(t0, T.gs + 1, PP[9])) v = J0; if (B_ && inn(t0, T.dmg + .9, PP[11])) v = R0; if (C_ && inn(t0, T.bonk + .7, PP[32])) v = ACT.kanga.f.root.position; stars.visible = !!v; if (v) { stars.position.copy(v).add(V(0, C_ ? 10.5 : 7.4, 0)); stars.rotation.y = t0 * 5; stars.scale.setScalar(1.1); } }
  { let on = false; for (let i = 0; i < MN; i++) { let s = 0, v = V(0, -500, 0); const h1 = hash(i * 3 + 1), h2 = hash(i * 7 + 5), sR = B_ && inn(t0, T.still - .2, PP[8]), sJ = B_ && inn(t0, T.grab, T.dmg), sC = B_ && inn(t0, PP[4], PP[6]); if (sR || sJ) { on = true; const u = (t0 * .7 + h1) % 1, a = h2 * PI * 2 + t0 * 2; v = (sR ? R0 : J0).clone().add(V(Math.sin(a) * 5, u * 15 - 1, Math.cos(a) * 5)); s = (1 - u) * .75; } else if (sC) { on = true; const u = (t0 * .5 + h1) % 1, a = h2 * PI * 2 + t0; v = N(CX + Math.cos(a) * 13 * (1 - u * .5), CZ + Math.sin(a) * 13 * (1 - u * .5), u * 34); s = Math.sin(u * PI) * .8; } setI(motes, i, v, s); } motes.visible = on; motes.instanceMatrix.needsUpdate = true; }
  auraR.set(t0, B_ && inn(t0, T.still - .1, PP[8]) ? .45 : 0); auraR.position.copy(R0).add(V(0, 4.5, 0)); auraJ.set(t0, B_ && inn(t0, T.grab + .2, T.dmg + .3) ? .45 : 0); auraJ.position.copy(J0).add(V(0, 4.5, 0));
  { const CT = [T.done, T.nf]; blasts.forEach((b, i) => b.update(t0, CT[i], C_ ? 1e4 : 0, Nc(0, 4, i ? 16 : 4), V(0, 1.05, 0))); }
  { let c = '#fff0d8', v = 120, p = Nc(0, 18, 34); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }; if (B_) { F(T.still, PP[8], '#8af0ff', 130, Nc(-6, 14, 24)); T.hits.forEach(x => F(x + .75, x + 1.1, '#ffb04a', 420, Nc(CX - 6, 18, 2))); F(T.gs - .05, T.gs + .3, '#ffffff', 700, Nc(6, 20, 26)); F(T.smoke, T.smoke + .3, '#ffffff', 500, Nc(0, 18, 28)); F(T.grab, T.dmg - .1, '#ffb04a', 150, Nc(7, 14, 24)); F(T.dmg - .05, T.dmg + .3, '#ffd8a0', 800, Nc(-4, 20, 26)); T.fight.forEach(x => F(x - .03, x + .15, '#ffffff', 520, Nc(0, 18, 26))); } else if (C_) { F(T.tr1, PP[22], '#d8ffdc', 110, Nc(2, 16, 34)); F(T.tr2, PP[23], '#d8ffdc', 110, Nc(2, 16, 34)); F(T.tr3, T.memoS, '#d8ffdc', 110, Nc(2, 16, 34)); F(T.tr4, PP[27], '#d8ffdc', 110, Nc(2, 16, 34)); F(T.lie[0], RP, Math.floor(t0 * 6) % 2 ? '#ff2a1a' : '#ff8a7a', 380, Nc(2, 16, 30)); F(T.bonk, T.bonk + .25, '#ffffff', 500, Nc(2, 18, 30)); } else { v = 170; c = '#ffe8c0'; p = Nc(0, 20, 26); if (mk === 'josh' && t0 < T.scig) c = RC8[Math.floor(t0 * 4) % 7]; } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s), D = ['#ffffff', '#d8ccb8', '#e8e0d0'], cr = (x, i, b) => { const X = BX[i]; pf(x + .05, N(X, -17, BL[i].H * .7), 14, D[0], 2); pf(x + .15, N(X - 3, -16, 2), 22, D[1], 2.4); pf(x + .2, N(X + 4, -16, 3), 18, D[2], 2.4); if (b && i < 6) pf(x + .4, N(-44 + i * 17.6, -38, 5), 18, D[1], 2.4); };
  T.crash.forEach((x, j) => cr(x, [3, 0, 2, 5, 1, 4, 6][j], 1)); T.bnc.forEach((x, i) => cr(x, i, 1)); T.hits.forEach(x => { pf(x, N(6, 15, 9), 10, '#ffd23a', 1.2); pf(x + .8, N(CX, CZ + 8, 16), 16, '#ffb04a', 1.8); });
  [T.sw1, T.sw2].forEach(x => pf(x, N(0, 16, 4), 8, '#ffffff', 1.1)); pf(T.gs, N(5, 16, 5), 40, '#ffd23a', 2.6); pf(T.gs + .04, N(4, 16, 5), 20, '#ffffff', 2.2); pf(T.gs + .95, N(-9, 15.5, .5), 16, '#efe6d2', 1.6); pf(T.gs + .9, N(CX, CZ + 8, 16), 24, '#ffb04a', 2.4); pf(T.smoke, N(0, 16, 1), 40, '#ffffff', 2.8); pf(T.grab, N(8, 16, 9), 20, '#ffb04a', 1.6); pf(T.dmg, N(-8, 16, 5), 40, '#ff9a2a', 2.6); pf(T.dmg + .05, N(-9, 16, 6), 20, '#ffffff', 2.2); pf(T.dmg + .9, N(-21, 15.5, .5), 16, '#efe6d2', 1.6); T.fight.forEach((x, i) => { pf(x, N(.5, 16, 6), 24, ['#ffd23a', '#7ff0ff'][i % 2], 1.9); pf(x + .75, N(CX, CZ + 8, 16), 14, '#ffb04a', 1.8); }); pf(T.stop, N(0, 16, .5), 20, '#efe6d2', 1.8);
  T.one.forEach((x, i) => { pf(x, N(BX[i + 2] - 4, -17, 1), 16, '#ffffff', 2); pf(x + .3, N(BX[i + 2] + 4, -17, 12), 16, RC8[i * 2], 2); pf(x + .6, N(BX[i + 2], -17, BL[i + 2].H), 22, '#ffd23a', 2.2); }); [T.admin, T.owner, T.mayor, T.ceo].forEach((x, i) => pf(x, N(0, 17, 9), 12, RC8[i + 1], 1.5)); pf(T.det - .3, N(2.6, 21, 3), 24, '#ffffff', 2); [T.tr1, T.tr2, T.tr3, T.tr4].forEach(x => pf(x, N(2.6, 19, 9), 12, '#7dff9a', .9)); T.lie.forEach(x => pf(x, N(2.6, 19, 9), 12, '#ff5a4a', 1)); pf(T.pee + 1, N(0, 3, 2), 10, '#ffffff', 1.4); pf(T.bonk, N(2, 19, 10), 34, '#ffd23a', 2.2); pf(T.bonk + .8, N(7, 19, .5), 18, '#efe6d2', 1.7); pf(T.nf, N(0, 19, 8), 22, '#ffd23a', 1.7);
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; };
  const ASK = (k = 0) => S(Nc(3 - k, 10, 49), Nc(2.4 - k, 9.6, 45), Nc(2.2, 5.8, 18), Nc(2.2, 5.8, 18), 50, Nc(0, 5.6, 20), 4, 54), TRU = () => { S(Nc(0, 9.2, 46), Nc(-.4, 9, 42), Nc(-.2, 6.6, 19), Nc(-.4, 6.6, 19), 47, Nc(-2, 5.8, 20), 5, 46); };
  switch (name) {
    case 'open': S(Nc(-16, 15, 58), Nc(8, 22, 66), Nc(-4, 14, -22), Nc(0, 11, -22), 56, Nc(0, 10, -20), 1.6, 130); shake = sk(T.crash, .3, 1.5); break;
    case 'walk': S(Nc(-20, 9, 50), Nc(-12, 9, 48), Nc(-22, 7, 8), Nc(-10, 8, 6), 54, Nc(-20, 5, 19), 2.6, 84); break;
    case 'john': S(Nc(-8, 10, 50), Nc(-3, 11, 50), Nc(8, 11, -6), Nc(9, 11.6, -8), 58, Nc(8, 7, 0), 2, 98); break;
    case 'diff': S(Nc(0, 7.6, 42), Nc(1, 7.4, 38), Nc(0, 6.4, 14), Nc(.6, 6.4, 15), 46, Nc(4, 5.6, 16), 4.6, 52); break;
    case 'hits': S(Nc(2, 11, 50), Nc(5, 11, 50), Nc(9, 11.6, 0), Nc(10, 12, 0), 56, Nc(8, 8, 10), 2.2, 92); shake = sk(T.hits, .2, .7); break;
    case 'creation': S(Nc(6, 7, 38), Nc(4, 8, 48), Nc(19, 17, -10), Nc(18, 17.4, -10), 58, Nc(18, 14, -8), 2, 92); break;
    case 'sad': S(Nc(1, 7.6, 42), Nc(2, 7.4, 38), Nc(.4, 6.2, 14), Nc(1, 6.2, 15), 46, Nc(4, 5.6, 16), 5, 48); break;
    case 'vs': S(Nc(0, 9, 46), Nc(0, 8.4, 40), Nc(0, 6.6, 12), Nc(0, 6.4, 13), 50, Nc(0, 6, 15), 3.6, 64); break;
    case 'sword': S(Nc(2, 9, 44), Nc(0, 8.4, 41), Nc(1, 6.4, 13), Nc(0, 6.4, 13), 50, Nc(0, 6, 15), 3.8, 62); break;
    case 'sword2': S(Nc(-6, 7, 40), Nc(-6, 7, 36), Nc(-6, 8.4, 14), Nc(-6, 8.6, 14), 50, Nc(-6, 7, 16), 4.4, 50); shake = sk([T.still], .3, .7); break;
    case 'swing': S(Nc(0, 8, 42), Nc(1, 8, 40), Nc(1, 6, 13), Nc(1, 6, 13), 50, Nc(1, 6, 15), 3.8, 60); break;
    case 'flip': S(Nc(4, 7, 44), Nc(8, 7, 44), Nc(5, 9.6, 12), Nc(8, 9, 12), 54, Nc(6, 8, 15), 3, 70); break;
    case 'giant': S(Nc(9, 8, 42), Nc(3, 8, 46), Nc(8, 7.4, 13), Nc(2, 7.4, 12), 52, Nc(5, 6, 15), 3.2, 66); shake = sk([T.gs], .45, 2.2); break;
    case 'ooh': S(Nc(-1, 8.4, 45), Nc(1, 8, 42), Nc(1, 6.6, 13), Nc(2, 6.6, 13), 52, Nc(0, 5.6, 15), 3.4, 66); break;
    case 'warm': S(Nc(6, 7.4, 40), Nc(6, 7.2, 37), Nc(5, 6.4, 14), Nc(5, 6.4, 14), 48, Nc(7, 6, 15), 4.4, 50); break;
    case 'smoke': S(Nc(1, 9, 46), Nc(0, 9, 50), Nc(0, 6.6, 12), Nc(0, 7, 12), 52, Nc(0, 6, 14), 3, 70); shake = sk([T.smoke], .3, 1); break;
    case 'grab': S(Nc(5, 7.6, 42), Nc(7, 7.4, 37), Nc(6, 7.4, 13), Nc(7, 8, 14), 50, Nc(7, 7, 15), 4.2, 52); break;
    case 'power': S(Nc(5, 6.6, 42), Nc(5.5, 6.8, 39), Nc(3.4, 8.8, 14), Nc(4, 9, 14), 52, Nc(8, 7.6, 15), 4.4, 50); break;
    case 'damage': S(Nc(-2, 8, 44), Nc(-9, 8.4, 46), Nc(-3, 7, 13), Nc(-10, 6.6, 12), 52, Nc(-8, 6, 15), 3.2, 68); shake = sk([T.dmg], .45, 2.2); break;
    case 'fight': S(Nc(-4, 11, 50), Nc(4, 11, 50), Nc(8, 10.6, 2), Nc(9, 11, 2), 56, Nc(4, 8, 13), 2.4, 90); shake = sk(T.fight, .22, 1.2); break;
    case 'stop': S(Nc(0, 9.6, 48), Nc(0, 9, 43), Nc(0, 6.6, 12), Nc(0, 6.4, 12), 53, Nc(0, 6, 15), 3.2, 70); shake = sk([T.stop], .25, .7); break;
    case 'ruin': S(Nc(-14, 10, 46), Nc(8, 17, 62), Nc(-6, 7, -6), Nc(0, 8, -12), 56, Nc(0, 6, 0), 1.8, 118); break;
    case 'prints': S(Nc(2, 11, 48), Nc(2, 10.4, 40), Nc(0, 5, 14), Nc(1, 3.6, 16), 52, Nc(1, 3, 17), 3.4, 64); break;
    case 'fast': S(Nc(-16, 10, 34), Nc(-14, 12, 34), Nc(-14, 8, -14), Nc(-14, 9, -18), 54, Nc(-14, 7, -13), 2.6, 88); break;
    case 'one': S(Nc(-12, 10, 36), Nc(14, 12, 40), Nc(-12, 13, -20), Nc(12, 14, -20), 60, Nc(0, 10, -14), 2, 100); shake = sk(T.one.map(x => x + .55), .2, .8); break;
    case 'done': S(Nc(4, 9, 44), Nc(0, 13, 58), Nc(0, 11, -10), Nc(0, 14, -18), 58, Nc(0, 8, 0), 1.8, 118); shake = sk([T.done], .3, .8); break;
    case 'boss': S(Nc(-3, 7.4, 41), Nc(2, 7.2, 36), Nc(0, 7, 14), Nc(0, 6.8, 15), 48, Nc(0, 6, 17), 4.4, 52); break;
    case 'table': S(Nc(-6, 13, 58), Nc(-2, 12, 52), Nc(0, 7, 6), Nc(0, 7, 7), 56, Nc(0, 6, 9), 2.4, 92); break;
    case 'aly': S(Nc(-20, 9, 44), Nc(-16, 9, 42), Nc(-20, 7, 10), Nc(-14, 7, 8), 52, Nc(-20, 6, 12), 3, 74); break;
    case 'notus': S(Nc(20, 10, 44), Nc(19, 10, 41), Nc(18, 7.4, 8), Nc(18, 7.4, 8), 50, Nc(18, 6.4, 10), 3.6, 62); break;
    case 'sus': S(Nc(-12, 10, 40), Nc(-4, 10, 40), Nc(-10, 7.6, 6), Nc(-5, 7.6, 6), 50, Nc(-8, 6.6, 7), 3.4, 64); break;
    case 'weird': S(Nc(5, 9.6, 34), Nc(4.4, 9.2, 28), Nc(4, 7.8, 6), Nc(3.8, 7.8, 6), 46, Nc(4, 7, 7), 5, 46); break;
    case 'firstq': S(Nc(-4, 10, 46), Nc(-6, 9.6, 42), Nc(0, 6.6, 12), Nc(-4, 6.8, 10), 54, Nc(0, 6, 14), 3, 72); break;
    case 'mjosh': S(Nc(-3, 8, 37), Nc(1, 8, 36), Nc(-1, 7.4, 2), Nc(-1, 7.4, 2), 50, Nc(0, 6, 5), 3.2, 70); break;
    case 'nice': S(Nc(1, 9.6, 48), Nc(2, 9, 43), Nc(3, 7, 14), Nc(4, 7, 14), 52, Nc(3, 6, 15), 3.2, 66); break;
    case 'det': case 'qjack': case 'qsteve': case 'qbuff': case 'qk': ASK(); shake = name === 'det' ? sk([T.det], .25, .6) : 0; break;
    case 'askjack': case 'askbuff': case 'askk': case 'steve': S(Nc(-2, 9, 44), Nc(-1, 8.6, 40), Nc(1, 6.2, 18), Nc(1, 6, 18), 48, Nc(0, 5.6, 20), 4.4, 52); break;
    case 'tr1': case 'tr2': case 'tr3': case 'tr4': case 'kno': TRU(); break;
    case 'mjack': S(Nc(-3, 9.4, 38), Nc(1, 9.2, 35), Nc(0, 7.8, 2), Nc(0, 7.8, 1), 50, Nc(0, 6, 5), 3.4, 66); break;
    case 'msteve': S(Nc(-5, 8.6, 38), Nc(2, 8.6, 35), Nc(0, 7.6, 2), Nc(0, 7.6, 2), 50, Nc(0, 6, 6), 3.2, 70); break;
    case 'mbuff': S(Nc(4, 7.6, 37), Nc(-2, 7.6, 34), Nc(0, 8.2, 2), Nc(0, 7.6, 2), 50, Nc(0, 7, 5), 3.4, 66); break;
    case 'mkanga': S(Nc(-4, 9, 39), Nc(2, 8, 32), Nc(0, 7.4, 4), Nc(0, 6.8, 6), 50, Nc(0, 6, 7), 4, 58); break;
    case 'kang': S(Nc(16, 10, 46), Nc(28, 9, 44), Nc(12, 7, 12), Nc(33, 7.4, 12), 52, Nc(30, 6, 15), 3, 74); break;
    case 'kdance': S(Nc(34, 8, 42), Nc(37, 7.8, 38), Nc(36, 7.6, 12), Nc(37.6, 7.6, 13), 50, Nc(38, 6, 16), 3.6, 60); break;
    case 'lie': S(Nc(2, 9.6, 46), Nc(1.6, 9, 40), Nc(1.4, 6.6, 18), Nc(1, 6.6, 18), 50, Nc(0, 6, 20), 4, 56); shake = sk(T.lie, .3, 1.3); break;
    case 'replay': S(Nc(-10, 15, 62), Nc(10, 17, 66), Nc(-6, 17, -20), Nc(2, 14, -20), 58, Nc(0, 14, -18), 1.6, 130); shake = sk(T.bnc, .3, 1.6); break;
    case 'solved': S(Nc(0, 9.6, 48), Nc(0, 9, 44), Nc(0, 6.6, 16), Nc(0, 6.6, 16), 50, Nc(0, 6, 19), 3.8, 62); break;
    case 'bonk': S(Nc(2, 8, 43), Nc(3, 7.6, 40), Nc(1, 6.8, 17), Nc(2, 6, 17), 50, Nc(1, 6, 19), 4, 56); shake = sk([T.bonk], .4, 1.8); break;
    case 'newf': S(Nc(-3, 8.4, 46), Nc(0, 7.8, 38), Nc(0, 6.8, 15), Nc(0, 6.6, 16), 50, Nc(0, 6, 18), 3.8, 60); break;
    case 'four': S(Nc(1, 8.4, 44), Nc(0, 8.6, 47), Nc(0, 8.4, 15), Nc(0, 8.8, 14), 52, Nc(0, 6, 18), 3.4, 66); break;
    case 'wild': S(Nc(2, 9, 42), Nc(0, 8, 38), Nc(4, 9, -10), Nc(1, 8, -6), 54, Nc(0, 5, 0), 2.4, 84); break;
    case 'see': S(Nc(1, 7.8, 40), Nc(0, 8.2, 44), Nc(0, 7, 8), Nc(0, 7.8, 4), 50, Nc(0, 5.6, 14), 3.4, 70); break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 37', 0, cy - 118 * sc);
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
// how full the tank of the creation is
function hits37(t, a, b) { if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .25, (b - t) / .25), v = level(t), k = hitK(t); g.save(); g.globalAlpha = al; g.translate(1540 + Math.sin(t * 60) * 6 * k, 112); g.scale(1 + .1 * k, 1 + .1 * k); pill35(-330, -72, 660, 146, '#ff9a2a'); txt('HIT POWER', -298, -28, 44, '#fff', 'left'); txt(`${Math.round(v * 100)}%`, 298, -28, 56, '#ffd23a', 'right'); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(-298, 18, 596, 32, 16); g.fill(); g.fillStyle = '#ff9a2a'; g.beginPath(); g.roundRect(-298, 18, Math.max(32, 596 * v), 32, 16); g.fill(); g.restore(); }
// the list of suspects, with a tick when the lie detector says it is the truth
function board37(t) {
  const a = PP[21], b = RP; if (!inn(t, a, b) || pl(t) !== 'city' || inn(t, PP[27], PP[28])) return; const al = Math.min(1, (t - a) / .3, (b - t) / .3), R = [['JOSH', T.tr1, 1], ['JACK', T.tr2, 1], ['STEVE', T.tr3, 1], ['BUFF VILLAGER', T.tr4, 1], ['KANGAROO GUY', T.lie[0], 0]], n = t > PP[27] ? 5 : 4, on = [PP[21], PP[22], PP[23], PP[25], PP[28]].filter(x => t >= x).length - 1;
  g.save(); g.globalAlpha = al; g.translate(1480, 34); pill35(0, 0, 410, 70 + n * 62, '#ffd23a', 'rgba(16,20,60,.88)', 28, 6); txt('SUSPECTS', 205, 38, 40, '#ffd23a'); for (let i = 0; i < n; i++) { const [s, x, ok] = R[i], y = 98 + i * 62, d = t >= x; if (i === on && !d) { g.fillStyle = 'rgba(255,210,58,.25)'; g.beginPath(); g.roundRect(12, y - 28, 386, 56, 16); g.fill(); } txt(s, 26, y, 36, d ? (ok ? '#8dff9a' : '#ff8a7a') : '#fff', 'left', 290); if (d) { const k = eo(clamp((t - x) / .3, 0, 1)); g.save(); g.translate(360, y); g.scale(k, k); g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = ok ? '#3fe05a' : '#ff3a2a'; g.beginPath(); if (ok) { g.moveTo(-18, 0); g.lineTo(-5, 14); g.lineTo(18, -14); } else { g.moveTo(-15, -15); g.lineTo(15, 15); g.moveTo(15, -15); g.lineTo(-15, 15); } g.stroke(); g.restore(); } else txt('?', 360, y, 42, '#ffd23a'); } g.restore();
}
// an old film frame around every memory
function memo37(t) { if (pl(t) !== 'memo') return; const m = MEM.find(x => inn(t, x[1], x[2])), k = eo(clamp((t - m[1]) / .3, 0, 1)); g.save(); const gr = g.createRadialGradient(W / 2, H / 2, 560, W / 2, H / 2, 1150); gr.addColorStop(0, 'rgba(60,30,10,0)'); gr.addColorStop(1, 'rgba(60,30,10,.72)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.fillStyle = '#1b1510'; g.fillRect(0, 0, 70, H); g.fillRect(W - 70, 0, 70, H); g.fillStyle = '#f4e8d0'; for (let i = -1; i < 12; i++) { const y = i * 100 + (Math.floor(t * 12) * 17) % 100; for (const x of [18, W - 52]) { g.beginPath(); g.roundRect(x, y, 34, 52, 8); g.fill(); } } g.translate(330, 92); g.scale(k, k); pill35(-220, -52, 440, 104, '#ffd23a', 'rgba(40,24,12,.9)'); const st = m[0] === 'steve'; txt(st ? 'MEANWHILE...' : 'SEASON 1', 0, 4, 60, '#ffe9a0', 'center', 400); g.restore(); }
// the question
function ask37(t) { [[T.q1, T.no1], [T.q2 + .1, T.no2], [T.q3, T.no3], [T.q4, T.no4], [T.q5, T.no5]].forEach(([a, b]) => { if (!inn(t, a, b - .05)) return; const k = eo(clamp((t - a) / .25, 0, 1)), al = Math.min(1, (b - .05 - t) / .15); g.save(); g.globalAlpha = al; g.translate(700, 130); g.scale(k, k); pill35(-560, -66, 1120, 132, '#ffd23a'); txt('DID YOU DESTROY THE CITY?', 0, 4, 74, '#fff', 'center', 1060); g.restore(); }); }
// one new friend, three more to find
function four37(t) { const a = PP[33], b = WILD2; if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .3, (b - t) / .25); g.save(); g.globalAlpha = al; for (let i = 0; i < 4; i++) { const k = eo(clamp((t - a - .3 - i * .18) / .3, 0, 1)), hi = i && t > T.three ? 1 + .08 * Math.sin(t * 8 + i) : 1; g.save(); g.translate(540 + i * 280, 190); g.scale(k * hi, k * hi); pill35(-115, -115, 230, 250, i ? '#8a94b0' : '#ffd23a', i ? 'rgba(16,20,60,.85)' : 'rgba(228,115,27,.95)'); if (i) txt('?', 0, -16, 140, '#ffd23a'); else { g.fillStyle = '#e8b98c'; g.beginPath(); g.roundRect(-52, -72, 104, 100, 16); g.fill(); g.fillStyle = '#c98a2a'; g.beginPath(); g.roundRect(-56, -84, 112, 30, 10); g.fill(); g.fillStyle = '#1d6fd6'; g.fillRect(-54, -54, 108, 14); g.fillStyle = '#26282d'; g.fillRect(-28, -28, 13, 19); g.fillRect(15, -28, 13, 19); g.fillStyle = '#7a3d2a'; g.fillRect(-16, 4, 32, 7); } txt(i ? 'FRIEND ' + (i + 1) : 'JOHN', 0, 98, i ? 42 : 52, '#fff'); g.restore(); } g.restore(); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } }, rt = (dx, dy, ...a) => { g.save(); g.translate(dx, dy); stamp(...a); g.restore(); };
  for (let i = 2; i < 35; i++) flash(PP[i], .3, '255,255,255', .45); [T.memoJ, T.memoS, T.memoB, T.baby, T.q2, RP].forEach(x => flash(x, .35, '255,240,200', .9)); T.crash.forEach(x => flash(x, .12, '255,240,220', .25)); T.hits.forEach(x => flash(x, .12, '255,240,200', .3)); flash(T.gs, .45, '255,250,230', .95); flash(T.smoke, .3, '255,255,255', .8); flash(T.dmg, .45, '255,220,180', .95); T.fight.forEach(x => flash(x, .14, '255,240,200', .5)); T.one.forEach(x => flash(x + .55, .15, '255,240,200', .35)); T.lie.forEach(x => flash(x, .25, '255,60,40', .45)); T.bnc.forEach(x => flash(x, .12, '255,240,220', .3)); flash(T.bonk, .35, '255,250,220', .9); flash(WILD2, .5, '255,240,210', .9);
  memo37(t);
  nameTag(t, T.john + .2, PP[3] - .05, 'John', headOf('john', 10), '#e4731b'); nameTag(t, T.aly, PP[17] - .05, 'Alyssa', headOf('alyssa', 10.6), '#c81f7a'); [['josh', 'Josh', '#2f9e44', T.josh], ['jack', 'Jack', '#7a3fc0', T.jack], ['steve', 'Steve', '#1f8f8a', T.steve], ['buff', 'Buff Villager', '#7a5230', T.buff]].forEach(([n, s, c, x]) => nameTag(t, x, T.weird - .15, s, headOf(n, 9.6), c)); nameTag(t, T.kang + .5, T.why - .15, 'Kangaroo Guy', headOf('kanga', 14.5), '#b9783e');
  hits37(t, PP[4], PP[5]); hits37(t, T.gs, PP[9]); hits37(t, T.dmg - .3, T.stop - .1); board37(t); ask37(t); four37(t);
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

  T.crash.forEach((x, i) => { if (x < 3.4) burst(t, x, [960, 420, 700, 1400, 560][i], [330, 420, 300, 380, 300][i], ['CRASH!', 'BOOM!', 'SMASH!', 'CRASH!', 'BOING?'][i], RC8[i], .55); });
  rt(260, 0, t, T.friends, T.john - .1, 'NEW FRIENDS?', '#2fa84a', 860, 165); stamp(t, T.diff, T.sci - .1, 'A MAIN CHARACTER!', '#c98a10', 1180, 165); stamp(t, T.sci, PP[4] - .05, 'SCIENCE GUY!', '#1d6fd6', 860, 165); T.hits.forEach((x, i) => burst(t, x, [560, 700, 520][i], [380, 330, 420][i], ['BONK!', 'BOP!', 'BONK!'][i], RC8[i * 2], .7)); rt(-380, 0, t, T.cre + .1, PP[5] - .05, 'GIANT CREATION!', '#e4731b', 1040, 165); burst(t, T.sad, 1380, 330, 'AWW...', '#c8d8ff', 1.4); stamp(t, T.want, PP[6] - .05, 'HE WANTS TO BE!', '#c98a10', 1040, 165);
  bigWord(t, T.battle + .1, 1.2, 'BATTLE?', '#ffd23a'); rt(0, 0, t, T.battle + 1.35, PP[7] - .05, 'RICKY VS. JOHN!', '#e4231b', 1020, 165); stamp(t, T.still, T.five - .1, 'SEASON ONE SWORD!', '#0f8ac8', 1180, 165); stamp(t, T.five, PP[8] - .05, 'IN 5 SEASONS NOW!', '#7a2ad0', 1180, 165); burst(t, T.sw1, 720, 330, 'SWOOSH!', '#ffffff', .6); burst(t, T.sw2, 620, 420, 'MISSED!', '#ffd23a', .6); burst(t, T.flip + .3, 560, 300, 'FLIP!', '#7ff0ff', .9); bigWord(t, T.gs, .85, 'GIANT SWING!', '#ffd23a'); rt(-330, 0, t, T.ooh, T.hurt - .05, 'OOH!', '#e4731b', 420, 165); rt(-330, 0, t, T.hurt, PP[9] - .05, "THAT'S GOTTA HURT!", '#e4231b', 1160, 165);
  stamp(t, T.warm, T.smoke - .15, 'JUST WARMING UP!', '#e4731b', 1120, 165); bigWord(t, T.smoke, 1, 'POOF!', '#ffffff'); stamp(t, T.ps, T.dmg - .5, 'THE POWER SWORD!', '#e4731b', 1120, 165); bigWord(t, T.dmg, .8, 'KA-POW!', '#ff9a2a'); rt(-330, 0, t, T.dmg + .85, PP[11] - .05, 'SERIOUS DAMAGE!', '#e4231b', 1060, 165); T.fight.forEach((x, i) => burst(t, x, [760, 980, 700, 900][i], [300, 260, 380, 300][i], ['CLANG!', 'ZING!', 'BAM!', 'CLASH!'][i], RC8[i * 2 % 7], .55)); bigWord(t, T.stop, 1.3, 'STOP!', '#ff5a4a');
  rt(260, 0, t, T.ruin, PP[13] - .05, 'TOTALLY RUINED!', '#a2182e', 1020, 165); stamp(t, T.rebuild, T.who - .1, 'REBUILD IT!', '#2fa84a', 800, 165); stamp(t, T.who, PP[14] - .05, 'WHO DID IT?', '#7a2ad0', 800, 165); stamp(t, T.fast, T.champ - .1, 'THE FASTEST!', '#0f8ac8', 860, 165); stamp(t, T.champ, T.one[0] - .4, 'UNMATCHED CHAMPION!', '#c81f7a', 1320, 165); T.one.forEach((x, i) => burst(t, x, [480, 960, 1400][i], [250, 230, 280][i], ['ONE!', 'TWO!', 'THREE!'][i], RC8[i * 2], .85)); bigWord(t, T.done, 1.3, 'DONE!', '#7dff9a');
  [['ADMIN', T.admin, '#e4231b'], ['OWNER', T.owner, '#1d6fd6'], ['MAYOR', T.mayor, '#2fa84a'], ['CEO', T.ceo, '#c98a10']].forEach(([s, x, c], i) => { if (!inn(t, x, PP[16])) return; const k = eo(clamp((t - x) / .25, 0, 1)); g.save(); g.globalAlpha = Math.min(1, (PP[16] - t) / .2); g.translate([330, 1590, 330, 1590][i], [330, 330, 520, 520][i]); g.rotate([-.05, .05, .04, -.04][i]); g.scale(k, k); pill35(-200, -68, 400, 136, '#fff', c); txt(s, 0, 5, 84, '#fff'); g.restore(); }); stamp(t, T.handle, PP[16] - .05, 'HE CAN HANDLE IT!', '#7a2ad0', 1140, 165);
  rt(100, 0, t, T.oneof, PP[17] - .05, 'ONE OF YOU GUYS!', '#e4231b', 1140, 165); burst(t, T.notj, 760, 330, 'NOT JOHN!', '#7dff9a', 1); burst(t, T.notr, 1360, 330, 'NOT RICKY!', '#7dff9a', 1); stamp(t, T.whow, T.josh - .1, 'WHO WAS IT?', '#7a2ad0', 800, 165); stamp(t, T.weird, PP[18] - .05, 'ACTING VERY WEIRD!', '#e4731b', 1180, 165); rt(300, 0, t, T.firstq, PP[19] - .05, 'FIRST QUESTION!', '#1d6fd6', 1040, 165);
  rt(180, 0, t, T.dance, T.scig - .1, 'DANCING!', '#c81f9a', 640, 165); rt(180, 0, t, T.scig, T.fun - .1, 'SCIENCE GUY?', '#1d6fd6', 860, 165); burst(t, T.fun, 620, 330, 'HA HA HA!', '#ffd23a', 1.4); rt(180, 0, t, T.best, PP[20] - .05, '"THE BEST"', '#e4731b', 700, 165); burst(t, L.v20, 1330, 300, 'HEY!', '#ffffff', .55); stamp(t, T.nice, PP[21] - .05, "THAT'S NOT NICE!", '#e4231b', 1080, 165); rt(-260, 0, t, T.det, T.q1 - .1, 'LIE DETECTOR!', '#4a5a8a', 900, 165);
  [[T.no1, T.tr1, PP[22]], [T.no2, T.tr2, PP[23]], [T.no3, T.tr3, T.memoS], [T.no4, T.tr4, PP[27]]].forEach(([n, x, e]) => { burst(t, n, 520, 330, 'NO!', '#ffffff', .6); rt(-260, 0, t, x, e - .05, 'THE TRUTH!', '#2fa84a', 760, 165); }); burst(t, T.memoJ + .5, 560, 330, 'HURRY!', '#ffd23a', .9); burst(t, T.pee + 1, 1380, 400, 'PHEW!', '#7ff0ff', .9); rt(-260, 0, t, T.wait, T.jeal - .05, 'BUT WAIT!', '#e4731b', 680, 165); rt(-260, 0, t, T.jeal, T.own - .1, 'JEALOUS?', '#2fa84a', 640, 165); rt(-260, 0, t, T.own, T.left - .1, 'NO SEASON!', '#4a5a6a', 740, 165); rt(-260, 0, t, T.left, PP[24] - .05, 'HE LEFT!', '#7a2ad0', 600, 165); burst(t, T.memoS + .85, 640, 280, 'ACTION!', '#ffd23a', 1);
  [.3, 1.1, 1.9].forEach((d, i) => { if (T.memoB + d < T.name - .2) burst(t, T.memoB + d, [520, 1400, 540][i], [330, 380, 420][i], ['ONE!', 'TWO!', 'THREE!'][i], RC8[i * 2], .6); }); rt(180, 0, t, T.name, PP[26] - .05, 'BUFF VILLAGER!', '#7a5230', 980, 165); rt(-260, 0, t, T.cel, PP[28] - .05, 'CELEBRATING?!', '#e4231b', 900, 165); burst(t, T.kang, 560, 400, 'WAIT...', '#ffffff', 1); burst(t, T.baby + .5, 1420, 330, 'AWWW!', '#ffb0d0', 1.6); burst(t, T.no5, 520, 330, 'N-NO!', '#ffffff', .9); T.lie.forEach((x, i) => rt(-260, 0, t, x, (T.lie[i + 1] ?? RP) - .05, "HE'S LYING!", '#e4231b', [760, 800, 860][i], 165));
  if (inn(t, RP, PP[31])) { g.save(); g.globalAlpha = Math.min(1, (t - RP) / .2, (PP[31] - t) / .2); g.translate(300, 90); pill35(-220, -52, 440, 104, '#ff5a4a', 'rgba(60,10,10,.9)'); if (Math.floor(t * 3) % 2) { g.fillStyle = '#ff3a2a'; g.beginPath(); g.arc(-170, 2, 20, 0, 7); g.fill(); } txt('REPLAY', 24, 4, 66, '#fff'); g.restore(); } T.bnc.forEach((x, i) => burst(t, x, 420 + i * 190, 620 + (i % 2) * 90, 'BOING!', RC8[i], .55));
  stamp(t, T.solved, T.bonk - .5, 'MYSTERY SOLVED!', '#2fa84a', 1040, 165); bigWord(t, T.bonk, 1, 'BONK!', '#ffd23a'); rt(160, 0, t, T.nf, PP[33] - .05, 'NEW FRIEND!', '#e4731b', 780, 165);
  stamp(t, T.jour, T.see - .1, 'THE JOURNEY CONTINUES!', '#c8691a', 1440, 165);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 38!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6, d = .26) => { for (let x = a; x < b; x += d) A('step', x, { v }); }, ST = (...x) => x.forEach(y => A('stamp', y)), CH = (t, d = 2, v = .6) => A('cheer', t, { d, v }), DN = (x, v = 1) => { A('boing', x - .05, { v: .8 * v }); A('crash', x + .05, { v: .8 * v }); A('boom', x + .1, { v: .6 * v }); A('rumble', x + .1, { d: .8, v: .6 * v }); };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('wind', .1, { d: 3, v: .4 }); T.crash.forEach(x => DN(x, .7)); A('sting', T.title[0], { v: .6 }); A('crack', 4.6, { d: .6, v: .5 }); A('horn', T.title[0] + .1, { v: .5 }); A('wind', 5.4, { d: 3, v: .4 });
  W0(PP[2], T.john - .2, .5, .22); [0, 1.3, 2.6].forEach(d => A('crickets', PP[2] + d, { d: 1, v: .3 })); ST(T.friends, T.diff, T.sci, T.want); for (let x = PP[2] + 1; x < T.john + .8; x += .42) A('clang', x, { v: .25 }); A('ding', T.john, { v: .6 }); A('buzz', T.john + .3, { v: .3 }); A('horn', T.diff, { v: .4 }); A('magic', T.sci, { v: .5 }); T.hits.forEach(x => { A('whoosh', x - .15, { v: .6 }); A('bonk', x); A('boing', x + .05, { v: .4 }); A('zip', x + .1, { d: .6, v: .5 }); A('power', x + .8, { d: .5, v: .6 }); A('ding', x + .85, { v: .6 }); }); A('stamp', T.cre + .1); A('beast', T.cre + .3, { v: .5 }); A('rumble', T.cre, { d: 2.4, v: .5 }); A('beam', T.cre, { d: 1.6, v: .3 }); A('sad', T.sad, { v: .6 }); A('power', T.want, { d: 1.6, v: .5 });
  A('boom', T.battle + .1, { v: .5 }); A('sting', T.battle + .1, { v: .5 }); A('stamp', T.battle + 1.35); A('horn', T.battle + 1.35, { v: .6 }); A('shing', T.still - .1); A('boom', T.still, { v: .5 }); A('shimmer', T.still + .2); ST(T.still, T.five); A('ding', T.five, { v: .6 }); [T.sw1, T.sw2].forEach(x => A('whoosh', x - .15)); W0(T.sw1 - .2, T.sw2 + .4, .5, .14); A('whoosh', T.flip); A('zip', T.flip + .1, { v: .6 }); A('thud', T.flip + 1.15); A('whoosh', T.gs - .2); A('shing', T.gs - .2, { v: .8 }); A('boom', T.gs); A('thwack', T.gs); A('crash', T.gs, { v: .6 }); A('fall', T.gs + .2, { v: .5 }); A('thud', T.gs + .95); A('power', T.gs + .9, { d: .7, v: .6 }); A('dizzy', T.gs + 1.2, { v: .5 }); ST(T.ooh, T.hurt); A('groan', T.ooh, { v: .5 });
  A('stamp', T.warm); for (let i = 0; i < 6; i++) A('boing', PP[9] + .2 + i * .35, { v: .25 }); A('whoosh', T.smoke - .33); A('pop', T.smoke); A('boom', T.smoke, { v: .6 }); A('poof', T.smoke + .05); A('wind', T.smoke, { d: 3, v: .6 }); A('shing', T.grab); A('zap', T.grab + .15, { v: .7 }); A('power', T.grab, { d: T.dmg - T.grab - .3, v: .5 }); A('stamp', T.ps); for (let i = 0; i < 4; i++) A('zap', T.ps + .2 + i * .3, { v: .35 }); A('whoosh', T.dmg - .4); A('boom', T.dmg); A('crash', T.dmg); A('thwack', T.dmg); A('fall', T.dmg + .2, { v: .5 }); A('thud', T.dmg + .9); A('stamp', T.dmg + .85); A('dizzy', T.dmg + 1.1, { v: .5 }); A('power', T.dmg + .7, { d: .7, v: .6 }); T.fight.forEach((x, i) => { A('whoosh', x - .18, { v: .5 }); A('clang', x); A(['shing', 'zap', 'boom', 'shing'][i], x + .02, { v: .6 }); A('power', x + .7, { d: .4, v: .4 }); }); W0(T.stop - .8, T.stop, .8, .07); A('horn', T.stop); A('thud', T.stop); A('stamp', T.stop, { v: .8 });
  A('wind', CITY, { d: 4, v: .6 }); A('crack', CITY + .6, { d: .5, v: .5 }); A('clunk', CITY + 1.3, { v: .5 }); A('sad', T.ruin + .2, { v: .6 }); A('boom', T.ruin, { v: .4 }); ST(T.ruin, T.rebuild, T.who, T.fast, T.champ, T.handle); A('sting', T.who, { v: .5 }); A('ding', T.who + .5, { v: .5 }); W0(PP[14] + .2, T.fast, .7, .1); for (let x = T.fast; x < T.one[0] - .4; x += .17) { A('clunk', x, { v: .35 }); A('clang', x + .08, { v: .18 }); } T.one.forEach((x, i) => { A('whoosh', x - .3, { v: .5 }); for (let j = 0; j < 6; j++) A('clunk', x + j * .1, { v: .5 + j * .06 }); A('zip', x, { d: .6, v: .5 }); A('ding', x + .62, { v: .8 }); A('stomp', x + .6, { v: .5 }); }); A('boom', T.done, { v: .5 }); A('horn', T.done); CH(T.done + .1, 3, .8); [.5, 1.3, 2.1].forEach(d => A('firework', T.done + d, { v: .5 })); [T.admin, T.owner, T.mayor, T.ceo].forEach(x => { A('stamp', x); A('ding', x + .05, { v: .6 }); }); CH(T.handle, 2, .6);
  W0(PP[16], PP[16] + 1.6, .6, .09); [0, .1, .2, .3, .4].forEach(d => A('thump', T.sit + .1 + d, { v: .5 })); A('ding', T.aly, { v: .5 }); ST(T.oneof, T.whow, T.weird, T.firstq); A('sting', T.oneof + .1, { v: .7 }); [T.notj, T.notr].forEach(x => { A('pop', x); A('ding', x + .05, { v: .5 }); }); [T.josh, T.jack, T.steve, T.buff].forEach(x => { A('pop', x); A('boing', x, { v: .5 }); }); A('dizzy', T.weird + .2, { v: .5 }); [0, .5, 1, 1.5].forEach(d => A('tick', PP[18] + d, { v: .6 })); A('magic', T.s1q, { v: .5 });
  const REEL = (a, b) => { A('magic', a, { v: .6 }); for (let x = a; x < b; x += .12) A('tick', x, { v: .16 }); }; REEL(PP[19], PP[20]); for (let x = T.dance; x < T.scig - .1; x += .4) { A('thump', x, { v: .6 }); A('pop', x + .2, { v: .3 }); } ST(T.dance, T.scig, T.best, T.nice, T.det, T.name, T.cel); for (let i = 0; i < 6; i++) A('splash', T.scig + .3 + i * .5, { v: .2 }); [0, .3, .6, .9].forEach(d => A('boing', T.fun + d, { v: .4 })); A('sad', T.best + .8, { v: .4 }); A('thump', L.v20); A('groan', T.nice + .8, { v: .3 }); A('pop', T.det - .3); A('thud', T.det); A('buzz', T.det + .1, { v: .5 });
  const Q = (a, n, x, e) => { A('pop', a, { v: .6 }); for (let y = a; y < x; y += Math.max(.12, .3 - (y - a) * .05)) A('tick', y, { v: .45 }); A('buzz', a + .1, { v: .25 }); A('pop', n); if (e) { A('ding', x); A('ding', x + .14); A('ding', x + .28); A('stamp', x); CH(x + .2, 1.6, .5); } }; Q(T.q1, T.no1, T.tr1, 1); Q(T.q2, T.no2, T.tr2, 1); Q(T.q3, T.no3, T.tr3, 1); Q(T.q4, T.no4, T.tr4, 1); Q(T.q5, T.no5, T.lie[0], 0);
  REEL(T.memoJ, T.q2); for (let x = T.memoJ + .1; x < T.pee; x += .13) A('step', x, { v: .5 }); A('creak', T.memoJ + .5, { d: .4, v: .5 }); A('whoosh', T.pee); A('thud', T.pee + .95); A('splash', T.pee + 1.2, { v: .5 }); A('sting', T.wait, { v: .4 }); ST(T.wait, T.jeal, T.own, T.left); A('sad', T.jeal + .3, { v: .5 }); A('crickets', T.left, { d: 1.5, v: .4 }); REEL(T.memoS, PP[25]); A('clunk', T.memoS + .87); A('snap', T.memoS + .87); CH(T.memoS + 1.2, 1.6, .5); REEL(T.memoB, PP[26]); [.3, 1.1, 1.9].forEach(d => { if (T.memoB + d < T.name) { A('strain', T.memoB + d - .1, { d: .5, v: .5 }); A('clang', T.memoB + d + .3, { v: .5 }); } }); A('thud', T.name - .1); A('horn', T.name, { v: .4 });
  A('sting', T.kang, { v: .5 }); for (let x = PP[27] + .3; x < PP[28]; x += .4) { A('boing', x, { v: .3 }); A('thump', x + .2, { v: .5 }); } A('groan', T.cel + .6, { v: .3 }); REEL(T.baby, PP[29]); for (let i = 0; i < 7; i++) A('ding', T.baby + .2 + i * .35, { v: .3 }); [.5, 1.4].forEach(d => A('boing', T.baby + d, { v: .25 }));
  T.lie.forEach(x => { A('alarm', x, { d: .8, v: .7 }); A('buzz', x); A('stamp', x); A('boom', x, { v: .5 }); }); A('alarm', T.lie[2] + .8, { d: 1, v: .5 }); A('magic', RP, { v: .6 }); T.bnc.forEach(x => DN(x)); A('groan', T.bnc[6] + .5, { v: .5 });
  A('horn', T.solved); A('stamp', T.solved); CH(T.solved + .2, 2, .6); A('whoosh', T.bonk - .2); A('bonk', T.bonk); A('thwack', T.bonk); A('boom', T.bonk, { v: .6 }); A('fall', T.bonk + .2, { v: .5 }); A('thud', T.bonk + .8); A('dizzy', T.bonk + 1.1, { v: .6 }); CH(T.bonk + .8, 2, .6); A('thwack', T.nf, { v: .7 }); A('ding', T.nf); A('stamp', T.nf); CH(T.nf + .1, 3, .8); [.6, 1.4, 2.2].forEach(d => A('firework', T.nf + d, { v: .5 })); [0, 1, 2, 3].forEach(i => A('pop', PP[33] + .35 + i * .18)); A('ding', T.four, { v: .6 }); [0, 1, 2].forEach(i => A('boing', T.three + .2 + i * .25, { v: .4 }));
  A('wind', WILD2, { d: 4, v: .35 }); W0(WILD2, T.see, .4, .3); A('stamp', T.jour); for (let x = WILD2 + .4; x < T.end; x += 1.4) A('crickets', x, { d: 1, v: .25 }); CH(T.see + .3, 2.4, .4); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
