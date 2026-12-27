// The Server Smash — season 33 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { glow, makeFig, CAST } from './figs.js';
import { makePickaxe, makeStars } from './figs2.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeMayor } from './figs14m.js';
import { makeSnake, makeMoo } from './figs9.js';
import { makeGon, makeGoku } from './figs10.js';
import { makeOPM, makeHulk, makeBigBeam } from './figs11.js';
import { makeTrap } from './figs17c.js';
import { makeAuraFx, makeFoodTable } from './figs18.js';
import { makePlush, CHILL } from './figs19.js';
import { makeDebris } from './figs20.js';
import { makeSky } from './figs21.js';
import { makeBanHammer, makeCake, makeCannon, makeConfettiBlast } from './figs22.js';
import { makeSlash, makeChampCrown } from './figs26.js';
import { makeCore, addSuitParts, makeComet, curve, makeDisco } from './figs27.js';
import { makeRickyTower, openSuit } from './figs28.js';
import { makePartyHat } from './figs30.js';
import { makeDad, addTech, makeTechShield, addHeavy } from './figs31.js';
import { SEG, SPC, makeSnakyMech } from './figs32.js';
import { makePiece, makePond, makeFall, makeSlide, REDS, makeMineHill, makeRedBridge, makeBench, STAND, makeClue, makeOldSign, makeDeco, makeSeams, makeHeavyRing, makeBreath } from './figs33.js';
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
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const PP = [...Array(40)].map((_, i) => i && i < 32 ? +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2) : 0);
const sky = new THREE.Group(); scene.add(sky); sky.position.copy(N(0, 0));
const put = (m, x, z, y = 0, par = sky) => { const o = m.root || m; o.position.set(x, y, z); par.add(o); return m; };
const blue = makeSky(480, [[0, '#2f86e0'], [.42, '#8fd0ff'], [.56, '#dff2ff'], [1, '#7ab0e8']], 30), night = makeSky(480, [[0, '#1a1440'], [.4, '#5a3a9a'], [.52, '#e07ab0'], [1, '#2a1a4a']], 22), storm = makeSky(480, [[0, '#2a2a5a'], [.4, '#7a5a9a'], [.52, '#ffb48a'], [1, '#4a3a5a']], 24), voidS = makeSky(480, [[0, '#05040f'], [.4, '#160f36'], [.55, '#3a1a5a'], [1, '#070512']], 0);
[blue, night, storm, voidS].forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const HS = 4.4, HX = 92, HZ = -22, HY = -26, TW = [0, -16], TOPY = 18.4;
// the five pieces of the server, and where each one floats after the smash
const EXP = { T: [0, 0, 0], A: [-34, 10, -20], C: [-30, -8, 14], B: [32, -6, 14], M: [36, 13, -26] }, IS = {}, PCOL = { T: ['#ecd9ac', '#a8885a'], A: ['#58a83f', '#6a5a4a'], C: ['#7ac04a', '#6a5a4a'], B: ['#4a9a5a', '#5a5a4a'], M: ['#a08a6c', '#4a3a2a'] };
for (const k in EXP) { const g = new THREE.Group(); sky.add(g); IS[k] = g; g.add(makePiece(k, ...PCOL[k]), makeDeco(k)); }
const PONDS = { A: [-40, -23], C: [-42, 6], B: [42, 6] }, ponds = Object.entries(PONDS).map(([k, [x, z]]) => put(makePond(), x, z, 0, IS[k])), falls = [['A', -60.2, -20, -PI / 2], ['C', -60.2, 8, -PI / 2], ['B', 60.2, 8, PI / 2]].map(([k, x, z, r]) => { const f = put(makeFall(), x, z, .4, IS[k]); f.rotation.y = r; return f; });
const tower = put(makeRickyTower(), ...TW, 0, IS.T); tower.set(1); const sign = put(makeOldSign(), 0, -31, 0, IS.T), clue = put(makeClue(), TW[0], TW[1] + 4.75, 14.6, IS.T), bench = put(makeBench(), 0, 17, 0, IS.T), hill = put(makeMineHill(), 40, -25, 0, IS.M), trap = put(makeTrap(), 40, -14, .3, IS.M); (trap.root || trap).scale.setScalar(1.25);
const seams = put(makeSeams(), 0, 0), cracks = put(makeSeams(), 0, 0), redB = makeRedBridge(), rings = [makeHeavyRing('#ffd23a'), makeHeavyRing('#ff8a5a')]; scene.add(redB, ...rings);
const LAND = { A: [-13, 6], C: [-13, 15], B: [13, 13] }, slides = ['A', 'C', 'B'].map(k => { const [x, z] = PONDS[k], [ex, ey, ez] = EXP[k], [lx, lz] = LAND[k], a = V(x + ex, ey + .5, z + ez), b = V(lx, 1.8, lz), s = makeSlide(new THREE.CatmullRomCurve3([a, a.clone().lerp(b, .16).add(V(0, 11, 0)), a.clone().lerp(b, .5).setY(17 + ey * .5), a.clone().lerp(b, .84).setY(12), b], false, 'centripetal')); return put(s, 0, 0); });
const disco = put(makeDisco(), 0, 8), cake = put(makeCake(), -31, 18), food = put(makeFoodTable(), 39, 19), cans = [-1, 1].map(s => { const c = put(makeCannon(), s * 53, 20); c.scale.setScalar(1.2); c.tilt.rotation.z = s * -.45; return c; }); cake.set(0, 1); cake.scale.setScalar(.8); (food.root || food).scale.setScalar(1.3); (food.root || food).rotation.y = -.3;
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const hatOn = (f, c, y = 2) => { const h = makePartyHat(c); h.position.y = y; f.head.add(h); return h; };
const pHats = [], crownC = makeChampCrown(), PK = {};
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownC.position.y = 2; f.head.add(crownC); reg('ricky', f); } reg('dad', makeDad());
reg('steve', makeFig(CAST.steve)); reg('spider', makeFig(CAST.spider)); reg('goku', makeGoku()); reg('gon', makeGon()); reg('opm', makeOPM());
reg('own1', makeFig(CAST.owner)); reg('own2', makeFig({ ...CAST.owner, shirt: '#2f9e44', pants: '#1f4a2a', cape: '#f2cd37', skin: '#c99a6e' })); reg('own3', makeFig({ ...CAST.owner, shirt: '#d8691a', pants: '#5a2a14', cape: '#1d6fd6', skin: '#8a5a3a' })); reg('mayor', makeMayor());
reg('toast', makeDragon(), 'plush'); reg('moo', makeMoo(.24), 'moo'); reg('snaky', makeSnake(), 'snake'); reg('chill', makePlush(CHILL), 'plush'); reg('iron', makeIron());
['own2', 'own3', 'mayor'].forEach(n => { const m = makePickaxe(); m.rotation.set(PI / 2 + .3, 0, 0); ACT[n].f.arms[1].hand.add(m); PK[n] = m; });
[['steve', '#ff4fa0', 2], ['spider', '#ffd23a', 2], ['opm', '#2ab0ff', 2], ['own2', '#ff8a1a', 3.1], ['own3', '#e4231b', 3.1], ['own1', '#3fd05a', 3.1]].forEach(([n, c, y]) => pHats.push(hatOn(ACT[n].f, c, y)));
const heavy1 = addHeavy(ACT.ricky.f, ['#8a94a4', '#c8d0dc', '#5a6474'], 5), heavy2 = addHeavy(ACT.ricky.f, ['#f2b81a', '#ffd84a', '#e08a1a'], 7);
const st = [0, 1].map(i => { const f = makeFig(STAND); reg('st' + i, f); return addHeavy(f, i ? ['#c8d0dc', '#5a6474', '#8a94a4'] : ['#8a94a4', '#c8d0dc', '#5a6474'], 5); });
const tech = addTech(ACT.dad.f), shieldD = add(makeTechShield(6));
reg('hulk', makeHulk(), 'hulk'); const suit = openSuit(ACT.hulk.f), crk = addSuitParts(ACT.hulk.f);
const mech = add(makeSnakyMech()), breath = add(makeBreath(40)), slash = add(makeSlash()), giantH = new THREE.Group(); { const h = makeBanHammer(1.8); h.children[0].rotation.y = PI / 2; giantH.add(h); scene.add(giantH); }
// effects
const setI = (m, i, v, s, r = 0) => { O3.position.copy(v); O3.scale.setScalar(Math.max(1e-4, s)); O3.rotation.set(r, r * 1.3, 0); O3.updateMatrix(); m.setMatrixAt(i, O3.matrix); }, O3 = new THREE.Object3D();
const mats = makeDebris(scene, 60), rocks = makeDebris(scene, 70), core = add(makeCore('#ff8a2a', '#ffd23a', 1)), stars = add(makeStars()), auraR = makeAuraFx('#ffd23a', 7); scene.add(auraR); auraR.children[0].material.opacity = .08;
const sun = new THREE.Group(); { [['#ffffff', 1, 1], ['#fff0a0', .5, 1.35], ['#ffb03a', .3, 1.8], ['#ff5a2a', .16, 2.4]].forEach(([c, o, r], i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 24), new THREE.MeshBasicMaterial({ color: c, transparent: i > 0, opacity: o, depthWrite: !i, blending: i ? THREE.AdditiveBlending : THREE.NormalBlending })); sun.add(m); }); scene.add(sun); }
const BC = ['#ff4f6a', '#19d8d8', '#ffd23a', '#3fd05a', '#2a9aff', '#ff8a1a', '#c86aff', '#ff6ad0'], BM = BC.map(c => { const b = makeBigBeam(c, .8); scene.add(b); return b; }), comets = [0, 1, 2, 3].map(i => add(makeComet(['#19d8d8', '#ffd23a', '#7ff0ff', '#ff8a5a'][i], 1.3)));
const MN = 120, motes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.42, 1), glow('#ffe8b0', 2.2), MN); motes.frustumCulled = false; scene.add(motes);
const RC8 = ['#ff4f6a', '#ff9a2a', '#ffd83a', '#3fd05a', '#2a9aff', '#a85aff', '#ff6ad0'];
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
const face = (p, x, z, k = 1) => { p.ry = lerp(0, faceTo(p.x, p.z, x, z), k); return p; }, aimP = (p, k = 1) => { p.armR = [-1.6 * k, 0]; p.armL = [-1.45 * k, .1]; return p; };
const pl = t => placeAt(t);
// how far each piece has floated away: 0 joined up, 1 far away
function gone(k, t) { if (t < T.boom || k === 'T') return 0; const e = eo(clamp(seg(t, T.boom, T.boom + 1.1), 0, 1)), i = ['A', 'C', 'B'].indexOf(k); if (i >= 0) return e * (1 - up(t, T.cl[i] - .45, T.cl[i])); let m = lerp(1, .42, up(t, T.got - .1, T.got + 1)); m = lerp(m, 1.05, up(t, T.nolet + 1, T.nolet + 2.2)); return e * m * (1 - up(t, T.join - .4, T.join)); }
const DIP = () => [...T.cl, T.join], offCache = {};
function off(k, t) { if (k === 'W') return [0, 0, 0]; const s = gone(k, t), e = EXP[k], c = k.charCodeAt(0); let y = Math.sin(t * 1.1 + c) * .7 * Math.min(1, s * 2); if (k === 'T') { DIP().forEach((x, i) => { y -= (i > 2 ? 4 : 2) * pulse(t, x - .04, .55); }); y -= 3 * pulse(t, T.boom, .7); } const w = t > T.boom && t < T.boom + 1 ? Math.sin(t * 50 + c) * (T.boom + 1 - t) : 0, h = k === 'M' && inn(t, T.nolet + 1, T.nolet + 2.6) ? Math.sin(t * 44) * .5 : 0; return [e[0] * s + w + h, e[1] * s + y, e[2] * s]; }
const HOME = { ricky: ['T', 0, -12.6, TOPY], dad: ['T', 9, -2], own1: ['T', -8, 2], steve: ['A', -48, -10], spider: ['A', -40, -9], opm: ['A', -32, -10], moo: ['C', -51, 19], toast: ['C', -41, 20], snaky: ['C', -31, 18], goku: ['B', 32, 19], gon: ['B', 41, 20], chill: ['B', 50, 19], own2: ['M', 31, -9], own3: ['M', 40, -8], mayor: ['M', 49, -9] };
const PLAN = { ricky: [0, 11], dad: [7.5, 12], own1: [-7.5, 12], steve: [-14.5, 9], spider: [-15.5, 17], opm: [-9.5, 21], goku: [14.5, 9], chill: [15, 18], toast: [8.5, 21] }, TOPS = { gon: [3.2, -13.4], moo: [-3.3, -13.2], snaky: [0, -18] }, OPEN = { ricky: [0, 17], dad: [7, 16], own1: [-7, 15], steve: [-14, 14], spider: [14, 14], opm: [21, 12], goku: [28, 14], gon: [35, 12], own2: [-21, 12], own3: [-28, 13], mayor: [-35, 11], toast: [-17, 21], moo: [17, 21], snaky: [-8, 22], chill: [-27, 21] };
const PARTY = { ricky: [-4, 19], dad: [4.5, 19], own1: [13, 18], own2: [-13, 17], own3: [22, 16], steve: [-10, 9], spider: [-21, 13], goku: [10, 9], gon: [18, 6], opm: [-18, 4], mayor: [0, 11], toast: [25, 23], moo: [-21, 22], snaky: [-12, 24], chill: [16, 25] };
const FIGHT = { ricky: [20, 17], dad: [10, 21], own1: [2, 14], own2: [-6, 19], own3: [-13, 13], steve: [11, 10], spider: [-20, 19], goku: [22, 6], gon: [1, 5], opm: [-10, 5], mayor: [-27, 13], toast: [-33, 20], moo: [-17, 24], snaky: [30, 21], chill: [-2, 25] };
const TRAPX = 40, DIG = { own2: [29.5, -20.5], mayor: [40, -19], own3: [50.5, -20.5] }, GM = i => T.mined + .45 + i * .42, FT = () => [PP[26], T.fin];
const pullPt = (i, u) => slides[i].curve.getPointAt(clamp(u, 0, 1));

function hulkPose(p, t) {
  p.scale = HS; p.eyeOn = Math.floor(t * 6) % 23 !== 0; p.breakU = 0; p.spread = 0; p.melt = 0; p.bob = Math.sin(t * 2.1) * .1; p.armL = p.armR = -.15;
  if (pl(t) === 'void') { if (t < T.void - .1) return OFF; p.breakU = 1 - eo(clamp(seg(t, T.void - .1, T.void + 1.5), 0, 1)); p.scale = [1, 1.35, 1.8, 2.4, 3.2, 4.4].reduce((s, v, i, A) => i ? lerp(s, v, up(t, [...T.very, T.armor][i - 1] - .05, [...T.very, T.armor][i - 1] + .25)) : v, 1); p.ry = Math.sin(t * .5) * .15; const k = up(t, T.armor + .5, T.armor + .9); p.armL = p.armR = lerp(-.3, -2.3 + Math.sin(t * 9) * .15, k); p.spread = .15 + .6 * k; return p; }
  if (t < PP[8]) { if (t < PP[5] || t > T.only) return OFF; p.x = 0; p.z = -84; p.y = lerp(-118, -20, up(t, PP[5], PP[5] + 1.5)) - 90 * up(t, T.broke, T.only); const a = up(t, T.raise_ - .5, T.raise_ + .5), b = up(t, T.boom - .22, T.boom); p.armL = p.armR = lerp(lerp(-.3, -2.95, a), -1.15, b); p.lean = -.12 * a + .62 * b * (1 - up(t, T.boom + 1.2, T.boom + 2.2)); if (t > T.boom + 2) { p.armL = p.armR = -2.3 + Math.sin(t * 9) * .15; p.spread = .7; } return p; }
  if (t < PP[13]) { if (t < T.watch - 1.4) return OFF; p.z = -92; p.x = lerp(40, 30, up(t, T.watch - .4, PP[13])); p.y = lerp(-122, -34, up(t, T.watch - 1.3, T.watch - .3)); p.look = Math.sin(t * 1.7) * .7; p.nodH = .25; p.ry = 0; return p; }
  if (t < PP[24]) { if (t < T.nolet - .7) return OFF; const u = up(t, T.nolet - .6, T.nolet + .7), v = clamp(seg(t, T.join - .1, T.join + 1.7), 0, 1); p.x = 66; p.z = -96; p.y = lerp(-124, -34, u) - 130 * v * v; p.ry = -.12; p.armL = p.armR = lerp(-.4, -1.35, up(t, T.nolet + .5, T.nolet + 1)); p.lean = .22 * (1 - v) - .5 * v; p.roll = v * .5 + Math.sin(t * 30) * .012 * u; p.look = -.35; if (v > 0) { p.armL = p.armR = -2.6 + Math.sin(t * 22) * .3; p.spread = .8; } return p; }
  if (t < T.gi[0] - .5 || t > PP[30] + 3.2) return OFF; p.x = HX; p.z = HZ; p.ry = -1.0; p.y = [-92, -74, -56, HY].reduce((s, v, i) => lerp(s, v, up(t, T.gi[i] - .1, T.gi[i] + .32)), -122); const jolt = (x, d = .8, k = .2) => { p.lean -= k * pulse(t, x, d); p.roll += Math.sin(t * 40) * .03 * (inn(t, x, x + d) ? 1 : 0); }; p.lean = 0; p.roll = 0;
  if (t < PP[26]) { const k = up(t, T.came - .1, T.came + .3); p.armL = p.armR = lerp(-.4, -2.3 + Math.sin(t * 8) * .15, k); p.spread = .7 * k; p.bob += Math.abs(Math.sin(t * 7)) * .4 * k; return p; }
  HITS.forEach(([x, k]) => jolt(x, .8, k)); p.armL = -.7 + Math.sin(t * 2.3) * .25; p.armR = -.7 - Math.sin(t * 2.3) * .25; p.look = -.25 + Math.sin(t * 1.7) * .2; const pu = pulse(t, SHB - .55, 1.1); if (pu > 0) p.armR = lerp(p.armR, -1.6, pu); if (t > T.helm) { p.roll += Math.sin(t * 5) * .035; } if (t > T.twenty) { p.armL = p.armR = -.12 + Math.sin(t * 9) * .1; p.lean = .16 + Math.sin(t * 3) * .05; p.roll = Math.sin(t * 4) * .09; } if (t > PP[30]) { const u = clamp(seg(t, PP[30] + .1, PP[30] + 2.9), 0, 1); p.y -= 110 * u * u; p.armR = -2.7 + Math.sin(t * 13) * .35; } return p;
}
// the big hits of the last fight: [when, how hard]
const UH = [T.used + .95, T.used + 2.35, T.used + 3.75, T.used + 5.3], DC = T.same + 1.0, SHB = T.same + 2.6, DB = T.same + 4.5, HITS = [[T.core, .16], [UH[0], .3], [UH[1], .24], [UH[2], .12], [UH[2] + .7, .12], [UH[3], .2], [DC, .14], [DC + .2, .14], [DC + .4, .14], [DB, .3], [T.helm, .42], [T.blast + .1, .15], ...T.dn.map(x => [x + .05, .22])];
function ironP(p, t) {
  if (pl(t) === 'void') { if (t > T.void + 1) return OFF; p.y = 5 * up(t, T.void - .4, T.void + .8); p.armL = p.armR = [-2.4 + Math.sin(t * 8) * .1, .6]; return p; }
  if (t > T.helm + .02 && t < PP[30] + 3) { const v = HB(0, 11.9, .4), s = 3.5; p.abs = v; p.scale = s; p.ry = -1.0; p.look = Math.sin(t * 5) * .35; p.armL = p.armR = t < T.fifty ? [-2.5, .5] : [-.5, .9]; if (t > PP[30]) p.armR = [-2.7 + Math.sin(t * 13) * .4, .2]; return p; } return OFF;
}
function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, fig = ty === 'fig', cr = () => fig ? cheerA(p, t, k) : glad(p, n, t, k), at2 = (a, y = 0) => { p.x = a[0]; p.z = a[1]; p.y = y; return p; };
  const p = { x: 0, z: 0, y: 0, ry: 0, is: 'W', armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25;
  if (ty === 'hulk') return hulkPose({ ...p, armL: 0, armR: 0, look: 0, lean: 0, roll: 0 }, t); if (n === 'iron') return ironP(p, t); if (pl(t) === 'void') return OFF;
  if (n[0] === 's' && n[1] === 't' && n.length === 3) { const i = +n[2], a = T[i ? 'f2' : 'f1'] - .1; if (t < (i ? a : a) || t > T.fuse) return OFF; const s = i ? 1 : -1, u = eo(clamp(seg(t, a, a + .5), 0, 1)), w = up(t, T.fuse - .7, T.fuse); at2([s * lerp(11.5, .4, w), 13], 16 * (1 - u) + 9 * w + 1.5 * Math.sin(t * 2 + i) * .3); p.y += .6; p.is = 'T'; p.armL = [0, .5]; p.armR = [0, .5]; p.roll = 0; p.look = 0; p.ry = w * 6.28 * s; return p; }
  const H0 = HOME[n]; if (!H0) return OFF; const isl = H0[0], home = () => { p.is = isl; return at2([H0[1], H0[2]], H0[3] || 0); }, IX = Object.keys(HOME).filter(m => HOME[m][0] === isl).indexOf(n), onM = isl === 'M', wat = 'ACB'.includes(isl);
  if (t < PP[2]) { at2(OPEN[n]); p.ry = -p.x * .012; return fig ? wave(p, t, k) : cr(); }
  if (t < PP[5]) { home(); if (n === 'ricky') { p.sit = 1; p.y += .2; p.armL = p.armR = t > T.rel && t < T.dance ? [-2.7, -.5] : [-.3, .5]; return p; } if (n === 'dad' || n === 'own1') { p.sit = 1; p.ry = n === 'dad' ? -.35 : .35; p.armL = p.armR = [-.35, .5]; if (t > T.three + 1) return wave(p, t, k); return p; } if (n === 'steve' || n === 'spider') return discoP(p, t, k); if (n === 'opm') return clap(p, t, k); return t > T.three ? cr() : k % 2 && fig ? wave(p, t, k) : p; }
  if (t < PP[8]) { home(); if (t < T.boom) { if (t < PP[5] + .7) return p; if (n === 'ricky') p.nod = -.2; face(p, 0, -84, .9); return fig ? scared(p, t, k) : (p.y += Math.abs(Math.sin(t * 12 + k)) * .5, p); } const u = clamp(seg(t, T.boom, T.boom + 1), 0, 1); if (u < 1) { p.y += Math.sin(u * PI) * (9 + k % 4 * 2); p.roll = Math.sin(u * PI) * .5 * (k % 2 ? 1 : -1); p.armL = p.armR = [-2.6, .9]; return p; } if (t < T.work - .2) { if (t < T.only) return fig ? scared(p, t, k) : p; return fig ? huh(p) : p; } p.ry = isl === 'T' ? Math.sin(t + k) * .8 : clamp(-(p.x) * .03, -1.1, 1.1); return fig ? (n === 'ricky' ? raiseP(p, t, k) : wave(p, t, k)) : cr(); }
  const TPOS = () => { p.is = 'T'; if (TOPS[n]) { at2(TOPS[n], TOPY); p.top = 1; return p; } return at2(PLAN[n]); };
  if (t < PP[11] && !onM) {
    if (t < PP[9]) { home(); if (n === 'ricky') { if (t < T.notice) { p.ry = Math.sin((t - PP[8]) * 1.6) * 1.1; p.armR = [-2.0, -.75]; return p; } p.ry = t > T.water ? 0 : .7; p.y += t < T.notice + .5 ? 1.5 * pulse(t, T.notice, .5) : 0; p.armR = [-1.7, .5]; p.armL = [-1.7, .5]; return t > T.water ? cr() : p; } return fig && k % 2 ? wave(p, t, k) : p; }
    if (!wat) { if (t < T.met - .4) { home(); if (n === 'ricky' || t > T.jump) { if (n !== 'ricky') p.ry = k % 2 ? .8 : -.8; return t > T.conn ? cr() : n === 'ricky' ? raiseP(p, t, k) : p; } return p; } TPOS(); p.ry = n === 'own1' ? -.6 : n === 'dad' ? .6 : 0; return cr(); }
    const j = 'ACB'.indexOf(isl), J = T.sp[j] - .72 + IX * .16, [px, pz] = PONDS[isl]; home(); if (t < J) { p.ry = faceTo(p.x, p.z, px, pz) * .6; return t > J - .8 && fig ? cr() : p; } if (t < T.ride - .5) { const u = clamp(seg(t, J, J + .72), 0, 1); p.x = lerp(p.x, px + (IX - 1) * 4, u); p.z = lerp(p.z, pz, u); p.y = Math.sin(u * PI) * 11 - 1.2 * (u >= 1); p.armL = p.armR = [-2.8, .7]; p.ry = 0; if (u >= 1) { p.y = -2.6 + Math.sin(t * 5 + k) * .5; return p; } p.roll = fig ? u * PI * 2 * (IX === 1 ? 1 : 0) : 0; return p; }
    const a = T.ride - .5 + IX * .3, b = a + 2.0; if (t < a) { p.x = px + (IX - 1) * 4; p.z = pz; p.y = -2.6; return p; } if (t < b) { const u = seg(t, a, b), q0 = pullPt(j, u), q1 = pullPt(j, Math.min(1, u + .02)); p.is = 'W'; p.x = q0.x; p.y = q0.y - 2.2; p.z = q0.z; p.ry = Math.atan2(q1.x - q0.x, q1.z - q0.z); if (fig) p.sit = 1; p.armL = p.armR = [-2.8 + Math.sin(t * 14 + k) * .25, .5]; return p; }
    const G = PLAN[n] || { gon: [18, 15], moo: [-17, 22], snaky: [-3, 23] }[n], u = clamp(seg(t, b, b + .6), 0, 1); p.is = 'T'; p.x = lerp(LAND[isl][0], G[0], u); p.z = lerp(LAND[isl][1], G[1], u); p.y = Math.sin(u * PI) * 4; p.ry = -p.x * .04; return cr();
  }
  if (t < PP[24] && !onM) {
    TPOS(); if (p.top) { if (t > T.boom && t < T.back - .2) { p.ry = [-.4, .4, 0][k % 3]; if (inn(t, T.clue, PP[21])) { p.nod = .5; return p; } if (inn(t, T.cl[0], PP[16]) || t > T.join + .3 || inn(t, T.f1, PP[23])) return cr(); if (t < T.scared && n === 'gon') return huh(p); if (!fig) p.x += Math.sin(t * 34 + k) * .09; return fig ? scared(p, t, k) : p; } return cr(); }
    p.ry = -p.x * .02; if (inn(t, PP[21], T.tm - .16) && n !== 'ricky') { const Z = { dad: [4.6, 3], own1: [-4.6, 3], toast: [19, 21], opm: [-18.5, 20], spider: [-21, 14], steve: [-19, 7], goku: [19, 7], chill: [23, 15] }[n]; if (Z) at2(Z); }
    if (t < PP[13]) { if (t > T.watch) { p.ry = faceTo(p.x, p.z, 30, -92) * .75; return fig ? scared(p, t, k) : p; } if (t > PP[12]) { p.ry = faceTo(p.x, p.z, 70, -40) * .7; return n === 'ricky' ? aim1(p) : p; } if (n === 'ricky') { p.armR = [-1.9 + Math.sin(t * 5) * .4, .1]; p.armL = [-.9, .4]; p.nod = Math.sin(t * 6) * .06; return p; } p.ry = faceTo(p.x, p.z, 0, 11) * .35; p.nod = Math.max(0, Math.sin(t * 7 + k)) * .12; return p; }
    if (t < PP[14]) { if (n === 'ricky') { const s = .8 + .5 * Math.sin(t * 5); p.armL = p.armR = [-1.4, s]; return p; } return t > T.ten && fig ? huh(p) : p; }
    if (t < T.wear - .2) { if (n === 'ricky') return t < T.craft - .1 ? (p.armL = p.armR = [-1.5, .4 + .2 * Math.sin(t * 6)], p) : work(p, t, k); const a = T.gather + (k % 5) * .35, u = (t * .55 + k * .3) % 1, on = inn(t, T.gather - .6, T.craft + .8); p.x *= 1.05 + (on ? .25 * Math.abs(Math.sin(u * PI)) : 0); face(p, 0, 17, .8); if (on) return t > a ? aimT(p, t, k) : run(p, t, k); return clap(p, t, k); }
    if (t < PP[16]) { if (n === 'ricky') { at2([0, 13]); if (t < PP[15]) { p.armL = p.armR = [-.4, .55]; if (t > T.wear + .7) p.armR = p.armL = [-1.2 - 1.2 * Math.abs(Math.sin(t * 5)), .7]; return p; } T.cl.forEach((x, i) => { const s = i ? T.cl[i - 1] + .06 : x - .75, u = seg(t, s, x); if (u > 0 && u < 1) p.y = Math.sin(u * PI) * (i ? 5 : 12); }); p.armL = p.armR = p.y > .1 ? [-2.7, .7] : [-.5, .8]; p.legs = [0, 0]; return p; } if (t < PP[15]) return t > T.wear + .4 ? cr() : p; if (t < T.cl[0]) return fig ? huh(p) : p; T.cl.forEach(x => { p.y += 2.5 * pulse(t, x, .4); }); return t > T.cl[2] + .3 ? cr() : p; }
    if (t < PP[19]) { if (n === 'ricky') at2([-1, 13]); face(p, 70, -20, .7); return t > T.lit ? cr() : fig && k % 2 ? wave(p, t, k) : p; }
    if (t < PP[20]) { if (t < T.nolet) return cr(); face(p, 66, -60, .7); if (inn(t, T.nolet + 1, T.nolet + 1.8)) p.y += 1.5 * pulse(t, T.nolet + 1, .5); return fig ? scared(p, t, k) : p; }
    if (t < PP[21]) { if (n === 'ricky' && t > T.clue - .1) { at2([-6.5, 3]); p.ry = PI + faceTo(-6.5, 3, 0, -10) * 0 - .55; p.nod = -.25; p.y += 1.6 * pulse(t, T.clue, .5); p.armR = [-2.35, .05]; return p; } if (t < T.clue) { const s = Math.sin(t * 1.6 + k * 2); p.x += s * 2.5; p.ry = Math.cos(t * 1.6 + k * 2) > 0 ? 1.2 : -1.2; walkA(p, t, k, .4); p.armR = [-2, -.75]; p.nod = .2; return p; } p.x = Math.sign(p.x || 1) * (Math.abs(p.x) + 2.5); p.z += 1; p.ry = PI + (p.x > 0 ? -1 : 1) * -.5; return t > T.there + .5 ? cr() : p; }
    if (t < PP[23]) { if (n === 'ricky') { at2([0, 12]); if (t < T.fuse - .1) { if (t < PP[22]) { at2([0, 15]); p.armL = p.armR = [-1.7, .9]; return p; } at2([0, 16]); p.armL = p.armR = lerpA([-1.7, 1.1], [-1.5, -.3], up(t, T.fuse - .7, T.fuse - .1)); return p; } at2([0, 13]); if (t < T.tb) { if (t > T.no[0] - .1) { p.look = Math.sin((t - T.no[0]) * 22) * .55; p.armL = p.armR = [-1.3 + Math.sin(t * 20) * .1, .5]; } else p.armL = p.armR = [-.5, .7]; return p; } p.armL = p.armR = [-2.6, .8]; p.y = Math.abs(Math.sin(t * 5)) * .6; return p; } if (t > PP[22] && t < T.fuse - .7) return fig ? work(p, t, k) : cr(); face(p, 0, 10, .6); if (t > T.tm - .16) p.x = Math.sign(p.x || 1) * (Math.abs(p.x) + 2.2); return t > T.fuse ? (inn(t, T.no[0], T.tb) ? p : cr()) : fig ? clap(p, t, k) : p; }
    if (n === 'ricky') { at2([4, 13]); const u = seg(t, T.join - 1.15, T.join); if (u > 0 && u < 1) p.y = Math.sin(u * PI) * 26; p.armL = p.armR = p.y > .1 ? [-2.8, .7] : [-.5, .9]; return t > T.back ? raiseP(p, t, k) : p; } if (t < T.join) { p.nod = -.2; return fig ? huh(p) : p; } p.y += 3 * pulse(t, T.join, .5); return t > T.join + .5 ? cr() : p;
  }
  if (t < PP[24]) {   // the three in the mine
    home(); if (t < PP[16]) { if (inn(t, T.nowater - .4, PP[13])) { p.ry = -.5; return t > T.watch ? scared(p, t, k) : huh(p); } p.ry = -.6; return wave(p, t, k); } const mid = n === 'own2' ? 0 : n === 'mayor' ? 1 : 2;
    if (t < PP[17]) { if (t < T.trap - .9) { p.ry = PI * .9; return walkA(p, t, k, .2); } at2([40 + (mid - 1) * 7.5, -7]); p.ry = PI + (mid - 1) * .4; if (n === 'mayor') { const u = clamp(seg(t, T.trap - .8, T.trap), 0, 1); p.x = 40; p.z = lerp(-6, -10.6, u); if (u < 1) return walkA(p, t, k, .6); const w = seg(t, T.trap + .1, T.trap + 1); if (w < 1) { p.lean = .35 * Math.sin(w * 14) * (1 - w); p.armL = p.armR = [-1.6 + Math.sin(t * 26) * .5, 1.2]; return p; } p.z = lerp(-10.6, -6.5, up(t, T.trap + 1, T.trap + 1.5)); return scared(p, t, k); } return t > T.trap ? scared(p, t, k) : p; }
    if (t < T.mined + .1) { const a = PP[17] + .15 + mid * .42, u = clamp(seg(t, a, a + .85), 0, 1), D = DIG[n]; at2([lerp(40 + (mid - 1) * 7.5, D[0], u), lerp(-7, D[1], u)]); p.y = Math.sin(u * PI) * 11; p.ry = PI; p.armL = p.armR = u > 0 && u < 1 ? [-2.7, .6] : [-.3, .3]; return p; }
    if (t < PP[18]) { at2(DIG[n]); p.ry = PI + (n === 'own2' ? .25 : n === 'own3' ? -.25 : 0); const last = t > GM(9) + .3; if (last) { p.ry = 0; return cr(); } const s = (t - T.mined - .45) / .42 * PI; p.armR = [-1.5 - 1.4 * Math.abs(Math.cos(s + mid * .8)), 0]; p.armL = [-1.2, -.2]; p.lean = .1; return p; }
    if (t < PP[19]) { at2([H0[1] - 8 + mid, -8 + mid]); p.ry = -.7; return t > T.lit - .2 ? cr() : fig ? clap(p, t, k) : p; } if (t < T.nolet + .5) return cr(); if (t < T.join) { p.ry = PI * .85; p.x += inn(t, T.nolet + 1, T.nolet + 2) ? Math.sin(t * 20) * .3 : 0; if (t > PP[21]) p.ry = -.6; return scared(p, t, k); } p.y += 4 * pulse(t, T.join, .5); p.ry = -.3; return t > T.join + .5 ? cr() : p;
  }
  // the party, and the last fight
  if (t < T.gi[0] - .3) { at2(PARTY[n]); p.ry = -p.x * .012; if (t < T.first) return cr(); return fig ? discoP(p, t, k) : (cr(), p.roll = Math.sin(t * 7.8 + k) * .12, p); }
  if (t < PP[30] + 2.2) { const F = FIGHT[n]; at2(PARTY[n]); if (t < PP[26]) { face(p, HX, HZ, .9); const u = up(t, T.came + .6, PP[26]); p.x = lerp(p.x, F[0], u); p.z = lerp(p.z, F[1], u); return u > 0 && u < 1 && fig ? run(p, t, k) : fig ? scared(p, t, k) : p; } at2(F); p.ry = faceTo(p.x, p.z, HX - 12, HZ + 8); { const G = PARTY[n], u = up(t, PP[30] + 1.3, PP[30] + 2.2); if (u > 0) { p.x = lerp(F[0], G[0], u); p.z = lerp(F[1], G[1], u); p.ry = lerp(p.ry, 0, u); return fig ? run(p, t, k) : p; } }
    if (n === 'ricky') { if (t < T.core - .5) return raiseP(p, t, k); if (t < T.used + .2) return aimP(p); if (t < PP[27]) { const h = UH.findIndex(x => t < x + .35), x = UH[h < 0 ? 3 : h]; p.y += 2.5 * pulse(t, x - .8, .8); return swingAt2(p, t, x); } }
    if (n === 'dad' && inn(t, PP[27] - .1, PP[28])) { if (inn(t, SHB - .7, SHB + .7)) { p.armL = p.armR = [-1.55, .3]; p.lean = -.12 * pulse(t, SHB, .4); return p; } if (t < T.same - .3) return raiseP(p, t, k); return aimP(p); }
    if (inn(t, T.helm - .75, T.helm + .3) || inn(t, T.blast - .1, T.twenty)) return fig ? aimP(p) : cr(); if (inn(t, T.helm + .4, PP[29]) || t > T.twenty + .4) return cr(); return t < T.used || k % 2 ? cr() : fig ? raiseP(p, t, k) : p; }
  at2(PARTY[n]); p.ry = -p.x * .012; if (t > PP[31]) return fig ? wave(p, t, k) : cr(); return fig ? discoP(p, t, k) : (cr(), p.roll = Math.sin(t * 7.8 + k) * .12, p);
}
const raiseP = (p, t, k) => { p.armR = [-2.75 + Math.sin(t * 7 + k) * .12, .1]; p.armL = [-.5, .9]; p.y = (p.y || 0) + Math.abs(Math.sin(t * 7 + k)) * .4; return p; }, aim1 = p => { p.armR = [-1.6, 0]; p.armL = [-.4, .8]; return p; }, aimT = (p, t, k) => { const s = Math.sin(t * 6 + k); p.armL = p.armR = [-1.4 - .8 * Math.max(0, s), .1]; return p; }, lerpA = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)], swingAt2 = (p, t, x) => { const a = up(t, x - .7, x - .25), b = up(t, x - .2, x); p.armR = p.armL = [lerp(lerp(-.4, -3.0, a), -1.2, b), 0]; p.lean = -.14 * a + .32 * b; return p; };
const W3 = (p, t) => { if (p.vis === false) return HIDE; if (p.abs) return { ...p, x: p.abs.x, y: p.abs.y, z: p.abs.z }; const o = off(p.is || 'W', t), v = N(p.x + o[0], p.z + o[2], (p.y || 0) + o[1]); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return f.arms ? (f.arms[i].hand).localToWorld(V(0, dy, 0)) : f.root.position.clone().add(V(0, 5, 0)); };
const HB = (x, y, z) => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.body.localToWorld(V(x, y, z)); }, HA = (i, y = -9.5) => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.arms[i].localToWorld(V(0, y, 0)); };
const poseHulk = (r, t0) => { const h = ACT.hulk.f; h.pose({ ...W3({ ...r, is: 'W' }, t0), t: t0 }); if (r.vis === false) return; h.head.rotation.x = r.nodH || 0; h.head.rotation.y = r.look || 0; h.arms[0].rotation.z = -(r.spread || 0); h.arms[1].rotation.z = r.spread || 0; };
const crv = pts => new THREE.CatmullRomCurve3(pts, false, 'centripetal');
const fit = pts => { const c = crv(pts), o = []; for (let i = 0; i < SEG; i++) o.push(c.getPointAt(1 - i / (SEG - 1))); return o; };
const trail = (pts, hd, s) => { const c = crv(pts), L = c.getLength(), d0 = c.getTangentAt(0), o = []; for (let i = 0; i < SEG; i++) { const a = hd * L - i * SPC * s; o.push(a < 0 ? pts[0].clone().addScaledVector(d0, a) : c.getPointAt(Math.min(1, a / L))); } return o; };
const mixR = (A, B, w, lag = .5) => A.map((a, i) => a.clone().lerp(B[i], ss(clamp(w * (1 + lag) - lag * i / (SEG - 1), 0, 1))));
// a coil with a raised head. o.at: [x, y, z] the head strikes there, o.k how far
function coil(x, z, s, t, ry = 0, o = {}) { const pts = [], dx = Math.sin(ry), dz = Math.cos(ry), back = Math.atan2(-dz, -dx), n = 13, R = 6 * s; for (let i = 0; i <= n; i++) { const u = i / n, a = back - 1.45 * PI * 2 * (1 - u), r = R * (1 - .12 * u); pts.push(N(x + Math.cos(a) * r, z + Math.sin(a) * r, 1.6 * s + u ** 3 * 3.4 * s)); } const sw = Math.sin(t * (o.fr || 1.6)) * (o.sw ?? .8) * s, H = (o.h || 1) * s, nk = [N(x - dx * 1.5 * s + dz * sw * .5, z - dz * 1.5 * s, 8.4 * H), N(x + dx * 1 * s + dz * sw, z + dz * 1 * s, 12.6 * H + Math.sin(t * 2.1) * .4 * s), N(x + dx * 6.4 * s + dz * sw * 1.3, z + dz * 6.4 * s, 13 * H + Math.sin(t * 2.1 + .5) * .5 * s)]; if (o.k) { const e = Nc(...o.at), a = nk[0]; nk[2].lerp(e, o.k); nk[1].lerp(a.clone().lerp(e, .5).add(V(0, 3 * s, 0)), o.k); } pts.push(...nk); return fit(pts); }
const mouth = m => { m.head.updateWorldMatrix(true, false); return m.head.localToWorld(V(0, -.2, 6)); };

// ============ state ============
const LOOK = { sky: ['#fff4e0', 2.6, 3.0, .6, .5], storm: ['#ffc0a0', 2.0, 2.4, .5, .5], party: ['#ffd0e8', 1.9, 2.6, .5, .75], void: ['#c0a8ff', 1.3, 1.5, .32, .25] };
const isStorm = t => inn(t, PP[5], T.broke + .6) || inn(t, T.watch, PP[13]) || inn(t, T.nolet, T.join), isParty = t => t >= PP[24];
function state(t0) {
  const t = q(t0), sh_ = shotAt(t0), vd = pl(t0) === 'void', sk = !vd, pa = isParty(t0), sm = sk && isStorm(t0), [kc, ki, so, env, hl] = LOOK[vd ? 'void' : pa ? 'party' : sm ? 'storm' : 'sky'];
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = so; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl);
  sky.visible = sk; blue.visible = sk && !pa && !sm; night.visible = pa; storm.visible = sm; voidS.visible = vd; DESK.forEach(o => o.visible = false);
  for (const k in IS) { const o = off(k, t0); IS[k].position.set(...o); }
  ponds.forEach(p => p.set(t0)); falls.forEach((f, i) => { f.visible = gone('ACB'[i], t0) > .2; f.set(t0); }); seams.visible = false; const jg = pulse(t0, T.join - .1, 2.2) + .6 * pulse(t0, T.back, 1.6); seams.set(Math.min(1, jg), t0); cracks.set(inn(t0, T.boom - .02, T.boom + .5) ? 1 : 0, t0);
  tower.scale.setScalar(1); clue.set(inn(t0, T.clue, PP[22]) ? .75 + .25 * Math.sin(t0 * 10) : 0); clue.scale.setScalar(1 + .16 * up(t0, T.there, T.there + .3) * (t0 < PP[21] ? 1 : 0)); bench.visible = inn(t0, PP[14], T.wear - .2); trap.open(up(t0, T.trap - .05, T.trap + .15)); 
  slides.forEach((s, i) => s.set(t0, sk && t0 > PP[10] && t0 < T.cl[i] ? up(t0, PP[10] + .3 + i * .5, T.conn + .4 + i * .15) * (1 - up(t0, T.cl[i] - .4, T.cl[i])) : 0));
  // the redstone: in the wall, then hopping out, then into the bridge
  { const a = V(...off('M', t0)), A0 = N(20 + a.x + .5, -14 + a.z, a.y + .3), B0 = N(20, -12, .3 + off('T', t0)[1]), k = sk && t0 > PP[18] ? up(t0, PP[18] + .4, T.lit) * (1 - up(t0, T.nolet + .9, T.nolet + 1.4)) : 0; redB.draw(A0, B0, k, t0 > T.lit ? 1 : .15, t0); hill.gem.forEach((m, i) => { const g = GM(i), [x, y] = REDS[i], e = t0 - g; m.visible = t0 < T.lit + .3 && sk; m.scale.setScalar(1); m.rotation.y = t0 * (e > 0 ? 3 : .4) + i; if (e < 0) { m.position.set(x, y, -1); return; } const u = eo(clamp(e / .6, 0, 1)), R = [(i - 4.5) * 2.9, 13 + Math.sin(t0 * 3 + i) * .5, 10]; m.position.set(lerp(x, R[0], u), lerp(y, R[1], u) + Math.sin(u * PI) * 3, lerp(-1, R[2], u)); if (t0 > PP[18]) { const w = up(t0, PP[18] + .2 + i * .06, T.lit - .1 + i * .02), tg = A0.clone().lerp(B0, (i + .5) / 10).sub(N(40 + a.x, -25 + a.z, a.y)); m.position.lerp(tg.add(V(0, 2.4, 0)), w); m.scale.setScalar(1 - .45 * w); } }); }
  disco.visible = pa && (t0 < T.gi[0] - .2 || t0 > PP[30] + 1.6); if (disco.visible) disco.set(t0, t0 < T.gi[0] ? up(t0, PP[24], PP[24] + .5) : up(t0, PP[30] + 1.6, PP[30] + 2.2)); [cake, food, ...cans].forEach((o, i) => (o.root || o).visible = pa && (i < 2 || t0 < T.gi[0] || t0 > PP[30] + 1.6)); cake.set(t0, 1); pHats.forEach(h => h.visible = pa); cans.forEach(c => { c.tilt.scale.y = 1 - .25 * Math.abs(Math.sin(t0 * 6)); });
  // the heavy armor
  heavy1.set(sk && t0 < PP[20] ? 5 * eo(clamp(seg(t0, T.wear - .1, T.wear + .8), 0, 1)) * (inn(t0, T.wear - .1, PP[20]) ? 1 : 0) : 0); heavy2.set(inn(t0, T.fuse, PP[24]) ? 7 * eo(clamp(seg(t0, T.fuse, T.fuse + .7), 0, 1)) : 0); st.forEach((s, i) => { const a = T[i ? 'f2' : 'f1']; s.set(5 * eo(clamp(seg(t0, a, a + .6), 0, 1))); }); Object.values(PK).forEach(m => m.visible = inn(t0, PP[17], GM(9) + .3)); tech.set(inn(t0, PP[27], T.fin) ? up(t0, PP[27] + .2, PP[27] + 1.1) : 0, t0);
  // the cast; the giant first, because Iron Man sits in it
  poseHulk(actorPose('hulk', t), t0); Object.entries(ACT).forEach(([n, a]) => { if (a.type === 'hulk') return; const r = actorPose(n, t); a.f.pose({ ...W3(r, t0), t: t0, blink: r.blink || (blink(t, a.k) && a.type === 'fig') }); if (r.scale) a.f.root.scale.setScalar(r.scale); });
  const hv = ACT.hulk.f.root.visible, h = ACT.hulk.f, W0 = t0 > T.helm; suit.F.forEach(m => m.visible = false); suit.core.visible = !(pa && hv); h.head.visible = hv; { const e = t0 - T.helm; if (e > 0 && hv) { h.head.position.set(-2 + 9 * e, 13 + 15 * e - 11 * e * e, .3 - 3 * e); h.head.rotation.set(e * 5, e * 3, e * 6); h.head.visible = e < 2.2; } else h.head.position.set(0, 13, .3); }
  const ST = stab(t0); crk.set(t0, { gone: !hv || !pa, hole: 0, sockets: 0, cracks: t0 < T.core ? 0 : ST > .8 ? 2 : ST > .4 ? 4 : 6, sparks: t0 > T.fifty }); core.visible = hv && pa; if (core.visible) { core.position.copy(HB(0, 10.6, 3.3)); core.scale.setScalar(4.4 * (1 + .1 * Math.sin(t0 * 9)) * (t0 > T.twenty ? .75 : 1)); core.set(t0, ST < .6 ? 1.2 : .3); }
  // beams: [from, to, start, end, width]
  { BM.forEach(b => b.visible = false); const C = pa && hv ? HB(0, 10.6, 3.6) : null, sh = (i, n, a, b, w = 1, tg = C) => { if (!C || !inn(t0, a, b)) return; const A = handOf(n); BM[i].update(A, tg, w * up(t0, a, a + .08) * (1 - up(t0, b - .15, b)), t0); }; sh(0, 'ricky', T.core - .25, T.core + .75, 1.6); sh(1, 'dad', DB - .3, DB + 1.1, 2); const all = ['ricky', 'dad', 'own1', 'goku', 'steve', 'gon', 'own2', 'spider']; all.forEach((n, i) => { sh(i, n, T.helm - .6 + i * .03, T.helm + .2, 1.1, C && HB(0, 13.6, 1.5)); sh(i, n, T.blast - .05 + i * .04, T.twenty + .1, .9 + .5 * T.dn.reduce((s, x) => s + pulse(t0, x, .3), 0)); }); }
  // Ricky's things from before: the ban hammer, a slash of the Aura Sword, the Snaky Mech, a homing blast
  { const x = UH[0], v = inn(t0, x - .95, x + .7); giantH.visible = v; if (v) { const a = up(t0, x - .28, x), kk = eo(clamp(seg(t0, x - .95, x - .5), 0, 1)) * (1 - up(t0, x + .4, x + .7)); giantH.position.copy(N(HX - 34, HZ + 12, lerp(38, 43, a))); giantH.rotation.set(0, 0, lerp(PI + .6, PI / 2 + .05, a)); giantH.scale.setScalar(1.15 * kk + .001); } }
  { const u = seg(t0, UH[1] - .5, UH[1] + .15); slash.fade(u > 0 && u < 1 ? 1 - Math.max(0, u - .8) * 5 : 0); if (u > 0 && u < 1) { slash.position.copy(ACT.ricky.f.root.position).add(V(4, 9, 0)).lerp(HB(0, 10.6, 5), u); slash.rotation.set(0, -.15, .15 * Math.sin(t0 * 9)); slash.scale.setScalar(.7 + u * 1.1); } }
  { const a = UH[2] - 1.1, b = UH[2] + 1.6, k = pa ? up(t, a, a + .4) * (1 - up(t, b - .3, b)) : 0, v = k > .02; mech.root.visible = v; if (v) { const f = inn(t0, UH[2] - .35, UH[2] + 1.1) ? 1 : 0, s = 1.35 * k, M = coil(26, -5, s, t, 1.9, { h: 1.1, sw: .3 }); mech.draw(i => M[i], s, t0, { open: f * .9, hack: 0, glitch: 0 }); mech.root.updateMatrixWorld(true); } breath.visible = false; if (v && inn(t0, UH[2] - .4, UH[2] + 1.2)) breath.draw(mouth(mech), HB(0, 9.5, 4), up(t0, UH[2] - .4, UH[2] - .05) * (1 - up(t0, UH[2] + .9, UH[2] + 1.2)), t0, 2.1); }
  comets.forEach((c, i) => { c.visible = false; if (!pa || !hv) return; const go = (A, B, a, b, side) => { if (!inn(t0, a, b + .25)) return; const cv = new THREE.CatmullRomCurve3([A, A.clone().lerp(B, .35).add(V(0, 14 + side * 7, side * 16)), A.clone().lerp(B, .7).add(V(0, 9 - side * 6, side * 9)), B]); c.draw(cv, clamp(seg(t0, a, b), 0, 1), .3, 1 - up(t0, b, b + .25), t0); }; const B = HB((i - 1.5) * 1.8, 9.5 + i % 2 * 2, 3); if (i === 1) go(ACT.ricky.f.root.position.clone().add(V(2, 7, 0)), HB(0, 10.6, 3.5), UH[3] - 1, UH[3], 1); go(ACT.dad.f.root.position.clone().add(V((i - 1.5) * 1.4, 8, 0)), B, DC - .9 + i * .13, DC + i * .13, [1, -.5, .5, -1][i]); });
  { const k = up(t0, SHB - .75, SHB - .45) * (1 - up(t0, SHB + .7, SHB + 1)); shieldD.visible = k > .02; if (k > .02) { const D = ACT.dad.f.root.position, a = faceTo(FIGHT.dad[0], FIGHT.dad[1], HX, HZ); shieldD.position.copy(D).add(V(Math.sin(a) * 4, 5.5, Math.cos(a) * 4)); shieldD.rotation.set(0, a, 0); shieldD.set(t0, k, pulse(t0, SHB - .02, .4)); } if (hv && inn(t0, SHB - .15, SHB + .45)) BM[5].update(HA(1, -9), ACT.dad.f.root.position.clone().add(V(4.5, 6, -2)), 1.7, t0); }
  // materials to the bench, rubble from the smash
  { const on = sk && inn(t0, T.gather - .2, T.craft - .05); for (let i = 0; i < mats.n; i++) { let s = 0, v = V(0, -500, 0); if (on && i < 60) { const G = Object.entries(PLAN).filter(e => e[0] !== 'ricky'), [n, [x, z]] = G[i % G.length], a = T.gather + (i / 60) * (T.craft - .7 - T.gather), u = seg(t0, a, a + .8); void n; if (u > 0 && u < 1) { v = N(lerp(x, 0, u), lerp(z, 17, u), 5 + Math.sin(u * PI) * 8); s = 1.1; } } mats.set(i, v, t0 * 5 + i, s); } mats.done(on); }
  { const on = sk && inn(t0, T.boom, T.boom + 2.6); for (let i = 0; i < 70; i++) { let s = 0, v = V(0, -500, 0); if (on) { const e = t0 - T.boom, a = hash(i * 3) * 6.28, x = (hash(i) - .5) * 100, z = -30 + hash(i + 9) * 55; v = N(x + Math.cos(a) * 14 * e, z + Math.sin(a) * 10 * e, 2 + (22 + hash(i + 7) * 22) * e - 21 * e * e); s = 1 + hash(i + 3) * 1.4; } rocks.set(i, v, t0 * 6 + i, s); } rocks.done(on); }
  rings.forEach((r, i) => { r.visible = false; const E = i ? [[T.join, 100]] : T.cl.map(x => [x, 62]); E.forEach(([x, S]) => { const u = seg(t0, x, x + (i ? 1.5 : .9)); if (u > 0 && u < 1) r.draw(ACT.ricky.f.root.position.clone().add(V(0, .9, 0)), u, S); }); });
  { let s = 0, p = N(0, 0); const F = (x, v, k, d = .5) => { if (inn(t0, x, x + d)) { p = v(); s = k * Math.sin(seg(t0, x, x + d) * PI); } }; F(T.boom, () => N(0, -34, 4), 14, .6); F(T.fuse - .05, () => N(0, 11, 13), 6, .6); if (hv && pa) { [[T.core, 5], [UH[3], 6], [DB, 6], [T.helm, 8], [T.twenty, 8], ...T.dn.map(x => [x, 5])].forEach(([x, k]) => F(x, () => HB(0, x === T.helm ? 13.5 : 10.6, 4), k)); [0, 1, 2, 3].forEach(i => F(DC + i * .13, () => HB((i - 1.5) * 1.8, 10, 4), 4, .3)); } sun.visible = s > .05; sun.position.copy(p); sun.scale.setScalar(Math.max(.01, s)); }
  { const R = ACT.ricky.f.root.position, k = inn(t0, T.fuse, PP[24]) ? up(t0, T.tb, T.tb + .3) * (1 - up(t0, PP[24] - .4, PP[24])) : 0; auraR.set(t0, k * .45); auraR.position.copy(R).add(V(0, 5, 0)); let on = false; for (let i = 0; i < MN; i++) { let s = 0, v = V(0, -500, 0); const h1 = hash(i * 3 + 1), h2 = hash(i * 7 + 5); if (vd) { on = true; const u = (t0 * .35 + h1) % 1, a = h2 * 6.28 + t0 * .4, r = 70 * (1 - u) + 6; v = N(Math.cos(a) * r, Math.sin(a) * r * .5, u * 34 + 4); s = u * 1.6; } else if (inn(t0, T.fuse - .7, T.fuse + 1) || k > .1) { on = true; const u = (t0 * .9 + h1) % 1, a = h2 * 6.28 + t0 * 2; v = R.clone().add(V(Math.sin(a) * 7, u * 17, Math.cos(a) * 7)); s = (1 - u) * .9; } setI(motes, i, v, s); } motes.visible = on; motes.instanceMatrix.needsUpdate = true; }
  { stars.visible = pa && hv && t0 > T.helm + .3; if (stars.visible) { stars.position.copy(HB(0, 21, .4)); stars.scale.setScalar(3); stars.rotation.y = t0 * 4; } }
  { const CT = [T.back + .1, T.party + .3, PP[31] + .3]; blasts.forEach((b, i) => b.update(t0, CT[i], [t0 < PP[24], t0 < T.gi[0], true][i] ? 1e4 : 0, Nc([0, -4, 0][i], 6, 6), V([0, 0, .1][i], 1.05, 0))); }
  { let c = '#fff0d0', v = 90, p = Nc(0, 18, 18); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }; if (vd) { c = '#ff8a4a'; v = 900; p = Nc(0, 30, 70); } else { F(T.boom, T.boom + .5, '#ffd0a0', 1500, Nc(0, 26, -20)); if (inn(t0, T.watch - 1, PP[13])) { c = '#ff6a4a'; v = 260; p = Nc(20, 22, -62); } if (inn(t0, T.nolet, T.join + 1)) { c = '#ff8a5a'; v = 800; p = Nc(50, 40, -60); } if (inn(t0, PP[17], PP[19])) { const m = off('M', t0); c = '#ff6a3a'; v = 70 + 25 * Math.sin(t0 * 6); p = Nc(40 + m[0], 9 + m[1], -14 + m[2]); } F(T.fuse, T.fuse + .8, '#ffe0a0', 700, Nc(0, 16, 24)); F(T.tb, T.join, '#ffd23a', 260, Nc(0, 16, 26)); if (pa) { c = ['#ff6a8a', '#7ff0ff', '#ffd23a', '#c86aff'][Math.floor(t0 * 3.7) % 4]; v = 380; p = Nc(0, 24, 26); if (inn(t0, T.gi[0], PP[30] + 1.5)) { c = '#ffb07a'; v = 1000; p = Nc(58, 34, 26); } } HITS.forEach(([x]) => F(x, x + .16, '#ffffff', 1500, Nc(64, 26, 8))); } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return sh_;
}
// how stable the giant armor is
const stab = t => { let v = 1; [[T.core, .94], [UH[0], .88], [UH[1], .83], [UH[2], .78], [UH[3], .74], [DC, .7], [DB, .63], [T.helm, .5], [T.dn[0], .4], [T.dn[1], .32], [T.dn[2], .26], [T.twenty, .2]].forEach(([x, k]) => { v = lerp(v, k, up(t, x, x + .25)); }); return v; };
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s), I = (k, x, z, y, t) => { const o = off(k, t); return N(x + o[0], z + o[2], y + o[1]); }, HW = (dx, y, dz) => N(HX - 14 + dx, HZ + 10 + dz, y);
  T.very.concat(T.armor).forEach((x, i) => { for (let j = 0; j < 6; j++) pf(x, N(Math.cos(j) * (8 + i * 5), Math.sin(j) * 8 + 10, 3 + i * 4), 10, j % 2 ? '#ff8a4a' : '#c86aff', 1.6 + i * .3); });
  pf(T.boom, N(0, -32, 3), 50, '#ffffff', 4); for (let i = 0; i < 12; i++) pf(T.boom + .03 + i * .02, N([-20, 20][i % 2], -32 + i * 5, 2), 20, i % 3 ? '#c8a878' : '#ffffff', 3); for (let i = 0; i < 6; i++) pf(T.boom + .1, N(-54 + i * 21, -4, 2), 16, '#c8a878', 2.6);
  T.sp.forEach((x, j) => { const k = 'ACB'[j], [a, b] = PONDS[k]; [0, .16, .32].forEach((d, i) => { pf(x + d, I(k, a + (i - 1) * 4, b, 1.5, x), 30, i % 2 ? '#8ae0ff' : '#ffffff', 2.4); pf(x + d + .05, I(k, a + (i - 1) * 4, b, 5, x), 16, '#c8f2ff', 1.8); }); }); ['A', 'C', 'B'].forEach((k, j) => [0, 1, 2].forEach(i => pf(T.ride + 1.45 + i * .3, N(LAND[k][0], LAND[k][1], 1.5), 22, i % 2 ? '#8ae0ff' : '#ffffff', 2)));
  for (let x = T.craft, i = 0; x < T.wear; x += .34, i++) pf(x, N((i % 3 - 1) * 2.6, 19.5, 4.6), 8, ['#ffd23a', '#ffffff', '#7ff0ff'][i % 3], .7); pf(T.wear, N(0, 15, 6), 34, '#ffffff', 2.6); T.cl.forEach((x, i) => { pf(x, N(0, 14, .8), 26, '#ecd9ac', 2.6); const s = [-20, -20, 20][i], z = [-19, 11, 11][i]; for (let j = -1; j < 2; j++) pf(x, N(s, z + j * 9, 1.5), 20, j ? '#c8a878' : '#ffffff', 2.4); });
  pf(T.trap, I('M', 40, -14, 1, T.trap), 20, '#c8a878', 1.8); for (let i = 0; i < 10; i++) { const [x, y] = REDS[i]; pf(GM(i), I('M', 40 + x, -25, y, GM(i)), 14, i % 2 ? '#ff5a3a' : '#a0a4aa', 1.7); } for (let i = 0; i < 6; i++) pf(T.lit + i * .03, I('M', 20 - i * 2, -14, 2, T.lit), 12, '#ff6a4a', 1.8); for (let i = 0; i < 5; i++) pf(T.nolet + 1 + i * .05, N(26 + i * 4, -18, 3), 16, i % 2 ? '#a06a3c' : '#ff5a3a', 2.2);
  pf(T.clue, N(0, -9, 15), 24, '#ffd23a', 1.8); [T.f1, T.f2].forEach((x, i) => pf(x + .4, N(i ? 11 : -11, 11, 2), 22, '#ffffff', 2)); pf(T.fuse, N(0, 12, 12), 50, '#ffe27a', 3.4); pf(T.fuse + .1, N(0, 13, 4), 30, '#ffffff', 2.8); for (let i = 0; i < 8; i++) pf(T.tb, N(Math.cos(i * .8) * 9, 13 + Math.sin(i * .8) * 6, 1), 14, '#ffd23a', 2); for (let i = 0; i < 9; i++) pf(T.join, N(i < 5 ? 20 : 20 + (i - 5) * 11, i < 5 ? -33 + i * 7 : -4, 1.5), 24, i % 2 ? '#ffffff' : '#ffd23a', 2.8); pf(T.join, N(4, 14, 1), 40, '#ecd9ac', 3.4);
  [.2, .9, 1.7, 2.6].forEach((x, i) => pf(T.party + x, N([-34, 28, -8, 44][i], -40, 40 + i % 2 * 6), 30, RC8[i * 2 % 7], 3)); T.gi.forEach((x, i) => { for (let j = 0; j < 3; j++) pf(x, N(62 + j * 5, -30 + j * 18, 1), 18, '#c8b8e8', 2.4 + i * .3); });
  pf(T.core, HW(0, 20, 0), 44, '#ff8a8a', 3.6); pf(UH[0], HW(0, 42, 0), 50, '#ffd23a', 4); pf(UH[1], HW(0, 22, 0), 40, '#7ff0ff', 3.6); [0, .35, .7, 1.05].forEach((x, i) => pf(UH[2] + x, HW(i % 2 * 5 - 2, 17 + i * 2, 0), 24, i % 2 ? '#ff8a3a' : '#ffd23a', 3.2)); pf(UH[3], HW(0, 20, 0), 46, '#ffffff', 4); [0, 1, 2, 3].forEach(i => pf(DC + i * .13, HW(i * 4 - 6, 16 + i % 2 * 8, 0), 22, i % 2 ? '#7ff0ff' : '#ffffff', 3)); pf(SHB, N(15, 18, 7), 34, '#7ff0ff', 2.8); pf(DB, HW(0, 20, 0), 50, '#8affff', 4); pf(T.helm, HW(2, 34, -2), 60, '#ffffff', 4.4); pf(T.helm + .05, HW(2, 36, -2), 30, '#ffd23a', 4); T.dn.forEach((x, i) => pf(x, HW(i * 4 - 4, 16 + i * 3, 0), 34, RC8[i * 2], 3.6)); pf(T.twenty, HW(0, 20, 0), 54, '#ffffff', 4.4); [.5, 1.2, 2, 2.8].forEach((x, i) => pf(T.twenty + x, HW(i * 5 - 8, 14 + i * 4, 2), 18, '#6a6a72', 3));
  [.4, 1.2, 2, 2.8, 3.6].forEach((x, i) => pf(PP[31] + x, N([-34, 30, -6, 46, -50][i], -40, 38 + i % 2 * 8), 30, RC8[i * 2 % 7], 3)); [2.4, 3.2].forEach((x, i) => pf(PP[30] + x, N([-30, 26][i], -40, 40), 28, RC8[i * 3], 3));
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; }, Ic = (k, x, y, z) => { const e = EXP[k], s = gone(k, t); return Nc(x + e[0] * s, y + e[1] * s, z + e[2] * s); };
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 7.8)); pos = Nc(60, 58, 130).lerp(Nc(0, 11, 52), w); look = Nc(0, 6, -6).lerp(Nc(0, 11.6, -6), w); fov = 54; span = 110; focus = Nc(0, 7, 8); aper = 3; break; }
    case 'old': S(Nc(-40, 40, 104), Nc(20, 30, 92), Nc(-4, 6, -4), Nc(0, 9, -8), 56, Nc(0, 5, 0), 1.8, 110); break;
    case 'relax': S(Nc(14, 17, 34), Nc(4, 17, 36), Nc(0, 11, -8), Nc(0, 11, -8), 58, Nc(0, 9, -6), 3, 74); break;
    case 'dancers': S(Nc(-30, 9, 18), Nc(-42, 8, 17), Nc(-41, 6, -10), Nc(-41, 6, -10), 54, Nc(-41, 5, -9), 4, 70); break;
    case 'groups': S(Nc(-54, 26, 64), Nc(50, 30, 66), Nc(-34, 4, 2), Nc(34, 4, 2), 56, Nc(lerp(-34, 34, u), 5, 8), 2, 104); break;
    case 'void': { const z = lerp(44, 132, up(t, T.very[0] - .6, T.armor + .6)); pos = Nc(lerp(-10, 4, u), lerp(9, 15, up(t, T.very[0], T.armor)), z); look = Nc(0, lerp(7, 34, up(t, T.very[0] - .4, T.armor + .5)), 0); fov = 56; focus = Nc(0, 12, 8); aper = 2.4; span = 100; shake = sk([...T.very, T.armor], .3, 1); break; }
    case 'smash': S(Nc(-16, 26, 96), Nc(-8, 34, 112), Nc(0, 16, -30), Nc(0, 10, -20), 60, Nc(0, 8, -10), 1.6, 130); shake = sk([T.boom], 1, 5); break;
    case 'broke': S(Nc(40, 60, 116), Nc(20, 66, 126), Nc(0, 0, -8), Nc(0, 0, -8), 62, Nc(0, 4, 0), 1.4, 130); break;
    case 'threes': S(Nc(-50, 14, 72), Nc(-62, 10, 66), Ic('C', -41, 4, 12), Ic('C', -41, 4, 12), 52, Ic('C', -41, 4, 18), 2.6, 90); break;
    case 'work': S(Nc(6, 44, 128), Nc(-6, 38, 120), Nc(0, 4, -6), Nc(0, 5, -6), 62, Nc(0, 6, 4), 1.4, 130); break;
    case 'top': S(Nc(8, 24, 18), Nc(-3, 23, 14), Nc(0, 23, -14), Nc(0, 23.4, -13), 52, Nc(0, 23, -12), 4, 60); break;
    case 'waters': S(Nc(-4, 52, 112), Nc(8, 48, 116), Nc(-6, 2, -4), Nc(4, 2, -4), 62, Nc(0, 6, 0), 1.4, 130); break;
    case 'jumpA': S(Nc(-60, 25, 14), Nc(-66, 24, 6), Ic('A', -40, 4, -18), Ic('A', -40, 4, -18), 56, Ic('A', -40, 4, -14), 2.6, 90); break;
    case 'jumpC': S(Nc(-60, 10, 66), Nc(-62, 10, 64), Ic('C', -41, 5, 10), Ic('C', -41, 5, 10), 56, Ic('C', -41, 4, 12), 2.6, 90); break;
    case 'jumpB': S(Nc(62, 12, 66), Nc(66, 11, 62), Ic('B', 42, 5, 10), Ic('B', 42, 5, 10), 56, Ic('B', 42, 4, 12), 2.6, 90); break;
    case 'conn': S(Nc(-30, 36, 98), Nc(0, 34, 104), Nc(-14, 6, 0), Nc(0, 7, 0), 62, Nc(0, 6, 6), 1.6, 124); break;
    case 'ride': S(Nc(-34, 25, 62), Nc(-14, 20, 58), Nc(-34, 9, 0), Nc(-12, 8, 6), 60, Nc(-24, 10, 8), 2, 104); break;
    case 'met': S(Nc(0, 15, 58), Nc(0, 12, 52), Nc(0, 7, 6), Nc(0, 7, 8), 58, Nc(0, 6, 14), 2.8, 84); break;
    case 'plan': S(Nc(6, 14, 46), Nc(2, 13, 42), Nc(0, 6, 8), Nc(0, 6, 9), 56, Nc(0, 6, 13), 3, 78); break;
    case 'scared': S(Nc(9, 24, 14), Nc(5, 23, 11), Nc(0, 21.4, -14), Nc(0, 21.4, -14), 56, Nc(0, 21, -13), 3.6, 64); break;
    case 'nowater': S(Nc(48, 30, 18), Nc(56, 27, 12), Ic('M', 40, 6, -20), Ic('M', 40, 6, -20), 58, Ic('M', 40, 5, -12), 2.4, 96); break;
    case 'watch': S(Nc(2, 20, 74), Nc(-2, 18, 80), Nc(18, 13, -40), Nc(12, 13, -40), 58, Nc(6, 8, 0), 1.5, 128); break;
    case 'heavy': S(Nc(0, 11, 42), Nc(0, 10, 36), Nc(0, 7.4, 8), Nc(0, 7.4, 9), 54, Nc(0, 7, 11), 3.4, 74); break;
    case 'gather': S(Nc(-10, 18, 50), Nc(6, 17, 50), Nc(0, 6, 12), Nc(0, 6, 12), 58, Nc(0, 6, 15), 2.8, 82); break;
    case 'craft': S(Nc(7, 11, 40), Nc(-3, 10, 36), Nc(0, 7, 12), Nc(0, 7, 12), 50, Nc(0, 6, 14), 4, 66); break;
    case 'wear': S(Nc(-7, 6, 38), Nc(2, 5, 36), Nc(0, 7, 10), Nc(0, 7, 10), 54, Nc(0, 6, 14), 4, 68); shake = sk([T.wear], .3, .8); break;
    case 'pull': S(Nc(0, 34, 104), Nc(0, 26, 86), Nc(0, 6, 0), Nc(0, 6, 0), 62, Nc(0, 6, 10), 1.6, 128); shake = sk(T.cl, .35, 2); break;
    case 'mine': S(Nc(52, 28, 26), Nc(70, 25, 14), Ic('M', 40, 7, -24), Ic('M', 40, 7, -24), 58, Ic('M', 40, 6, -14), 2.4, 96); break;
    case 'trap': S(Nc(98, 27, 0), Nc(94, 24, -4), Ic('M', 40, 4, -13), Ic('M', 40, 4, -12), 54, Ic('M', 40, 4, -11), 3, 80); shake = sk([T.trap], .25, .8); break;
    case 'past': S(Nc(92, 29, 2), Nc(88, 29, 2), Ic('M', 40, 6, -16), Ic('M', 40, 6, -18), 56, Ic('M', 40, 5, -14), 2.8, 88); break;
    case 'dig': S(Nc(70, 24, -4), Nc(77, 25, 0), Ic('M', 40, 7.5, -24), Ic('M', 40, 8, -22), 56, Ic('M', 40, 6, -21), 2.6, 88); break;
    case 'lit': S(Nc(26, 36, 32), Nc(34, 32, 26), Ic('M', 26, 5, -16), Ic('M', 22, 4, -16), 60, Ic('M', 24, 4, -14), 2, 104); break;
    case 'got': S(Nc(10, 34, 78), Nc(16, 30, 74), Nc(24, 5, -10), Nc(22, 5, -8), 60, Nc(16, 5, 0), 1.7, 118); break;
    case 'two': S(Nc(6, 48, 112), Nc(12, 44, 108), Nc(6, 2, -4), Nc(12, 3, -8), 60, Nc(10, 4, 0), 1.4, 130); break;
    case 'nolet': S(Nc(0, 26, 88), Nc(-6, 24, 92), Nc(28, 14, -30), Nc(32, 17, -34), 60, Nc(20, 8, -4), 1.4, 130); shake = inn(t, T.nolet + .9, T.nolet + 2) ? 1.3 : 0; break;
    case 'look': S(Nc(-12, 11, 46), Nc(0, 11, 44), Nc(0, 6, 8), Nc(0, 7, 6), 56, Nc(0, 6, 13), 3, 78); break;
    case 'clue': S(Nc(-12, 10, 27), Nc(-6, 12, 21), Nc(-1, 10, -6), Nc(0, 13, -10), 56, Nc(0, 13, -11), 2.6, 66); break;
    case 'fuse1': S(Nc(0, 9, 46), Nc(0, 10, 42), Nc(0, 8, 8), Nc(0, 8, 8), 56, Nc(0, 7, 11), 3.2, 74); break;
    case 'second': S(Nc(-9, 11, 48), Nc(0, 12, 44), Nc(0, 7, 9), Nc(0, 9, 9), 56, Nc(0, 7, 12), 3, 76); shake = sk([T.fuse], .4, 1.6); break;
    case 'weigh': S(Nc(5, 7, 40), Nc(3, 7, 38), Nc(3, 8, 10), Nc(3, 8, 10), 52, Nc(0, 7, 14), 4, 66); break;
    case 'billion': S(Nc(0, 5, 42), Nc(0, 4, 48), Nc(0, 9, 10), Nc(0, 9.5, 10), 58, Nc(0, 7, 14), 3.4, 76); shake = sk([T.tb + .1], .5, 1.6); break;
    case 'join': S(Nc(-6, 32, 100), Nc(0, 30, 98), Nc(20, 10, -18), Nc(16, 6, -10), 62, Nc(12, 8, 0), 1.4, 130); shake = sk([T.join], .7, 4); break;
    case 'back': S(Nc(10, 28, 84), Nc(-4, 36, 104), Nc(0, 8, -6), Nc(0, 7, -6), 60, Nc(0, 6, 6), 1.7, 120); break;
    case 'first': S(Nc(-12, 13, 56), Nc(4, 12, 54), Nc(0, 12, 0), Nc(0, 12, 0), 60, Nc(0, 8, 12), 2.4, 96); break;
    case 'party': S(Nc(30, 30, 80), Nc(4, 26, 84), Nc(0, 9, 0), Nc(0, 11, 0), 60, Nc(0, 7, 10), 1.8, 110); break;
    case 'rise': S(Nc(-14, 13, 70), Nc(-6, 14, 82), Nc(46, 13, -10), Nc(46, 19, -10), 62, Nc(20, 9, 10), 1.5, 130); shake = sk([...T.gi, T.came], .35, 1.8); break;
    case 'fight': S(Nc(-24, 12, 58), Nc(-10, 11, 62), Nc(14, 9, 6), Nc(24, 11, 2), 60, Nc(4, 7, 14), 2, 112); break;
    case 'core': S(Nc(2, 12, 46), Nc(0, 13, 48), Nc(38, 12, 0), Nc(40, 13, 0), 60, Nc(22, 9, 14), 1.8, 118); shake = sk([T.core], .4, 1.8); break;
    case 'used': S(Nc(6, 18, 82), Nc(0, 18, 80), Nc(48, 19, -8), Nc(47, 18, -8), 60, Nc(40, 14, 4), 1.4, 130); shake = sk(UH.concat(UH[2] + .35, UH[2] + .7), .3, 2.2); break;
    case 'dad': { const w = up(t, T.same - .4, T.same + .3); pos = Nc(-2, 9, 44).lerp(Nc(-4, 17, 78), w); look = Nc(12, 7, 18).lerp(Nc(44, 17, -6), w); fov = 58; focus = Nc(12, 7, 20).lerp(Nc(36, 12, 6), w); aper = 2.2; span = 124; shake = sk([DC, DC + .13, DC + .26, DC + .39, SHB, DB], .3, 1.9); break; }
    case 'helm': S(Nc(2, 20, 80), Nc(20, 32, 64), Nc(48, 20, -8), Nc(74, 32, -14), 58, Nc(70, 24, -8), 1.6, 130); shake = sk([T.helm], .6, 3.4); break;
    case 'fifty': S(Nc(28, 40, 48), Nc(36, 40, 40), Nc(78, 30, -14), Nc(80, 31, -15), 54, Nc(82, 30, -14), 2, 110); break;
    case 'blast': S(Nc(-8, 18, 82), Nc(-2, 18, 80), Nc(44, 17, -6), Nc(46, 18, -6), 60, Nc(36, 12, 6), 1.4, 130); shake = sk([T.blast, ...T.dn], .3, 1.8); break;
    case 'twenty': S(Nc(20, 24, 68), Nc(10, 22, 76), Nc(62, 20, -10), Nc(56, 18, -8), 58, Nc(68, 20, -8), 1.6, 130); shake = sk([T.twenty], .6, 2.6); break;
    case 'fin': { const w = up(t, PP[30] + 1.5, PP[30] + 2.4); pos = Nc(0, 20, 84).lerp(Nc(4, 13, 56), w); look = Nc(46, 14, -8).lerp(Nc(0, 11, 0), w); fov = 60; focus = Nc(0, 7, 14); aper = 2; span = 120; break; }
    case 'see': S(Nc(0, 11, 56), Nc(0, 15, 70), Nc(0, 9, 4), Nc(0, 12, 0), 60, Nc(0, 7, 16), 2.2, 100); break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 33', 0, cy - 118 * sc);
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
// the plan: a little map of the five pieces
function planMap(t, a, b, o = {}) { if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .25, (b - t) / .25); g.save(); g.globalAlpha = al; g.translate(1270, 50); g.fillStyle = 'rgba(16,24,60,.86)'; g.beginPath(); g.roundRect(0, 0, 590, 400, 30); g.fill(); g.lineWidth = 7; g.strokeStyle = '#7ff0ff'; g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = '700 44px Fredoka'; g.fillText('THE PLAN', 295, 42); const J = o.done ? 1 : up(t, a + .5, a + 1.3), C = { T: [295, 225], A: [105, 150], C: [105, 310], B: [485, 310], M: [485, 150] }, N_ = { T: 'TOWER', A: 'WATER', C: 'WATER', B: 'WATER', M: '???' }; g.lineCap = 'round'; g.setLineDash([]); for (const k of ['A', 'C', 'B']) { g.strokeStyle = '#3ac4ff'; g.lineWidth = 15; g.beginPath(); g.moveTo(...C[k]); g.lineTo(lerp(C[k][0], 295, J), lerp(C[k][1], 225, J)); g.stroke(); } if (o.done) { g.strokeStyle = '#ff6a5a'; g.lineWidth = 9; g.setLineDash([6, 20]); g.beginPath(); g.moveTo(...C.M); g.lineTo(...C.T); g.stroke(); g.setLineDash([]); } for (const k in C) { const [x, y] = C[k], s = k === 'M' && o.done ? 1 + .08 * Math.sin(t * 9) : 1; g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = { T: '#f2cd37', M: '#ff6a5a' }[k] || '#58c04a'; g.beginPath(); g.roundRect(-82, -40, 164, 80, 18); g.fill(); g.lineWidth = 5; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#10183c'; g.font = '700 38px Fredoka'; g.fillText(N_[k], 0, 3); g.restore(); } g.restore(); }
// how heavy the armor is
function weight(t, a, b, fn) { if (!inn(t, a, b)) return; const [n, un, c, hit] = fn(t), al = Math.min(1, (t - a) / .2, (b - t) / .25), s = 1 + .3 * Math.max(0, 1 - (t - hit) / .22) * (t >= hit ? 1 : 0); g.save(); g.globalAlpha = al; g.translate(1545, 190); g.fillStyle = 'rgba(16,14,34,.86)'; g.beginPath(); g.roundRect(-315, -145, 630, 290, 34); g.fill(); g.lineWidth = 8; g.strokeStyle = c; g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#d8d4ea'; g.font = '700 42px Fredoka'; g.fillText('ARMOR WEIGHT', 0, -96); g.scale(s, s); g.fillStyle = c; g.font = '700 120px Fredoka'; g.fillText(n, 0, -8, 580); g.font = '700 56px Fredoka'; g.fillText(un, 0, 86, 580); g.restore(); }
// ten redstone
function redCount(t, a, b) { if (!inn(t, a, b)) return; const n = [...Array(10)].filter((_, i) => t >= GM(i)).length, l = n ? GM(n - 1) : a, al = Math.min(1, (t - a) / .2, (b - t) / .25), s = 1 + .3 * Math.max(0, 1 - (t - l) / .2); g.save(); g.globalAlpha = al; g.translate(1600, 160); g.fillStyle = 'rgba(50,10,10,.86)'; g.beginPath(); g.roundRect(-250, -115, 500, 230, 34); g.fill(); g.lineWidth = 8; g.strokeStyle = '#ff5a3a'; g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd8d0'; g.font = '700 46px Fredoka'; g.fillText('REDSTONE', 0, -66); g.scale(s, s); g.fillStyle = '#ff7a5a'; g.font = '700 124px Fredoka'; g.fillText(`${n} / 10`, 0, 34); g.restore(); }
// how stable the giant armor is
function gauge(t, a, b) { if (!inn(t, a, b)) return; const v = stab(t), al = Math.min(1, (t - a) / .25, (b - t) / .25), hit = HITS.reduce((s, [x]) => s + pulse(t, x, .35), 0), c = v > .7 ? '#3fdf6a' : v > .4 ? '#ffb02a' : '#ff4a3a'; g.save(); g.globalAlpha = al; g.translate(1170 + Math.sin(t * 60) * 6 * Math.min(1, hit), 42); g.fillStyle = 'rgba(16,14,34,.84)'; g.beginPath(); g.roundRect(0, 0, 680, 136, 28); g.fill(); g.textBaseline = 'middle'; g.font = '700 46px Fredoka'; g.textAlign = 'left'; g.fillStyle = '#fff'; g.fillText('ARMOR STABLE', 32, 42); g.textAlign = 'right'; g.fillStyle = c; g.font = '700 56px Fredoka'; g.fillText(`${Math.round(v * 100)}%`, 648, 42); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(32, 82, 616, 34, 16); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(32, 82, Math.max(34, 616 * v), 34, 16); g.fill(); g.restore(); }
function warn(t, a, b, c = '255,40,20') { if (!inn(t, a, b)) return; const k = (.35 + .35 * Math.sin(t * 14)) * Math.min(1, (t - a) / .2, (b - t) / .3), v = g.createRadialGradient(W / 2, H / 2, 480, W / 2, H / 2, 1120); v.addColorStop(0, `rgba(${c},0)`); v.addColorStop(1, `rgba(${c},${k})`); g.fillStyle = v; g.fillRect(0, 0, W, H); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } }, lf = (...a) => { g.save(); g.translate(-400, 0); stamp(...a); g.restore(); }, rt = (dx, dy, ...a) => { g.save(); g.translate(dx, dy); stamp(...a); g.restore(); };
  warn(t, T.raise_ - .4, T.boom); warn(t, T.watch, PP[13]); warn(t, T.nolet, PP[20]); warn(t, T.gi[0], T.came + 1.4);
  flash(T.boom, .6, '255,255,255', 1); T.very.concat(T.armor).forEach(x => flash(x, .16, '255,190,140', .35)); T.sp.forEach(x => flash(x, .16, '190,235,255', .4)); T.cl.forEach(x => flash(x, .18, '255,240,200', .5)); flash(T.wear, .3); flash(T.lit, .35, '255,170,140', .55); flash(T.clue, .25, '255,240,180', .5); flash(T.fuse, .5, '255,250,220', 1); flash(T.tb, .35, '255,230,150', .7); flash(T.join, .6, '255,255,255', 1); flash(T.came, .3, '255,200,180', .5); HITS.forEach(([x, k]) => flash(x, .16, '255,255,255', Math.min(.8, k * 2))); flash(T.helm, .4, '255,255,255', .9); flash(T.twenty, .35, '255,220,200', .7); [2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 26, 27, 28, 29, 31].forEach(i => flash(PP[i], .3, '255,255,255', .5));
  planMap(t, T.plan - .5, T.scared - .4); planMap(t, PP[12], T.watch - .1, { done: 1 }); weight(t, T.ten - .05, PP[14] - .05, () => ['10', 'MILLION POUNDS', '#ffd23a', T.ten]); weight(t, T.wear + .1, PP[15] - .05, t => { const u = clamp((t - T.wear - .1) / .8, 0, 1); return [String(Math.round(10 * u)), 'MILLION POUNDS', '#ffd23a', T.wear + .9]; }); weight(t, T.tm - .05, PP[23] - .05, t => t < T.tb ? ['20', t < T.no[0] ? 'MILLION POUNDS?' : 'NO! NO! NO!', t < T.no[0] ? '#d8d4ea' : '#ff5a4a', T.no.filter(x => t >= x).pop() || T.tm] : ['20', 'BILLION POUNDS!', '#ffd23a', T.tb]); redCount(t, T.mined, PP[18] - .05); gauge(t, T.core - .4, PP[30] - .1);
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
  lf(t, T.old, PP[3] - .05, 'THE OLD ONE!', '#c98a10', 880, 165); burst(t, T.rel + .1, 1380, 330, 'AHHH...', '#ffffff', 1.3); burst(t, T.dance + .3, 560, 330, 'BOOGIE!', '#ffd23a', 1.4); stamp(t, T.three + .2, PP[4] - .05, 'GROUPS OF THREE!', '#1d6fd6', 1080, 165);
  T.very.forEach((x, i) => burst(t, x, [520, 1400, 500, 1420][i], [560, 480, 360, 330][i], 'VERY!', ['#ffd23a', '#ff9a6a', '#ff9af0', '#7ff0ff'][i], .6)); stamp(t, T.armor, PP[5] - .05, 'VERY BIG ARMOR!', '#e4231b', 1020, 165); stamp(t, T.raise_ - .3, T.boom - .1, 'LOOK OUT!', '#e4231b', 760, 165); bigWord(t, T.boom, 1.1, 'BOOM!', '#ffd23a');
  stamp(t, T.broke, T.only - .1, 'THE SERVER BROKE!', '#e4231b', 1140, 165); stamp(t, T.only + .1, PP[7] - .05, 'ONLY THREE EACH!', '#1d6fd6', 1080, 165); stamp(t, T.work, PP[8] - .05, 'WORK TOGETHER!', '#2fa84a', 1040, 165);
  burst(t, T.notice, 1400, 330, 'HEY!', '#ffd23a', 1); rt(200, 0, t, T.water, PP[9] - .05, '3 WATER ISLANDS!', '#0f7ac8', 1060, 165); T.sp.forEach((x, i) => burst(t, x, [1320, 620, 1300][i], [380, 360, 380][i], 'SPLASH!', '#8ae0ff', i === 2 ? .9 : .55)); stamp(t, T.conn, T.ride + .9, "IT'S CONNECTED!", '#0f7ac8', 1020, 165); burst(t, T.ride + 1.1, 1380, 330, 'WHEEE!', '#8ae0ff', .9); stamp(t, T.met + .5, PP[11] - .05, 'THEY FINALLY MET!', '#e0308a', 1120, 165);
  stamp(t, T.scared, T.scared + 2.4, 'TOO SCARY!', '#6b3fa0', 800, 165); stamp(t, T.scared + 2.5, PP[12] - .05, 'JUST IN CASE!', '#6b3fa0', 900, 165); lf(t, T.nowater, T.watch - .1, 'NO WATER!', '#e4731b', 760, 165); stamp(t, T.watch + .3, PP[13] - .05, 'IRON MAN IS WATCHING!', '#e4231b', 1240, 165);
  stamp(t, T.gather, T.craft - .2, 'MATERIALS FOR RICKY!', '#2fa84a', 1240, 165); for (let x = T.craft, i = 0; x < T.wear - .5; x += .6, i++) burst(t, x, [600, 1360][i % 2], 330 + i % 3 * 60, 'CLINK!', ['#ffd23a', '#7ff0ff'][i % 2], .5); lf(t, T.wear + .3, PP[15] - .05, 'THE HEAVIEST!', '#c98a10', 900, 165); T.cl.forEach((x, i) => burst(t, x, [460, 640, 1400][i], [380, 560, 480][i], 'CLUNK!', '#ffd23a', .8)); stamp(t, T.cl[2] + .6, PP[16] - .05, 'THREE ISLANDS BACK!', '#2fa84a', 1220, 165);
  rt(230, 0, t, T.mine, T.trap - .4, 'THE MINE!', '#8a5a33', 760, 165); burst(t, T.trap, 1320, 330, 'CLACK!', '#ff8a5a', .7); stamp(t, T.trap + .6, PP[17] - .05, "IT'S A TRAP!", '#e4231b', 800, 165); [0, .42, .84].forEach((x, i) => burst(t, PP[17] + .2 + x, [330, 1560, 330][i], 340, 'HOP!', ['#ffd23a', '#7dff7a', '#7ff0ff'][i], .5)); lf(t, GM(9) + .1, PP[18] - .05, 'TEN REDSTONE!', '#e4231b', 920, 165);
  stamp(t, T.lit, T.got - .1, 'REDSTONE: ON!', '#e4231b', 940, 165); stamp(t, T.got + .3, PP[19] - .05, 'CONNECTED, TOO!', '#2fa84a', 1020, 165); rt(200, 0, t, PP[19] + .4, T.nolet - .1, '2 BIG PIECES LEFT!', '#1d6fd6', 1120, 165); bigWord(t, T.nolet + 1, .9, 'NO WAY!', '#ff6a5a'); burst(t, T.nolet + 2, 1300, 560, 'CRACK!', '#ffb08a', 1);
  burst(t, T.look, 560, 330, 'HMMM...', '#ffffff', 1.1); rt(440, 0, t, T.clue, PP[21] - .05, 'THE CLUE!', '#8a2ad0', 760, 165); rt(-430, 0, t, T.f1, T.f2 + 1.6, 'HEAVY', '#5a6474', 520, 165); rt(430, 0, t, T.f2 + .5, T.f2 + 1.6, 'HEAVY', '#5a6474', 520, 165); stamp(t, T.f2, T.f2 + 1.6, '+', '#e4231b', 200, 165); stamp(t, T.f2 + 1.65, PP[22] - .05, 'FUSE THEM!', '#8a2ad0', 820, 165);
  stamp(t, PP[22] + .4, T.fuse - .5, 'NUMBER TWO!', '#2fa84a', 860, 165); bigWord(t, T.fuse, .6, 'FUSE!', '#ffd23a'); T.no.forEach((x, i) => burst(t, x, [520, 420, 600][i], [400, 560, 300][i], 'NO!', '#ff9a8a', .45)); lf(t, T.tb + .5, PP[23] - .05, 'SO HEAVY!', '#c98a10', 740, 165); bigWord(t, T.join, .7, 'CLUNK!', '#ffd23a'); stamp(t, T.back, PP[24] - .1, 'ONE PIECE AGAIN!', '#2fa84a', 1080, 165);
  rt(230, 0, t, T.first, T.party - .1, 'OUR FIRST CHALLENGE!', '#1d6fd6', 1240, 165); stamp(t, T.party, PP[25] - .05, 'THE BIGGEST PARTY!', '#e0308a', 1160, 165); T.gi.forEach((x, i) => burst(t, x, [480, 760, 560, 900][i], [420, 330, 560, 420][i], 'GIANT!', ['#ffd23a', '#ff9a6a', '#ff9af0', '#ff6a5a'][i], .55)); stamp(t, T.came, PP[26] - .05, 'THE HULKBUSTER!', '#e4231b', 1060, 165);
  stamp(t, T.fight, T.core - .45, 'EVERYBODY FIGHT!', '#e4231b', 1080, 165); burst(t, T.core, 620, 330, 'BLAST!', '#ff8a8a', .8); [['BAN HAMMER!', UH[0] - .7, '#e4231b', 880], ['AURA SWORD!', UH[1] - .5, '#c98a10', 900], ['SNAKY MECH!', UH[2] - .7, '#2fa84a', 900], ['HOMING BLAST!', UH[3] - .75, '#8a2ad0', 1000]].forEach(([s, x, c, w], i, A) => { if (inn(t, x, A[i + 1] ? A[i + 1][1] - .02 : PP[27])) lf(t, x, A[i + 1] ? A[i + 1][1] - .02 : PP[27] - .05, s, c, w, 165); }); burst(t, UH[0], 900, 420, 'BONK!', '#ffd23a', .6);
  lf(t, T.dad, T.same - .1, "DAD'S TURN!", '#0f8a8a', 840, 165); lf(t, DC - .8, SHB - .8, 'HOMING BEAMS!', '#0f8a8a', 980, 165); lf(t, SHB - .7, DB - .6, 'TECH SHIELD!', '#0f8a8a', 900, 165); lf(t, DB - .5, PP[28] - .05, 'MEGA BEAM!', '#0f8a8a', 840, 165); burst(t, SHB, 900, 420, 'CLANG!', '#7ff0ff', .7); bigWord(t, T.helm, .7, 'POP!', '#ffd23a'); lf(t, T.helm + .8, T.fifty - .1, 'HELMET OFF!', '#e4231b', 860, 165); lf(t, T.fifty + .1, PP[29] - .05, 'ONLY 50%!', '#e4731b', 760, 165);
  lf(t, T.blast - .4, T.dn[0] - .05, 'EVERYBODY!', '#e4231b', 800, 165); T.dn.forEach((x, i) => burst(t, x, [560, 460, 640][i], [340, 460, 580][i], 'DOWN!', ['#ffd23a', '#ff9a6a', '#ff6a5a'][i], .5)); lf(t, T.twenty, PP[30] - .05, 'ONLY 20%!', '#e4231b', 760, 165); burst(t, PP[30] + .5, 960, 330, 'GRRR!', '#ff9a6a', 1); stamp(t, PP[30] + 2.4, PP[31] - .05, 'BACK TO THE PARTY!', '#e0308a', 1140, 165);
  [PP[4], PP[5], PP[24]].forEach(x => wipe(t, x));
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 34!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6, d = .26) => { for (let x = a; x < b; x += d) A('step', x, { v }); };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('cheer', 1, { d: 4, v: .5 }); A('horn', T.title[0], { v: .6 }); A('moo', 5.6, { v: .5 });
  A('stamp', T.old);  for (let i = 0; i < 9; i++) A(i % 2 ? 'boing' : 'tick', T.dance + i * .4, { v: .35 }); A('stamp', T.three + .2); A('cheer', T.three + .8, { d: 2.6, v: .45 }); A('moo', T.three + 2.4, { v: .5 });
  A('whoosh', PP[4]); A('wind', PP[4], { d: 5, v: .4 }); for (let i = 0; i < 8; i++) A('clunk', T.void + i * .19, { v: .5 }); T.very.forEach((x, i) => { A('power', x, { d: .35, v: .5 + i * .1 }); A('thump', x); A('clang', x + .04, { v: .4 }); }); A('boom', T.armor, { v: .7 }); A('stamp', T.armor); A('beast', T.armor + .7, { v: .8 }); A('rumble', T.armor, { d: 2.5, v: .6 });
  A('rumble', PP[5], { d: 2.6, v: .8 }); A('alarm', T.raise_ - .4, { d: 1.4, v: .35 }); A('strain', T.raise_ - .4, { d: 1.2, v: .6 }); A('whoosh', T.boom - .22); A('boom', T.boom); A('crash', T.boom); A('boom', T.boom + .18); A('crash', T.boom + .3, { v: .8 }); A('rumble', T.boom, { d: 3 }); for (let i = 0; i < 8; i++) A('crack', T.boom + .1 + i * .14, { d: .3 }); A('wind', T.boom + .6, { d: 2.4 }); A('beast', T.boom + 2, { v: .6 }); A('stamp', T.broke); A('sad', T.only + .8, { v: .5 }); A('stamp', T.only + .1); A('stamp', T.work); A('cheer', T.work + 1, { d: 1.8, v: .4 }); A('wind', PP[7], { d: 3, v: .35 });
  A('ding', T.notice); A('boing', T.notice, { v: .5 }); A('stamp', T.water); A('shimmer', T.water, { v: .7 }); A('bubble', T.water, { d: 3, v: .4 }); W0(T.jump - .4, T.sp[0] - .7, .5, .12); T.sp.forEach(x => [0, .16, .32].forEach((d, i) => { A('splash', x + d, { v: i ? .7 : 1 }); A('whoosh', x + d - .5, { v: .3 }); })); A('bubble', T.sp[2] + .4, { d: 2, v: .5 }); [0, 1, 2].forEach(i => A('zip', PP[10] + .3 + i * .5, { d: 1, v: .4 })); A('magic', T.conn); A('stamp', T.conn); A('bubble', T.ride, { d: 2.6, v: .7 }); A('jet', T.ride - .4, { d: 2.4, v: .3 }); [0, 1, 2].forEach(i => A('splash', T.ride + 1.45 + i * .3, { v: .7 })); A('stamp', T.met + .5); A('cheer', T.met + .5, { d: 2.6, v: .8 }); A('moo', T.met + 1.6, { v: .6 });
  A('ding', T.plan); for (let i = 0; i < 4; i++) A('tick', T.plan + i * .3, { v: .5 }); A('stamp', T.scared); for (let i = 0; i < 12; i++) A('tick', T.scared + .4 + i * .13, { v: .4 }); A('moo', T.scared + 1.9, { v: .6 }); A('stamp', T.scared + 2.5); A('buzz', T.nowater, { v: .5 }); A('stamp', T.nowater); A('rumble', T.watch - .6, { d: 2.6, v: .6 }); A('stamp', T.watch + .3); A('beast', T.watch + .6, { v: .5 }); A('groan', T.watch + 2.6, { v: .5 });
  A('horn', T.heavy, { v: .5 }); A('boom', T.ten, { v: .6 }); A('clang', T.ten, { v: .6 }); A('stamp', T.gather); for (let i = 0; i < 16; i++) A(i % 3 ? 'pop' : 'clunk', T.gather + .3 + i * .25, { v: .4 }); for (let x = T.craft, i = 0; x < T.wear - .1; x += .3, i++) A(i % 2 ? 'clang' : 'clunk', x, { v: .5 }); A('magic', T.recipe, { v: .5 }); A('boom', T.wear); A('clang', T.wear); A('power', T.wear, { d: .9, v: .7 }); A('stamp', T.wear + .3); A('horn', T.wear + .8, { v: .6 }); A('strain', T.pull - .1, { d: 1.6, v: .4 }); T.cl.forEach((x, i) => { A('whoosh', x - .3, { v: .6 }); A('boom', x); A('thud', x); A('clang', x + .03, { v: .8 }); A('rumble', x, { d: .5, v: .5 }); }); A('stamp', T.cl[2] + .6); A('cheer', T.cl[2] + .7, { d: 2.4, v: .8 });
  A('stamp', T.mine); A('wind', PP[16], { d: 2.4, v: .3 }); A('clack', T.trap - .02); A('clunk', T.trap); A('thud', T.trap, { v: .8 }); A('fall', T.trap + .1, { v: .5 }); A('stamp', T.trap + .6); A('groan', T.trap + .9, { v: .5 }); [0, .42, .84].forEach(x => { A('boing', PP[17] + .2 + x); A('thud', PP[17] + 1 + x, { v: .5 }); }); for (let i = 0; i < 10; i++) { A('clunk', GM(i) - .02, { v: .8 }); A('crack', GM(i), { d: .3, v: .5 }); A('ding', GM(i) + .04, { v: .4 + i * .04 }); } A('stamp', GM(9) + .1); A('horn', GM(9) + .2, { v: .6 }); A('cheer', GM(9) + .3, { d: 1.6, v: .6 });
  A('zip', PP[18] + .3, { d: 1, v: .5 }); for (let i = 0; i < 8; i++) A('clunk', PP[18] + .5 + i * .1, { v: .45 }); A('power', T.lit, { d: 1.2 }); A('buzz', T.lit, { v: .4 }); A('stamp', T.lit); A('rumble', T.got, { d: 1.2, v: .5 }); A('stamp', T.got + .3); A('cheer', T.got + .6, { d: 2.4, v: .7 }); A('stamp', PP[19] + .4); A('rumble', T.nolet - .4, { d: 2.8, v: .8 }); A('beast', T.nolet + .6); A('crash', T.nolet + 1); A('boom', T.nolet + 1); [0, .1, .2, .3].forEach(x => A('crack', T.nolet + 1 + x, { d: .3 })); A('sad', T.nolet + 2.5, { v: .6 });
  W0(PP[20] + .2, T.clue - .1, .5, .2); for (let i = 0; i < 5; i++) A('tick', T.look + i * .25, { v: .4 }); A('ding', T.clue); A('magic', T.clue); A('stamp', T.clue); A('cheer', T.there + 1.4, { d: 1.8, v: .5 }); [T.f1, T.f2].forEach(x => { A('fall', x - .1, { v: .3 }); A('thud', x + .35); A('clang', x + .35, { v: .6 }); }); A('ding', T.f2, { v: .5 }); A('stamp', T.f2 + 1.65); for (let x = PP[22] + .3; x < T.fuse - .8; x += .28) A('clunk', x, { v: .4 }); A('stamp', PP[22] + .4); A('zip', T.fuse - .7, { d: .7, v: .6 }); A('boom', T.fuse); A('power', T.fuse, { d: 1 }); A('magic', T.fuse + .1); A('ding', T.tm, { v: .5 }); T.no.forEach(x => A('buzz', x, { v: .5 })); A('boom', T.tb); A('clang', T.tb); A('horn', T.tb + .5, { v: .8 }); A('stamp', T.tb + .5); A('cheer', T.tb + 1.6, { d: 1.8, v: .7 });
  A('whoosh', T.join - 1.1); A('fall', T.join - .5, { v: .6 }); A('boom', T.join); A('crash', T.join); A('clang', T.join); A('boom', T.join + .15); A('rumble', T.join, { d: 2.2 }); A('fall', T.join + .5); A('groan', T.join + .3, { v: .7 }); A('stamp', T.back); A('shimmer', T.back); A('horn', T.back + .2, { v: .9 }); A('cheer', T.back + .3, { d: 3.6, v: 1 });
  A('whoosh', PP[24]); A('stamp', T.first); A('stamp', T.party); A('horn', T.party, { v: .7 }); A('cheer', T.party + .2, { d: 3.4, v: .8 }); [.2, .9, 1.7, 2.6].forEach(x => A('firework', T.party + x, { v: .6 })); for (let i = 0; i < 12; i++) A('boing', PP[24] + .4 + i * .4, { v: .2 }); T.gi.forEach((x, i) => { A('thump', x); A('boom', x, { v: .6 + i * .1 }); A('rumble', x, { d: .5, v: .6 }); }); A('stamp', T.came); A('beast', T.came + .4); A('crash', T.came, { v: .7 }); A('alarm', T.came + .9, { d: 1.6, v: .3 });
  A('horn', PP[26] + .2, { v: .6 }); W0(T.came + .6, PP[26] + .4, .6, .1); A('stamp', T.fight); A('beam', T.core - .25, { d: .9 }); A('boom', T.core); A('whoosh', UH[0] - .28); A('thwack', UH[0]); A('boom', UH[0]); A('crash', UH[0], { v: .7 }); A('shing', UH[1] - .5); A('whoosh', UH[1] - .4); A('boom', UH[1], { v: .8 }); A('crack', UH[1], { d: .4 }); A('beast', UH[2] - .6, { v: .7 }); A('jet', UH[2] - .4, { d: 1.5 }); A('boom', UH[2], { v: .6 }); A('boom', UH[2] + .7, { v: .6 }); A('zip', UH[3] - 1, { d: 1 }); A('boom', UH[3]); [UH[0] - .7, UH[1] - .5, UH[2] - .7, UH[3] - .75].forEach(x => A('stamp', x));
  for (let i = 0; i < 6; i++) A('clunk', PP[27] + .2 + i * .14, { v: .5 }); A('power', PP[27] + .3, { d: .8, v: .6 }); A('stamp', T.dad); [0, 1, 2, 3].forEach(i => { A('zip', DC - .9 + i * .13, { d: .9, v: .5 }); A('boom', DC + i * .13, { v: .6 }); }); A('stamp', DC - .8); A('stamp', SHB - .7); A('beam', SHB - .15, { d: .6 }); A('clang', SHB); A('boom', SHB, { v: .6 }); A('stamp', DB - .5); A('beam', DB - .3, { d: 1.4 }); A('boom', DB); A('crash', DB, { v: .6 }); [0, 1, 2, 3].forEach(i => A('beam', T.helm - .6 + i * .05, { d: .7, v: .6 })); A('boom', T.helm); A('pop', T.helm); A('crash', T.helm); A('clang', T.helm + .1); A('fall', T.helm + .4); A('stamp', T.helm + .8); A('dizzy', T.helm + .9, { v: .6 }); A('cheer', T.helm + .7, { d: 2.2, v: .7 }); A('buzz', T.fifty, { v: .4 }); A('stamp', T.fifty + .1); A('groan', T.fifty + 1.6, { v: .6 });
  [0, 1, 2].forEach(i => A('beam', T.blast - .05 + i * .1, { d: 2.4, v: .5 })); A('stamp', T.blast - .4); T.dn.forEach((x, i) => { A('boom', x, { v: .8 }); A('thud', x); }); A('boom', T.twenty); A('crash', T.twenty); A('stamp', T.twenty); A('sad', T.twenty + 1, { v: .7 }); for (let i = 0; i < 6; i++) A('crack', T.twenty + .5 + i * .5, { d: .3, v: .5 }); A('cheer', T.twenty + .8, { d: 3, v: .8 }); A('groan', PP[30] + .3, { v: .7 }); A('fall', PP[30] + .8); A('rumble', PP[30] + .4, { d: 2, v: .5 }); A('stamp', PP[30] + 2.4); A('horn', PP[30] + 2.4, { v: .6 }); [2.4, 3.2].forEach(x => A('firework', PP[30] + x, { v: .5 })); A('cheer', PP[30] + 2.4, { d: 2.4, v: .7 }); [.4, 1.2, 2, 2.8, 3.6].forEach(x => A('firework', PP[31] + x, { v: .5 })); A('cheer', T.see + 1.4, { d: 3, v: .7 }); A('moo', T.see + 2); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
