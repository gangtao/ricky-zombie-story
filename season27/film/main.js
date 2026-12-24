// The Hulkbuster Showdown — season 27 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeMoo, makeSnake } from './figs9.js';
import { makeGoku, makeGon } from './figs10.js';
import { makeOPM, makeHulk, makeBigBeam } from './figs11.js';
import { makeBot, makeStreak } from './figs12.js';
import { makeNightSky, makeKey } from './figs13.js';
import { makeMayor, makeSash, makeTopHat } from './figs14m.js';
import { VILLAGER, DRAGON, WATER, FUSION, addNose, addHorns } from './figs16c.js';
import { PLAYERS } from './figs17c.js';
import { makeAuraFx } from './figs18.js';
import { makePlush, CHILL } from './figs19.js';
import { makeMiniServer, makeNebula } from './figs20.js';
import { NORMAL, makeSky } from './figs21.js';
import { makeConfettiBlast } from './figs22.js';
import { makeHub } from './figs23.js';
import { makeCdoCrown, NCDO, makeSplitter } from './figs25.js';
import { makeSlash, makeChampCrown, makeBelt } from './figs26.js';
import { ROW, makeArena, makeCore, makeCoreSplitter, addSuitParts, makeComet, curve, makeDisco, makeExitDoor, STARK, makePedestals, SPA, makeSpa, makeShow, makeStudio } from './figs27.js';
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
// Every place is its own set at the same spot; only the one we are in is visible.
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const SETS = window.SETS27 = {}; for (const k of ['arena', 'cores', 'spa', 'night', 'news']) { SETS[k] = new THREE.Group(); scene.add(SETS[k]); }
const put = (k, m, x, z, y = 0) => { const o = m.root || m; o.position.copy(N(x, z, y)); SETS[k].add(o); return m; };
const nsky = makeNightSky(318), blue = makeSky(316, [[0, '#2f86e0'], [.45, '#8fd0ff'], [.55, '#e8f6ff'], [1, '#6a9ad0']], 26), dusk = makeSky(316, [[0, '#2a3a8a'], [.36, '#8a6ac0'], [.5, '#ffb07a'], [.56, '#ffe0a0'], [1, '#6a4a6a']], 14);
const SKY = { arena: dusk, cores: nsky, spa: blue, night: nsky, news: nsky }; new Set(Object.values(SKY)).forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
put('arena', makeArena(), 0, 0); const door = put('arena', makeExitDoor(), 38, 6), disco = put('arena', makeDisco(), 6, 2), DRY = -1.15; door.rotation.y = DRY;
put('cores', makePedestals(), 0, 0); const neb = put('cores', makeNebula(300), 0, 0), spa = put('spa', makeSpa(), 0, 0); const hub = put('night', makeHub(), 0, -6), show = makeShow(); put('night', show.screen(40), 0, -19, 19.5); put('news', makeStudio(), 0, 0); { const s = put('news', show.screen(27), 17, -17, 19.5); s.children.slice(2).forEach(m => m.visible = false); }
// the other server worlds, each with its own screen
const MINI = [['#4f9a3a', '#cfe0ff', '#1d6fd6'], ['#f4f0e0', '#f2b81a', '#6b3fa0'], ['#8a8f98', '#55595c', '#e4a31b'], ['#6a1c18', '#3a0d0d', '#ff7a1a'], ['#2a9aff', '#ff4f6a', '#ffd83a'], ['#ff9ac0', '#fff4e0', '#a85aff']].map((a, i) => { const g = new THREE.Group(), m = makeMiniServer(...a), s = show.screen(19); m.scale.setScalar(1.15); m.position.y = -4; s.position.set(0, 14, -1); s.rotation.x = .06; g.add(m, s); scene.add(g); return g; });
const WPOS = [[-58, 13, -24], [58, 15, -26], [-46, 44, -46], [48, 46, -48], [0, 52, -56], [-88, 40, -60]];
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const crownC = makeChampCrown(), belt = makeBelt(), sw1 = makeSplitter(), sw2 = makeCoreSplitter(), sw2F = add(makeCoreSplitter());
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownC.position.y = 2; f.head.add(crownC); belt.position.y = 2.75; belt.scale.setScalar(.78); f.body.add(belt); sw1.scale.setScalar(.8); sw2.scale.setScalar(.86); f.arms[1].hand.add(sw1, sw2); reg('ricky', f); }
reg('mayor', makeMayor()); { const f = makeBot(); const t = makeTopHat(); t.position.y = 2; f.head.add(t); f.body.add(makeSash()); reg('bot0', f); }
reg('steve', makeFig(CAST.steve)); reg('toast', makeDragon(), 'plush'); reg('moo', makeMoo(.24), 'moo'); reg('snaky', makeSnake(), 'snake'); reg('chill', makePlush(CHILL), 'plush');
reg('opm', makeOPM()); reg('gon', makeGon()); reg('goku', makeGoku()); reg('spider', makeFig(CAST.spider));
reg('own1', makeFig(CAST.owner)); reg('own2', makeFig({ ...CAST.owner, shirt: '#2f9e44', pants: '#1f4a2a', cape: '#f2cd37', skin: '#c99a6e' })); reg('own3', makeFig({ ...CAST.owner, shirt: '#d8691a', pants: '#5a2a14', cape: '#1d6fd6', skin: '#8a5a3a' }));
{ const f = makeFig(NCDO), c = makeCdoCrown(); c.position.y = 2; f.head.add(c); reg('ncdo', f); }
reg('iron', makeIron()); reg('stark', makeFig(STARK)); reg('hulk', makeHulk(), 'hulk'); const suit = addSuitParts(ACT.hulk.f);
[VILLAGER, DRAGON, WATER, FUSION, NORMAL[0], NORMAL[1], NORMAL[2], NORMAL[3], PLAYERS[1], PLAYERS[2]].forEach((s, i) => { const f = makeFig(s); if (i === 0) addNose(f); if (i === 1) addHorns(f); reg('f' + i, f, 'fig', { i }); });
// effects
const core = add(makeCore('#b04aff', '#ff6af0', 1)), coreB = add(makeCore('#2a8aff', '#7ac8ff')), coreR = add(makeCore('#ff3a2a', '#ff9a6a')), key = add(makeKey());
const comet = add(makeComet('#c86aff', 1.2)), comets = [0, 1, 2].map(() => add(makeComet('#c86aff', 1.05))), bigC = add(makeComet('#d85aff', 2.7, 40)), lastC = add(makeComet('#c86aff', 1.3));
const slash = add(makeSlash()), slash2 = add(makeSlash('#d86aff')), streak = makeStreak('#ffd23a'); scene.add(streak);
const auraR = makeAuraFx('#d06aff', 4.6), auraR2 = makeAuraFx('#ffd23a', 3.4), auraH = makeAuraFx('#ff5a3a', 12); scene.add(auraR, auraR2, auraH); [auraR, auraR2].forEach(a => { a.children[0].material.opacity = .06; }); auraH.children[0].material.opacity = .035;
const beams = Object.fromEntries(Object.entries({ iL: '#ff3a2a', iR: '#4a9aff', c1: '#4a9aff', c2: '#ff4a3a' }).map(([k, c]) => { const b = makeBigBeam(c, 1.1); scene.add(b); return [k, b]; }));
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
const PP = [...Array(40)].map((_, i) => i && i < 32 ? +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2) : 0);
const scared = (p, t, k) => { p.armL = p.armR = [-2.5, -.35]; p.x += Math.sin(t * 38 + k) * .07; p.look = Math.sin(t * 7 + k) * .35; return p; };
const dance = (p, t, k) => { const s = Math.sin(t * 7.5 + k); p.armL = [-1.6 - s * 1.1, .4]; p.armR = [-1.6 + s * 1.1, .4]; p.roll = s * .1; p.y = (p.y || 0) + Math.abs(s) * .8; p.ry += Math.sin(t * 2 + k) * .4; return p; };
const aim = (p, a = -1.5) => { p.armL = [a, -.12]; p.armR = [a, -.12]; return p; };
const run = (p, t, k) => walkA(p, t * 1.7, k, .95), wave = (p, t, k) => { p.armR = [-2.6 + Math.sin(t * 8 + k) * .3, .35]; return p; };
const HX = 18, HZ = -5, HF = [11, -.6, 9.6], CORE0 = [-27, 16], CZ = [44, -13], Z3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
// a somersault: turn by th around the middle of the body
const flipA = (p, th) => { p.lean = th; p.y = (p.y || 0) + 4 - 4 * Math.cos(th); p.x -= Math.sin(p.ry) * 4 * Math.sin(th); p.z -= Math.cos(p.ry) * 4 * Math.sin(th); return p; };
// supersonic zigzag around the armor: [x, z] stops, one hop every .8 seconds
const ZP = [[-4, 13], [12, 17], [-18, 8], [30, 12], [-10, 17], [6, 12], [-22, 12], [22, 17], [-6, 10], [33, 8], [0, 18], [-16, 13]];
const zig = t => { const u = Math.max(0, (t - T.zoom - .35) / .8), i = Math.floor(u), f = eo(clamp((u - i) / .38, 0, 1)), a = ZP[i % 12], b = ZP[(i + 1) % 12]; return { x: lerp(a[0], b[0], f), z: lerp(a[1], b[1], f), f, i, d: Math.atan2(b[0] - a[0], b[1] - a[1]) }; };
// a jump at the armor's chest and back: hit at tH
const leap = (p, t, tH, A, B, C = HF, pre = .45, post = .7) => { if (t < tH - pre) { [p.x, p.z] = A; return -1; } if (t < tH + .12) { const u = clamp((t - tH + pre) / pre, 0, 1); p.x = lerp(A[0], C[0], u); p.z = lerp(A[1], C[1], u); p.y = lerp(0, C[2], u) + Math.sin(u * PI) * 5; return u; } const u = clamp((t - tH - .12) / post, 0, 1); p.x = lerp(C[0], B[0], u); p.z = lerp(C[1], B[1], u); p.y = lerp(C[2], 0, u) + Math.sin(u * PI) * 4; return u < 1 ? 1 + u : 2; };
const DP = [[-16, 12], [-11, 20], [-20, 6], [-11, 19], [-18, 9]], DT = i => T.straight + i * .95, dodge = t => { const u = Math.max(0, (t - T.straight + .25) / .95), i = Math.min(3, Math.floor(u)), f = ss(clamp((u - i) / .35, 0, 1)); return { x: lerp(DP[i][0], DP[i + 1][0], f), z: lerp(DP[i][1], DP[i + 1][1], f), f }; };
const HOP = [[24, -5], [8, -2], [32, 3], CZ], hopT = i => T.b[i] + .28, hulkHop = t => { let i = 0; for (let k = 0; k < 3; k++) if (t > hopT(k)) i = k + 1; if (!i) return { x: 24, z: -5, y: 0, u: 1 }; const u = clamp((t - hopT(i - 1)) / .5, 0, 1), a = HOP[i - 1], b = HOP[i]; return { x: lerp(a[0], b[0], u), z: lerp(a[1], b[1], u), y: Math.sin(u * PI) * 9, u }; };
const RB3 = [[-24, 12], [-15, 13], [-6, 12], [2, 11]], HSC = t => lerp(1.55, 1.75, up(t, T.c1 + .5, T.c2 + .7));
const inDance = t => inn(t, T.dance - .1, T.stop), DOORP = [38, 6];
const FALL = t => { const u = clamp(seg(t, T.destroy + .25, T.destroy + 1.35), 0, 1); return { u, x: lerp(CZ[0], 12, u), z: lerp(CZ[1], 10, u), y: lerp(14, 0, u) + Math.sin(u * PI) * 12 }; };
function hulkPose(p, t) {
  p.x = HX; p.z = HZ; p.ry = -1.0; p.scale = HSC(t); p.armL = p.armR = -.12 + Math.sin(t * 1.7) * .05; p.bob = Math.sin(t * 2.1) * .12; p.breakU = 0; p.eyeOn = Math.floor(t * 6) % 23 !== 0; const jolt = (x, d = .7, k = .22) => { p.lean = (p.lean || 0) - k * pulse(t, x, d); p.roll = (p.roll || 0) + Math.sin(t * 40) * .03 * (inn(t, x, x + d) ? 1 : 0); };
  if (t < PP[2]) { p.armL = p.armR = -1.2 - .9 * up(t, 1, 1.5) * (1 - up(t, 5.6, 6.2)) + Math.sin(t * 5) * .1; return p; }
  if (t < PP[4]) { if (t > T.zoom + .3) { const a = zig(t - .16); p.ry = clamp(faceTo(HX, HZ, a.x, a.z), -1.2, 1.25); p.armR = -.5 - .3 * Math.sin(t * 7); p.armL = -.5 + .3 * Math.sin(t * 7); p.walk = t * 7; } return p; }
  if (t < PP[5]) { const w = up(t, T.leap - .3, T.pow - .3), s = clamp((t - T.pow + .2) / .2, 0, 1), b = up(t, T.pow + .6, T.pow + 1.2); p.armR = lerp(lerp(-.12 + .95 * w, -1.65, s), -.12, b); p.lean = .16 * s * (1 - b) - .1 * w * (1 - s); p.armL = -.4 * w; if (t > T.pow + 1.3) p.armL = p.armR = -2.3 + Math.sin(t * 8) * .3; return p; }
  if (t < PP[6]) { if (t > T.rip - .3) { p.roll = Math.sin(t * 30) * .04; p.armL = p.armR = -.9; } jolt(T.rip - .1, 1, .2); return p; }
  if (t < PP[8]) { jolt(T.split, .9, .28); return p; }
  if (t < PP[9]) { const a = up(t, PP[8] + .4, PP[8] + 1), b = up(t, T.shrug - .3, T.shrug); p.armL = -.12 - .75 * a * (1 - b) - .5 * b; p.armR = p.armL; p.spread = b * .9; p.nodH = .5 * a * (1 - b); p.lean = .08 * a; return p; }
  if (t < PP[12]) { jolt(T.crack, 1.1, .3); if (inn(t, T.forged - .6, T.crack - .1)) p.armL = p.armR = -1.7; return p; }
  if (t < PP[14]) { const d = pulse(t, T.miss - .55, 1.2); p.lean = .35 * d; p.bob -= 2.4 * d; if (inn(t, T.miss + .7, T.hitb - .1)) { p.armL = p.armR = -2.2 + Math.sin(t * 10) * .35; p.y = Math.abs(Math.sin(t * 8)) * .8; } p.lean += .42 * pulse(t, T.hitb, 1); p.x -= 3 * pulse(t, T.hitb, 1.1); jolt(T.smash, .9, .3); return p; }
  if (t < PP[16]) { const a = up(t, PP[14] + .3, T.c1 - .3); p.armL = p.armR = -.12 - .6 * a; p.spread = .8 * a; jolt(T.c1, .5, .15); jolt(T.c2, .5, .15); const b = up(t, T.c2 + .4, T.c2 + .9); p.armL = p.armR = lerp(p.armL, -2.5, b); p.roll = Math.sin(t * 34) * .02 * b; return p; }
  if (t < PP[17]) { if (t > T.straight - .4) { const i = Math.floor((t - T.straight + .3) / .95), d = dodge(t - .3); p.ry = faceTo(HX, HZ, d.x, d.z); p.armL = i % 2 ? -1.5 : -.5; p.armR = i % 2 ? -.5 : -1.5; } return p; }
  if (t < PP[19]) { if (inn(t, T.fly + .6, T.dance)) { p.roll = Math.sin(t * 33) * .05; p.armL = -.8 + Math.sin(t * 19) * .5; p.armR = -.8 + Math.cos(t * 23) * .5; } if (t > T.dance - .1) { const e = Math.min(t, T.stop), s = Math.sin(e * 7.5), c = Math.sin(e * 3.75); p.ry = -.35 + c * .55; p.roll = s * .13; p.armL = -1.5 - s * 1.2; p.armR = -1.5 + s * 1.2; p.spread = .35; p.walk = e * 7.5; p.y = Math.abs(s) * 2; p.x = HX - 6 + c * 5; p.z = HZ + 4; p.nodH = Math.sin(e * 15) * .15; if (t > T.stop) { p.y *= 1 - up(t, T.stop, T.stop + .2); p.roll += Math.sin(t * 9) * .05 * up(t, T.stop + .3, T.stop + .6); const f = up(t, T.stop + .9, T.stop + 1.3); p.armL = lerp(p.armL, -.1, f); p.armR = lerp(p.armR, -.1, f); p.lean = .22 * f; } } return p; }
  p.x = 24; if (t < PP[20]) { p.armL = p.armR = -1.9 + Math.sin(t * 6) * .12; p.spread = .4; p.roll = Math.sin(t * 34) * .012; return p; }
  const h = t < T.boom + 5 ? hulkHop(t) : { x: CZ[0], z: CZ[1], y: 0, u: 1 }; p.x = h.x; p.z = h.z; p.y = h.y; p.ry = -1.0; if (h.u < 1) { p.armL = p.armR = -2.3; p.spread = .5; } if (t > T.corner) { p.armL = p.armR = -1.5; p.roll = Math.sin(t * 30) * .02; } if (inn(t, T.homing - .9, T.boom)) { const f = Math.floor((t - T.homing + .9) * 3); p.armL = f % 2 ? -1.5 : -.7; p.armR = f % 2 ? -.7 : -1.5; } jolt(T.boom, 1.3, .32); if (t > PP[22]) { p.armL = p.armR = -.3; p.lean = .15; p.roll = Math.sin(t * 28) * .05; p.eyeOn = Math.floor(t * 9) % 3 > 0; } if (t > T.destroy) p.breakU = clamp((t - T.destroy) / 1.5, 0, 1); return p.breakU >= 1 ? OFF : p;
}
function rickyArena(p, t, k) {
  const H0 = faceTo(-20, 12, HX, HZ), S = (x, z) => { p.x = x; p.z = z; p.ry = faceTo(x, z, HX, HZ); return p; }, champ = () => { p.armR = [-2.85, .2]; p.armL = [-.5, .95]; return p; }, back = (u, d = 1) => { p.armL = p.armR = [-2.6, .5]; flipA(p, -d * u * PI * 2); };
  if (t < PP[2]) { S(-22, 12); p.ry = .75; if (inn(t, 1, 5.4)) return champ(); p.armL = p.armR = [-.4, .9]; return p; }
  if (t < T.zoom) { p.x = -46; p.z = 13; p.ry = PI / 2; p.lean = .32; p.legs = [.6, -.6]; p.armL = [-.9, .1]; p.armR = [.8, .1]; p.y = Math.abs(Math.sin(t * 7)) * .2; return p; }
  if (t < PP[4]) { const u = clamp((t - T.zoom) / .3, 0, 1), z = zig(t); p.x = lerp(-46, z.x, u); p.z = lerp(13, z.z, u); if (u < 1 || z.f < 1) { p.ry = u < 1 ? PI / 2 : z.d; p.lean = .45; run(p, t, k); } else { p.ry = faceTo(p.x, p.z, HX, HZ); p.armL = p.armR = [-.9, .4]; } return p; }
  if (t < PP[5]) { if (t < T.pow) { const u = leap(p, t, T.pow, [-20, 12], [0, 0], HF, .5); p.ry = H0; if (u < 0) { p.x = lerp(-34, -20, clamp(seg(t, PP[4], T.pow - .5), 0, 1)); run(p, t, k); p.lean = .3; } else { p.armR = [-1.9, 0]; p.armL = [.4, .3]; } return p; } const u = clamp((t - T.pow) / .95, 0, 1); p.ry = H0; p.x = lerp(HF[0], -32, u); p.z = lerp(HF[1], 13, u); p.y = lerp(HF[2], 0, u) + Math.sin(u * PI) * 7; if (u < 1) back(u, 2); else { p.sit = 1; p.y = -.1; p.ry = .9; p.look = Math.sin(t * 5) * .5; p.roll = Math.sin(t * 4) * .1; p.armL = p.armR = [.3, .5]; } return p; }
  if (t < PP[6]) { if (t < T.flip) { const s = up(t, T.up - .5, T.up - .1), r = clamp(seg(t, T.flip - .85, T.flip), 0, 1); p.x = lerp(-32, -13, r); p.z = lerp(13, 11, r); p.ry = lerp(.9, H0, s); p.sit = 1 - s; if (r > 0) { run(p, t, k); p.lean = .3; } else if (s < 1) p.armL = p.armR = [.3, .5]; else p.armL = p.armR = [-.7, .7]; return p; }
    const u = clamp(seg(t, T.flip, T.rip - .55), 0, 1); if (t < T.rip + .3) { [p.x, p.z, p.y] = Z3([-13, 11, 0], HF, u); p.y += Math.sin(u * PI) * 9; p.ry = H0; if (u < 1) back(u, 2); else { aim(p, -1.55); p.x += Math.sin(t * 32) * .12; p.legs = [-.9, -.5]; } return p; }
    const v = clamp(seg(t, T.rip + .3, T.rip + 1), 0, 1); [p.x, p.z, p.y] = Z3(HF, [-9, 13, 0], v); p.y += Math.sin(v * PI) * 6; p.ry = lerp(H0, -1.3, up(t, T.rip + .5, T.rip + .9)); p.armR = [-2.7, .2]; if (t > T.toss - .1) p.armR = [-2.7 + 2 * up(t, T.toss - .1, T.toss + .12), .2]; if (t > T.toss + .9) { p.armL = p.armR = [-.4, .9]; p.ry = .5; } return p; }
  if (t < PP[7]) { const u = leap(p, t, T.split, [-9, 13], [-10, 13]); p.ry = H0; p.armR = u < 0 ? [-1.3 - 1.6 * up(t, T.swing, T.swing + .5), .15] : u <= 1 && t < T.split ? [-3.0, .1] : t < T.split + .35 ? [-.4, .1] : [-2.8, .2]; p.legs = u > 0 && u < 2 ? [.5, -.5] : [0, 0]; if (u >= 2) { p.ry = .4; p.armL = [-.5, .9]; } return p; }
  if (t < PP[9]) { p.x = -19; p.z = 14; p.ry = faceTo(-19, 14, ...CORE0); if (t > PP[8]) { p.ry = H0; p.armL = [-1.9, -.5]; p.nod = .1; return p; } p.nod = .3; p.lean = .1; if (t > T.zap) { p.lean = -.1; p.armL = p.armR = [-1.4, .7]; } return p; }
  if (t < PP[10]) { const u = up(t, PP[9] + .1, T.grab - .1); p.x = lerp(-19, -24, u); p.z = lerp(14, 14.5, u); p.ry = lerp(-1.4, .15, up(t, T.grab, T.grab + .5)); if (t < T.grab - .1) return walkA(p, t, k, .4); p.lean = .3 * pulse(t, T.grab - .3, .7); p.armL = p.armR = [-2.75, .25]; p.nod = -.3; p.y = 3 * up(t, T.absorb, T.full) + Math.sin(t * 2.4) * .25 * up(t, T.absorb, T.full); return p; }
  if (t < PP[12]) { const H1 = faceTo(-14, 12, HX, HZ); if (t < T.forged) { p.x = -14; p.z = 12; p.ry = .35; p.armL = p.armR = [-2.4 - Math.sin(t * 3) * .1, .6]; p.nod = -.3; return p; } const u = leap(p, t, T.crack, [-14, 12], [-12, 12], [11, -.6, 12]); p.ry = H1; p.armR = u < 0 ? [-2.9, .15] : t < T.crack ? [-3.1, .1] : t < T.crack + .35 ? [-.3, .1] : [-2.7, .2]; if (u >= 2) { p.ry = .35; p.armL = [-.5, .95]; p.armR = t < T.fold + .7 ? [-2.5, .3] : [-1.5, .1]; if (t > T.fold) p.nod = -.15; } return p; }
  if (t < PP[14]) { S(-20, 12); p.armR = [-1.55, 0]; if (inn(t, T.beam - .3, T.beam + .3)) p.lean = .2 * pulse(t, T.beam - .3, .6); if (inn(t, T.miss + .3, T.hitb)) { p.armL = [-.8, .9]; p.look = .3; } if (inn(t, T.hitb + .2, PP[13])) { p.armL = [-2.8, .4]; p.y = Math.abs(Math.sin(t * 7)) * .6; } if (t > PP[13]) { const w = up(t, PP[13] + .5, T.throw - .1), s = clamp((t - T.throw + .1) / .22, 0, 1); p.armR = [lerp(-1.55 + 2.2 * w, -1.9, s), .1]; p.lean = -.15 * w * (1 - s) + .2 * s * (1 - up(t, T.throw + .3, T.throw + .7)); if (t > T.catch - .4) p.armR = [-2.7, .2]; if (t > T.catch) { p.armL = [-.5, .95]; p.ry = .5; } } return p; }
  if (t < PP[16]) { S(-22, 12); p.armR = [-1.5, .1]; if (t > T.c2) p.armL = [-1.3, .4]; return p; }
  if (t < PP[17]) { if (t < T.straight - .25) { S(-16, 12); p.armR = [-1.5, 0]; p.armL = [-.5, .9]; return p; } const d = dodge(t); S(d.x, d.z); if (d.f > 0 && d.f < 1) { p.lean = -.12; p.y = Math.sin(d.f * PI) * 1.6; p.armL = p.armR = [-1, .8]; } else { p.armL = p.armR = [-1.0, -.45]; } if (t > T.easy) { p.ry = .4; p.armL = [-.5, .95]; wave(p, t, k); } return p; }
  if (t < PP[19]) { S(-20, 13); if (t < T.dance) { p.armR = [-1.6 - .9 * pulse(t, T.fly - .5, .7), 0]; p.armL = [-.5, .9]; if (inn(t, T.fly + .2, T.dance)) p.armL = p.armR = [-1.6, .4]; return p; } if (t < PP[18]) { p.ry = .5; return dance(p, t, k); } if (t < T.stop - .1) { p.armR = [-1.6 - .8 * pulse(t, T.out - .4, .8), .1]; if (inn(t, T.still, T.stop - .8)) { p.armL = [-1.9, -.5]; p.ry = .7; p.y = Math.abs(Math.sin(t * 9)) * .25; } return p; } p.armL = [-1.55, .1]; p.armR = [-1.5, .4]; p.lean = .08; return p; }
  if (t < PP[20]) { S(-24, 12); p.armL = p.armR = [-1.2, .8]; p.y = 1.6 * up(t, T.aura - .3, T.aura + .3) + Math.sin(t * 2.4) * .25; p.legs = [.3, -.3]; if (t > T.aura) p.armL = p.armR = [-2.3, .7]; return p; }
  if (t < PP[22]) { let i = 0; for (let j = 0; j < 3; j++) if (t > T.b[j] + .4) i = j + 1; const u = i ? eo(clamp((t - T.b[i - 1] - .4) / .35, 0, 1)) : 0, a = RB3[Math.max(0, i - 1)], b = RB3[i]; p.x = lerp(a[0], b[0], i ? u : 0); p.z = lerp(a[1], b[1], i ? u : 0); const h = t < T.corner ? hulkHop(t) : { x: CZ[0], z: CZ[1] }; p.ry = faceTo(p.x, p.z, h.x, h.z); const th = T.b.reduce((s, x) => s + pulse(t, x - .22, .6), 0); p.armR = [-1.2 - .9 * th, .05]; p.armL = [-.6, .6]; p.lean = .15 * th; if (u > 0 && u < 1) p.lean = .4;
    if (t > PP[21]) { const w = up(t, PP[21], T.homing - .2), s = clamp((t - T.homing) / .2, 0, 1); p.y = 2.5 * w * (1 - up(t, T.boom + .5, T.boom + 1)); p.armL = p.armR = [lerp(-1.2 - 1.7 * w, -1.55, s), lerp(.2, -.12, s)]; if (t > T.boom + .8) champ(); } return p; }
  if (t < PP[23]) { p.x = lerp(2, -6, up(t, T.destroy, T.destroy + .5)); p.z = 11; p.ry = faceTo(p.x, p.z, ...CZ); p.armL = p.armR = [-.4, .9]; if (inn(t, T.destroy, T.destroy + .5)) p.y = pulse(t, T.destroy, .5) * 3; if (t > T.destroy + 1.6) { p.ry = .5; champ(); } return p; }
  if (t < PP[24]) { p.x = -12; p.z = 11; p.ry = faceTo(-12, 11, 12, 10); p.armL = [-.5, .9]; p.armR = [-1.3, 0]; if (t > T.final - .3) { const s = pulse(t, T.final - .3, .7); p.armR = [-1.6 - .5 * s, 0]; p.lean = .15 * s; } if (t > T.strip + .6) { p.armL = p.armR = [-.4, .95]; } return p; }
  if (t < PP[25]) { p.x = -8; p.z = 13; p.ry = .1; if (t < T.key) { p.armL = p.armR = [-1.4, .5]; p.nod = -.3; } else { p.armR = [-2.9, .2]; p.armL = [-.5, .95]; } if (t > T.champ) { p.armL = [-2.7, .5]; p.y = Math.abs(Math.sin(t * 6.5)) * .8; } return p; }
  const r = clamp(seg(t, PP[25] + .5, T.kick - .1), 0, 1); p.x = lerp(-14, 7, r); p.z = lerp(12, 9.6, r); p.ry = PI / 2 - .05; if (r > 0 && r < 1) { p.lean = .3; return run(p, t, k); } if (r >= 1 && t < T.kick + .5) { p.legs = [.2, -1.6]; p.lean = -.25; p.armL = p.armR = [.6, .7]; return p; } if (t > T.gone) { p.ry = .3; p.armL = p.armR = [-1.1 + Math.sin(t * 14) * .5, -.3]; if (t > T.gone + .9) champ(); } return p;
}
// who sits where in the stands: [row, x]
const STAND = { steve: [0, -48], gon: [0, -41], goku: [0, -34.5], opm: [0, -28], moo: [0, -20.5], snaky: [0, -12], toast: [0, -4], chill: [0, 3.5], spider: [0, 11], own1: [1, -51], own2: [1, -42], own3: [1, -33], mayor: [1, -24], ncdo: [1, -14], bot0: [1, -5], f0: [1, 5], f1: [1, 14], f2: [2, -56], f3: [2, -46], f4: [2, -37], f5: [2, -28.5], f6: [2, -19], f7: [2, -9.5], f8: [2, 0], f9: [2, 9] };
const GLADW = [[1, 6], [T.zoom + .4, PP[4]], [T.rip, PP[6]], [T.split, PP[7]], [T.full - .5, PP[10]], [T.crack, PP[12]], [T.hitb, PP[13]], [T.smash, PP[14]], [T.easy, PP[17]], [T.stop + .4, PP[19]], [T.boom, PP[23]], [T.strip + .8, PP[26]]], SCW = [[T.pow, T.up], [T.zap, PP[8]], [T.c1, PP[15]], [T.straight, T.easy]];
const WARM = { ricky: [0, 3, 0], steve: [-7, 3], moo: [7, 3.5], snaky: [13, 2], gon: [-13.5, 2.5], goku: [-9.5, -4], opm: [-2.5, -5], spider: [4, -4], toast: [10.5, -4.5], chill: [16.5, -3.5] }, HOT = { own1: [-10, 2], own2: [-2, 3.5], mayor: [6, 2.5], f0: [13, 1], f1: [-6, -5], f2: [3, -5] }, COLD = { bot0: [-11, 2], ncdo: [-3, 3.5], f3: [5, 2.5], own3: [13, 1], f4: [-7, -5], f5: [2, -5], f6: [10, -6] };
const SPAO = { ricky: [0, 33], steve: [-9, 31], moo: [9, 32], snaky: [18, 33], gon: [-18, 32], goku: [-27, 30], opm: [27, 31], spider: [36, 32], toast: [-36, 32], chill: [45, 31], own1: [-14, 25], own2: [-4, 25], own3: [6, 25], mayor: [15, 25], ncdo: [24, 25], bot0: [-23, 25], f0: [-32, 24], f1: [33, 25], f2: [-45, 30], f3: [42, 25], f4: [-41, 24], f5: [54, 31], f6: [-54, 31] };
const NIGHT = { ricky: [0, 14], steve: [-7, 13], moo: [7.5, 13], snaky: [15, 14], gon: [-14, 14], goku: [-21, 12], opm: [22, 12], spider: [29, 13], toast: [-28, 13], chill: [36, 13], own1: [-11, 6], own2: [-3.5, 5.5], own3: [4, 5.5], mayor: [11, 6], ncdo: [18.5, 6], bot0: [-18.5, 6], f0: [-26, 5], f1: [26, 5], f2: [-34, 6], f3: [34, 6], f4: [-41, 11], f5: [42, 7] };
const SHY = { fig: -2.3, plush: 1.1, moo: .7, snake: 2.1 };

function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, pl = placeAt(t), fig = ty === 'fig', ric = n === 'ricky';
  const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25;
  if (ty === 'hulk') return pl === 'arena' ? hulkPose({ ...p, armL: 0, armR: 0 }, t) : OFF;
  if (n === 'iron' || n === 'stark') {
    if (pl !== 'arena' || t < T.destroy + .25 || (n === 'iron') !== (t < T.strip)) return OFF; const f = FALL(t); p.x = f.x; p.z = f.z; p.y = f.y; p.ry = -1.3; if (f.u < 1) { p.armL = p.armR = [-2.4, .8]; return flipA(p, f.u * PI * 4); }
    if (t < PP[23]) { p.sit = 1; p.y = -.1; p.ry = -.5; p.look = Math.sin(t * 6) * .5; p.armL = p.armR = [.3, .5]; return p; } if (t < T.final) { p.ry = -.6; const g0 = up(t, T.gadget - .3, T.gadget); p.armL = [-1.5 * g0, -.4 * g0]; p.armR = [-1.2 * g0 + (Math.floor(t * 7) % 2 ? .25 : 0) * g0, -.7 * g0]; p.nod = .35 * g0; return p; } if (t < T.strip) { p.ry = -1.4; return scared(p, t, k); }
    if (t < T.strip + .5) { p.y = pulse(t, T.strip, .5) * 2; p.armL = p.armR = [-1.6, .9]; return p; } p.ry = -.35; if (t < T.guy) { p.armL = p.armR = [-1.3, -.2]; p.nod = .35; return p; } if (t < PP[25]) { p.armL = p.armR = [-.7, .8]; p.nod = Math.sin(t * 4) * .1; return p; }
    if (t < T.kick) { p.ry = .9; p.armR = [-1.9, -.5]; p.look = -.4; return p; } const u = clamp(seg(t, T.kick, T.gone), 0, 1); p.x = lerp(12, 38, u); p.z = lerp(10, 6, u); p.y = lerp(0, 3.4, u) + Math.sin(u * PI) * 6; p.ry = 1.4; p.armL = p.armR = [-2.4, .7]; p.legs = [.5, -.4]; flipA(p, u * PI * 4); p.scale = 1 - .35 * u; return u >= 1 ? OFF : p;
  }
  if (pl === 'arena') { if (ric) return rickyArena(p, t, k);
    if (n === 'steve' && inn(t, PP[7], PP[8])) { const u = up(t, T.unst, T.zap - .1), b = clamp(seg(t, T.zap, T.zap + .55), 0, 1); p.x = lerp(-42, -31.5, u); p.z = 17; p.ry = PI / 2; if (b > 0) { p.x -= b * 9; p.y = Math.sin(b * PI) * 6; p.armL = p.armR = [-2.6, .7]; p.roll = b < 1 ? Math.sin(t * 45) * .12 : 0; if (b >= 1) { p.sit = 1; p.y = -.1; p.ry = .7; p.armL = p.armR = [.3, .5]; } return p; } if (u > 0 && u < 1) walkA(p, t, k, .4); p.armR = [-1.45 * u, 0]; return p; }
    const S = STAND[n]; if (!S) return OFF; const [z, y] = ROW(S[0]); p.x = S[1]; p.z = z; p.y = y + .3; p.ry = -.02 * (S[1] + 10) * .5; if (inDance(t)) return fig ? dance(p, t, k) : glad(p, n, t, k); if (SCW.some(w => inn(t, ...w))) return fig ? scared(p, t, k) : p; if (GLADW.some(w => inn(t, ...w))) { if (k % 3 && fig) return cheerA(p, t, k); return glad(p, n, t, k); } return p; }
  if (pl === 'cores') { if (!ric) return OFF; p.x = -8; p.z = 9; p.ry = PI - .7 + .25 * Math.sin(t); p.nod = -.45; if (t > T.mid) { p.ry = .15; p.nod = 0; p.armL = p.armR = [-2.7, .55]; p.y = Math.abs(Math.sin(t * 5)) * .5; } return p; }
  if (pl === 'spa') {
    if (t < PP[27]) { const S = SPAO[n]; if (!S) return OFF; const r = clamp(seg(t, PP[26], T.party + .1), 0, 1); p.x = S[0]; p.z = S[1] + 16 * (1 - r); p.ry = PI - S[0] * .008; if (r < 1) { run(p, t, k); p.rise = .3; p.y = Math.abs(Math.sin(t * 9 + k)) * .4; return p; } p.ry = -S[0] * .008; return glad(p, n, t, k); }
    const g0 = WARM[n] ? 1 : HOT[n] ? 0 : COLD[n] ? 2 : -1; if (g0 < 0) return OFF; const S = [HOT, WARM, COLD][g0][n]; p.x = SPA[g0][0] + S[0]; p.z = S[1] - 1; p.y = SHY[ty] + Math.sin(t * 1.8 + k) * .22; p.ry = -S[0] * .02; if (g0 === 2) { p.x += Math.sin(t * 40 + k) * .09; p.armL = p.armR = [-1.3, -.7]; if (t < T.rooms[0]) p.armL = p.armR = [-2.6, .3]; return p; } if (g0 === 0) { p.armL = p.armR = [-1.9 + Math.sin(t * 6 + k) * .5, .8]; return p; } p.armL = p.armR = k % 2 ? [-1.5, 1.25] : [-2.6 + Math.sin(t * 5 + k) * .3, .6]; if (t > T.aah - .3) { p.armL = p.armR = [-2.7, .5]; p.nod = -.08; p.tilt = Math.sin(t * 2 + k) * .12; } return p;
  }
  if (pl === 'news') { if (ric) { p.x = -1; p.z = 3.6; p.y = 1.7; p.armL = [-1.15, -.2]; p.armR = [-1.3 - .8 * Math.abs(Math.sin(t * 3)), .15]; p.nod = Math.sin(t * 5) * .06; p.look = Math.sin(t * 1.3) * .15; return p; } if (n === 'moo') { p.x = 8; p.z = 4.4; p.y = 3.6; p.ry = -.25; return p; } return OFF; }
  if (pl === 'night') { const S = NIGHT[n]; if (!S) return OFF; [p.x, p.z] = S; if (t < PP[31]) { p.ry = PI + S[0] * .012; p.nod = -.25; if (t > T.defeat || inn(t, T.world, PP[30])) { if ((k + (t > T.defeat ? 0 : 1)) % 2 || t > T.defeat) glad(p, n, t, k); } return p; } p.ry = -S[0] * .012; if (ric && t > T.see - .3) { p.armL = [-.4, .9]; return wave(p, t, k); } return fig && k % 2 ? dance(p, t, k) : t > T.see && fig ? wave(p, t, k) : glad(p, n, t, k); }
  return OFF;
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return (f.arms[i].hand).localToWorld(V(0, dy, 0)); };
const HB = (x, y, z) => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.body.localToWorld(V(x, y, z)); }, hHand = i => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.arms[i].localToWorld(V(0, -8.8, .4)); };
const OVER = 11.8, above = (dy = OVER, dx = 0, dz = 0) => ACT.ricky.f.root.position.clone().add(V(dx, dy, dz));

// ============ state ============
const LOOK = { arena: ['#ffe0b8', 2.6, 2.9, .56, .5], cores: ['#c8c0ff', 1.4, 2.1, .4, .6], spa: ['#fff4e4', 2.4, 3.0, .6, .45], night: ['#b8c8ff', 1.1, 1.9, .36, .6], news: ['#ffffff', 2.0, 2.6, .5, .5] };
// the middle core: where it is and how big
const smashP = () => HB(0, 11.5, 4.2);
function coreAt(t) {
  const c0 = N(...CORE0, 2.1), hold = () => handOf('ricky', 1, -1.7);
  if (t < T.rip) return null; if (t < T.toss) return [hold(), .95]; if (t < T.grab) { const u = clamp((t - T.toss) / .8, 0, 1), a = u < 1 ? arc(N(-10, 13, 9), c0, u, 8) : c0; if (u >= 1) a.y += Math.max(0, Math.sin((t - T.toss - .8) * 8)) * Math.max(0, .5 - (t - T.toss - .8)) * 2; return [a, t > PP[7] ? 1.35 : 1]; }
  if (t < PP[10]) { const u = ss(clamp((t - T.grab) / .5, 0, 1)); return [c0.clone().lerp(above(), u), 1.35 + .15 * Math.sin(t * 9)]; } if (t < T.forged) { const s = 1 - up(t, T.forge + .3, T.forged - .2); return s < .05 ? null : [above(13.5), 1.5 * s]; } if (t < T.fold + .35) return null;
  if (t < PP[12]) return [handOf('ricky', 1, -2 - 3 * (1 - up(t, T.fold + .3, T.fold + .9))), 1.2 * eo(clamp((t - T.fold - .3) / .4, 0, 1))]; if (t < T.throw) return [hold(), 1.1]; if (t < T.smash) { const u = clamp(seg(t, T.throw, T.smash), 0, 1); return [curve([N(-17, 9, 9), N(-6, 20, 13), N(6, 14, 15), smashP()]).getPoint(u), 1.5]; } if (t < T.catch) { const u = clamp(seg(t, T.smash, T.catch), 0, 1); return [curve([smashP(), N(2, -6, 19), N(-14, 2, 15), hold()]).getPoint(u), 1.5]; }
  if (t < PP[15]) return [hold(), 1.1]; if (t < PP[16]) { const u = up(t, T.mid - .1, T.best); return [N(0, 0, 11.8 + u * 3.4 + Math.sin(t * 2) * .3), 1.6 + u * 1.5]; } if (t < T.straight - .2) return [hold(), 1.2]; if (t < PP[17]) return [above(13.4 + Math.sin(t * 3) * .4, 2), 1.1]; if (t < T.fly) return [hold(), 1.2];
  if (t < T.ctrl - .8) { const u = ss(clamp(seg(t, T.fly, T.ctrl - .8), 0, 1)); return [curve([N(-16, 11, 8), N(-8, 18, 17), N(8, 12, 21), HB(0, 10.6, 3.2)]).getPoint(u), 1.3 - .1 * u]; } if (t < T.out) return [HB(0, 13.6, 4.6), 1.35 + .15 * Math.sin(t * 10)]; if (t < T.out + .9) { const u = ss(clamp((t - T.out) / .9, 0, 1)); return [curve([HB(0, 13.6, 4.6), N(-2, 12, 20), hold()]).getPoint(u), 1.3]; }
  if (t < PP[19]) return [hold(), 1.1]; if (t < PP[21]) return [t < PP[20] ? above(13.6) : hold(), 1.3]; if (t < T.homing) return [above(13.5), 1.3 + 1.6 * up(t, PP[21], T.homing - .1)]; if (t < PP[23]) return [above(13.4 + Math.sin(t * 3) * .3, 1), 1.2]; if (t < PP[24]) return [hold(), 1.3]; if (t < PP[26]) return [above(13 + Math.sin(t * 3) * .4, -4), 1.1];
  const pl = placeAt(t); if (pl === 'news') return [N(-9, 5, 8 + Math.sin(t * 2) * .4), 1]; if (pl === 'night' && t > PP[31]) return [above(14.5 + Math.sin(t * 2) * .4), 1.3]; return null;
}
const PATHA = () => curve([handOf('ricky', 1, -2), N(-2, 6, 15), N(12, 4, 25), N(34, -4, 27), N(50, -8, 23), N(50, -6, 15), HB(1.5, 11, -2.5)]), MISSU = .44;
const PATHB = i => { const a = HOP[i]; return curve([N(RB3[i][0] + 4, RB3[i][1] - 1, 7), N((RB3[i][0] + a[0]) / 2, 9, 13), N(a[0] - 2, a[1] + 4, 3)]); }, PATHG = () => curve([N(4, 10, 14), N(10, 18, 24), N(26, 14, 28), N(32, 2, 20), HB(0, 10.6, 3)]);
function state(t0) {
  const t = q(t0), st = shotAt(t0), pl = placeAt(t0), [kc, ki, sk, env, hl] = LOOK[pl], ar = pl === 'arena', R0 = ACT.ricky.f.root.position;
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = sk; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl);
  Object.entries(SETS).forEach(([k, g]) => g.visible = k === pl); Object.values(SKY).forEach(m => m.visible = false); SKY[pl].visible = true; DESK.forEach(o => o.visible = false);
  if (pl === 'spa') spa.set(t0); if (pl === 'night' || pl === 'news') { show.set(t0, T.movie - .5, PP[30], T.defeat, PP[31]); hub.flags.forEach((f, i) => f.userData.flag.rotation.y = Math.sin(t0 * 3 + i) * .25); }
  { const k = ar ? up(t0, T.dance - .15, T.dance + .25) * (1 - up(t0, T.stop, T.stop + .4)) : 0; disco.visible = k > .01; if (k > .01) disco.set(t0, k); door.visible = ar && t0 > PP[25] - .01; door.scale.setScalar(Math.max(.01, eo(clamp((t0 - PP[25] - .1) / .4, 0, 1)))); door.open(up(t0, PP[25] + .7, PP[25] + 1.1) * (1 - ss(clamp((t0 - T.gone - .15) / .18, 0, 1)))); }
  MINI.forEach((m, i) => { m.visible = pl === 'night'; if (!m.visible) return; const a = WPOS[i]; m.position.copy(N(a[0], a[2], a[1] + Math.sin(t0 * 1.1 + i * 2) * 1.2)); m.rotation.y = -a[0] * .009; });
  // the cast
  sw1.visible = ar && inn(t, T.swing - .1, PP[7]); sw1.glow(.6 + .4 * Math.sin(t0 * 12)); sw2.visible = ar && inn(t, T.forged, T.fold + .5); { const k = 1 - ss(clamp((t0 - T.fold) / .5, 0, 1)); sw2.scale.setScalar(.86 * Math.max(.02, k)); sw2.set(t0); }
  Object.entries(ACT).forEach(([n, a]) => { const r = actorPose(n, t), p = W3(r); a.f.pose({ ...p, t: t0, blink: p.blink || (blink(t, a.k) && a.type === 'fig') }); if (a.type === 'hulk' && p.vis !== false) { a.f.head.rotation.x = r.nodH || 0; a.f.arms[0].rotation.z = -(r.spread || 0); a.f.arms[1].rotation.z = r.spread || 0; } });
  // the armor's chest
  { const own = t0 < T.rip, two = t0 > T.c1 && t0 < T.boom; ACT.hulk.f.core.visible = own; suit.set(t0, { gone: !ar || t0 > T.destroy, hole: !own && !two, sockets: t0 > T.c1 - 1.6 && t0 < T.destroy, cracks: t0 > T.boom ? 6 : t0 > T.smash ? 6 : t0 > T.crack ? 5 : t0 > T.split ? 2 : 0, sparks: inn(t0, T.rip, T.c1) || t0 > T.boom || inn(t0, T.fly + .8, T.dance) }); }
  // the middle core and the other two
  { const c = coreAt(t0); core.visible = !!c; if (c) { core.position.copy(c[0]); core.scale.setScalar(c[1]); core.set(t0, inn(t0, PP[7], PP[15]) ? 1 : .55); } }
  [[coreB, T.c1, -1, '#2a8aff'], [coreR, T.c2, 1, '#ff3a2a']].forEach(([m, x, s], i) => { let v = false; if (pl === 'cores') { v = true; const u = up(t0, T.mid, T.best); m.position.copy(N(s * 16, 0, 8.6 + Math.sin(t0 * 2 + i) * .3)); m.scale.setScalar(1.6 - .35 * u); } if (ar && inn(t0, x - 1.6, T.boom)) { v = true; const u = eio(clamp(seg(t0, x - .7, x), 0, 1)), h = HB(s * 1.7, 10.6, 3.1); m.position.copy(HB(s * 9, 19 + Math.sin(t0 * 3) * .3, 5)).lerp(h, u); m.scale.setScalar(lerp(2, 1.45, u) * eo(clamp((t0 - x + 1.6) / .3, 0, 1))); }
    if (ar && t0 >= T.boom && t0 < T.boom + 2.6) { const u = clamp((t0 - T.boom) / 1.25, 0, 1); v = true; m.position.copy(arc(N(CZ[0] - 5, CZ[1] + 4, 17), N(CZ[0] - 26 - i * 13, 15 - i * 3, 1.5), u, 20)); m.scale.setScalar(1.6 * (1 - up(t0, T.boom + 1.9, T.boom + 2.5))); } m.visible = v; if (v) m.set(t0); });
  // the weapon being forged
  { const v = ar && inn(t0, T.forge, T.forged); sw2F.visible = v; if (v) { const k = eio(clamp(seg(t0, T.forge + .1, T.forged - .3), 0, 1)); sw2F.position.copy(above(12 + k * 9)); sw2F.rotation.set(0, t0 * 5 * (1 - k), 0); sw2F.scale.setScalar(Math.max(.02, 1.1 * k)); sw2F.set(t0); } }
  // sparks
  { let on = false; for (let i = 0; i < MN; i++) { let s = 0, v = V(0, -500, 0); const h1 = (i * .618) % 1, h2 = (i * .377) % 1;
      if (ar && inn(t0, T.absorb - .3, PP[10])) { on = true; const u = (t0 * .9 + h1) % 1, a = h2 * PI * 2 + u * 8, r = 4.6 * Math.sin(u * PI) + .4; v = above(OVER * (1 - u) + 2.5 * u).add(V(Math.sin(a) * r, 0, Math.cos(a) * r)); s = .6 * Math.sin(u * PI) ** .5; }
      if (ar && inn(t0, T.forge - .4, T.forged)) { on = true; const u = (t0 * .8 + h1) % 1, a = h2 * PI * 2 + u * 6, r = 15 * (1 - u); v = above(15).add(V(Math.sin(a) * r, (h2 - .5) * 14 * (1 - u) + (h1 - .5) * 12, Math.cos(a) * r)); s = .9 * u; }
      if (ar && inn(t0, T.fold - .1, T.fold + .7)) { on = true; const u = clamp((t0 - T.fold) / .7 + h1 * .3, 0, 1), a = h2 * PI * 2 + t0 * 9; v = handOf('ricky', 1, -2 - 9 * h1 * (1 - u)).add(V(Math.sin(a) * 2.6 * (1 - u), 0, Math.cos(a) * 2.6 * (1 - u))); s = .75 * (1 - u); }
      if (ar && (inn(t0, T.aura - .3, PP[20]) || inn(t0, PP[21], T.homing) || t0 > T.champ && t0 < PP[25])) { on = true; const u = (t0 * .7 + h1) % 1, a = h2 * PI * 2 + t0 * 2; v = R0.clone().add(V(Math.sin(a) * 5, u * 15 - 1, Math.cos(a) * 5)); s = (1 - u) * .8; }
      if (pl === 'cores' && t0 > T.mid) { on = true; const u = (t0 * .6 + h1) % 1, a = h2 * PI * 2 + t0; v = N(Math.sin(a) * (6 - 3 * u), Math.cos(a) * (6 - 3 * u), 8 + u * 16); s = (1 - u) * .9; }
      if (ar && inn(t0, T.strip - .1, T.strip + 1.4)) { on = true; const u = clamp((t0 - T.strip) / 1.4, 0, 1), a = h2 * PI * 2; v = N(12, 10, 5).add(V(Math.sin(a) * u * 17 * h1, u * 14 * (.4 + h2), Math.cos(a) * u * 14 * h1)); s = (1 - u) * 1.1; }
      mote(i, v, s); } motes.visible = on; motes.instanceMatrix.needsUpdate = true; }
  { let k = 0; if (ar) k = up(t0, T.absorb, T.full) * (t0 < PP[10] ? 1 : .55); if (ar && t0 > PP[19] && t0 < PP[22]) k = .55 + .55 * up(t0, T.aura - .2, T.aura + .3); if (ar && t0 > PP[22]) k = .5; if (ar && t0 > PP[25]) k = 0; if (pl === 'cores') k = up(t0, T.mid, T.mid + .4) * .8; [auraR, auraR2].forEach(a => { a.set(t0, k); a.position.copy(R0).add(V(0, 4, 0)); });
    const h = ar ? inn(t0, T.c2, PP[15]) ? up(t0, T.c2, T.c2 + .6) : inn(t0, PP[19], PP[20]) ? up(t0, T.tech - .2, T.tech + .3) : 0 : 0; auraH.set(t0, h); auraH.position.copy(ACT.hulk.f.root.position).add(V(0, 13, 0)); }
  // slashes, speed streaks
  { slash.fade(0); slash2.fade(0); [[slash, T.split, 1.1], [slash2, T.crack, 1.5]].forEach(([m, x, s]) => { const u = ar ? clamp(seg(t0, x - .08, x + .42), 0, 1) : 0; if (u > 0 && u < 1) { m.position.copy(N(9 + u * 6, 3 - u * 4, 14)); m.rotation.set(0, .55, -.5); m.scale.setScalar(s * (.7 + u * .4)); m.fade((1 - u * u) * .7); } }); }
  { let k = 0, dx = 1, dz = 0; if (ar && inn(t, T.zoom, PP[4])) { const z = zig(t); if (t < T.zoom + .35) k = 26; else if (z.f < 1) { k = 14; dx = Math.sin(z.d); dz = Math.cos(z.d); } } if (ar && inn(t, PP[25] + .5, T.kick - .1)) k = 9; streak.set(k, 1); streak.position.copy(R0); streak.rotation.y = Math.atan2(-dz, dx); }
  // comets of energy
  { const go = (c, a, b, path, len, o = {}) => { const u = (t0 - a) / (b - a); if (!ar || u <= 0 || u >= 1.25) { c.visible = false; return; } c.draw(path(), (o.ease ? o.ease(Math.min(1, u)) : Math.min(1, u)) + Math.max(0, u - 1), len, 1 - Math.max(0, u - 1) * 4, t0); };
    { const u = t0 < T.curve ? MISSU * seg(t0, T.beam, T.curve) : lerp(MISSU, 1, seg(t0, T.curve, T.hitb)); if (ar && inn(t0, T.beam, T.hitb + .3)) comet.draw(PATHA(), Math.min(1, u) + Math.max(0, t0 - T.hitb) * .6, .2, 1 - Math.max(0, t0 - T.hitb) * 3.3, t0); else comet.visible = false; }
    comets.forEach((c, i) => go(c, T.b[i], T.b[i] + .55, () => PATHB(i), .5)); go(bigC, T.homing, T.boom, PATHG, .3, { ease: u => u * u * .45 + u * .55 }); go(lastC, T.final, T.strip, () => curve([handOf('ricky', 1, -2), N(-2, 16, 13), N(6, 13, 12), N(12, 10.6, 5)]), .4, { ease: u => u ** 2.2 }); }
  // straight beams from the armor
  Object.values(beams).forEach(b => b.visible = false); const pw = (a, b) => up(t0, a, a + .1) * (1 - up(t0, b - .15, b));
  if (ar) for (let i = 0; i < 5; i++) { const a = DT(i); if (i < 4 && inn(t0, a, a + .6) && t0 < PP[17] - .1) { const h = hHand(i % 2 ? 0 : 1), d = N(DP[i][0], DP[i][1], 4).sub(h).normalize(); beams[i % 2 ? 'iR' : 'iL'].update(h, h.clone().addScaledVector(d, 74), pw(a, a + .6), t0); } }
  if (ar && inn(t0, T.homing - .85, T.boom - .1)) { const f = Math.floor((t0 - T.homing + .9) * 3), h = hHand(f % 2 ? 0 : 1), d = N(f % 2 ? -16 : 8, f % 2 ? 6 : 22, 5).sub(h).normalize(); beams[f % 2 ? 'c1' : 'c2'].update(h, h.clone().addScaledVector(d, 74), .8, t0); }
  { const v = ar && inn(t0, T.key - 1.1, PP[26]); key.visible = v; if (v) { const u = ss(clamp((t0 - T.key + 1.1) / 1.1, 0, 1)); key.scale.setScalar(2.1); key.position.copy(arc(N(CZ[0] - 6, CZ[1] + 6, 3), t0 < PP[25] ? handOf('ricky', 1, -2.6) : R0.clone().add(V(-1.4, 3, -1)), u, 16)); key.rotation.set(0, u < 1 ? t0 * 9 : .3 + Math.sin(t0 * 3) * .4, PI / 2); if (t0 > PP[25]) key.visible = false; } }
  const CT = [T.champ, T.cheer, T.see + .2]; blasts.forEach((b, i) => b.update(t0, CT[i], (i ? pl === 'night' : ar) ? 1e4 : 0, Nc([-8, 26, -26][i], 6, [2, 4, 4][i]), V([0, -.45, .45][i], 1.05, 0)));
  { let c = '#ffd8a0', v = 90, p = Nc(0, 18, 16); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }; if (ar) { F(T.pow, T.pow + .3, '#ffe0a0', 420, Nc(8, 14, 6)); F(T.rip - .4, T.rip + .3, '#d88aff', 320, Nc(6, 14, 6)); F(T.split, T.split + .4, '#8aff9a', 380, Nc(8, 14, 6)); F(PP[7], PP[8], '#d86aff', 200, Nc(-27, 7, 20)); F(PP[9], PP[10], '#d86aff', 260, Nc(-22, 14, 20)); F(T.forge, T.forged, '#d86aff', 320, Nc(-12, 18, 18)); F(T.crack, T.crack + .5, '#e08aff', 280, Nc(8, 15, 7)); F(T.hitb, T.hitb + .4, '#e08aff', 420, Nc(26, 18, 4)); F(T.smash, T.smash + .4, '#e08aff', 420, Nc(8, 16, 7)); F(T.c1, T.c1 + .5, '#6ab0ff', 420, Nc(8, 17, 8)); F(T.c2, T.c2 + .6, '#ff8a6a', 420, Nc(8, 17, 8)); F(T.ctrl - .5, T.dance, '#d86aff', 300, Nc(8, 18, 8)); if (inDance(t0)) F(T.dance, T.stop, ['#ff4ad8', '#3ad8ff', '#ffd23a', '#7dff7a'][Math.floor(t0 * 3.6) % 4], 240, Nc(4, 20, 16)); F(PP[21], T.homing, '#d86aff', 380, Nc(4, 20, 16)); F(T.boom, T.boom + .7, '#ffb0ff', 620, Nc(36, 20, -2)); F(T.destroy, T.destroy + .8, '#ffb05a', 620, Nc(36, 20, 0)); F(T.strip, T.strip + .5, '#e08aff', 460, Nc(12, 12, 16)); } if (pl === 'cores') { c = '#c88aff'; v = 260; p = Nc(0, 20, 14); } if (pl === 'spa') { c = '#fff0d8'; v = 160; p = t0 < PP[27] ? Nc(0, 24, 40) : Nc(shotAt(t0)[2] === 'hot' ? -50 : shotAt(t0)[2] === 'cold' ? 50 : 0, 20, 12); } if (pl === 'night') { c = '#a8c0ff'; v = 260; p = Nc(0, 18, t0 > PP[31] ? 26 : 0); } if (pl === 'news') { c = '#ffffff'; v = 190; p = Nc(-4, 18, 24); } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s), CH = (dx = 0, dy = 0) => N(12 + dx, -.5, 16 + dy);
  for (let i = 0; i < 13; i++) { const t = T.zoom + .35 + i * .8; if (t < PP[4]) pf(t + .02, N(...ZP[i % 12], .5), 8, '#e8d8b8', 1.1); } pf(T.zoom, N(-46, 13, 1), 22, '#ffffff', 1.8); pf(T.pow, N(9, 0, 13), 24, '#ffd23a', 2); pf(T.pow + .95, N(-32, 13, .5), 18, '#d8c8a8', 1.6); pf(T.rip, CH(), 22, '#e8a0ff', 1.6); pf(T.rip + 1, N(-9, 13, .5), 10, '#d8c8a8', 1.1); pf(T.toss + .8, N(...CORE0, .6), 14, '#e8a0ff', 1.2);
  pf(T.split, CH(), 26, '#8aff9a', 1.9); pf(T.split + .06, CH(2, -3), 18, '#ff9ae8', 1.7); pf(T.zap, N(...CORE0, 3), 24, '#ffb0ff', 1.6); pf(T.zap + .7, N(-41, 17, 7), 10, '#8a8a92', 1); pf(T.full, N(-24, 14.5, 6), 22, '#e8a0ff', 1.6); pf(T.forged, N(-14, 12, 14), 24, '#ffb0ff', 1.8); for (let i = 0; i < 5; i++) pf(T.crack + i * .07, CH((i % 3) * 2 - 2, 4 - i * 2.4), 14, i % 2 ? '#ffb05a' : '#e8a0ff', 1.8); pf(T.fold + .45, N(-12, 12, 12), 14, '#e8a0ff', 1.2);
  pf(T.hitb, N(24, -4, 18), 30, '#e8a0ff', 2.2); pf(T.hitb + .06, N(23, -3, 16), 18, '#ffd23a', 2); pf(T.smash, CH(), 28, '#ffd23a', 2); pf(T.smash + .05, CH(1, 2), 18, '#e8a0ff', 1.8); pf(T.catch, N(-20, 12, 13), 8, '#ffffff', 1); pf(T.c1, CH(-1, 1), 22, '#8ac8ff', 1.8); pf(T.c2, CH(1, 1), 22, '#ff9a8a', 1.8); for (const s of [-1, 1]) pf(T.c2 + .7, N(HX + s * 7, HZ + 6, 1), 16, '#d8c8a8', 1.9); pf(T.mid, N(0, 0, 13), 24, '#e8a0ff', 1.8); for (let i = 0; i < 4; i++) pf(DT(i) + .1, N(DP[i][0] - 14, DP[i][1] + 5, .5), 10, '#ffb08a', 1.3);
  pf(T.ctrl - .8, CH(), 26, '#e8a0ff', 2); pf(T.out, CH(-3, 3), 16, '#e8a0ff', 1.5); T.b.forEach((x, i) => { const a = HOP[i]; pf(x + .55, N(a[0] - 2, a[1] + 4, 2), 28, i % 2 ? '#ffd23a' : '#e8a0ff', 2.3); pf(hopT(i) + .5, N(HOP[i + 1][0], HOP[i + 1][1] + 4, .5), 14, '#d8c8a8', 1.8); }); for (let i = 0; i < 6; i++) pf(T.boom + i * .06, N(CZ[0] - 5 + (i % 3) * 3 - 3, CZ[1] + 5, 13 + i * 1.6), 20, ['#ffd23a', '#ffb0ff', '#ffffff'][i % 3], 2.5); for (let i = 0; i < 8; i++) pf(T.destroy + i * .09, N(CZ[0] - 6 + (i % 4) * 4, CZ[1] + 5, 4 + i * 2.6), 22, ['#ffae2a', '#ff7a3a', '#8a8a92'][i % 3], 2.7);
  pf(T.destroy + 1.35, N(12, 10, .5), 14, '#d8c8a8', 1.4); [0, .5, 1].forEach(x => pf(T.gadget + x, N(11, 12, 5), 8, x ? '#8a8a92' : '#ffd23a', .8)); pf(T.strip, N(12, 10, 5), 34, '#e8a0ff', 2); pf(T.strip + .05, N(12, 10, 7), 20, '#ff9a5a', 1.8); pf(T.key, N(-8, 13, 13), 12, '#ffe08a', 1); pf(PP[25] + .1, N(...DOORP, 6), 18, '#ffffff', 2); pf(T.kick, N(11, 10, 4), 22, '#ffd23a', 1.8); pf(T.gone, N(...DOORP, 9), 14, '#ffffff', 1.5); pf(T.gone + .33, N(35, 8, 8), 16, '#d8c8a8', 1.5);
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; }, follow = (dx, dy, dz, k = .75) => { const r = ACT.ricky.f.root.position; return V(lerp(SP.x, r.x, k) + dx, NY + dy, SP.z + dz); };
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 7.8)); pos = Nc(-50, 52, 110).lerp(Nc(-5, 9.5, 58), w); look = Nc(0, 10, -14).lerp(Nc(-3, 18, -6), w); fov = 54; span = 96; focus = Nc(0, 7, 4); aper = 3; break; }
    case 'charge': { const w = eo(clamp(seg(t, T.zoom + .05, T.zoom + .7), 0, 1)); pos = Nc(-32, 6.5, 36).lerp(Nc(-4, 13, 47), w); look = Nc(-43, 6, 6).lerp(Nc(3, 9.5, -2), w); fov = lerp(50, 58, w); focus = Nc(lerp(-45, 2, w), 6, 8); aper = 4; span = 86; shake = sk([T.zoom], .5, .7); break; }
    case 'track': S(Nc(-8, 14, 48), Nc(10, 12, 46), Nc(4, 9.5, -2), Nc(6, 9.5, -2), 58, Nc(4, 9, 4), 3, 86); break;
    case 'punch': { if (t < T.pow) S(Nc(-18, 9, 38), Nc(-6, 9, 36), Nc(-10, 8, 2), Nc(4, 11, -1), 56, Nc(2, 9, 2)); else { const w = eo(clamp((t - T.pow - .1) / .9, 0, 1)); pos = Nc(-6, 9, 36).lerp(Nc(-26, 6.5, 36), w); look = Nc(4, 11, -1).lerp(Nc(-25, 5.4, 8), w); fov = lerp(56, 48, w); focus = Nc(lerp(4, -32, w), 7, lerp(0, 13, w)); span = 76; aper = 4; } shake = sk([T.pow], .5, 1.5) || sk([T.pow + .95], .3, .6); break; }
    case 'plan': S(Nc(-25, 6, 34), Nc(-22, 7, 36), Nc(-29, 5, 11), Nc(-24, 6, 9), 48, Nc(-31, 5, 13)); break;
    case 'flip': S(Nc(-14, 8, 38), Nc(-3, 13, 33), Nc(-6, 11, 2), Nc(9, 15, -2), 58, Nc(4, 12, 3)); shake = t > T.rip - .4 ? .35 : 0; break;
    case 'toss': { const w = eio(clamp((t - T.toss) / .8, 0, 1)); pos = Nc(-4, 11, 40).lerp(Nc(-18, 9, 38), w); look = Nc(0, 9, 4).lerp(Nc(-19, 5, 13), w); fov = 54; focus = Nc(-14, 6, 13); span = 76; aper = 4; break; }
    case 'split': S(Nc(-14, 9, 40), Nc(-6, 12, 42), Nc(-3, 9, 2), Nc(5, 11, -1), 56, Nc(2, 10, 3)); shake = sk([T.split], .5, 1.3); break;
    case 'coreA': S(Nc(-20, 7, 37), Nc(-23, 6, 33.5), Nc(-24, 6.4, 14), Nc(-24.4, 6, 15), 47, Nc(-27, 3, 16), 6, 50); break;
    case 'zap': S(Nc(-28, 6.5, 37), Nc(-30, 6.5, 37), Nc(-29, 5, 14), Nc(-32, 5, 14), 48, Nc(-31, 4, 16)); shake = sk([T.zap], .5, .8); break;
    case 'shrug': S(Nc(-8, 13, 31), Nc(-5, 14, 28), Nc(13, 14.5, -4), Nc(14, 15, -4), 52, Nc(13, 14, 0)); break;
    case 'absorb': S(Nc(-18, 6, 40), Nc(-24, 7, 37), Nc(-23, 7, 13), Nc(-24, 9, 13), 50, Nc(-24, 8, 14.5)); shake = t > T.absorb ? .12 + .2 * u : 0; break;
    case 'forge': S(Nc(-20, 9, 43), Nc(-8, 9, 43), Nc(-13, 12.5, 8), Nc(-10, 13.4, 6), 56, Nc(-14, 10, 12)); shake = inn(t, T.forge, T.forged) ? .2 : 0; break;
    case 'crack': S(Nc(-9, 10, 42), Nc(-4, 11, 46), Nc(2, 12, 0), Nc(3, 10.2, 0), 56, Nc(8, 13, 0)); shake = sk([T.crack], .7, 1.7); break;
    case 'fold': S(Nc(-7, 7, 33), Nc(-10, 8, 31), Nc(-12, 9, 11), Nc(-12, 8.6, 11), 52, Nc(-12, 8, 12)); break;
    case 'beamA': S(Nc(-28, 9, 38), Nc(-18, 12, 45), Nc(-12, 8, 4), Nc(4, 12, -1), 58, Nc(-4, 10, 5), 3, 84); shake = sk([T.beam], .3, .5); break;
    case 'beamB': S(Nc(6, 15, 50), Nc(16, 14, 44), Nc(20, 14, -6), Nc(19, 13.5, -5), 58, Nc(20, 13, -2), 3, 84); shake = sk([T.hitb], .5, 1.4); break;
    case 'boomer': S(Nc(-14, 12, 48), Nc(-8, 11, 44), Nc(-4, 10, 2), Nc(-5, 9.5, 2), 58, Nc(-3, 9, 5), 3, 84); shake = sk([T.smash], .4, 1.3); break;
    case 'level': S(Nc(-6, 12, 38), Nc(-10, 9, 40), Nc(12, 14.5, -4), Nc(12, 15.5, -4), 56, Nc(13, 14, 0), 3, 80); shake = sk([T.c1, T.c2], .4, 1.1) || (t > T.c2 + .4 ? .4 : 0); break;
    case 'cores': { const w = up(t, T.mid - .3, T.best); pos = Nc(-12, 13, 48).lerp(Nc(-2, 12, 48), clamp(u * 2, 0, 1)).lerp(Nc(2, 10, 39), w); look = Nc(0, 9, 0).lerp(Nc(-1, 13.6, 1), w); fov = 54; focus = Nc(0, 11, 2); aper = 3; span = 70; shake = sk([T.mid], .4, .4); break; }
    case 'lock': S(Nc(-32, 11, 31), Nc(-29, 12, 30), Nc(8, 11, -4), Nc(9, 12, -4), 56, Nc(4, 11, 0), 3, 84); break;
    case 'straight': S(Nc(-14, 14, 47), Nc(-20, 12, 45), Nc(0, 9, 1), Nc(-5, 8.6, 3), 58, Nc(-6, 8, 6), 3, 88); shake = sk([0, 1, 2, 3].map(DT), .25, .5); break;
    case 'enter': S(Nc(-16, 11, 46), Nc(-2, 13, 38), Nc(-3, 10, 2), Nc(10, 14, -3), 56, Nc(4, 11, 2), 3, 84); shake = t > T.fly + 1.2 ? .4 : 0; break;
    case 'dance': S(Nc(-12, 10, 52), Nc(0, 10, 50), Nc(-1, 14, -2), Nc(1, 14, -2), 58, Nc(2, 10, 3), 2, 90); break;
    case 'outcore': S(Nc(8, 10, 48), Nc(-10, 11, 50), Nc(2, 13.6, -1), Nc(-1, 13.6, 0), 58, Nc(2, 10, 3), 2, 90); break;
    case 'stop': S(Nc(-10, 9, 49), Nc(-7, 9, 46), Nc(-3, 10.6, 1), Nc(-2, 10.6, 1), 58, Nc(-2, 9, 4), 2, 88); shake = sk([T.stop], .25, .7); break;
    case 'faceA': { const w = eio(clamp(seg(t, T.aura - .6, T.aura - .1), 0, 1)), w2 = eio(clamp(seg(t, T.aura + .8, b), 0, 1)); pos = Nc(4, 9, 41).lerp(Nc(-12, 7, 38), w).lerp(Nc(-1, 11, 56), w2); look = Nc(19, 18, -5).lerp(Nc(-23, 9.8, 11), w).lerp(Nc(0, 11, 1), w2); fov = 56; focus = Nc(18, 14, 0).lerp(Nc(-24, 8, 12), w).lerp(Nc(0, 9, 4), w2); aper = 3; span = 86; shake = .25; break; }
    case 'blasts': S(Nc(-16, 14, 50), Nc(0, 14, 50), Nc(2, 9.6, -1), Nc(12, 10, -4), 58, Nc(6, 9, 2), 3, 90); shake = sk(T.b.map(x => x + .55), .3, 1); break;
    case 'corner': S(Nc(14, 14, 36), Nc(18, 15, 33), Nc(38, 13, -13), Nc(40, 14, -14), 56, Nc(40, 13, -10), 3, 84); shake = sk([hopT(2) + .5], .4, 1); break;
    case 'homing': S(Nc(-12, 10, 40), Nc(-4, 14, 46), Nc(8, 12, 4), Nc(20, 14, -4), 58, Nc(8, 12, 6), 3, 90); shake = .25; break;
    case 'boom': S(Nc(16, 14, 42), Nc(4, 13, 46), Nc(32, 13, -6), Nc(26, 10, -2), 58, Nc(30, 11, 0), 3, 92); shake = sk([T.boom], .8, 2); break;
    case 'destroy': S(Nc(14, 15, 42), Nc(0, 11, 45), Nc(36, 13, -10), Nc(12, 8, 2), 58, L2(Nc(38, 12, -8), Nc(12, 5, 10)), 3, 92); shake = sk([T.destroy], .9, 2) || sk([T.destroy + 1.35], .3, .5); break;
    case 'gadget': S(Nc(5, 7, 32), Nc(7, 6.4, 28), Nc(10, 5.4, 9), Nc(11, 5.6, 9), 46, Nc(12, 5, 10), 5, 62); break;
    case 'strip': S(Nc(-3, 11, 41), Nc(4, 8, 36), Nc(0, 8, 8), Nc(8, 6.5, 8), 54, Nc(6, 6, 10)); shake = sk([T.strip], .5, 1.3); break;
    case 'guy': S(Nc(9, 6.5, 29), Nc(10, 6, 25), Nc(11.4, 5.2, 9), Nc(11.8, 5.2, 9), 44, Nc(12, 5, 10), 5, 62); break;
    case 'key': S(Nc(-2, 9, 40), Nc(-7, 7, 36), Nc(-5, 8.6, 8), Nc(-8, 8.4, 10), 52, Nc(-8, 7, 13)); break;
    case 'kick': S(Nc(2, 10, 46), Nc(10, 11, 48), Nc(8, 7.6, 4), Nc(18, 9, 3), 56, Nc(14, 7, 9), 3, 84); shake = sk([T.kick], .35, 1) || sk([T.gone + .3], .3, .8); break;
    case 'spaout': S(Nc(-26, 14, 92), Nc(0, 19, 86), Nc(0, 13, 4), Nc(0, 15.6, 2), 58, Nc(0, 9, 22), 2, 120); break;
    case 'warm': S(Nc(0, 20, 44), Nc(0, 13, 32), Nc(0, 8, -6), Nc(0, 7, -6), 58, Nc(0, 6, 0), 3, 80); break;
    case 'hot': S(Nc(-46, 13, 31), Nc(-50, 12.5, 30), Nc(-50, 8, -6), Nc(-50, 8, -6), 58, Nc(-50, 6, 0), 3, 80); break;
    case 'cold': S(Nc(46, 13, 31), Nc(50, 12.5, 30), Nc(50, 8, -6), Nc(50, 8, -6), 58, Nc(50, 6, 0), 3, 80); break;
    case 'rooms': { const [r0, r1, r2] = T.rooms, w = eio(clamp(seg(t, r0 - .5, r0 + .1), 0, 1)), x = lerp(0, 50, eio(clamp(seg(t, r1 - .5, r1 + .1), 0, 1))) - 100 * eio(clamp(seg(t, r2 - .6, r2 + .15), 0, 1)); pos = Nc(0, 24, 92).lerp(Nc(0, 16, 41), w); look = Nc(0, 13, -6).lerp(Nc(0, 11.6, -8), w); pos.x += x; look.x += x; fov = 58; focus = Nc(x, 8, -2); aper = 2; span = 116; break; }
    case 'aah': S(Nc(-3, 12, 28), Nc(1, 11.6, 25), Nc(0, 6, 0), Nc(0, 5.6, 1), 52, Nc(0, 5, 2), 4, 60); break;
    case 'movie': { const w = eio(clamp(seg(t, T.world - .5, b), 0, 1)); pos = Nc(-2, 16, 42).lerp(Nc(0, 32, 94), w); look = Nc(0, 15.5, -12).lerp(Nc(0, 28, -24), w); fov = 58; focus = Nc(0, 15, -10); aper = 1.5; span = 120; break; }
    case 'news': S(Nc(-3, 11, 38), Nc(-1, 10.4, 34), Nc(1, 11, 0), Nc(1.4, 10.6, 0), 52, Nc(0, 8, 5), 4, 62); break;
    case 'worlds': { const w = eio(clamp(u * 1.25, 0, 1)); pos = Nc(-30, 34, 84).lerp(Nc(2, 26, 74), w); look = Nc(-12, 30, -30).lerp(Nc(0, 22, -22), w); fov = 58; focus = Nc(0, 18, -18); aper = 1.5; span = 120; break; }
    case 'cheer': S(Nc(-14, 9, 48), Nc(-6, 10, 46), Nc(0, 8, 2), Nc(0, 9, 0), 56, Nc(0, 6, 12), 3, 84); break;
    case 'see': S(Nc(-2, 8, 35), Nc(0, 7.4, 31), Nc(0, 7.4, 8), Nc(0, 7.4, 9), 50, Nc(0, 6, 14), 4, 66); break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 27', 0, cy - 118 * sc);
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
// strength bar for a hero or a suit
function bar(t, a, b, x, name, col, v) { if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .25, (b - t) / .25); g.save(); g.globalAlpha = al; g.fillStyle = 'rgba(16,14,34,.8)'; g.beginPath(); g.roundRect(x, 40, 640, 112, 26); g.fill(); g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '700 42px Fredoka'; g.fillStyle = '#fff'; g.fillText(name, x + 30, 72, 580); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(x + 30, 102, 580, 30, 15); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(x + 30, 102, Math.max(30, 580 * v), 30, 15); g.fill(); g.restore(); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  flash(T.zoom, .3, '255,245,190', .55); flash(T.pow, .3, '255,240,200', .85); flash(T.rip, .3, '230,170,255', .6); flash(T.split, .25, '220,255,220', .8); flash(T.zap, .25, '240,190,255', .8); flash(T.full, .5, '235,180,255', .7); flash(T.forged, .4, '240,200,255', .8); flash(T.crack, .35, '255,230,255', .9); flash(T.hitb, .3, '240,190,255', .75); flash(T.smash, .3, '255,240,200', .75); flash(T.c1, .3, '170,210,255', .65); flash(T.c2, .4, '255,190,170', .7); flash(T.mid, .4, '235,180,255', .6); flash(T.ctrl - .8, .4, '235,180,255', .7); flash(T.stop, .2, '255,255,255', .6); flash(T.boom, .7, '255,235,255', 1); flash(T.destroy, .7, '255,230,190', 1); flash(T.strip, .5, '240,190,255', .9); flash(T.kick, .2, '255,240,200', .7); [2, 5, 7, 12, 15, 16, 19, 23, 26, 29, 30].forEach(i => flash(PP[i], .35, i === 29 ? '10,12,30' : '255,255,255', .7)); flash(T.beat, .3); flash(T.hot - .25, .25); flash(T.cold - .25, .25);
  nameTag(t, PP[2] + .4, T.zoom - .1, 'Ricky, the Unmatched Champion', headOf('ricky', 13), '#1d6fd6'); nameTag(t, T.unst + .5, T.zap - .05, 'Steve', headOf('steve', 9.8), '#1f8f8a'); nameTag(t, PP[23] + .2, T.gadget + .8, 'Iron Man', headOf('iron', 9.8), '#b3121b');
  // the armor's tracking system, and later the middle core's
  if (inn(t, T.track - .2, T.pow)) { const z = zig(t - .12), r = t < PP[4] ? N(z.x, z.z, 5) : headOf('ricky', 5); reticle(r, up(t, T.track - .2, T.track + .1), '#ff3a2a', 120, t > T.sense ? 'LOCKED ON' : 'TRACKING'); } if (inn(t, T.lock - .6, T.straight - .45)) reticle(HB(0, 9, 2), up(t, T.lock - .5, T.lock), '#c04aff', 230, 'LOCKED ON');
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
  bar(t, T.pow - 1.6, PP[5], 90, 'RICKY', t < T.pow ? '#2fbf4a' : '#ffae2a', 1 - .55 * up(t, T.pow, T.pow + .4)); bar(t, T.pow - 1.6, PP[5], 1190, 'HULKBUSTER', '#e4231b', 1); bar(t, T.split - .8, PP[7], 1190, 'HULKBUSTER', '#e4231b', 1 - .3 * up(t, T.split, T.split + .4)); bar(t, T.smash - .6, PP[14], 1190, 'HULKBUSTER', '#e4231b', .55 - .25 * up(t, T.smash, T.smash + .4));
  burst(t, T.zoom + .05, 640, 330, 'ZOOOM!', '#ffd23a', 1); burst(t, T.pow, 1240, 420, 'POW!', '#ffae2a', 1.1); burst(t, T.pow + .95, 560, 480, 'OUCH!', '#ff9a9a', .9); stamp(t, T.up, T.flip - .3, 'NEW PLAN!', '#1d6fd6', 780, 165); burst(t, T.flip + .3, 520, 300, 'FLIP!', '#7ff0ff', 1); burst(t, T.rip, 620, 330, 'RIIIP!', '#e8a0ff', 1); burst(t, T.toss + .8, 560, 440, 'CLONK!', '#ffd23a', .8); burst(t, T.split, 600, 420, 'CRACK!', '#7dff7a', 1.1); stamp(t, T.split + 1.0, PP[7] - .05, 'THE WORLD SPLITTER!', '#2f9e44', 1240, 165);
  stamp(t, T.unst + .1, T.zap - .1, 'THE UNSTABLE CORE!', '#8a2ad0', 1200, 165); burst(t, T.zap, 1180, 330, 'ZAAAP!', '#ff9af0', 1); burst(t, T.zap + .8, 480, 420, 'OW!', '#ffd23a', .9); burst(t, T.shrug + .3, 560, 330, 'OOPS!', '#ffd23a', 1.4); stamp(t, T.full - .1, PP[10] - .05, 'POWER ABSORBED!', '#8a2ad0', 1100, 165); burst(t, T.forged, 420, 330, 'SHIIING!', '#ff9af0', .95); burst(t, T.crack, 560, 330, 'KRAAACK!', '#ffae2a', 1.2); burst(t, T.fold + .3, 1420, 330, 'FOLD!', '#e8a0ff', .95);
  burst(t, T.beam, 460, 300, 'PEW!', '#e8a0ff', .7); burst(t, T.miss, 1300, 270, 'MISSED!', '#d8d8e8', .95); stamp(t, T.curve + .2, T.hitb - .1, 'HERE IT COMES!', '#8a2ad0', 1000, 165); burst(t, T.hitb, 1380, 420, 'BOOM!', '#ffd23a', 1.1); stamp(t, T.hitb + 1, PP[13] - .05, 'RIGHT IN THE BACK!', '#d99a10', 1180, 165); burst(t, T.smash, 880, 260, 'SMASH!', '#ffd23a', .95); burst(t, T.catch, 560, 330, 'GOT IT!', '#7dff7a', .95); stamp(t, T.two, PP[15] - .05, 'TWO CORES!', '#c91a09', 800, 165);
  stamp(t, T.mid + .15, PP[16] - .05, 'THE MIDDLE CORE!', '#8a2ad0', 1080, 165); [0, 2].forEach((i, j) => burst(t, DT(i) + .15, [560, 480][j], [330, 300][j], ['MISS!', 'TOO SLOW!'][j], ['#7dff7a', '#ffd23a'][j], .8)); burst(t, T.easy, 1420, 330, 'EASY!', '#7dff7a', 1.2); burst(t, T.ctrl - .8, 620, 330, 'ZOOP!', '#ff9af0', .9); stamp(t, T.ctrl + .1, T.dance - .25, 'MIND CONTROL!', '#8a2ad0', 960, 165); stamp(t, T.dance + .2, T.dance + 1.9, 'DANCE, IRON MAN!', '#e0308a', 1120, 165); stamp(t, T.still + .2, T.still + 1.9, 'STILL DANCING!', '#e0308a', 980, 165); bigWord(t, T.stop, 1.0, 'STOP!', '#ff4a3a');
  stamp(t, T.tech - .9, T.aura - .5, 'TECH + POWER', '#c91a09', 860, 165); stamp(t, T.aura - .1, PP[20] - .05, 'AURA + SPEED', '#d99a10', 940, 165); T.b.forEach((x, i) => burst(t, x + .5, [860, 1300, 1000][i], [330, 300, 380][i], ['BOOM!', 'BLAM!', 'KABOOM!'][i], ['#e8a0ff', '#ffd23a', '#ff9a5a'][i], .7)); stamp(t, T.corner + .35, PP[21] - .05, 'CORNERED!', '#d99a10', 780, 165); stamp(t, PP[21] + .15, T.homing - .05, 'POWER UP!', '#8a2ad0', 760, 165); burst(t, T.boom + .15, 760, 330, 'KA-BOOOM!', '#ffd23a', 1.3); stamp(t, T.boom + 1.5, PP[22] - .05, 'BOTH CORES OUT!', '#2fbf4a', 1060, 165);
  burst(t, T.destroy + .1, 700, 330, 'CRAAASH!', '#ffae2a', 1.4); stamp(t, T.destroy + 1.7, PP[23] - .05, 'HULKBUSTER DESTROYED!', '#2fbf4a', 1420, 165); burst(t, T.gadget + .4, 1360, 330, 'FZZZT!', '#d8d8e8', .9); burst(t, T.strip, 620, 330, 'ZAP!', '#ff9af0', .9); stamp(t, T.strip + .9, T.guy - .55, 'POWERS GONE!', '#8a2ad0', 920, 165); nameTag(t, T.guy, PP[24], 'Just a normal guy', headOf('stark', 9.8), '#6a7280'); stamp(t, T.champ + .1, PP[25] - .05, 'THE UNMATCHED CHAMPION!', '#6b3fa0', 1600, 165); burst(t, T.kick, 700, 330, 'KICK!', '#ffd23a', .9); stamp(t, T.gone + .4, PP[26] - .05, 'KICKED OUT OF THE GAME!', '#e4231b', 1520, 165);
  burst(t, T.warm + .2, 380, 330, 'SPLASH!', '#7ff0ff', 1); burst(t, T.hot, 1500, 330, 'SO HOT!', '#ffb08a', 1.1); burst(t, T.cold, 420, 330, 'BRRRR!', '#d8f0ff', 1.3); burst(t, T.aah, 1440, 280, 'AAAH!', '#ffd23a', 1.8);
  if (inn(t, PP[30] + .5, T.beat)) { const u = eo(clamp((t - PP[30] - .5) / .3, 0, 1)); g.save(); g.translate(-(1 - u) * 1100, 0); g.fillStyle = '#e4231b'; g.beginPath(); g.roundRect(70, 90, 700, 116, 20); g.fill(); g.fillStyle = Math.floor(t * 2.5) % 2 ? '#fff' : '#ff9a9a'; g.beginPath(); g.arc(130, 148, 20, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 66px Fredoka'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('BREAKING NEWS', 172, 152); g.restore(); }
  stamp(t, T.defeat, PP[31] - .05, 'IRON MAN DEFEATED!', '#e4231b', 1180, 165); wipe(t, PP[15]); wipe(t, PP[16]);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 28!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6) => { for (let x = a; x < b; x += .26) A('step', x, { v }); }, DISCO = (a, b) => { for (let x = a, i = 0; x < b; x += .419, i++) { A('thump', x, { v: .7 }); if (i % 2) A('clack', x, { v: .5 }); } };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('cheer', 1, { d: 4, v: .45 }); A('beast', 1.4, { v: .6 }); A('horn', T.title[0], { v: .6 });
  A('power', PP[2] + .5, { d: T.zoom - PP[2] - .5, v: .6 }); A('jet', T.zoom, { d: .8 }); A('boom', T.zoom + .02, { v: .6 }); for (let x = T.zoom + .35, i = 0; x < PP[4]; x += .8, i++) { A('whoosh', x, { v: .7 }); A('boing', x + .3, { v: .2 }); } for (let x = T.track; x < T.pow - .2; x += x > T.sense ? .25 : .5) A('tick', x, { v: .5 }); A('alarm', T.sense, { d: 1.2, v: .4 }); A('cheer', T.zoom + .8, { d: 2, v: .35 });
  W0(PP[4], T.pow - .5, .9); A('whoosh', T.pow - .5); A('strain', T.leap - .2, { d: .8, v: .5 }); A('thwack', T.pow); A('boom', T.pow); A('bonk', T.pow + .02); A('fall', T.pow + .1, { v: .6 }); A('thud', T.pow + .95); A('crash', T.pow + .95, { v: .4 }); A('dizzy', T.pow + 1.2, { d: 1.6 }); A('beast', T.pow + 1.5, { v: .7 }); A('ding', T.up); A('stamp', T.up); W0(T.flip - .85, T.flip, 1); A('whoosh', T.flip); A('whoosh', T.flip + .7, { v: .7 }); A('clunk', T.rip - .55); A('strain', T.rip - .5, { d: .5 }); A('rattle', T.rip - .5); A('zap', T.rip, { d: .5 }); A('clang', T.rip); A('whoosh', T.toss - .05); A('clunk', T.toss + .8); A('boing', T.toss + 1, { v: .4 }); A('cheer', T.rip + .4, { d: 1.6, v: .6 });
  A('shing', T.swing); A('whoosh', T.split - .4); A('shing', T.split - .05); A('cracks', T.split, { d: 1.2 }); A('boom', T.split); A('crash', T.split + .05, { v: .8 }); A('stamp', T.split + 1); A('cheer', T.split + .9, { d: 2, v: .8 });
  A('sting', PP[7] + .4, { v: .6 }); A('buzz', PP[7] + .3, { d: 1, v: .4 }); for (let x = PP[7] + .8; x < T.zap - .2; x += .9) A('zap', x, { d: .25, v: .3 }); A('stamp', T.unst + .1); A('rumble', T.unst - .3, { d: 1.6, v: .6 }); W0(T.unst + .1, T.zap - .2, .5); A('zap', T.zap, { d: .7 }); A('boom', T.zap, { v: .5 }); A('fall', T.zap + .1, { v: .5 }); A('thud', T.zap + .55); A('dizzy', T.zap + .7, { d: 1.2, v: .6 }); A('clang', PP[8] + .9, { v: .4 }); A('clang', PP[8] + 1.3, { v: .4 }); A('groan', T.shrug); A('wobble', T.shrug + .3, { d: .8, v: .7 });
  W0(PP[9] + .1, T.grab - .1, .6); A('shimmer', T.grab); A('power', T.absorb, { d: T.full - T.absorb + .2 }); A('rumble', T.absorb, { d: 3 }); for (let x = T.absorb; x < T.full; x += .5) A('magic', x, { v: .35 }); A('boom', T.full, { v: .7 }); A('stamp', T.full - .1); A('cheer', T.full + .1, { d: 1.4, v: .6 });
  A('shimmer', PP[10] + .6, { v: .5 }); A('power', T.forge, { d: T.forged - T.forge }); [.3, .75, 1.2].forEach(x => A('clang', T.forge + x, { v: .6 })); A('shing', T.forged); A('magic', T.forged, { v: .6 }); A('whoosh', T.crack - .4); A('boom', T.crack); A('cracks', T.crack, { d: 2 }); A('glass', T.crack + .1); A('crash', T.crack + .05); A('rumble', T.crack, { d: 2 }); A('cheer', T.crack + .8, { d: 2, v: .8 }); A('suck', T.fold - .05, { d: .6 }); A('pop', T.fold + .4); A('shimmer', T.fold + .45, { v: .6 });
  A('zap', T.beam, { d: .4 }); A('whoosh', T.beam); A('jet', T.beam, { d: 1.6, v: .6 }); A('whoosh', T.miss, { v: .8 }); A('boing', T.miss + .1); A('beast', T.miss + .8, { v: .5 }); A('jet', T.curve, { d: T.hitb - T.curve }); A('power', T.curve, { d: T.hitb - T.curve, v: .7 }); A('boom', T.hitb); A('bonk', T.hitb); A('crash', T.hitb + .05); A('groan', T.hitb + .3); A('stamp', T.hitb + 1); A('cheer', T.hitb + .8, { d: 1.8, v: .8 });
  A('strain', PP[13] + .6, { d: .8, v: .4 }); A('whoosh', T.throw); A('propeller', T.throw, { d: T.catch - T.throw, v: .7 }); A('boom', T.smash); A('crash', T.smash); A('clang', T.smash); A('thwack', T.catch, { v: .6 }); A('ding', T.catch + .1); A('cheer', T.catch + .1, { d: 1.6, v: .7 });
  A('sting', PP[14] + .4, { v: .6 }); [T.c1, T.c2].forEach(x => { A('shimmer', x - 1.5, { v: .5 }); A('whoosh', x - .6); A('clunk', x); A('boom', x, { v: .7 }); A('power', x, { d: 1.2 }); }); A('rumble', T.c2, { d: 2.4 }); A('beast', T.c2 + .5); A('stamp', T.two);
  A('shimmer', PP[15] + .4, { v: .6 }); [0, .25, .5].forEach(x => A('ding', T.three + x, { v: .6 })); A('magic', T.mid, { v: .7 }); A('boom', T.mid, { v: .5 }); A('stamp', T.mid + .15); A('power', T.mid, { d: 2.2, v: .7 }); A('horn', T.best, { v: .7 });
  for (let x = T.lock - .5; x < T.lock; x += .16) A('tick', x); A('ding', T.lock); [0, 1, 2, 3].forEach(i => { if (DT(i) < PP[17] - .3) { A('beam', DT(i), { d: .5 }); A('zap', DT(i), { d: .3, v: .6 }); A('boom', DT(i) + .15, { v: .45 }); A('whoosh', DT(i) - .2, { v: .6 }); } }); A('cheer', T.easy, { d: 1.8, v: .6 });
  A('jet', T.fly, { d: 1.6 }); A('suck', T.ctrl - 1, { d: .4 }); A('magic', T.ctrl - .8); A('boom', T.ctrl - .8, { v: .5 }); for (let x = T.ctrl - .6; x < T.dance - .1; x += .22) A('buzz', x, { v: .5 }); A('stamp', T.ctrl + .1); DISCO(T.dance, T.stop); A('stamp', T.dance + .2); A('cheer', T.dance + .3, { d: 3, v: .7 }); A('stamp', T.still + .2); A('suck', T.out - .1, { d: .5 }); A('jet', T.out, { d: .9, v: .6 }); A('thwack', T.out + .9, { v: .4 }); A('cheer', T.still, { d: 2, v: .5 }); A('stamp', T.stop); A('creak', T.stop + .2, { d: 1, v: .7 }); A('thud', T.stop + 1.2); A('groan', T.stop + 1.2, { v: .7 });
  A('rumble', PP[19], { d: 5 }); A('power', PP[19] + .3, { d: T.aura - PP[19] - .4 }); A('beast', T.tech - .2); A('stamp', T.tech - .9); A('power', T.aura - .4, { d: 1.8 }); A('shimmer', T.aura); A('stamp', T.aura - .1);
  T.b.forEach((x, i) => { A('zap', x, { d: .4 }); A('whoosh', x); A('jet', hopT(i), { d: .5, v: .7 }); A('boom', x + .55); A('crash', x + .58, { v: .6 }); A('thud', hopT(i) + .5); }); A('stamp', T.corner + .35); A('alarm', T.corner + .3, { d: 1.4, v: .5 }); A('power', PP[21], { d: T.homing - PP[21] }); A('rumble', PP[21], { d: 3 }); A('stamp', PP[21] + .15); A('beam', T.homing - .8, { d: 1.6, v: .6 }); A('jet', T.homing, { d: T.boom - T.homing }); A('whoosh', T.homing); A('boom', T.boom); A('boom', T.boom + .12); A('crash', T.boom + .05); A('glass', T.boom + .1); A('rumble', T.boom, { d: 2.4 }); [.35, .5].forEach(x => A('fall', T.boom + x, { v: .5 })); [1.25, 1.35].forEach(x => A('clunk', T.boom + x)); A('stamp', T.boom + 1.5); A('cheer', T.boom + 1.3, { d: 2, v: .85 });
  for (let x = PP[22] + .2; x < T.destroy; x += .4) A('zap', x, { d: .25, v: .4 }); A('rattle', PP[22] + .4); A('rattle', T.destroy - .8); A('alarm', PP[22] + .2, { d: 1.5, v: .5 }); A('boom', T.destroy); A('boom', T.destroy + .15); A('crash', T.destroy); A('cracks', T.destroy, { d: 1.6 }); A('rumble', T.destroy, { d: 2.4 }); for (let k = 0; k < 10; k++) A('clack', T.destroy + .8 + k * .12, { v: .8 }); A('fall', T.destroy + .3, { v: .7 }); A('thud', T.destroy + 1.35); A('dizzy', T.destroy + 1.6, { d: 1.6, v: .6 }); A('stamp', T.destroy + 1.7); A('cheer', T.destroy + 1.5, { d: 2.4, v: .95 });
  [0, .3, .6].forEach(x => A('click', T.gadget + x)); A('zap', T.gadget + .35, { d: .4, v: .5 }); A('sad', T.gadget + .8, { v: .5 }); A('zap', T.final, { d: .5 }); A('jet', T.final, { d: T.strip - T.final, v: .7 }); A('boom', T.strip); A('magic', T.strip, { v: .7 }); A('glass', T.strip); A('stamp', T.strip + .9); A('sad', T.guy); A('boing', T.guy + .1, { v: .5 });
  A('shimmer', T.key - 1, { v: .6 }); A('ding', T.key); A('ding', T.key + .15); A('horn', T.champ); A('horn', T.champ + .5); A('stamp', T.champ + .1); A('firework', T.champ + .2); A('cheer', T.champ, { d: 3, v: 1 }); A('pop', PP[25] + .1); A('creak', PP[25] + .7, { d: .5 }); W0(PP[25] + .5, T.kick - .1, 1); A('thwack', T.kick); A('bonk', T.kick); A('boom', T.kick, { v: .5 }); A('fall', T.kick + .1); A('suck', T.gone - .1, { d: .5 }); A('clunk', T.gone + .33); A('thud', T.gone + .33); A('stamp', T.gone + .4); A('cheer', T.gone + .6, { d: 2.4, v: .95 });
  W0(PP[26], T.party, .8); A('cheer', T.party - .2, { d: 3, v: .8 }); A('horn', T.party); A('stamp', T.party + .3); A('bubble', PP[27], { d: T.hot - PP[27] }); [0, .25, .5].forEach(x => A('splat', PP[27] + .3 + x, { v: .7 })); A('wave', T.warm + .1, { v: .6 }); A('bubble', T.hot - .2, { d: 1.5 }); A('splat', T.hot); A('freeze', T.cold, { v: .5 }); A('splat', T.cold + .1); A('rattle', T.cold + .5, { v: .5 }); T.rooms.forEach(x => { A('ding', x); A('whoosh', x - .45, { v: .4 }); }); A('bubble', PP[28], { d: PP[29] - PP[28], v: .7 }); A('shimmer', T.aah, { v: .6 });
  A('click', T.movie - .5); A('horn', T.movie, { v: .6 }); A('shimmer', T.world, { v: .7 }); [1.5, 3.7].forEach(x => { A('bonk', T.movie + x, { v: .5 }); A('boom', T.movie + x, { v: .35 }); }); A('cheer', T.world + .8, { d: 2.4, v: .6 }); [0, .16, .32, .48].forEach(x => A('ding', PP[30] + .4 + x, { v: .7 })); A('whoosh', PP[30] + .5); A('whoosh', T.beat); A('stamp', T.defeat); A('horn', T.defeat); A('firework', T.defeat + .4); A('cheer', T.defeat + .1, { d: 3, v: .9 });
  A('cheer', T.cheer, { d: 5, v: 1 }); A('firework', T.cheer); A('firework', T.cheer + .8, { v: .7 }); A('stamp', T.see + .1); A('horn', T.see + .2); [1.6, 3.2, 5].forEach(x => A('firework', T.see + x, { v: .4 })); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
