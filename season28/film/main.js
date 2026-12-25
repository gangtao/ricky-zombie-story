// The Hulkbuster Comes Back — season 28 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeDragon } from './figs4.js';
import { makeStars } from './figs2.js';
import { makeIron, makeSkeleton } from './figs5.js';
import { makeMoo, makeSnake } from './figs9.js';
import { makeGoku, makeGon } from './figs10.js';
import { makeOPM, makeHulk, makeBigBeam } from './figs11.js';
import { makeBot, makeStreak } from './figs12.js';
import { makeNightSky } from './figs13.js';
import { makeMayor, makeSash, makeTopHat, makeWeb } from './figs14m.js';
import { VILLAGER, DRAGON, WATER, FUSION, addNose, addHorns } from './figs16c.js';
import { PLAYERS } from './figs17c.js';
import { makeAuraFx } from './figs18.js';
import { makePlush, CHILL } from './figs19.js';
import { NORMAL, makeSky } from './figs21.js';
import { makeConfettiBlast } from './figs22.js';
import { makeHub } from './figs23.js';
import { makeMovie } from './figs24.js';
import { makeCdoCrown, NCDO } from './figs25.js';
import { makeChampCrown, makeBelt } from './figs26.js';
import { ROW, makeCore, makeComet, curve, makeDisco } from './figs27.js';
import { makeYard, makePedestal, makeRickyTower, TWH, openSuit, makeWrap, makeSwirl, makeBadge, makeHolo, PITX, DARTX, makeShaft, makeKnifeTower, makeCube, makeMeadow } from './figs28.js';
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
const DESK = scene.children.filter(o => { let l = false; o.traverse(m => l ||= m.isLight || m.isCamera); return !l; });   // the real desk far below, hidden here
// Every place is its own set at the same spot; only the one we are in is visible. The yard is used by day and at sunset ("party").
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const SETS = window.SETS28 = {}; for (const k of ['yard', 'mine', 'wild', 'night']) { SETS[k] = new THREE.Group(); scene.add(SETS[k]); }
const put = (k, m, x, z, y = 0) => { const o = m.root || m; o.position.copy(N(x, z, y)); SETS[k].add(o); return m; };
const nsky = makeNightSky(318), blue = makeSky(316, [[0, '#2f86e0'], [.45, '#8fd0ff'], [.55, '#e8f6ff'], [1, '#6a9ad0']], 26), dusk = makeSky(316, [[0, '#2a3a8a'], [.36, '#8a6ac0'], [.5, '#ffb07a'], [.56, '#ffe0a0'], [1, '#6a4a6a']], 14);
const SKY = { yard: blue, party: dusk, mine: nsky, wild: dusk, night: nsky }; new Set(Object.values(SKY)).forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const TWX = -26, TWZ = -1, PDX = -40, PDZ = 13;
const yard = put('yard', makeYard(), 0, 0), tower = put('yard', makeRickyTower(), TWX, TWZ), ped = put('yard', makePedestal(), PDX, PDZ), disco = put('yard', makeDisco(), 6, 4), holo = put('yard', makeHolo(), 7, 1, 14);
const shaft = put('mine', makeShaft(), 0, 0); put('wild', makeMeadow(), 0, 0); const hub = put('night', makeHub(), 0, -6), movie = put('night', makeMovie(), 0, -19, 19.5);
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const crownC = makeChampCrown(), belt = makeBelt();
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownC.position.y = 2; f.head.add(crownC); belt.position.y = 2.75; belt.scale.setScalar(.78); f.body.add(belt); reg('ricky', f); }
reg('mayor', makeMayor()); { const f = makeBot(); const t = makeTopHat(); t.position.y = 2; f.head.add(t); f.body.add(makeSash()); reg('bot0', f); }
reg('steve', makeFig(CAST.steve)); reg('toast', makeDragon(), 'plush'); reg('moo', makeMoo(.24), 'moo'); reg('snaky', makeSnake(), 'snake'); reg('chill', makePlush(CHILL), 'plush');
reg('opm', makeOPM()); reg('gon', makeGon()); reg('goku', makeGoku()); reg('spider', makeFig(CAST.spider));
reg('own1', makeFig(CAST.owner)); reg('own2', makeFig({ ...CAST.owner, shirt: '#2f9e44', pants: '#1f4a2a', cape: '#f2cd37', skin: '#c99a6e' })); reg('own3', makeFig({ ...CAST.owner, shirt: '#d8691a', pants: '#5a2a14', cape: '#1d6fd6', skin: '#8a5a3a' }));
{ const f = makeFig(NCDO), c = makeCdoCrown(); c.position.y = 2; f.head.add(c); reg('ncdo', f); }
reg('iron', makeIron()); reg('hulk', makeHulk(), 'hulk'); const suit = openSuit(ACT.hulk.f), webWrap = makeWrap(), wrapS = makeWrap(); ACT.hulk.f.body.add(webWrap); wrapS.scale.set(.3, .31, .36); ACT.iron.f.body.add(wrapS);
[VILLAGER, DRAGON, WATER, FUSION, NORMAL[0], NORMAL[1], NORMAL[2], NORMAL[3], PLAYERS[1], PLAYERS[2]].forEach((s, i) => { const f = makeFig(s); if (i === 0) addNose(f); if (i === 1) addHorns(f); reg('f' + i, f, 'fig', { i }); });
[0, 1, 2].forEach(i => { reg('sk' + i, makeSkeleton(i)); reg('cu' + i, makeCube(['#7ad84a', '#c86aff', '#ff8a4a'][i]), 'cube'); }); reg('knife', makeKnifeTower(), 'knife');
const badge = add(makeBadge()), badgeOn = makeBadge(); badgeOn.position.set(0, 4.15, .56); badgeOn.scale.setScalar(.82); ACT.spider.f.body.add(badgeOn);
// effects
const core = add(makeCore('#b04aff', '#ff6af0', 1)), comet = add(makeComet('#c86aff', 1.3)), comet2 = add(makeComet('#c86aff', 1.2)), comet3 = add(makeComet('#c86aff', 1.3));
const streak = makeStreak('#ffd23a'); scene.add(streak); const swirl = add(makeSwirl()), stars = add(makeStars()), webL = add(makeWeb()), webS = add(makeWeb());
const auraR = makeAuraFx('#d06aff', 4.6), auraR2 = makeAuraFx('#ffd23a', 3.4), auraS = makeAuraFx('#5aff8a', 4.4); scene.add(auraR, auraR2, auraS); [auraR, auraR2, auraS].forEach(a => { a.children[0].material.opacity = .06; });
const obeam = makeBigBeam('#ff9a2a', 1.1), rbeam = makeBigBeam('#c04aff', 1.5), gbeam = makeBigBeam('#d85aff', 3.2); scene.add(obeam, rbeam, gbeam);
// little sparks of energy
const MN = 90, motes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.42, 1), glow('#e8a0ff', 2.4), MN), MO = new THREE.Object3D(); motes.frustumCulled = false; scene.add(motes);
const mote = (i, v, s) => { MO.position.copy(v); MO.scale.setScalar(Math.max(.0001, s)); MO.updateMatrix(); motes.setMatrixAt(i, MO.matrix); };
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
const PP = [...Array(40)].map((_, i) => i && i < 29 ? +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2) : 0);
const scared = (p, t, k) => { p.armL = p.armR = [-2.5, -.35]; p.x += Math.sin(t * 38 + k) * .07; p.look = Math.sin(t * 7 + k) * .35; return p; };
const dance = (p, t, k) => { const s = Math.sin(t * 7.5 + k); p.armL = [-1.6 - s * 1.1, .4]; p.armR = [-1.6 + s * 1.1, .4]; p.roll = s * .1; p.y = (p.y || 0) + Math.abs(s) * .8; p.ry += Math.sin(t * 2 + k) * .4; return p; };
const run = (p, t, k) => walkA(p, t * 1.7, k, .95), wave = (p, t, k) => { p.armR = [-2.6 + Math.sin(t * 8 + k) * .3, .35]; return p; }, champ = p => { p.armR = [-2.85, .2]; p.armL = [-.5, .95]; return p; };
const HX = 18, HZ = -5, HF = [11, -.6, 9.6], HS = 1.55, Z3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u)), TWTOP = [TWX, TWZ, TWH];
// a somersault: turn by th around the middle of the body
const flipA = (p, th) => { p.lean = th; p.y = (p.y || 0) + 4 - 4 * Math.cos(th); p.x -= Math.sin(p.ry) * 4 * Math.sin(th); p.z -= Math.cos(p.ry) * 4 * Math.sin(th); return p; };
// a jump at the armor and back: hit at tH. Returns -1 before, 0..1 going, 1..2 coming back, 2 landed
const leap = (p, t, tH, A, B, C = HF, pre = .45, post = .7) => { if (t < tH - pre) { [p.x, p.z] = A; return -1; } if (t < tH + .12) { const u = clamp((t - tH + pre) / pre, 0, 1); p.x = lerp(A[0], C[0], u); p.z = lerp(A[1], C[1], u); p.y = lerp(0, C[2], u) + Math.sin(u * PI) * 5; return u; } const u = clamp((t - tH - .12) / post, 0, 1); p.x = lerp(C[0], B[0], u); p.z = lerp(C[1], B[1], u); p.y = lerp(C[2], 0, u) + Math.sin(u * PI) * 4; return u < 1 ? 1 + u : 2; };
const kickP = (p, u) => { if (u > 0 && u <= 1) { p.legs = [.3, -1.55]; p.lean = -.4; p.armL = p.armR = [.5, .8]; } else if (u > 1 && u < 2) { flipA(p, -(u - 1) * PI * 2); p.armL = p.armR = [-2.2, .6]; } };
// the armor steps around a little
const hulkX = t => { let x = HX; x += 8 * up(t, T.dodge, T.dodge + .45) * (1 - up(t, PP[8] - .7, PP[8])); if (t < PP[11]) x -= 20 * up(t, T.touch - .35, T.touch + .2) * (1 - .7 * up(t, T.high, T.unseen)); return x; };
// the run through the air: round and round the armor, first low, then way up high
const T0S = T.touch + .1, sky = t => { const e = Math.max(0, t - T0S), hx = hulkX(t), r = lerp(HX - TWX - 6, 17, up(t, T0S, T0S + .9)), a = PI + 5.2 * e + 1.6 * Math.max(0, t - T.unseen) * 3, u = ss(clamp(e / .35, 0, 1)), y = lerp(TWH, 13, up(t, T0S, T0S + .8)) + 16 * up(t, T.high, T.high + 1.1) + Math.sin(e * 3) * 1.6; const x = hx + Math.cos(a) * r, z = HZ + 6 + Math.sin(a) * r * .95; return { x: lerp(TWX, x, u), z: lerp(TWZ, z, u), y: lerp(TWH, y, u), d: Math.atan2(-Math.sin(a), Math.cos(a)) }; };
// round and round on the ground at supersonic speed
const whirl = t => { const e = Math.max(0, t - T.ran), a = PI * .8 - e * (7 + 3 * up(t, T.ran, T.dizzy)); return { x: HX + Math.cos(a) * 15, z: HZ + 4 + Math.sin(a) * 13, d: Math.atan2(Math.sin(a), -Math.cos(a)) }; };
const FALLT = T.blast + .3, MISST = [T.fire + .05, T.m[0], T.m[1], T.m[2]], MISSP = [[-30, 2, 38], [-34, 20, 22], [-32, -18, 27], [-24, 14, 3]];
function hulkPose(p, t) {
  if (t < T.boom - .55) return OFF; if (t > FALLT) return OFF;
  p.x = hulkX(t); p.z = HZ; p.ry = -1.0; p.scale = HS; p.armL = p.armR = -.12 + Math.sin(t * 1.7) * .05; p.bob = Math.sin(t * 2.1) * .12; p.breakU = 0; p.eyeOn = Math.floor(t * 6) % 23 !== 0;
  const jolt = (x, d = .7, k = .22) => { p.lean = (p.lean || 0) - k * pulse(t, x, d); p.roll = (p.roll || 0) + Math.sin(t * 40) * .03 * (inn(t, x, x + d) ? 1 : 0); }, proud = (a, b) => { const k = up(t, a, a + .3) * (1 - up(t, b - .3, b)); p.armL = p.armR = lerp(p.armL, -2.2 + Math.sin(t * 8) * .12, k); p.spread = .75 * k; p.bob += Math.abs(Math.sin(t * 7)) * .5 * k; };
  if (t < PP[4]) { const u = clamp(seg(t, T.boom - .55, T.boom), 0, 1); p.y = 90 * (1 - u * u); if (u < 1) { p.armL = p.armR = -2.4; } else { p.bob = -3 * pulse(t, T.boom, .5); p.spread = .5 * pulse(t, T.boom, 1.2); if (t > T.boom + .7) p.armL = p.armR = -2.3 + Math.sin(t * 9) * .3; } return p; }
  if (t < PP[5]) { const k = up(t, T.own - .4, T.own); p.armL = -.12 - 1.9 * k; p.armR = p.armL; p.spread = .8 * k; p.lean = -.08 * k; return p; }
  if (t < PP[7]) { jolt(T.beam + .3, 1, .28); if (t < T.beam) p.walk = 0; return p; }
  if (t < PP[8]) { if (inn(t, T.dodge, T.dodge + .45)) { p.y = Math.sin(seg(t, T.dodge, T.dodge + .45) * PI) * 5; p.armL = p.armR = -1.2; p.spread = .8; } jolt(T.dodge + 1.05, 1, .3); if (t > T.fire - .5) { p.armR = -1.95; p.ry = -1.35; } return p; }
  if (t < PP[9]) { p.ry = -1.35; const i = MISST.findIndex(x => inn(t, x - .1, x + .55)); p.armR = -1.7 - (i === 2 ? .3 : 0); p.armL = i % 2 ? -1.7 : -.4; if (t < T.m[0] - .4) { p.armR = -.7; p.armL = -.5; p.ry = -.75; p.nodH = -.1; p.look = Math.sin(t * 6) * .4; } if (t > T.m[2] + .5) { p.armL = p.armR = -2.4 + Math.sin(t * 12) * .3; } return p; }
  if (t < PP[11]) { if (t < T.touch - .35) return p; const k = up(t, T.touch - .35, T.touch) * (1 - up(t, T.touch + .6, T.touch + 1)); if (t < T.touch + .3) p.walk = t * 9; p.armR = lerp(-.12, -1.9, k); p.armL = p.armR; p.lean = .25 * k; if (t > T.touch + .6) { const s = sky(t - .35); p.ry = t < T.unseen ? clamp(faceTo(p.x, HZ, s.x, s.z), -1.5, 1.3) : -.1 + Math.sin(t * 5) * .95; p.armR = -1.5 + Math.sin(t * 9) * .5; p.armL = -1.5 - Math.sin(t * 8) * .5; if (t > T.unseen) { p.armL = p.armR = -.7; p.spread = .7; p.look = Math.sin(t * 6) * .6; p.nodH = -.3; } } return p; }
  if (t < PP[12]) { p.ry = -.85; p.look = Math.sin(t * 5) * .4 * (t < T.kick - .4 ? 1 : 0); jolt(T.kick, .9, .32); return p; }
  if (t < PP[13]) { p.ry = -.75; p.roll = Math.sin(t * 16) * .03 * (1 - up(t, PP[12], T.tech - .5)); proud(T.st[0] - .5, PP[13]); return p; }
  if (t < PP[14]) { p.ry = -.8; p.armL = p.armR = -.5; return p; }
  if (t < PP[15]) { p.ry = -.8; jolt(T.sk, .8, .25); proud(T.st[1] - .1, PP[15]); return p; }
  if (t < PP[16]) { p.ry = -.8; T.p.forEach((x, i) => { jolt(x, .5, i % 2 ? .1 : .16); p.ry += (i % 2 ? .3 : -.3) * pulse(t, x, .5); }); proud(T.st[2] - .15, PP[16]); return p; }
  if (t < PP[17]) { jolt(T.again + .4, .9, .28); proud(T.nope + .15, PP[17]); return p; }
  if (t < PP[18]) { p.ry = -.85; p.roll = Math.sin(t * 24) * .025 * up(t, T.wrap + .5, T.tight); p.armL = p.armR = 0; return p; }
  p.armL = p.armR = 0; p.ry = -.85; if (t < PP[19]) { const e = Math.max(0, t - T.ran - .4), m = PP[19] - T.ran - .4; p.ry = -.85 + 12 * PI * (e / m) ** 1.5; if (e > 0) { p.roll = Math.sin(t * 6) * .1; p.lean = Math.cos(t * 6) * .1; } if (t > PP[19] - 1.1) p.ry = -.85 + Math.sin(t * 4) * .3; return p; }
  p.ry = -.85; p.roll = Math.sin(t * 4.2) * .13; p.lean = Math.cos(t * 3.1) * .1; jolt(T.blast, 1, .35); return p;
}
function rickyYard(p, t, k) {
  const S = (x, z) => { p.x = x; p.z = z; p.ry = faceTo(x, z, HX, HZ); return p; }, back = (u, d = 1) => { p.armL = p.armR = [-2.6, .5]; flipA(p, -d * u * PI * 2); }, onTop = () => { [p.x, p.z, p.y] = TWTOP; p.ry = faceTo(TWX, TWZ, hulkX(t), HZ); return p; };
  if (t < PP[3]) { p.x = 0; p.z = 15; if (inn(t, 1, 5.4) || t > T.vic) { champ(p); p.y = Math.abs(Math.sin(t * 6.5)) * .7; return p; } return dance(p, t, k); }
  if (t < PP[4]) { p.x = -14; p.z = 14; if (t < T.boom - .4) { p.ry = .3; return dance(p, t, k); } p.ry = faceTo(-14, 14, HX, HZ); p.y = pulse(t, T.boom, .5) * 4; p.armL = p.armR = [-2.4, .6]; if (t > T.boom + .8) { p.armL = p.armR = [-1.0, .5]; p.lean = -.05; } return p; }
  if (t < PP[5]) { S(-20, 14); p.nod = -.15; p.armL = p.armR = [-.5, .4]; return p; }
  if (t < PP[6]) { const u = clamp(seg(t, PP[5] + .2, T.grab - .35), 0, 1); p.x = lerp(-18, PDX + 5, u); p.z = lerp(14, PDZ + 1.5, u); p.ry = -PI / 2; if (u < 1) { run(p, t, k); p.lean = .25; return p; } if (t < T.grab + .15) { p.armL = p.armR = [-1.9, -.1]; p.lean = .15; return p; } p.ry = lerp(-PI / 2, .3, up(t, T.grab + .15, T.grab + .5)); p.armR = [-2.85, .15]; p.armL = [-.5, .95]; if (t > T.worthy) p.y = 2.4 * pulse(t, T.worthy, 1.6); return p; }
  if (t < PP[7]) { if (t < T.jump) { S(-13, 13); p.ry = faceTo(-13, 13, TWX, TWZ); const b = Math.floor((t - T.build) * 7) % 2; p.armL = [b ? -2.6 : -1.7, .1]; p.armR = [b ? -1.7 : -2.6, .1]; p.nod = -.2; return p; } const u = clamp(seg(t, T.jump, T.jump + .85), 0, 1); [p.x, p.z, p.y] = Z3([-13, 13, 0], TWTOP, u); p.y += Math.sin(u * PI) * 9; p.ry = lerp(faceTo(-13, 13, TWX, TWZ), faceTo(TWX, TWZ, HX, HZ), up(t, T.jump + .5, T.jump + .9)); if (u < 1) back(u, 1); else { p.armR = [-1.5, 0]; p.armL = [-.5, .8]; p.lean = .14 * pulse(t, T.beam - .1, .6); } return p; }
  if (t < PP[8]) { onTop(); p.armR = [-1.5, 0]; p.armL = [-.5, .8]; p.lean = .15 * pulse(t, T.dodge + .1, .6); if (t > T.fire) { p.lean = -.2 * pulse(t, T.fire, .8); p.nod = -.3 * pulse(t, T.fire, .8); } if (t > T.miss + .5) { p.armL = p.armR = [-.4, .95]; p.y += Math.abs(Math.sin(t * 7)) * .4; } return p; }
  if (t < PP[9]) { onTop(); p.armL = p.armR = [-.4, .95]; T.m.forEach((x, i) => { p.y += 2.4 * pulse(t, x - .05, .55) * (i === 1 ? 1 : .5); p.roll = (p.roll || 0) + [.2, -.15, .2][i] * pulse(t, x - .05, .55); }); if (t < T.m[0] - .5) { p.armR = [-1.9 + Math.sin(t * 9) * .15, .1]; p.look = Math.sin(t * 9) * .12; } return p; }
  if (t < T0S) { onTop(); if (t < T.aura - .1) { p.armL = p.armR = [-.7, .75]; p.nod = .25 * up(t, T.noaura - 1, T.noaura); if (t > T.aura - .5) p.armL = p.armR = [-1.2, 1]; return p; } p.armL = p.armR = [-2.4, .75]; p.y += 1.4 * pulse(t, T.aura, 1.4); if (t > PP[10]) { p.armL = p.armR = [-.8, .7]; p.lean = .1; } return p; }
  if (t < PP[11]) { const s = sky(t); p.x = s.x; p.z = s.z; p.y = s.y; p.ry = s.d; p.lean = .3; return run(p, t, k); }
  if (t < PP[12]) { const A = [-8, 13, 21], B = [-2, 11, 29], K = [12.6, -.5, 19.2]; p.ry = faceTo(A[0], A[1], HX, HZ); if (t < T.kick - .28) { const u = up(t, T.leap, T.aim); [p.x, p.z, p.y] = Z3(A, B, u); if (u > 0 && u < 1) { back(u, 1); return p; } p.y += Math.sin(t * 4) * .2; p.armL = p.armR = [-1.1, .8]; if (u >= 1) { p.armR = [-1.6, 0]; p.legs = [.6, -.9]; } return p; } if (t < T.kick + .1) { const u = clamp(seg(t, T.kick - .28, T.kick), 0, 1); [p.x, p.z, p.y] = Z3(B, K, u); kickP(p, .5); return p; } const u = clamp(seg(t, T.kick + .1, T.kick + 1), 0, 1); [p.x, p.z, p.y] = Z3(K, [-13, 13, 0], u); p.y += Math.sin(u * PI) * 7; if (u < 1) back(u, 2); else champ(p); return p; }
  if (t < PP[13]) { S(-13, 13); if (t < T.st[0] - .3) { champ(p); if (t > T.tech - .6) p.armL = p.armR = [-.4, .5]; return p; } p.armL = p.armR = [-1.9, 1]; p.look = Math.sin(t * 8) * .15; return p; }
  if (t < PP[14]) { p.x = -20; p.z = 14; p.ry = .75; p.nod = -.35; if (t > T.spidey + .3) { champ(p); p.nod = 0; p.y = Math.abs(Math.sin(t * 7)) * .7; } return p; }
  if (t < PP[15]) { S(-20, 14); if (t > T.sk && t < T.st[1]) champ(p); if (t > T.st[1]) p.armL = p.armR = [-1.9, 1]; return p; }
  if (t < PP[16]) { const i = t < T.p[2] - .35 ? 0 : t < T.p[4] - .35 ? 2 : 4, u = leap(p, t, T.p[i], [-11, 12], [-11, 12], [11, .5, [3, 11, 6][i / 2]], .32, .35); p.ry = faceTo(-11, 12, HX, HZ); kickP(p, u); if (t > T.st[2] - .1) p.armL = p.armR = [-1.9, 1]; return p; }
  if (t < PP[17]) { S(-14, 13); p.armR = [-1.5, 0]; p.armL = [-.5, .8]; p.lean = .15 * pulse(t, T.again - .1, .6); if (t > T.st[3] - .1) p.armL = p.armR = [-1.9, 1]; return p; }
  if (t < PP[18]) { S(-24, 12); champ(p); return p; }
  if (t < PP[19]) { if (t < T.ran) { S(-2, 14); p.lean = .3; p.legs = [.6, -.6]; p.armL = [-.9, .1]; p.armR = [.8, .1]; return p; } if (t > PP[19] - .9) { S(-13, 13); p.armL = p.armR = [-.4, .95]; return p; } const s = whirl(t); p.x = s.x; p.z = s.z; p.ry = s.d; p.lean = .4; return run(p, t, k); }
  if (t < PP[20]) { S(-14, 12); const w = up(t, PP[19] + .1, T.core + .5); p.y = 9 * w; p.armL = p.armR = [lerp(-.6, -2.75, w), .25]; p.legs = [.3, -.3]; if (t > T.blast - .15) { p.armL = p.armR = [-1.55, -.1]; p.lean = .15; } return p; }
  S(-14, 12); p.y = 9 * (1 - up(t, PP[20], PP[20] + .5)); p.ry = .4; if (t > T.ns) { cheerA(p, t, k); return p; } return champ(p);
}
function spiderYard(p, t, k) {
  const A = [-6, 15], S = (x, z) => { p.x = x; p.z = z; p.ry = faceTo(x, z, HX, HZ); return p; };
  if (t < T.swing - .15) return OFF;
  if (t < PP[14]) { const u = clamp(seg(t, T.swing - .15, T.spidey + .25), 0, 1), e = eio(u), a = lerp(1.15, -.35, e); if (u < 1) { p.x = -4 + Math.sin(a) * 52; p.z = lerp(2, 15, e); p.y = 40 - Math.cos(a) * 40 + 1; p.ry = -PI / 2 + .3; p.roll = 0; p.lean = -a * .5; p.armR = [-2.9, 0]; p.armL = [-1, .8]; p.legs = [-.9, -.5]; return p; } const v = clamp(seg(t, T.spidey + .25, T.spidey + .8), 0, 1); p.x = lerp(-21.8, A[0], v); p.z = 15; p.y = lerp(3.4, 0, v) + Math.sin(v * PI) * 9; p.ry = lerp(-PI / 2, .25, v); if (v < 1) return flipA(p, v * PI * 2); p.armL = [-1.5, 1.0]; p.armR = [-1.2, -.2]; p.legs = [.4, -.4]; if (t > T.spidey + 1.3) return wave(p, t, k); return p; }
  if (t < PP[15]) { const u = leap(p, t, T.sk, A, [-3, 16], [12.6, 3, 15], .5, .6); p.ry = faceTo(...A, HX, HZ); kickP(p, u); if (u >= 2) { p.armL = p.armR = [-.4, .95]; if (t > T.st[1]) p.armL = p.armR = [-1.9, 1]; } return p; }
  if (t < PP[16]) { const i = t < T.p[3] - .35 ? 1 : 3, B = [6, 19], u = leap(p, t, T.p[i], B, B, [15, 5, i === 1 ? 9 : 13], .32, .35); p.ry = faceTo(...B, HX, HZ); kickP(p, u); if (t > T.st[2] - .1) p.armL = p.armR = [-1.9, 1]; return p; }
  if (t < PP[17]) { S(4, 18); p.armL = p.armR = [-1.0, -.3]; if (t > T.st[3] - .1) p.armL = p.armR = [-1.9, 1]; return p; }
  if (t < PP[18]) { if (t < T.wrap) { S(-6, 15); p.armL = p.armR = [-1.6, 0]; return p; } const s = spin(t); p.x = s.x; p.z = s.z; p.y = s.y; p.ry = s.d; if (s.u >= 1) { p.y = 0; p.ry = faceTo(p.x, p.z, HX, HZ); p.armL = p.armR = [-1.4 + Math.sin(t * 10) * .12, -.2]; p.lean = -.2; return p; } p.lean = .2; p.armR = [-1.6, .6]; return walkA(p, t * 1.5, k, .9); }
  S(-24, 17); if (t > T.ns) return cheerA(p, t, k); if (t > T.dizzy) { p.armL = p.armR = [-.4, .95]; } return p;
}
const spin = t => { const u = clamp(seg(t, T.wrap, T.tight + .45), 0, 1), a = 2.6 - u * PI * 4.3; return { u, x: HX + Math.cos(a) * 14.5, z: HZ + 5 + Math.sin(a) * 13.5, y: 14 * Math.sin(u * PI) ** .6, d: Math.atan2(Math.sin(a), -Math.cos(a)) }; };
// who stands where on the garden steps: [step, x]
const STAND = { steve: [0, -48], gon: [0, -41], goku: [0, -12], opm: [0, -5.5], moo: [0, -34], snaky: [0, 2], toast: [0, 9], chill: [0, 15.5], own1: [1, -51], own2: [1, -42], own3: [1, -34], mayor: [1, -15], ncdo: [1, -7], bot0: [1, 1], f0: [1, 9], f1: [1, 17], f2: [2, -56], f3: [2, -47], f4: [2, -38], f5: [2, -13], f6: [2, -4], f7: [2, 5], f8: [2, 13], f9: [2, 20] };
const PARTY = { ricky: [0, 15], steve: [-8, 14], moo: [8, 15], snaky: [16, 15], gon: [-15.5, 14.5], goku: [-23, 13], opm: [23.5, 14], toast: [31, 14], chill: [-31, 15], own1: [-12, 6], own2: [-3.5, 5], own3: [5, 5], mayor: [13, 6], ncdo: [21, 5], bot0: [29, 6], f0: [38, 11], f1: [-39, 11], f2: [-14, -5], f3: [-5, -6], f4: [4, -6], f5: [13, -5], f6: [22, -6], f7: [31, -4], f8: [38, 1], f9: [-46, 16], spider: [4, 20] };
const RANKP = { spider: [0, 10], own1: [-11, 6], own2: [-18, 9], own3: [11, 6], ricky: [18, 11], steve: [-25, 11], moo: [25.5, 12], snaky: [33, 12], mayor: [-14, -3], ncdo: [14, -3], toast: [-33, 12], bot0: [5, -4], opm: [-5, -4], gon: [23, 1], goku: [31, 1], chill: [-40, 12], f0: [39, 6], f1: [-40, 3], f2: [22, -9], f3: [31, -9], f4: [-8, -12], f5: [2, -12], f6: [12, -12] };
const HOLOP = { spider: [-10, 13], ricky: [24, 12], steve: [-19, 9], moo: [32, 9], own1: [-15, 0], own2: [33, 1], own3: [40, 7], mayor: [-40, 9] };
const NIGHT = { ricky: [0, 14], steve: [-7, 13], moo: [7.5, 13], snaky: [15, 14], gon: [-14, 14], goku: [-21, 12], opm: [22, 12], spider: [29, 13], toast: [-28, 13], chill: [36, 13], own1: [-11, 6], own2: [-3.5, 5.5], own3: [4, 5.5], mayor: [11, 6], ncdo: [18.5, 6], bot0: [-18.5, 6], f0: [-26, 5], f1: [26, 5], f2: [-34, 6], f3: [34, 6], f4: [-41, 11], f5: [42, 7] };
const GLADW = [[T.worthy, PP[6]], [T.beam + .4, PP[7]], [T.miss, PP[8]], [T.m[0], PP[9]], [T.aura, PP[10]], [T.kick, PP[12]], [T.spidey, PP[14]], [T.sk, T.st[1]], [T.p[0], T.st[2] - .1], [T.tight, PP[18]], [T.dizzy, PP[19]], [T.blast, PP[21]]], SCW = [[T.boom - .1, PP[5]], [T.touch - .3, T.touch + .8]], SHR = [[T.st[0], PP[13]], [T.st[1], PP[15]], [T.st[2], PP[16]], [T.st[3], PP[17]]];
const FLING = i => T.fight + .35 + i * .27, MOBS = { cu0: 0, sk0: 1, cu1: 2, sk1: 3, cu2: 4, sk2: 5 };
const walkK = t => lerp(-34, 20, clamp(seg(t, T.journey - .2, PP[27]), 0, 1));

function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, pl = placeAt(t), fig = ty === 'fig', ric = n === 'ricky';
  const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25;
  if (ty === 'hulk') return pl === 'yard' ? hulkPose({ ...p, armL: 0, armR: 0, look: 0 }, t) : OFF;
  if (n === 'iron') {   // inside the armor until it falls apart, then dizzy on the ground in his web
    if (pl !== 'yard' || t < T.kick || t < PP[4]) return OFF; if (t < FALLT) { p.inside = 1; p.look = Math.sin(t * 3) * .3; if (t > T.dizzy) { p.look = Math.sin(t * 9) * .6; p.tilt = Math.cos(t * 9) * .25; } return p; } const u = clamp(seg(t, FALLT, FALLT + .8), 0, 1); p.x = lerp(HX, 7, u); p.z = lerp(HZ, 14, u); p.y = lerp(13, 0, u) + Math.sin(u * PI) * 5; p.ry = -.35; p.armL = p.armR = [0, .05]; if (u < 1) return flipA(p, u * PI * 2); p.sit = 1; p.y = -.1; p.look = Math.sin(t * 5) * .55; p.tilt = Math.cos(t * 5) * .2; p.roll = Math.sin(t * 3) * .08; return p; }
  if (ty === 'cube' || n.startsWith('sk')) { if (pl !== 'wild' || t < PP[26]) return OFF; const i = MOBS[n], tF = FLING(i), s = i % 2 ? 1 : -1, x0 = s * (30 + (i >> 1) * 8), x1 = s * 11, z0 = 14 - (i % 3) * 3; if (t < tF) { const u = clamp(seg(t, PP[26], tF), 0, 1); p.x = lerp(x0, x1, u); p.z = z0; p.ry = -s * PI / 2; if (fig) { walkA(p, t, k, .6); p.armL = p.armR = [-1.5, 0]; } else { p.y = Math.abs(Math.sin(t * 8 + i)) * 2; p.sq = 1 - Math.abs(Math.sin(t * 8 + i)) * 2; } return p; } const u = clamp((t - tF) / 1.1, 0, 1); if (u >= 1) return OFF; p.x = x1 + s * 62 * u; p.z = z0 - 26 * u; p.y = 4 + Math.sin(u * 2.2) * 38; p.ry = -s * PI / 2; p.armL = p.armR = [-2.6, .8]; if (fig) p.lean = -u * 14; else { p.lean = -u * 12; p.roll = u * 9; } return p; }
  if (ty === 'knife') {
    if (pl === 'night') { p.x = -52; p.z = 2; p.ry = .35; p.mood = 1; p.spin = t * .4; return p; } if (pl !== 'wild') return OFF; p.mood = t > T.nice ? 1 : 0; p.blink = blink(t, 3); p.spin = t * .7;
    if (t < PP[26]) { const u = clamp(seg(t, T.knife - .35, T.knife + .1), 0, 1); if (t < T.knife - .35) return OFF; p.y = 42 * (1 - u) ** 1 * (1 - u); p.spin = t * (t < T.nice ? 2.4 : .7); if (t > T.nice) { p.heart = eo(clamp((t - T.nice - .5) / .3, 0, 1)) * .9; p.look = Math.sin(t * 3) * .2; } return p; }
    if (t < T.journey - .2) { p.spin = t * .7 + 22 * Math.max(0, up(t, T.fight, T.golem + .6)); p.look = Math.sin(t * 7) * .5; return p; } p.x = walkK(t); p.z = 9; p.ry = .75; p.walk = t * 7; return p; }
  if (pl === 'yard') { if (ric) return rickyYard(p, t, k); if (n === 'spider') return spiderYard(p, t, k);
    if (t < T.boom - .3 && t < PP[4]) { const S = PARTY[n]; if (!S) return OFF; if (t > PP[3] && S[0] > 6 && S[0] < 30 && S[1] < 8) return OFF; [p.x, p.z] = S; p.ry = -S[0] * .012; return fig ? dance(p, t, k) : glad(p, n, t, k); }
    const S = STAND[n]; if (!S) return OFF; const [z, y] = ROW(S[0]); p.x = S[1]; p.z = z; p.y = y + .3; p.ry = -.02 * (S[1] - 10) * .5; if (SCW.some(w => inn(t, ...w))) return fig ? scared(p, t, k) : p; if (GLADW.some(w => inn(t, ...w))) { if (k % 3 && fig) return cheerA(p, t, k); return glad(p, n, t, k); } if (fig && SHR.some(w => inn(t, ...w))) { p.armL = p.armR = [-1.9, 1]; } return p; }
  if (pl === 'party') {
    const rank = t > PP[22], ho = t > PP[23], S = (ho ? HOLOP : rank ? RANKP : PARTY)[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = -S[0] * .012;
    if (!rank) return n === 'spider' && t > T.two ? champ(p) : fig ? dance(p, t, k) : glad(p, n, t, k);
    if (!ho) { if (n === 'spider') { p.y = 1.6 * up(t, T.rank, T.admin) * (1 - up(t, T.admin + 1.2, T.admin + 1.7)); p.nod = -.3 * (1 - up(t, T.admin - .1, T.admin + .1)); p.armL = p.armR = [-.6, .6]; if (t > T.admin + .1) champ(p); return p; } p.ry = S[1] < 3 ? 0 : faceTo(...S, 0, 10) * .55; if (t > T.admin) return fig ? cheerA(p, t, k) : glad(p, n, t, k); p.armL = p.armR = [-1.25 + Math.sin(t * 13 + k) * .12, -.5 + Math.abs(Math.sin(t * 13 + k)) * .3]; return p; }
    if (n === 'spider') { p.ry = faceTo(...S, 5, 2) * .8; p.armR = [-1.7, 0]; [T.change, T.change + .5, T.change + 1].forEach(x => p.armR[0] -= .8 * pulse(t, x - .2, .4)); if (inn(t, T.shape - .1, T.champ - .1)) { p.armL = p.armR = [-1.6, -.1]; p.lean = -.28; p.x += Math.sin(t * 34) * .12; p.legs = [-.4, .4]; } if (t > T.champ) { p.armL = p.armR = [-.4, .5]; } if (t > T.morph) cheerA(p, t, k); return p; }
    if (ric) { p.ry = faceTo(...S, 8, 2) * .75; p.armL = p.armR = [-.4, .95]; if (t > T.champ) { p.armR = [-2.6 + 1.0 * up(t, T.morph - .3, T.morph), .1]; } if (t > T.morph + .8) champ(p); return p; }
    p.ry = S[0] < 0 ? .5 : -.5; if (t > T.morph) return fig ? cheerA(p, t, k) : glad(p, n, t, k); return p; }
  if (pl === 'mine') {
    if (t < T.step - .35) { const S = { ricky: [-26, 7], steve: [-18.5, 6], moo: [-34, 7.5], toast: [-42, 6], spider: [-49, 7] }[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = .15; if (ric) { p.armR = [-2.0, .9]; p.armL = [-.4, .8]; p.look = .1; p.nod = Math.sin(t * 5) * .06; return p; } return t > T.mine ? (fig ? cheerA(p, t, k) : glad(p, n, t, k)) : p; }
    if (t < T.darts - .45) { if (n === 'steve') { const u = clamp(seg(t, T.step - .35, T.step + .25), 0, 1), v = clamp(seg(t, T.step + .5, T.step + .85), 0, 1); p.x = lerp(-16, PITX, u); p.z = 6; p.ry = PI / 2; if (u < 1) return walkA(p, t, k, .6); if (v <= 0) { p.ry = .1; p.armL = p.armR = [-.3, .6]; p.nod = .4; return p; } p.ry = 0; p.y = -8.2 * v * v + (v >= 1 ? 1.6 * Math.abs(Math.sin((t - T.step - .85) * 6)) * Math.max(0, 1 - (t - T.step - .85) * 1.5) : 0); p.armL = p.armR = [-2.8, .5]; return p; } if (ric) { p.x = -21; p.z = 8; p.ry = PI / 2 - .5; p.armL = p.armR = [-1.3, .7]; return p; } return OFF; }
    if (t < T.boulder - .25) { if (n === 'gon') { p.x = DARTX; p.z = 5; p.ry = .1; const d = up(t, T.darts - .15, T.darts + .02); p.sit = d; p.y = -.1 * d; p.armL = p.armR = [lerp(-.15, -2.7, d), lerp(.15, -.3, d)]; p.nod = .25 * d; return p; } if (ric) { p.x = DARTX - 13; p.z = 8; p.ry = PI / 2; p.armR = [-1.5, 0]; p.y = Math.abs(Math.sin(t * 8)) * .4; return p; } return OFF; }
    const i = { ricky: 0, gon: 1, toast: 2, moo: 3 }[n]; if (i === undefined) return OFF; const u = seg(t, T.boulder - .25, PP[25]); p.x = lerp(28, -1, u) - i * 5.4 + 8; p.z = [8, 3, 9, 3][i]; p.ry = -PI / 2 + .25; if (fig) { run(p, t, k); p.armL = p.armR = [-2.6, .4]; p.lean = .2; } else { p.y = Math.abs(Math.sin(t * 11 + i)) * 1.4; } return p; }
  if (pl === 'wild') {
    if (t < T.journey - .2) { const S = { ricky: [-17, 15], steve: [-24, 13], moo: [18, 15], toast: [25, 14], spider: [-31, 13], gon: [32, 12] }[n]; if (!S || t > PP[26] && Math.abs(S[0]) > 30) return OFF; [p.x, p.z] = S; if (t > PP[26]) { p.x = -30 + (S[0] + 30) * .22; if (n === 'moo' || n === 'toast') p.x = 27 + (S[0] - 18); p.z = 20; } p.ry = faceTo(p.x, p.z, 0, 0) * .55; if (inn(t, T.knife, T.nice) && !ric) return fig ? scared(p, t, k) : p; if (ric) { p.armL = p.armR = [-.4, .95]; if (t > T.knife && t < PP[26]) p.armR = [-1.9, .5]; return t > T.fight ? cheerA(p, t, k) : p; } return t > T.nice ? (fig ? cheerA(p, t, k) : glad(p, n, t, k)) : p; }
    const x = walkK(t); if (ric) { p.x = x; p.z = 9; p.y = 17.6 + Math.abs(Math.sin(t * 7)) * .5; p.ry = .75; p.sit = 1; p.armR = [-2.6 + Math.sin(t * 6) * .2, .3]; p.armL = [-.5, .5]; return p; } const i = { steve: 0, moo: 1, spider: 2, gon: 3, snaky: 4, chill: 5 }[n]; if (i !== undefined) { p.x = x - 13 - i * 6.6; p.z = 11 + (i % 2) * 2; p.ry = PI / 2 - .5; if (fig) walkA(p, t, k, .6, 10); else { p.y = Math.abs(Math.sin(t * 8 + i)) * .8; p.phase = t * 7; } return p; } if (n === 'toast') { p.x = x + 13; p.z = 6; p.y = 17 + Math.sin(t * 3); p.ry = .9; p.flap = Math.sin(t * 16) * .8; return p; } return OFF; }
  if (pl === 'night') { const S = NIGHT[n]; if (!S) return OFF; [p.x, p.z] = S; if (t < PP[28]) { p.ry = PI + S[0] * .012; p.nod = -.25; if (fig) { p.sit = 1; p.y = -.1; if (inn(t, T.steve, T.steve + 1.8)) p.armL = p.armR = [-2.7 + Math.sin(t * 10 + k) * .25, .4]; return p; } return inn(t, T.steve, T.steve + 1.8) ? glad(p, n, t, k) : p; } p.ry = -S[0] * .012; if (ric) { p.armL = [-.4, .9]; return wave(p, t, k); } return fig ? (k % 2 ? dance(p, t, k) : wave(p, t, k)) : glad(p, n, t, k); }
  return OFF;
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return (f.arms[i].hand).localToWorld(V(0, dy, 0)); };
const HB = (x, y, z) => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.body.localToWorld(V(x, y, z)); }, hHand = i => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.arms[i].localToWorld(V(0, -8.8, .4)); };
const above = (dy = 11.8, dx = 0, dz = 0) => ACT.ricky.f.root.position.clone().add(V(dx, dy, dz));
const poseHulk = (r, t0) => { const h = ACT.hulk.f; h.pose({ ...W3(r), t: t0 }); if (r.vis === false) return; h.head.rotation.x = r.nodH || 0; h.head.rotation.y = r.look || 0; h.arms[0].rotation.z = -(r.spread || 0); h.arms[1].rotation.z = r.spread || 0; };
// every plate that gets kicked off: which, when, where it lands
const HF1 = [['helmet', T.kick, 33, 14], ['sh1', T.sk, 0, 5], ['shin1', T.p[0], 33, 6], ['up1', T.p[1], 38, 18], ['chest', T.p[2], 1, 5], ['sh0', T.p[3], 40, 12], ['fo1', T.p[4], 37, -4]];
const PIECES = []; { const S = suit.parts, seen = new Set(HF1.map(a => a[0])); HF1.forEach(([k, t, x, z]) => S[k].forEach((m, i) => PIECES.push({ m, t, x: x + i * .4, z: z + (k === 'helmet' ? 0 : i), y: k === 'helmet' ? [0, 0, 0][i] : 0, grp: k === 'helmet' }))); let i = 0; const rest = [...Object.entries(S).filter(([k]) => !seen.has(k)).flatMap(([, v]) => v), ...suit.F.filter(m => !S.tag.includes(m))]; rest.forEach(m => { i++; const a = i * 2.4, r = 6 + (i % 5) * 3.4; PIECES.push({ m, t: FALLT + (i % 6) * .05, x: m === S.torso[0] ? 30 : HX + 6 + Math.cos(a) * r * 1.2, z: m === S.torso[0] ? -9 : -3 + Math.sin(a) * r * .5 }); }); }
PIECES.forEach((o, i) => { o.c = o.m.clone(); o.c.visible = false; o.c.castShadow = true; scene.add(o.c); o.ax = V(Math.sin(i * 3.1), Math.cos(i * 1.7), Math.sin(i * 5.3)).normalize(); });
let pieceReady = false; const QA = new THREE.Quaternion();
function readyPieces() { pieceReady = true; const done = {}; PIECES.forEach(o => { const tt = q(Math.min(o.t, FALLT - .02)); if (done.t !== tt) { poseHulk(actorPose('hulk', tt), tt); ACT.hulk.f.root.updateMatrixWorld(true); done.t = tt; } o.p0 = V(); o.q0 = new THREE.Quaternion(); o.s0 = V(); o.m.matrixWorld.decompose(o.p0, o.q0, o.s0); const g = o.m.geometry.parameters || {}, flat = !o.grp && g.height > 1.4 * (g.width || 9), hh = (flat ? g.depth || g.width : g.height || g.radius * 2 || 1.5) / 2; o.q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(flat ? PI / 2 : 0, o.x * 2.1, 0, 'YXZ')); o.p1 = N(o.x, o.z, hh * HS + .25); });
  const H = PIECES.filter(o => o.grp), a = H[0]; H.forEach(o => { const d = o.p0.clone().sub(a.p0).applyQuaternion(a.q0.clone().invert()).applyQuaternion(a.q1); o.q1 = a.q1; o.p1 = a.p1.clone().add(d); o.ax = a.ax; o.hd = o.p0.clone().sub(a.p0); }); }

// ============ state ============
const LOOK = { yard: ['#fff4e0', 2.6, 3.0, .6, .5], party: ['#ffd0a8', 2.0, 2.7, .5, .6], mine: ['#ffd0a0', 1.3, 2.2, .42, .5], wild: ['#ffd8b0', 2.4, 2.8, .52, .5], night: ['#b8c8ff', 1.1, 1.9, .36, .6] };
// the middle core: where it is and how big
function coreAt(t) {
  const hold = () => handOf('ricky', 1, -1.7), c0 = N(PDX, PDZ, 7.6 + Math.sin(t * 2) * .3), pl = placeAt(t);
  if (pl === 'yard') { if (t < T.grab) return [c0, 1.5]; if (t < T.grab + .4) { const u = ss(clamp((t - T.grab) / .4, 0, 1)); return [c0.lerp(hold(), u), lerp(1.5, 1.1, u)]; } if (t < PP[6]) return [hold(), 1.1 + .3 * pulse(t, T.worthy, 1.6)]; if (t < T.jump) return [above(13), 1.1]; if (t < PP[8]) return [hold(), 1.1]; if (t < PP[16]) return t < T0S ? [above(13.4 + Math.sin(t * 3) * .4), 1.1] : null; if (t < PP[17]) return [hold(), 1.1]; if (t < PP[19]) return null; if (t < T.blast) { const u = up(t, PP[19], T.blast - .2); return [above(12.6), 1 + 2.2 * u]; } if (t < PP[20]) return [handOf('ricky', 1, -3.4), 2.4 * (1 - .4 * up(t, T.blast, PP[20]))]; return [above(13.4 + Math.sin(t * 3) * .4), 1.1]; }
  if (pl === 'party' && t > PP[23]) return null; return null;
}
const P1 = () => curve([handOf('ricky', 1, -2), N(-12, 1, 24), N(2, 1, 19), HB(0, 10.6, 3.4)]), P2 = () => curve([handOf('ricky', 1, -2), N(-8, 6, 26), N(10, 14, 22), N(20, 9, 17), HB(0, 9, 3.4)]), P3 = () => curve([handOf('ricky', 1, -2), N(-4, 12, 12), N(4, 7, 15), HB(0, 10.6, 3.2)]);
function state(t0) {
  const t = q(t0), st = shotAt(t0), pl = placeAt(t0), [kc, ki, sk, env, hl] = LOOK[pl], yd = pl === 'yard', pa = pl === 'party', R0 = ACT.ricky.f.root.position; if (!pieceReady) readyPieces();
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = sk; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl);
  Object.entries(SETS).forEach(([k, g]) => g.visible = k === (pa ? 'yard' : pl)); Object.values(SKY).forEach(m => m.visible = false); SKY[pl].visible = true; DESK.forEach(o => o.visible = false);
  if (yd || pa) { yard.set(t0, pa); tower.set(yd ? clamp(seg(t0, T.build, T.jump - .05), 0, 1) : 1); tower.visible = pa ? t0 < PP[22] : t0 > T.build; ped.visible = yd && inn(t0, PP[4], T.beam - .45); disco.visible = pa && t0 < PP[23]; if (disco.visible) disco.set(t0, 1);
    holo.visible = pa && t0 > PP[23]; if (holo.visible) { holo.scale.setScalar(1.05 * eo(clamp((t0 - PP[23] - .1) / .4, 0, 1)) + .001); holo.set(t0, { col: [0, .5, 1].filter(x => t0 > T.change + x).length, star: up(t0, T.morph - .2, T.morph + .25), stuck: inn(t0, T.shape, T.champ - .1) ? 1 : 0 }); } }
  if (pl === 'mine') shaft.set(t0, { pit: eo(clamp((t0 - T.step - .5) / .2, 0, 1)), press: up(t0, T.step + .25, T.step + .35), dart: t0 - T.darts, bx: t0 > T.boulder - .25 ? lerp(56, 25, seg(t0, T.boulder - .25, PP[25])) : null });
  if (pl === 'night') { movie.set(t0, T.steve, PP[28]); movie.visible = t0 < T.end + .3; hub.flags.forEach((f, i) => f.userData.flag.rotation.y = Math.sin(t0 * 3 + i) * .25); }
  // the cast
  badgeOn.visible = t0 > T.admin; let inside = null;
  Object.entries(ACT).forEach(([n, a]) => { const r = actorPose(n, t); if (a.type === 'hulk') return poseHulk(r, t0); if (r.inside) { inside = r; return; } a.f.pose({ ...W3(r), t: t0, blink: r.blink || (blink(t, a.k) && a.type === 'fig') }); });
  if (inside) { const f = ACT.iron.f, h = ACT.hulk.f, base = HB(0, 13.05, .3); f.pose({ ...W3({ ...inside, x: 0, z: 0, ry: h.root.rotation.y }), t: t0 }); f.root.scale.multiplyScalar(1.25); f.root.updateMatrixWorld(true); const hw = f.head.getWorldPosition(V()); f.root.position.add(base.sub(hw)); f.body.visible = true; }
  wrapS.set(yd && t0 > FALLT ? 1 : 0); webWrap.set(yd && t0 > T.wrap ? clamp(seg(t0, T.wrap + .1, T.tight + .4), 0, 1) : 0);
  // the plates of the armor
  { const live = yd && ACT.hulk.f.root.visible; PIECES.forEach(o => { const off = t0 >= o.t; if (o.m.name !== 'eye') o.m.visible = !off; const v = yd && off; o.c.visible = v; if (!v) return; const u = clamp((t0 - o.t) / 1.15, 0, 1), e = clamp(u, 0, 1); o.c.scale.copy(o.s0); QA.setFromAxisAngle(o.ax, (1 - e) * 11 * Math.min(1, e * 6)); o.c.quaternion.copy(o.q0).slerp(o.q1, e).premultiply(QA); if (o.grp) { const a = PIECES[0], b = a.p0.clone().lerp(a.p1, e); b.y += Math.sin(e * PI) * 14; const d = o.hd.clone().applyQuaternion(a.q0.clone().invert()).applyQuaternion(o.c.quaternion); o.c.position.copy(b.add(d)); } else { o.c.position.copy(o.p0).lerp(o.p1, e); o.c.position.y += Math.sin(e * PI) * 9; } if (u >= 1) { const w = t0 - o.t - 1.15; o.c.position.y += Math.abs(Math.sin(w * 9)) * Math.max(0, .5 - w) * 2.4; } }); suit.lt.emissiveIntensity = 1.8 + .6 * Math.sin(t0 * 7); suit.core.material.emissiveIntensity = 1.1 + .4 * Math.sin(t0 * 8); }
  // the middle core
  { const c = coreAt(t0); core.visible = !!c; if (c) { core.position.copy(c[0]); core.scale.setScalar(c[1]); core.set(t0, .5); } }
  // Spider-Man's web lines
  { const v = yd && inn(t0, T.swing - .15, T.spidey + .25); webL.update(handOf('spider', 1, -.5), N(-4, 2, 46), v); const w = yd && inn(t0, T.wrap, T.tight + 1.4); const s = spin(t0); webS.update(handOf('spider', 1, -.5), HB(Math.cos(s.u * 20) * 5, 13 - s.u * 9, 3), w); }
  { const v = pa && inn(t0, PP[22] + .2, T.admin); badge.visible = v; if (v) { const u = ss(clamp(seg(t0, PP[22] + .2, T.admin), 0, 1)), a = N(0, 12, 21 + Math.sin(t0 * 3) * .3), b = ACT.spider.f.root.position.clone().add(V(0, 5, 1.2)), w = clamp((u - .45) / .55, 0, 1); badge.position.copy(a.lerp(b, w * w)); badge.rotation.y = (1 - w) * t0 * 4; badge.scale.setScalar(lerp(3, 1.05, w)); } }
  // sparks
  { let on = false; for (let i = 0; i < MN; i++) { let s = 0, v = V(0, -500, 0); const h1 = hash(i * 3 + 1), h2 = hash(i * 7 + 5);
      if (yd && (inn(t0, T.worthy - .2, PP[6]) || inn(t0, T.aura - .2, PP[10]) || inn(t0, PP[19], T.blast))) { on = true; const u = (t0 * .7 + h1) % 1, a = h2 * PI * 2 + t0 * 2; v = R0.clone().add(V(Math.sin(a) * 5, u * 15 - 1, Math.cos(a) * 5)); s = (1 - u) * .8; }
      if (pa && inn(t0, T.admin - .1, T.admin + 1.6)) { on = true; const u = clamp((t0 - T.admin) / 1.6, 0, 1), a = h2 * PI * 2; v = N(0, 10, 6).add(V(Math.sin(a) * u * 14 * h1, u * 14 * (.3 + h2), Math.cos(a) * u * 12 * h1)); s = (1 - u) * .9; }
      if (pa && inn(t0, T.morph - .1, T.morph + 1.4)) { on = true; const u = clamp((t0 - T.morph) / 1.4, 0, 1), a = h1 * PI * 2; v = N(7, 1, 14).add(V(Math.cos(a) * (8 + u * 16), (h2 - .3) * 14 * u, Math.sin(a) * (8 + u * 10))); s = (1 - u) * 1; }
      mote(i, v, s); } motes.visible = on; motes.instanceMatrix.needsUpdate = true; }
  { let k = 0; if (yd) k = inn(t0, T.worthy, PP[6]) ? up(t0, T.worthy, T.worthy + .4) * .9 : inn(t0, T.aura, PP[12]) ? up(t0, T.aura, T.aura + .25) * (t0 > T0S ? .62 : 1) : inn(t0, PP[18], PP[20]) ? .7 : 0; [auraR, auraR2].forEach(a => { a.set(t0, k); a.position.copy(R0).add(V(0, 4, 0)); }); auraS.set(t0, pa ? up(t0, T.admin, T.admin + .3) * (1 - up(t0, T.admin + .6, T.admin + 1.1)) : 0); auraS.position.copy(ACT.spider.f.root.position).add(V(0, 4, 0)); }
  { let k = 0, dx = 1, dz = 0; const go = (f, L) => { const a = f(t0 - .02), b = f(t0 + .02), d = Math.hypot(b.x - a.x, b.z - a.z) || 1; k = L; dx = (b.x - a.x) / d; dz = (b.z - a.z) / d; }; if (yd && inn(t, T0S + .1, PP[11])) go(sky, 13); if (yd && inn(t, T.ran, PP[19] - .9)) go(whirl, 13); streak.set(k, 1); streak.position.copy(R0); streak.rotation.y = Math.atan2(-dz, dx); }
  { const k = yd ? up(t0, T.ran + .3, T.dizzy) * (1 - up(t0, PP[19] - 1, PP[19] - .4)) : 0; swirl.set(t0, k); swirl.position.copy(N(HX, HZ + 1)); swirl.scale.setScalar(1.18); }
  { const v = yd && t0 > T.dizzy + .6, d = t0 > FALLT; stars.visible = v; if (v) { stars.scale.setScalar(d ? 1 : 1.9); stars.position.copy(d ? ACT.iron.f.root.position.clone().add(V(0, 7.6, 0)) : HB(0, 17.4, 0)); stars.rotation.y = t0 * 5; } }
  // beams and comets
  const pw = (a, b) => up(t0, a, a + .1) * (1 - up(t0, b - .15, b)), go = (c, a, b, path, len) => { const u = (t0 - a) / (b - a); if (!yd || u <= 0 || u >= 1.25) { c.visible = false; return; } c.draw(path(), Math.min(1, u) + Math.max(0, u - 1), len, 1 - Math.max(0, u - 1) * 4, t0); };
  go(comet2, T.dodge + .1, T.dodge + 1.05, P2, .35); go(comet3, T.again, T.again + .4, P3, .5); comet.visible = false;
  rbeam.visible = gbeam.visible = obeam.visible = false; if (yd && inn(t0, T.beam, T.beam + 1.5)) rbeam.update(handOf('ricky', 1, -2.4), HB(0, 10.6, 2.9), pw(T.beam, T.beam + 1.5), t0); if (yd && inn(t0, T.blast, T.blast + .75)) gbeam.update(handOf('ricky', 1, -4.5), t0 < FALLT ? HB(0, 10, 2) : N(HX, HZ, 15), pw(T.blast, T.blast + .75), t0);
  if (yd) MISST.forEach((x, i) => { if (!inn(t0, x, x + .55)) return; const h = hHand(i % 2 ? 0 : 1), d = N(...MISSP[i]).sub(h).normalize(); obeam.update(h, h.clone().addScaledVector(d, i === 3 ? N(...MISSP[i]).distanceTo(h) : 78), pw(x, x + .55), t0); });
  const CT = [T.vic, T.two, T.admin]; blasts.forEach((b, i) => b.update(t0, CT[i], (i ? pa && t0 < PP[23] : yd && t0 < PP[4]) ? 1e4 : 0, Nc([0, -26, 24][i], 6, 0), V([0, .45, -.45][i], 1.05, 0)));
  { let c = '#fff0d0', v = 60, p = Nc(0, 18, 18); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }; if (yd) { F(T.boom, T.boom + .5, '#ffb05a', 500, Nc(16, 8, 8)); F(PP[4], PP[5], '#ffae4a', 60, Nc(6, 20, 14)); F(T.grab, PP[6], '#d86aff', 150, Nc(-34, 16, 22)); F(T.beam, T.beam + 1.4, '#d86aff', 260, Nc(8, 18, 8)); MISST.forEach(x => F(x, x + .5, '#ffae4a', 300, Nc(-8, 20, 10))); F(T.aura, PP[10], '#d86aff', 300, Nc(-24, 28, 12)); F(T.kick, T.kick + .4, '#ffe0a0', 420, Nc(12, 24, 6)); F(T.again + .4, T.again + .9, '#d86aff', 420, Nc(8, 18, 8)); F(PP[19], T.blast, '#d86aff', 300, Nc(-10, 24, 18)); F(T.blast, T.blast + .8, '#f0a0ff', 650, Nc(8, 18, 10)); } if (pa) { c = ['#ff4ad8', '#3ad8ff', '#ffd23a', '#7dff7a'][Math.floor(t0 * 3.6) % 4]; v = 200; p = Nc(4, 20, 18); F(PP[22], PP[23], '#fff0d0', 200, Nc(0, 20, 22)); F(PP[23], PP[24], '#8af0ff', 220, Nc(6, 16, 14)); } if (pl === 'mine') { c = '#ffb05a'; v = 420; p = Nc(cam.x ?? -26, 16, 12); } if (pl === 'wild') { c = '#fff0d8'; v = 90; p = Nc(0, 18, 24); } if (pl === 'night') { c = '#a8c0ff'; v = 260; p = Nc(0, 18, t0 > PP[28] ? 26 : 0); } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s), CH = (dx = 0, dy = 0) => N(12 + dx, -.5, 16 + dy);
  for (let i = 0; i < 8; i++) pf(T.boom + i * .02, N(HX + Math.cos(i * .8) * 11, HZ + 3 + Math.sin(i * .8) * 9, 1), 16, i % 2 ? '#e8d8b0' : '#ffae5a', 2.4); pf(T.grab, N(PDX, PDZ, 8), 18, '#e8a0ff', 1.3); pf(T.worthy, N(PDX + 5, PDZ + 1, 12), 22, '#ffd23a', 1.5); for (let i = 0; i < 9; i++) pf(T.build + (i + .8) * (T.jump - .05 - T.build) / 12, N(TWX + (i % 2 ? 6 : -6), TWZ + 5, i * 1.9), 7, '#ffffff', 1.1); pf(T.jump, N(-13, 13, .5), 14, '#e8d8b0', 1.3);
  pf(T.beam + .12, CH(), 24, '#e8a0ff', 1.9); pf(T.beam + .7, CH(1, 2), 18, '#ffd23a', 1.7); pf(T.dodge + .45, N(26, 2, .5), 16, '#d8c8a8', 1.8); pf(T.dodge + 1.05, N(20, 0, 14), 28, '#e8a0ff', 2); pf(T.m[2] + .15, N(-24, 14, 1), 22, '#ffb05a', 1.8); pf(T.aura, N(TWX, TWZ, 24), 26, '#e8a0ff', 1.8); pf(T.touch + .25, N(TWX + 6, TWZ + 3, 20), 16, '#ffffff', 1.5);
  for (let x = T0S + .2; x < PP[11]; x += .14) { const s = sky(x); pf(x + .03, N(s.x, s.z, s.y - .5), 4, '#ffffff', .9); } pf(T.kick, N(14, -1, 22), 28, '#ffd23a', 2); pf(T.kick + 1, N(-13, 13, .5), 14, '#e8d8b0', 1.3); pf(T.kick + 1.15, N(33, 14, .5), 12, '#e8d8b0', 1.3); pf(T.sk, N(15, 3, 18), 24, '#ffd23a', 1.8); T.p.forEach((x, i) => { pf(x, N(12, 2, [5, 14, 13, 17, 10][i]), 18, i % 2 ? '#ff9a6a' : '#ffd23a', 1.6); pf(x + 1.15, N(HF1[i + 2][2], HF1[i + 2][3], .5), 8, '#e8d8b0', 1); }); pf(T.again + .4, CH(), 26, '#e8a0ff', 2);
  pf(T.tight + .4, N(12, 3, 12), 14, '#ffffff', 1.5); for (let x = T.ran + .1; x < PP[19] - .9; x += .2) { const s = whirl(x); pf(x + .03, N(s.x, s.z, .5), 6, '#e8d8b0', 1.1); } for (let i = 0; i < 8; i++) pf(FALLT + i * .06, N(HX - 6 + (i % 4) * 4, HZ + 6, 5 + i * 2.4), 20, ['#ffd23a', '#ffb0ff', '#ffffff', '#ff9a5a'][i % 4], 2.6); for (let i = 0; i < 5; i++) pf(FALLT + 1.1 + i * .05, N(8 + i * 6, 8 + (i % 2) * 5, .5), 10, '#e8d8b0', 1.4);
  pf(T.admin, N(0, 12, 6), 22, '#7dff9a', 1.5); [0, .5, 1].forEach(x => pf(T.change + x, N(7, 4, 16), 14, '#a8f4ff', 1.4)); pf(T.morph, N(7, 4, 15), 28, '#e8a0ff', 2);
  pf(T.step + .85, N(PITX, 7, -6), 18, '#ffd23a', 1.4); pf(T.darts, N(DARTX, -8, 6), 12, '#d8d8e0', 1.1); for (let x = T.boulder - .2; x < PP[25]; x += .2) pf(x, N(lerp(56, 25, seg(x, T.boulder - .25, PP[25])) + 4, 3, .5), 7, '#b8a088', 1.5);
  pf(T.knife + .1, N(0, 2, .5), 26, '#e8d8b0', 2.2); [0, 1, 2, 3, 4, 5].forEach(i => pf(FLING(i), N((i % 2 ? 1 : -1) * 11, 13 - (i % 3) * 3, 4), 16, ['#7ad84a', '#ffffff', '#c86aff', '#ffffff', '#ff8a4a', '#ffffff'][i], 1.6));
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; };
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 7.8)); pos = Nc(-46, 50, 112).lerp(Nc(0, 11, 56), w); look = Nc(0, 10, -14).lerp(Nc(0, 11, -6), w); fov = 54; span = 100; focus = Nc(0, 7, 8); aper = 3; break; }
    case 'party': S(Nc(-26, 13, 50), Nc(12, 14, 50), Nc(-6, 9, -4), Nc(2, 9.6, -4), 56, Nc(0, 6, 10), 3, 90); break;
    case 'land': { const w = eo(clamp((t - T.boom) / .8, 0, 1)); pos = Nc(-12, 10, 50).lerp(Nc(-14, 11, 48), w); look = Nc(0, 10, 0).lerp(Nc(3, 12, -2), w); fov = 58; focus = Nc(4, 9, 6); aper = 3; span = 88; shake = sk([T.boom], .9, 2.2); break; }
    case 'own': { const w = eio(clamp(seg(t, T.own - 1.2, T.own + .2), 0, 1)); pos = Nc(-8, 12, 40).lerp(Nc(-1, 17.4, 21), w); look = Nc(12, 13, -4).lerp(Nc(15.2, 18.4, -3), w); fov = 52; focus = Nc(14, 15, -1); aper = 4; span = 70; break; }
    case 'grab': { const w = eio(clamp(seg(t, T.grab - .5, T.grab + .6), 0, 1)); pos = Nc(-22, 9, 46).lerp(Nc(-35, 8, 39), w); look = Nc(-30, 6.6, 8).lerp(Nc(-36, 8.6, 11), w); pos.lerp(Nc(-34, 7.4, 36), u * w); fov = 50; focus = Nc(-36, 7, 14); aper = 4; span = 66; break; }
    case 'build': { const w = eio(clamp(seg(t, T.build, T.jump + .5), 0, 1)); pos = Nc(-14, 8, 48).lerp(Nc(-10, 17, 52), w); look = Nc(-20, 8, 4).lerp(Nc(-20, 14.6, 0), w); fov = 56; focus = Nc(-20, 10, 6); aper = 3; span = 84; shake = inn(t, T.build, T.jump) ? .2 : 0; break; }
    case 'beam': S(Nc(-10, 18, 52), Nc(-4, 18, 54), Nc(-6, 15, -2), Nc(-3, 15, -2), 58, Nc(-4, 14, 2), 2.5, 96); shake = sk([T.beam + .1], 1.1, .8); break;
    case 'dodge': S(Nc(-2, 18, 56), Nc(4, 17, 52), Nc(-1, 14.6, -2), Nc(4, 14, -2), 58, Nc(4, 13, 2), 2.5, 96); shake = sk([T.dodge + .45, T.dodge + 1.05], .4, 1.1); break;
    case 'fire': S(Nc(2, 19, 54), Nc(-6, 20, 52), Nc(0, 16, -2), Nc(-6, 17, -2), 60, Nc(-4, 15, 2), 2.5, 96); shake = sk([MISST[0]], .4, .6); break;
    case 'lock': S(Nc(-2, 21, 30), Nc(0, 21, 27), Nc(15, 18, -4), Nc(15.6, 19, -4), 54, Nc(16, 18, -2), 3, 80); break;
    case 'miss': S(Nc(-12, 20, 52), Nc(-14, 20, 50), Nc(-8, 15.4, -2), Nc(-10, 15.4, -2), 60, Nc(-8, 14, 2), 2.5, 96); shake = sk(T.m, .3, .7); break;
    case 'aura': S(Nc(-21, 24, 33), Nc(-24, 23, 28), Nc(-25, 23.4, -1), Nc(-25.6, 24.6, -1), 48, Nc(-26, 22, -1), 5, 60); shake = t > T.aura ? .25 : 0; break;
    case 'touch': S(Nc(-14, 20, 54), Nc(-8, 20, 58), Nc(-13, 16, -2), Nc(-4, 15, -1), 60, Nc(-10, 15, 2), 2.5, 100); shake = sk([T.touch], .4, .9); break;
    case 'sky': { const r = ACT.ricky.f.root.position; pos = Nc(-4, 23, 62).lerp(Nc(0, 27, 60), u); look = Nc(2, 18, 0).lerp(V(lerp(SP.x + 8, r.x, .25), NY + 23, SP.z), u); fov = 60; focus = Nc(6, 18, 4); aper = 2; span = 110; break; }
    case 'where': S(Nc(2, 16, 46), Nc(4, 15, 42), Nc(10, 18.6, -3), Nc(11, 18.8, -3), 58, Nc(12, 17, 0), 2.5, 96); break;
    case 'leap': S(Nc(-16, 19, 46), Nc(-14, 22, 42), Nc(1, 20, 2), Nc(4, 23, 2), 58, Nc(0, 22, 6), 3, 90); break;
    case 'kick': { const w = eo(clamp((t - T.kick - .1) / 1.1, 0, 1)); pos = Nc(-10, 21, 38).lerp(Nc(-4, 14, 52), w); look = Nc(8, 21.6, 0).lerp(Nc(8, 12, 1), w); fov = 58; focus = Nc(10, 14, 3); aper = 3; span = 90; shake = sk([T.kick], .5, 1.6); break; }
    case 'stable': { const w = eio(clamp(seg(t, T.tech - 1, T.tech + .8), 0, 1)); pos = Nc(-12, 13, 48).lerp(Nc(2, 19, 27), w); look = Nc(4, 12, 0).lerp(Nc(15, 18.4, -4), w); fov = 55; focus = Nc(12, 15, 0); aper = 3; span = 80; break; }
    case 'swing': { const s = ACT.spider.f.root.position, w = eio(clamp(seg(t, T.spidey, T.spidey + 1), 0, 1)); pos = Nc(-2, 15, 62).lerp(Nc(-9, 8, 42), w); look = Nc(4, 15, 0).lerp(Nc(-7, 7.6, 10), w); fov = 58; focus = Nc(-2, 9, 13); aper = 3; span = 96; break; }
    case 'spk': S(Nc(-8, 13, 47), Nc(-4, 14, 44), Nc(4, 11, 1), Nc(7, 12, 0), 57, Nc(6, 11, 3), 3, 88); shake = sk([T.sk], .4, 1.3); break;
    case 'pieces': S(Nc(-6, 13, 48), Nc(8, 14, 48), Nc(8, 11, 1), Nc(12, 11, 0), 57, Nc(10, 10, 3), 3, 88); shake = sk(T.p, .25, 1); break;
    case 'shrug': S(Nc(-6, 14, 46), Nc(-3, 14, 43), Nc(9, 12, 1), Nc(10, 12.6, 0), 56, Nc(12, 11, 3), 3, 88); break;
    case 'again': S(Nc(-14, 13, 48), Nc(-9, 13, 46), Nc(2, 11.6, 1), Nc(4, 11.8, 0), 57, Nc(6, 10, 3), 3, 88); shake = sk([T.again + .4], .4, 1.2); break;
    case 'wrap': S(Nc(-4, 15, 48), Nc(8, 14, 44), Nc(12, 12, 0), Nc(14, 12, -1), 56, Nc(14, 11, 2), 3, 88); break;
    case 'dizzy': S(Nc(4, 17, 52), Nc(12, 14, 48), Nc(12, 12.4, 0), Nc(12, 12.8, -1), 57, Nc(13, 11, 2), 3, 92); shake = inn(t, T.ran + .3, PP[19] - 1) ? .35 : 0; break;
    case 'core': S(Nc(-14, 13, 42), Nc(-15, 15, 37), Nc(-11, 14, 8), Nc(-12.6, 18, 9), 54, Nc(-14, 14, 12), 4, 70); shake = .15 + .3 * u; break;
    case 'blast': S(Nc(-8, 16, 52), Nc(-2, 15, 54), Nc(2, 13, 1), Nc(5, 11.6, 1), 58, Nc(4, 12, 4), 3, 96); shake = sk([T.blast], .8, 2) || .5; break;
    case 'fall': S(Nc(0, 12, 46), Nc(4, 9, 38), Nc(6, 7.4, 3), Nc(8, 6, 6), 56, Nc(12, 5, 9), 3, 84); shake = sk([FALLT + 1.15], .3, .6); break;
    case 'party2': S(Nc(24, 15, 56), Nc(-10, 13, 54), Nc(4, 11, -4), Nc(0, 10.6, -4), 57, Nc(0, 7, 8), 2.5, 96); break;
    case 'admin': { const w = eio(clamp(seg(t, a, T.admin), 0, 1)); pos = Nc(2, 13, 44).lerp(Nc(-1, 8.4, 34), w); look = Nc(0, 12, 4).lerp(Nc(0, 7.8, 8), w); fov = 52; focus = Nc(0, 7, 10); aper = 4; span = 70; break; }
    case 'holo': { const w = eio(clamp(seg(t, T.champ - .6, T.champ + .4), 0, 1)); pos = Nc(-1, 17, 47).lerp(Nc(9, 18, 50), w); look = Nc(3, 10.6, 3).lerp(Nc(8, 11, 3), w); fov = 54; focus = Nc(4, 10, 8); aper = 3; span = 84; break; }
    case 'shaft': S(Nc(-30, 11, 46), Nc(-28, 10, 36), Nc(-30, 11, -4), Nc(-28, 10, -2), 56, Nc(-28, 7, 5), 3, 84); break;
    case 'pit': S(Nc(-12, 9, 34), Nc(-10, 11, 31), Nc(-11, 3.4, 2), Nc(-10, .4, 3), 56, Nc(-9, 2, 6), 4, 70); shake = sk([T.step + .5], .25, .6); break;
    case 'darts': S(Nc(10, 8, 34), Nc(11, 8, 31), Nc(11, 6.6, 0), Nc(12, 6.4, 0), 54, Nc(12, 5, 5), 4, 70); break;
    case 'boulder': S(Nc(28, 9, 42), Nc(8, 9, 42), Nc(26, 7, 0), Nc(7, 7, 0), 58, Nc(16, 6, 5), 3, 84); shake = .6; break;
    case 'knife': { const w = eio(clamp(seg(t, T.knife + .3, b), 0, 1)); pos = Nc(-8, 9, 52).lerp(Nc(2, 10, 41), w); look = Nc(0, 10, 0).lerp(Nc(0, 11, 0), w); fov = 54; focus = Nc(0, 9, 5); aper = 3; span = 80; shake = sk([T.knife + .1], .5, 1.3); break; }
    case 'smile': S(Nc(5, 15, 34), Nc(2, 15, 32), Nc(0, 14, 0), Nc(0, 14.6, 0), 54, Nc(0, 14, 4), 4, 70); break;
    case 'fight': S(Nc(-8, 11, 50), Nc(6, 13, 50), Nc(0, 10, 2), Nc(0, 11, 2), 58, Nc(0, 8, 8), 3, 88); shake = sk([0, 1, 2, 3, 4, 5].map(FLING), .15, .7); break;
    case 'journey': { const x = walkK(t); pos = Nc(x + 12, 11, 56).lerp(Nc(x + 4, 12, 60), u); look = Nc(x - 5, 11, 2); fov = 58; focus = Nc(x, 10, 9); aper = 3; span = 92; break; }
    case 'movie': { const w = eio(clamp(seg(t, T.film - .5, b), 0, 1)); pos = Nc(-4, 24, 78).lerp(Nc(0, 15, 45), w); look = Nc(0, 17, -12).lerp(Nc(0, 15.6, -12), w); fov = 58; focus = Nc(0, 15, -10); aper = 1.5; span = 120; break; }
    case 'see': S(Nc(-2, 8, 37), Nc(0, 7.4, 32), Nc(0, 7.4, 8), Nc(0, 7.4, 9), 50, Nc(0, 6, 14), 4, 66); break;
    case 'endcard': pos = Nc(0, 14, 50).lerp(Nc(0, 34, 104), eio(u)); look = Nc(0, 12, 0).lerp(Nc(0, 26, -20), eio(u)); fov = 56; focus = Nc(0, 10, 4); aper = 2; span = 120; break;
  }
  cam.x = pos.x - SP.x;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 28', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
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
// how stable the armor is: a gauge that stays at 100% nearly all the way
function gauge(t, a, b) { if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .25, (b - t) / .25), hit = [T.sk, ...T.p, T.again + .4].reduce((s, x) => s + pulse(t, x, .35), 0), v = t < FALLT ? 1 - .06 * hit : Math.max(0, 1 - (t - FALLT) / .5), col = v > .5 ? '#2fbf4a' : '#e4231b'; g.save(); g.globalAlpha = al; g.translate(1190 + Math.sin(t * 60) * 6 * hit, 40); g.fillStyle = 'rgba(16,14,34,.8)'; g.beginPath(); g.roundRect(0, 0, 640, 116, 26); g.fill(); g.textBaseline = 'middle'; g.font = '700 42px Fredoka'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText('ARMOR STABLE?', 30, 34, 400); g.textAlign = 'right'; g.fillStyle = v > .5 ? '#8dff9a' : '#ff9a8a'; g.fillText(`${Math.round((t < FALLT ? 1 : v) * 100)}%`, 610, 34); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(30, 66, 580, 30, 15); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(30, 66, Math.max(30, 580 * v), 30, 15); g.fill(); g.restore(); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  flash(T.boom, .5, '255,230,190', .95); flash(T.worthy, .4, '235,190,255', .5); flash(T.beam, .3, '235,190,255', .6); flash(T.dodge + 1.05, .25, '240,200,255', .6); flash(T.aura, .4, '235,190,255', .75); flash(T.kick, .3, '255,240,200', .85); flash(T.sk, .25, '255,240,200', .7); T.p.forEach(x => flash(x, .18, '255,240,200', .4)); flash(T.again + .4, .25, '240,200,255', .6); flash(T.blast, .5, '250,220,255', .9); flash(FALLT, .6, '255,255,255', 1); flash(T.admin, .4, '200,255,210', .7); flash(T.morph, .4, '235,190,255', .6); flash(T.nice, .3, '200,250,255', .5); flash(T.knife + .1, .25, '255,240,210', .5); [2, 4, 5, 6, 7, 8, 9, 13, 15, 17, 19, 22, 23, 26, 28].forEach(i => flash(PP[i], .3, '255,255,255', .6));
  nameTag(t, T.own - 1.2, T.own - .3, 'Iron Man', HB(0, 19, 0), '#b3121b'); nameTag(t, T.spidey + .9, PP[14], 'Spider-Man', headOf('spider', 9.8), '#c91a09'); nameTag(t, T.admin + .5, PP[23], 'Admin Spider-Man', headOf('spider', 10.4), '#2fa84a'); nameTag(t, T.nice + .3, PP[26], 'The Knife Tower', V(SP.x, NY + 25.2, SP.z), '#1f8f8a');
  // he looks for a target and never finds one
  if (inn(t, PP[8], T.m[0] - .3)) { const k = t > T.lock ? 1 : .8, x = 520 + Math.sin(t * 3.1) * 260, y = 480 + Math.cos(t * 2.3) * 120, bad = t > T.lock; g.save(); g.translate(x, y); g.globalAlpha = up(t, PP[8] + .2, PP[8] + .5); g.strokeStyle = bad ? '#ff3a2a' : '#ffb02a'; g.lineWidth = 10; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(0, 0, 120 * k, i * PI / 2 + t * 2, i * PI / 2 + t * 2 + 1.1); g.stroke(); } g.lineWidth = 6; g.beginPath(); g.moveTo(-60, 0); g.lineTo(60, 0); g.moveTo(0, -60); g.lineTo(0, 60); g.stroke(); const s = bad ? 'NO TARGET' : 'SEARCHING...'; g.font = '700 44px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(s).width + 44; g.fillStyle = bad ? '#e4231b' : '#d98a10'; g.beginPath(); g.roundRect(-w / 2, 140, w, 64, 14); g.fill(); g.fillStyle = '#fff'; g.fillText(s, 0, 174); g.restore(); }
  if (inn(t, T.aim, T.kick - .05)) reticle(HB(0, 14.1, 0), up(t, T.aim, T.aim + .3), '#c04aff', 130, 'LOCKED ON');
  gauge(t, PP[12] + .2, T.blast + 1.6);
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
  burst(t, T.vic + .1, 1430, 300, 'YAY!', '#7dff7a', 1.2); bigWord(t, T.boom, 1.1, 'BOOM!', '#ffd23a'); stamp(t, T.boom + 1.3, PP[4] - .05, "HE'S BACK!", '#e4231b', 780, 165); stamp(t, T.own + .5, PP[5] - .05, 'HIS OWN CORE!', '#d97a10', 1000, 165); stamp(t, T.grab + .3, T.master - .1, 'THE MIDDLE CORE!', '#8a2ad0', 1100, 165); stamp(t, T.master, T.worthy - .1, 'MASTERED!', '#1d6fd6', 780, 165); stamp(t, T.worthy, PP[6] - .05, 'WORTHY!', '#d99a10', 640, 165);
  burst(t, T.jump + .1, 1300, 300, 'JUMP!', '#7ff0ff', .8); burst(t, T.beam + .2, 1040, 260, 'BEAM!', '#e8a0ff', 1.2); burst(t, T.dodge, 1500, 300, 'DODGE!', '#d8d8e8', .8); burst(t, T.dodge + 1.05, 1180, 460, 'BONK!', '#ffd23a', 1); burst(t, MISST[0] + .15, 1000, 300, 'PEW!', '#ffc080', .6); burst(t, T.miss, 520, 330, 'MISSED!', '#7dff7a', 1.3); T.m.forEach((x, i) => burst(t, x + .05, [1300, 1000, 1400][i], [300, 230, 430][i], ['MISS!', 'MISS!', 'MISS!'][i], ['#7dff7a', '#ffd23a', '#ff9af0'][i], i === 2 ? 1.2 : .7));
  stamp(t, T.aura, PP[10] - .05, 'AURA ON!', '#8a2ad0', 760, 165); burst(t, T.touch + .15, 1240, 330, 'GRAB?', '#d8d8e8', .7); burst(t, T.touch + 1.1, 560, 300, 'NOPE!', '#7dff7a', .8); stamp(t, T.air + .3, T.high + .9, 'RUNNING ON AIR!', '#1d6fd6', 1080, 165); burst(t, T.unseen + .5, 430, 330, 'WHERE?', '#ffd23a', 1.3); burst(t, T.unseen + 2, 430, 330, 'HUH?', '#d8d8e8', 1.2); burst(t, T.kick, 760, 330, 'KICK!', '#ffd23a', 1.1); burst(t, T.kick + 1.15, 1480, 560, 'CLONK!', '#d8d8e8', .9);
  g.save(); g.translate(-400, 0); [[T.st[0], PP[13]], [T.st[1] - .05, PP[15]], [T.st[2] - .05, PP[16]], [T.st[3] + .1, PP[17]]].forEach(([x, y], i) => stamp(t, x, y - .05, i === 2 ? 'STILL STABLE!!!' : 'STILL STABLE!', '#2fbf4a', i === 2 ? 1080 : 960, 200)); g.restore(); burst(t, T.spidey - .1, 620, 300, 'THWIP!', '#ffffff', 1); burst(t, T.sk, 760, 330, 'KICK!', '#ff9a6a', .9); T.p.forEach((x, i) => burst(t, x, [620, 1040, 760, 1120, 700][i], [330, 260, 420, 400, 280][i], ['FLIP!', 'BONK!', 'POW!', 'CLANG!', 'FLIP!'][i], ['#ffd23a', '#ff9a6a', '#7ff0ff', '#ff9af0', '#7dff7a'][i], .5)); burst(t, T.again + .4, 760, 330, 'ZAP!', '#e8a0ff', .9); burst(t, T.nope - .05, 560, 330, 'NOPE!', '#d8d8e8', .7);
  burst(t, T.wrap + .1, 620, 300, 'THWIP!', '#ffffff', .9); g.save(); g.translate(-400, 0); stamp(t, T.tight + .5, PP[18] - .05, 'ALL WRAPPED UP!', '#c91a09', 1080, 165); g.restore(); g.save(); g.translate(-400, 0); stamp(t, T.ran + .2, T.ran + 2.1, 'SUPERSONIC!', '#1d6fd6', 900, 165); g.restore(); burst(t, T.dizzy + .7, 560, 330, 'SO DIZZY!', '#ffd23a', 1.6); g.save(); g.translate(-400, 0); stamp(t, PP[19] + .3, T.blast - .1, 'POWER UP!', '#8a2ad0', 780, 165); g.restore(); burst(t, FALLT + .1, 800, 330, 'KA-BOOOM!', '#ffd23a', 1.3); stamp(t, T.ns, PP[21] - .05, 'NOT STABLE!', '#e4231b', 920, 165);
  stamp(t, T.two, PP[22] - .05, 'TWO VICTORY PARTIES!', '#e0308a', 1400, 165); burst(t, T.admin, 1400, 330, 'DING!', '#7dffa0', .9); burst(t, T.change, 1300, 320, 'POP!', '#ff9ad0', .5); burst(t, T.change + .5, 760, 300, 'POP!', '#ffd23a', .5); burst(t, T.shape + .1, 620, 330, 'NNNGH!', '#ff9a8a', 1.3); stamp(t, T.morph + .1, PP[24] - .05, 'STAR SERVER!', '#8a2ad0', 940, 165);
  stamp(t, PP[24] + .3, T.mine - .25, 'NEW UPDATE!', '#2fa84a', 900, 165); burst(t, T.step + .27, 1180, 300, 'CLICK!', '#ffd23a', .45); burst(t, T.step + .85, 1240, 420, 'BOING!', '#7dff7a', .7); burst(t, T.darts + .2, 620, 300, 'PEW PEW!', '#ffc080', 1); bigWord(t, T.boulder - .1, 1.3, 'RUN!', '#ffd23a'); stamp(t, PP[25] + .2, T.knife - .1, 'NEW MOB!', '#2fa84a', 720, 165);
  [0, 1, 2, 3, 4, 5].forEach(i => burst(t, FLING(i), i % 2 ? 1330 : 590, [330, 430, 380][i % 3], ['FLING!', 'WHACK!', 'SPIN!', 'BYE!', 'BONK!', 'WHEE!'][i], RBH[i], .4)); wipe(t, PP[21]); wipe(t, PP[24]); wipe(t, PP[27]);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 29!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6, d = .26) => { for (let x = a; x < b; x += d) A('step', x, { v }); }, DISCO = (a, b, v = .7) => { for (let x = a, i = 0; x < b; x += .419, i++) { A('thump', x, { v }); if (i % 2) A('clack', x, { v: v * .7 }); } };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('cheer', 1, { d: 4, v: .5 }); A('horn', T.title[0], { v: .6 }); DISCO(.4, PP[3] + .3, .5); A('horn', T.vic); A('firework', T.vic); A('cheer', T.vic, { d: 3, v: .8 });
  A('fall', T.boom - .7, { v: .7 }); A('boom', T.boom); A('boom', T.boom + .1); A('crash', T.boom + .03); A('rumble', T.boom, { d: 2.4 }); A('beast', T.boom + .9); A('alarm', T.boom + 1, { d: 1.8, v: .4 }); A('stamp', T.boom + 1.3); A('power', T.own - .4, { d: 2.2, v: .7 }); A('beast', PP[4] + .3, { v: .5 }); A('stamp', T.own + .5);
  W0(PP[5] + .2, T.grab - .35, .9, .15); A('shimmer', T.grab); A('magic', T.grab, { v: .6 }); A('stamp', T.grab + .3); A('stamp', T.master); A('ding', T.master + .1); A('horn', T.worthy, { v: .8 }); A('stamp', T.worthy); A('cheer', T.worthy + .2, { d: 2, v: .7 });
  for (let i = 0; i < 10; i++) { A('whoosh', T.build + i * .12, { v: .3 }); A('clunk', T.build + (i + .75) * (T.jump - .05 - T.build) / 12, { v: .8 }); } A('boing', T.jump); A('whoosh', T.jump + .1); A('thud', T.jump + .85, { v: .6 }); A('beam', T.beam, { d: 1.4 }); A('zap', T.beam, { d: .7 }); A('boom', T.beam + .12, { v: .7 }); A('clang', T.beam + .15);
  A('jet', T.dodge, { d: .5 }); A('whoosh', T.dodge); A('jet', T.dodge + .1, { d: .9, v: .6 }); A('thud', T.dodge + .45); A('boom', T.dodge + 1.05); A('bonk', T.dodge + 1.05); A('groan', T.dodge + 1.3); MISST.forEach((x, i) => { A('beam', x, { d: .5 }); A('zap', x, { d: .3, v: .6 }); A('whoosh', x + .1, { v: .7 }); }); A('boing', T.miss + .1); A('cheer', T.miss + .4, { d: 1.6, v: .6 }); for (let x = PP[8] + .4; x < T.lock; x += .3) A('tick', x); A('buzz', T.lock, { v: .7 }); A('buzz', T.lock + .4, { v: .7 }); A('boom', T.m[2] + .1, { v: .6 }); A('beast', T.m[2] + .6, { v: .7 }); A('cheer', T.m[2] + .4, { d: 1.6, v: .6 });
  A('sad', T.noaura - .6, { v: .5 }); A('power', T.aura - .3, { d: 1.8 }); A('shimmer', T.aura); A('boom', T.aura, { v: .5 }); A('stamp', T.aura); A('thud', T.touch - .3); A('thud', T.touch); A('whoosh', T.touch); A('jet', T0S, { d: 1 }); for (let x = T0S + .1; x < PP[11]; x += .55) A('whoosh', x, { v: .55 }); W0(T0S + .2, PP[11], .5, .09); A('stamp', T.air + .3); A('wobble', T.unseen + .4, { d: 1, v: .6 }); A('groan', T.unseen + 1.2, { v: .7 });
  A('whoosh', T.leap); for (let x = T.aim; x < T.kick - .3; x += .14) A('tick', x); A('ding', T.kick - .3); A('whoosh', T.kick - .28); A('thwack', T.kick); A('boom', T.kick); A('clang', T.kick + .02); A('crash', T.kick + .05, { v: .7 }); A('fall', T.kick + .2, { v: .5 }); A('clang', T.kick + 1.15); A('clunk', T.kick + 1.4); A('cheer', T.kick + .5, { d: 2.4, v: .9 }); A('sting', T.tech, { v: .5 }); T.st.forEach((x, i) => { A('stamp', x); A('ding', x); A('sad', x + .15, { v: .45 }); }); A('beast', T.st[0] + .3, { v: .5 });
  A('whoosh', T.swing - .1); A('zap', T.swing - .15, { d: .2, v: .4 }); A('whoosh', T.spidey - .1); A('thud', T.spidey + .8, { v: .6 }); A('horn', T.spidey + .8, { v: .7 }); A('cheer', T.spidey, { d: 2.4, v: .9 }); A('whoosh', T.sk - .4); A('thwack', T.sk); A('boom', T.sk, { v: .7 }); A('clang', T.sk); A('clunk', T.sk + 1.15); T.p.forEach((x, i) => { A('whoosh', x - .25, { v: .6 }); A('thwack', x); A('clang', x + .02); A('bonk', x, { v: .7 }); A('clunk', x + 1.15, { v: .7 }); }); A('beam', T.again, { d: .5 }); A('jet', T.again, { d: .4 }); A('boom', T.again + .4); A('clang', T.again + .42);
  [0, .35, .7, 1.05, 1.4].forEach(x => { if (T.wrap + x < T.tight + .4) { A('whoosh', T.wrap + x, { v: .7 }); A('zap', T.wrap + x, { d: .15, v: .3 }); } }); A('strain', T.tight, { d: .7 }); A('stamp', T.tight + .5); A('cheer', T.tight + .5, { d: 1.8, v: .6 }); A('jet', T.ran, { d: 1 }); A('boom', T.ran + .05, { v: .6 }); A('propeller', T.ran + .2, { d: PP[19] - T.ran - 1.2 }); W0(T.ran, PP[19] - 1, .6, .08); A('stamp', T.ran + .2); A('dizzy', T.dizzy, { d: 2.4 }); A('wobble', PP[19] - 1.2, { d: 1, v: .7 });
  A('power', PP[19] + .1, { d: T.blast - PP[19] }); A('rumble', PP[19], { d: 3 }); A('stamp', PP[19] + .3); A('beam', T.blast, { d: .8 }); A('boom', T.blast); A('boom', FALLT); A('boom', FALLT + .12); A('crash', FALLT + .05); A('glass', FALLT + .1); A('rumble', FALLT, { d: 2.4 }); for (let i = 0; i < 12; i++) A(i % 3 ? 'clunk' : 'clang', FALLT + 1 + i * .09, { v: .7 }); A('thud', FALLT + .8); A('dizzy', FALLT + 1.2, { d: 2.4, v: .7 }); A('stamp', T.ns); A('horn', T.ns); A('cheer', T.ns - .4, { d: 3.4, v: 1 });
  DISCO(PP[21], PP[22]); A('cheer', PP[21] + .2, { d: 3.4, v: .7 }); A('horn', T.two); A('firework', T.two); A('stamp', T.two); A('cheer', T.two + .3, { d: 2.6, v: .9 }); for (let x = PP[22] + .2; x < T.admin; x += .11) A('clack', x, { v: .18 }); A('shimmer', PP[22] + .4); A('ding', T.admin); A('ding', T.admin + .15); A('horn', T.admin + .8); A('magic', T.admin, { v: .5 }); A('firework', T.admin + .8); A('cheer', T.admin + .8, { d: 2, v: .95 });
  A('pop', PP[23] + .1); A('shimmer', PP[23] + .2); [0, .5, 1].forEach((x, i) => { A('pop', T.change + x); A('ding', T.change + x + .05, { v: .6 }); }); A('strain', T.shape, { d: 1.2 }); A('buzz', T.shape + .2, { v: .7 }); A('buzz', T.shape + .7, { v: .7 }); A('magic', T.morph); A('boom', T.morph, { v: .4 }); A('stamp', T.morph + .1); A('cheer', T.morph + .2, { d: 2, v: .7 });
  A('stamp', PP[24] + .3); A('horn', PP[24] + .3, { v: .6 }); A('bubble', PP[24], { d: 2, v: .2 }); W0(T.step - .35, T.step + .25, .8, .16); A('click', T.step + .27); A('creak', T.step + .4, { d: .3 }); A('fall', T.step + .5, { v: .6 }); A('boing', T.step + .85); A('splat', T.step + .85, { v: .5 }); [0, .11, .22, .33, .44, .55, .66].forEach(x => A('whoosh', T.darts + x, { v: .5 })); [0, .11, .22, .33, .44, .55].forEach(x => A('pop', T.darts + x, { v: .6 })); A('rumble', T.boulder - .3, { d: 2 }); A('alarm', T.boulder - .1, { d: 1.2, v: .4 }); W0(T.boulder - .2, PP[25], .8, .13); for (let x = T.boulder; x < PP[25]; x += .33) A('thud', x);
  A('stamp', PP[25] + .2); A('fall', T.knife - .5, { v: .5 }); A('boom', T.knife + .1, { v: .4 }); A('shing', T.knife + .3, { v: .4 }); A('sting', T.scary, { v: .35 }); A('shimmer', T.nice); A('ding', T.nice + .1); A('magic', T.nice + .5, { v: .6 }); A('cheer', T.nice + .8, { d: 2, v: .6 }); [0, 1, 2, 3, 4].forEach(i => A('boing', PP[26] + .1 + i * .2, { v: .35 })); A('propeller', T.fight, { d: 2.2 }); [0, 1, 2, 3, 4, 5].forEach(i => { A('shing', FLING(i) - .05, { v: .7 }); A('thwack', FLING(i)); A('whoosh', FLING(i) + .05, { v: .7 }); }); for (let x = T.journey - .1; x < PP[27]; x += .45) A('thud', x, { v: .5 }); A('cheer', T.journey, { d: 2.4, v: .6 });
  A('click', PP[27] + .1); A('horn', PP[27] + .4, { v: .6 }); A('shimmer', T.film, { v: .6 }); A('stamp', T.steve); A('cheer', T.steve + .1, { d: 2, v: .8 }); A('cheer', PP[28], { d: 4, v: .9 }); A('firework', T.see + .2); A('horn', T.see + .2); [1.6, 3.2, 5].forEach(x => A('firework', T.see + x, { v: .4 })); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
