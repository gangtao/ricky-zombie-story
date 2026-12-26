// The Country Sucker Hulkbuster — season 30 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeStars } from './figs2.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeMoo, makeSnake } from './figs9.js';
import { makeGoku, makeGon } from './figs10.js';
import { makeOPM, makeHulk, makeBigBeam } from './figs11.js';
import { makeBot, makeStreak } from './figs12.js';
import { makeNightSky } from './figs13.js';
import { makeMayor, makeSash, makeTopHat } from './figs14m.js';
import { VILLAGER, DRAGON, WATER, FUSION, addNose, addHorns } from './figs16c.js';
import { makeAuraFx } from './figs18.js';
import { makePlush, CHILL } from './figs19.js';
import { NORMAL, makeSky } from './figs21.js';
import { makeCake, makeCannon, makeConfettiBlast, makeBanner } from './figs22.js';
import { makeHub } from './figs23.js';
import { makeMovie } from './figs24.js';
import { makeCdoCrown, NCDO, makeTitleHammer } from './figs25.js';
import { makeChampCrown, makeBelt } from './figs26.js';
import { ROW, makeCore, addSuitParts, makeComet, curve, makeDisco, makeSpa, makeShow, makeStudio } from './figs27.js';
import { makeYard, openSuit, makeSwirl } from './figs28.js';
import { label } from './figs29.js';
import { drawFlag, makeTeamer, makeCEO, makePartyHat, makeGlobe, makePlane, makeRice, makeChina, makeHawaii, makeLei, makeCanada, makeWorldArena, SOCK, dressSucker, makeSuck, makeOrbs, onGrip } from './figs30.js';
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
const SETS = window.SETS30 = {}; for (const k of ['yard', 'fly', 'china', 'hawaii', 'arena', 'spa', 'night', 'news']) { SETS[k] = new THREE.Group(); scene.add(SETS[k]); }
const put = (k, m, x, z, y = 0) => { const o = m.root || m; o.position.copy(N(x, z, y)); SETS[k].add(o); return m; };
const blue = makeSky(420, [[0, '#2f86e0'], [.45, '#8fd0ff'], [.55, '#e8f6ff'], [1, '#6a9ad0']], 26), dusk = makeSky(420, [[0, '#2a3a8a'], [.36, '#8a6ac0'], [.5, '#ffb07a'], [.56, '#ffe0a0'], [1, '#6a4a6a']], 14), high = makeSky(420, [[0, '#1f6fd8'], [.5, '#6ac0ff'], [1, '#c8ecff']], 34), warm = makeSky(420, [[0, '#3a9ae8'], [.36, '#9ad8ff'], [.5, '#fff0c0'], [.56, '#ffe08a'], [1, '#e8b860']], 18), nsky = makeNightSky(318), rock = makeSky(420, [[0, '#0f1a3a'], [1, '#0a1230']]);
const SKY = { yard: blue, fly: high, china: warm, hawaii: blue, arena: blue, spa: blue, night: nsky, news: rock }; new Set([...Object.values(SKY), dusk]).forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const yard = put('yard', makeYard(), 0, 0), canada = put('yard', makeCanada(), 4, -9), globe = put('yard', makeGlobe(4.6), 0, 14, 16), big = put('fly', makeGlobe(31), 0, -14, -12), china = put('china', makeChina(), 0, 0), hawaii = put('hawaii', makeHawaii(), 0, 0), arena = put('arena', makeWorldArena(), 0, 0), disco = put('arena', makeDisco(), 0, 4);
{ const l = label(60, 7.4, 'CHILL DAY', '#1f8fc8', '#ffffff'); l.position.set(-20, 20, -43.1); yard.add(l); }
const spa = put('spa', makeSpa(), 0, 0); put('night', makeHub(), 0, -6); const movie = put('night', makeMovie(), 0, -19, 19.5), show = makeShow(); put('news', makeStudio(), 0, 0); put('news', show.screen(30), 21, -17, 18);
const cakes = [-1, 1].map(s => { const c = put('arena', makeCake(), s * 21, 9); c.scale.setScalar(.72); return c; }), bdayB = put('arena', makeBanner(), 0, -9, 21); bdayB.scale.setScalar(1.45);
const CANX = [-55, -11, 33, -33, 11, 55], cans = CANX.map((x, i) => { const c = put('arena', makeCannon(), x, -17); c.scale.setScalar(1.5); c.tilt.rotation.z = -(x) * .006; return c; });
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const crownC = makeChampCrown(), belt = makeBelt();
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownC.position.y = 2; f.head.add(crownC); belt.position.y = 2.75; belt.scale.setScalar(.78); f.body.add(belt); reg('ricky', f); }
const hats = []; reg('mayor', makeMayor()); { const f = makeBot(); const t = makeTopHat(); t.position.y = 2; f.head.add(t); f.body.add(makeSash()); reg('bot0', f); }
{ const f = makeCEO(), h = makePartyHat('#1d6fd6'); h.position.y = 1.95; f.head.add(h); hats.push(h); reg('ceo', f); }
reg('steve', makeFig(CAST.steve)); reg('toast', makeDragon(), 'plush'); reg('moo', makeMoo(.24), 'moo'); reg('snaky', makeSnake(), 'snake'); reg('chill', makePlush(CHILL), 'plush');
reg('opm', makeOPM()); reg('gon', makeGon()); reg('goku', makeGoku()); reg('spider', makeFig(CAST.spider));
reg('own1', makeFig(CAST.owner)); reg('own2', makeFig({ ...CAST.owner, shirt: '#2f9e44', pants: '#1f4a2a', cape: '#f2cd37', skin: '#c99a6e' })); reg('own3', makeFig({ ...CAST.owner, shirt: '#d8691a', pants: '#5a2a14', cape: '#1d6fd6', skin: '#8a5a3a' }));
{ const f = makeFig(NCDO), c = makeCdoCrown(); c.position.y = 2; f.head.add(c); reg('ncdo', f); }
reg('iron', makeIron()); reg('hulk', makeHulk(), 'hulk'); const suit = openSuit(ACT.hulk.f), dress = dressSucker(ACT.hulk.f, suit), crk = addSuitParts(ACT.hulk.f);
[VILLAGER, DRAGON, WATER, FUSION, NORMAL[0], NORMAL[1]].forEach((s, i) => { const f = makeFig(s); if (i === 0) addNose(f); if (i === 1) addHorns(f); reg('f' + i, f, 'fig', { i }); });
const NAT = { jp: 1, br: 1, it: 1, us: 3, cn: 3, fr: 3, de: 1, in: 1, gb: 1 }, CO = Object.keys(NAT); CO.forEach(c => { for (let i = 0; i < NAT[c]; i++) reg(c + i, makeTeamer(c, i), 'fig', { c, i }); });
const lei = makeLei(0), leiR = makeLei(1), leiS = makeLei(2); lei.scale.setScalar(1.15); [[leiR, 'ricky'], [leiS, 'steve']].forEach(([l, n]) => { l.position.set(0, 5.05, .1); ACT[n].f.body.add(l); }); scene.add(lei);
// effects
const plane = add(makePlane()), bowls = [0, 1, 2, 3].map(() => add(makeRice(.62))), core = add(makeCore('#b04aff', '#ff6af0', 1)), comet = add(makeComet('#c86aff', 1.3)), comet2 = add(makeComet('#c86aff', 1.5));
const four = [['#e4231b', '#ff8a6a'], ['#ffb81a', '#ffe08a'], ['#2f9aff', '#9ad8ff'], ['#2fcf5a', '#a8ffb8']].map(([a, b]) => add(makeCore(a, b, 0)));
const HAM = [['MAYOR', '#1d6fd6', '#f2b81a', 1.05], ['CDO', '#8a2ad0', '#2a1a4a', 1.05], ['BAN', '#e4231b', '#1b1b22', 1.05], ['CHAMPION', '#e0a010', '#6b1fa0', 1.75]].map(([s, a, b, k]) => { const hm = makeTitleHammer(s, a, b); hm.children.filter(o => o.rotation.y).forEach(o => o.rotateZ(PI)); hm.rotation.y = PI / 2; const h = onGrip(hm, 16); h.scale.setScalar(k); h.userData.k = k; scene.add(h); return h; });
const stars = add(makeStars()), dizzyS = [0, 1, 2].map(() => add(makeStars())), streak = makeStreak('#ffd23a'); scene.add(streak);
const suck = add(makeSuck()), orbU = add(makeOrbs(['#3a7aff', '#ffffff', '#ff4a5a'], 60)), orbF = add(makeOrbs(['#3a6aff', '#ffffff', '#ff4a4a'], 60)), swirl = add(makeSwirl());
const auraR = makeAuraFx('#d06aff', 4.6), auraR2 = makeAuraFx('#ffd23a', 3.4); scene.add(auraR, auraR2); [auraR, auraR2].forEach(a => { a.children[0].material.opacity = .06; });
const rbeam = makeBigBeam('#c04aff', 1.1), hbeam = makeBigBeam('#ffd23a', .8), gbeam = makeBigBeam('#d85aff', 3.2); scene.add(rbeam, hbeam, gbeam);
const MN = 90, motes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.42, 1), glow('#e8a0ff', 2.4), MN), MO = new THREE.Object3D(); motes.frustumCulled = false; scene.add(motes);
const mote = (i, v, s) => { MO.position.copy(v); MO.scale.setScalar(Math.max(.0001, s)); MO.updateMatrix(); motes.setMatrixAt(i, MO.matrix); };
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']), blasts = [0, 1, 2, 3, 4, 5].map(() => makeConfettiBlast(scene, 300));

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
const PP = [...Array(40)].map((_, i) => i && i < 30 ? +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2) : 0);
const scared = (p, t, k) => { p.armL = p.armR = [-2.5, -.35]; p.x += Math.sin(t * 38 + k) * .07; p.look = Math.sin(t * 7 + k) * .35; return p; };
const dance = (p, t, k) => { const s = Math.sin(t * 7.5 + k); p.armL = [-1.6 - s * 1.1, .4]; p.armR = [-1.6 + s * 1.1, .4]; p.roll = s * .1; p.y = (p.y || 0) + Math.abs(s) * .8; p.ry += Math.sin(t * 2 + k) * .4; return p; };
const run = (p, t, k) => walkA(p, t * 1.7, k, .95), wave = (p, t, k) => { p.armR = [-2.6 + Math.sin(t * 8 + k) * .3, .35]; return p; }, champ = p => { p.armR = [-2.85, .2]; p.armL = [-.5, .95]; return p; };
const clap = (p, t, k) => { p.armL = p.armR = [-1.25 + Math.sin(t * 13 + k) * .12, -.5 + Math.abs(Math.sin(t * 13 + k)) * .3]; return p; }, crossed = p => { p.armL = p.armR = [-.4, .95]; return p; }, huh = p => { p.armL = p.armR = [-1.9, 1]; return p; };
const HX = 18, HZ = -5, HF = [10, .5, 9.6], HS = 1.55, FALLT = T.fall;
const flipA = (p, th) => { p.lean = th; p.y = (p.y || 0) + 4 - 4 * Math.cos(th); p.x -= Math.sin(p.ry) * 4 * Math.sin(th); p.z -= Math.cos(p.ry) * 4 * Math.sin(th); return p; };
const leap = (p, t, tH, A, B, C = HF, pre = .45, post = .7) => { if (t < tH - pre) { [p.x, p.z] = A; return -1; } if (t < tH + .12) { const u = clamp((t - tH + pre) / pre, 0, 1); p.x = lerp(A[0], C[0], u); p.z = lerp(A[1], C[1], u); p.y = lerp(0, C[2], u) + Math.sin(u * PI) * 5; return u; } const u = clamp((t - tH - .12) / post, 0, 1); p.x = lerp(C[0], B[0], u); p.z = lerp(C[1], B[1], u); p.y = lerp(C[2], 0, u) + Math.sin(u * PI) * 4; return u < 1 ? 1 + u : 2; };
const kickP = (p, u) => { if (u > 0 && u <= 1) { p.legs = [.3, -1.55]; p.lean = -.4; p.armL = p.armR = [.5, .8]; } else if (u > 1 && u < 2) { flipA(p, -(u - 1) * PI * 2); p.armL = p.armR = [-2.2, .6]; } };
const inDance = t => inn(t, T.dance, T.stop);
// ---- the little plane: where it is, and who sits on it
const RIDE = ['ricky', 'steve', 'toast', 'moo', 'snaky'];
function planeAt(t) {
  const pl = placeAt(t); if (pl === 'fly') { const f1 = t < 22, a = f1 ? T.fly1 : T.fly2, b = f1 ? PP[3] : PP[4], u = seg(t, a, b); return { x: lerp(-40, 40, u), z: 14, y: 20 + Math.sin(u * PI) * 8 + Math.sin(t * 4) * .5, ry: PI / 2 - .25, s: 1 }; }
  if (pl === 'yard' && t > T.explore + .3 && t < PP[3]) { const u = up(t, T.explore + .3, T.explore + 1); return { x: lerp(-95, -27, u), z: 24, y: 3.2 + (1 - u) * 22, ry: PI / 2 - .3, s: 1 }; }
  if (pl === 'yard' && t > PP[5] - .2) return { x: -9 + (t < T.wait ? Math.sin(t * 40) * .1 : 0), z: 17, y: 3.2, ry: PI / 2 - .45, s: 1 };
  if (pl === 'hawaii') return { x: -36, z: 18, y: 3.2, ry: .9, s: 1 }; if (pl === 'china') return { x: 46, z: 12, y: 3.2, ry: -1.1, s: 1 };
  return null;
}
const seat = (p, n, t) => { const s = planeAt(t), i = RIDE.indexOf(n), d = 4.6 - i * 3.1; p.x = s.x + Math.sin(s.ry) * d; p.z = s.z + Math.cos(s.ry) * d; p.y = s.y + 1.75; p.ry = s.ry - .5; p.sit = 1; return p; };
// ---- the challenge: nine countries in a row, Ricky zooms past them
const CX = i => -52 + i * 13, CZ = i => -9 + Math.abs(i - 4) * 1.5, VS = i => T.c[i];
const rickVs = t => { if (t < T.c[0] - .3) return { x: -66, z: 9, u: 0, i: -1 }; for (let i = 0; i < 9; i++) if (t < T.c[i] + .06) { const a = i ? T.c[i - 1] + .06 : T.c[0] - .3, u = clamp(seg(t, a, T.c[i]), 0, 1); return { x: lerp(i ? CX(i - 1) - 1 : -66, CX(i) - 1, u), z: CZ(i) + 7 - 2 * Math.sin(u * PI), u, i }; } const u = up(t, T.c[8] + .1, T.c[8] + .8); return { x: lerp(CX(8), 0, u), z: lerp(CZ(8) + 7, 15, u), u: 1, i: u < 1 ? 8 : 9 }; };
// ---- the teams that come to help
const TEAMP = { us: [[-6, 3], [-13, 7], [0, 9]], fr: [[-6, 3], [-13, 7], [0, 9]], cn: [[-5, 4], [-13, 8], [2, 12]] }, BACKP = { us: [[-26, 11], [-33, 7], [-20, 6]], fr: [[-46, 11], [-53, 7], [-40, 6]] };
const ROWS = { cn0: [0, -57], cn1: [0, -50.5], cn2: [0, -44], jp0: [1, -52], br0: [1, -44], it0: [1, -36], de0: [1, -28], in0: [1, -20], gb0: [1, -12], us0: [2, -56], us1: [2, -49], us2: [2, -42], fr0: [2, -33], fr1: [2, -26], fr2: [2, -19], steve: [0, -35], gon: [0, -28], goku: [0, -21], opm: [0, -14], moo: [0, -7], snaky: [0, .5], toast: [0, 8], spider: [0, 40], chill: [0, 47], mayor: [1, -4], ncdo: [1, 4], bot0: [1, 36], own1: [1, 43], own2: [1, 50], own3: [1, 57], ceo: [2, -11], f0: [2, -3], f1: [2, 5], f2: [2, 36], f3: [2, 43], f4: [2, 50], f5: [2, 57] };
const PARTY = { ricky: [0, 16], steve: [-7.5, 15], moo: [7, 16], toast: [-28, 16], snaky: [13.5, 16], gon: [-14, 15], goku: [29, 15], opm: [36, 13], spider: [-36, 14], mayor: [-11, 6], ceo: [11, 6], cn0: [-3.5, 5], cn1: [3.5, 5], cn2: [0, -2], us0: [-31, 5], us1: [-37, 3], us2: [-43, 6], fr0: [31, 5], fr1: [37, 3], fr2: [43, 6], jp0: [-8, -3], br0: [8, -3], it0: [-16, -4], de0: [16, -4], in0: [-26, -4], gb0: [26, -4], ncdo: [-34, -5], bot0: [34, -5], own1: [-42, -4], own2: [42, -4], own3: [51, 1], chill: [44, 15], f0: [-44, 14], f1: [-51, 9], f2: [51, 10], f3: [-51, 1], f4: [-58, 5], f5: [58, 6] };
const TUBP = { ricky: [-52, -5], moo: [-46, -3], steve: [-59, -6], spider: [-41, -8], toast: [2, -4], snaky: [-5, -5], gon: [9, -7], mayor: [-12, -8], goku: [16, -6], chill: [44, -5], opm: [52, -6], ceo: [59, -5], ncdo: [38, -8] };
const NIGHT = { ricky: [0, 14], steve: [-7, 13], moo: [7.5, 13], snaky: [15, 14], gon: [-14, 14], goku: [-21, 12], opm: [22, 12], spider: [29, 13], toast: [-28, 13], cn0: [-11, 6], us0: [-3.5, 5.5], fr0: [4, 5.5], jp0: [11, 6], br0: [18.5, 6], it0: [-18.5, 6], gb0: [-26, 5], in0: [26, 5], de0: [34, 6] };
const GLADW = [[T.champ, T.face], [T.crack, PP[11]], [T.hit, PP[13]], [T.stop, PP[15]], [T.most, PP[17]], [T.chest, T.nope], [T.bonk, PP[21]], [T.usb, PP[22]], [T.all, T.core], [T.fall, PP[25]]], SCW = [[T.boom - .1, PP[9]], [T.suck1, PP[14]], [T.suck2, PP[16]]], SHR = [[T.nope, PP[19]], [PP[22], T.all]];
// arm: point the hose at a spot. Turns the armor so the arm is in line with it
const aimAt = (p, x, z, k = 1, y = 5) => { const dx = x - p.x, dz = z - HZ, d = Math.hypot(dx, dz), a = Math.atan2(d, 18.6 - y); p.ry = lerp(p.ry, Math.atan2(dx, dz) - Math.asin(Math.min(.9, 7.6 / d)), k); p.armR = lerp(p.armR, -a, k); p.spR = (p.spR || 0) * (1 - k); return p; };
const hulkX = t => HX + 9 * up(t, T.dodge - .1, T.dodge + .35) * (1 - up(t, PP[12] + .2, PP[12] + .8));
const CT3 = [[-5, 4], [-13, 8], [2, 12]];
function hulkPose(p, t) {
  if (t < T.boom - .55 || t > FALLT) return OFF;
  p.x = hulkX(t); p.z = HZ; p.ry = -.95; p.scale = HS; p.armL = -.12 + Math.sin(t * 1.7) * .05; p.armR = -.3 + Math.sin(t * 1.7) * .04; p.spR = .85; p.bob = Math.sin(t * 2.1) * .12; p.breakU = 0; p.eyeOn = Math.floor(t * 6) % 23 !== 0; p.spread = 0;
  const jolt = (x, d = .7, k = .22) => { p.lean = (p.lean || 0) - k * pulse(t, x, d); p.roll = (p.roll || 0) + Math.sin(t * 40) * .03 * (inn(t, x, x + d) ? 1 : 0); }, proud = (a, b) => { const k = up(t, a, a + .3) * (1 - up(t, b - .3, b)); p.armL = lerp(p.armL, -2.2 + Math.sin(t * 8) * .12, k); p.armR = lerp(p.armR, -2.2 + Math.sin(t * 8) * .12, k); p.spread = .75 * k; p.bob += Math.abs(Math.sin(t * 7)) * .5 * k; };
  if (t < PP[9]) { const u = clamp(seg(t, T.boom - .55, T.boom), 0, 1); p.y = 90 * (1 - u * u); if (u < 1) { p.armL = p.armR = -2.4; return p; } p.bob = -3 * pulse(t, T.boom, .5); p.spread = .5 * pulse(t, T.boom, 1.2); if (t < T.sucks) { if (t > T.boom + .7) { p.armL = -.4; p.armR = -1.2; p.ry = -.75; p.spread = .25; p.spR = .7; } } else { aimAt(p, -2, 12, 1, 8); p.armR = -1.25 + Math.sin(t * 3) * .2; p.spR = 0; p.ry += Math.sin(t * 1.6) * .25; } return p; }
  if (t < PP[10]) { p.ry = -.7; proud(T.always - .3, PP[10] + .5); return p; }
  if (t < PP[11]) { jolt(T.crack, .9, .28); return p; }
  if (t < PP[12]) { if (inn(t, T.dodge - .1, T.dodge + .4)) { p.y = Math.sin(seg(t, T.dodge - .1, T.dodge + .4) * PI) * 6; p.armL = p.armR = -1.2; p.spread = .8; } if (t > T.dodge + .5) proud(T.dodge + .5, PP[12] + 1); return p; }
  if (t < PP[13]) { proud(PP[12] - .5, T.know); if (t > T.know - .3 && t < T.hit) { p.look = -1.1 * Math.sin(seg(t, T.know - .3, T.hit) * PI); p.armL = p.armR = -1.1; } jolt(T.hit, 1.1, .38); return p; }
  if (t < PP[14]) { if (t < T.suck1 - .4) { p.ry = -1.15; return p; } aimAt(p, -5, 6, up(t, T.suck1 - .4, T.suck1)); p.roll = Math.sin(t * 30) * .02; return p; }
  if (t < T.dance) { p.roll = Math.sin(t * 34) * .035; p.armL = p.armR = -.9 + Math.sin(t * 20) * .1; p.nodH = -.3; return p; }
  if (inDance(t)) { p.spR = 0; const b = t * 7.5, s = Math.sin(b); p.ry = -.35 + Math.sin(b / 2) * .55; p.armL = -1.5 - s * 1.1; p.armR = -1.5 + s * 1.1; p.spread = .35 + .25 * Math.cos(b); p.roll = s * .13; p.bob = Math.abs(s) * 1.7; p.walk = b; p.look = Math.sin(b / 2) * .4; return p; }
  if (t < PP[15]) { T.bl.forEach((x, i) => jolt(x + .1, .5, [.16, .2, .24][i])); jolt(T.helm, .9, .34); return p; }
  if (t < PP[16]) { if (t < T.suck2 - .4) { p.ry = -1.15; return p; } aimAt(p, -5, 6, up(t, T.suck2 - .4, T.suck2)); p.roll = Math.sin(t * 30) * .02; return p; }
  if (t < PP[17]) { p.ry = -1.0; if (t < T.miss[0] - .7) return p; const i = T.miss.findIndex(x => t < x + .45), j = i < 0 ? 2 : i; aimAt(p, ...CT3[j], 1); if (t > T.dodged) { p.look = Math.sin(t * 7) * .4; p.armL = p.armR = -.5; p.nodH = .25; p.ry = -1; } return p; }
  if (t < PP[18]) { jolt(T.chest, .8, .3); p.ry = -.75; if (t > T.put[0] - .4) { p.armL = -.6; p.armR = -.9; p.spread = .5; } T.put.forEach(x => jolt(x, .35, .1)); return p; }
  if (t < PP[19]) { p.ry = -.75; if (t < T.nope) { p.roll = Math.sin(t * 44) * .03 * up(t, PP[18], T.nope - .3); p.bob = Math.sin(t * 50) * .15; } proud(T.nope - .1, PP[19]); return p; }
  if (t < PP[21]) { p.ry = -.7; p.armL = -.12; jolt(T.bonk, 1.4, .3); if (t > T.bonk + .4) { p.roll = Math.sin(t * 4) * .1; p.lean = (p.lean || 0) + Math.cos(t * 3.2) * .06; } return p; }
  if (t < PP[22]) { p.ry = -.8; jolt(T.flew, 1, .25); p.look = Math.sin(t * 5) * .4; return p; }
  if (t < PP[23]) { p.ry = -.8; proud(T.still + .2, T.all + .5); return p; }
  p.ry = -.9; T.h.forEach((x, i) => { jolt(x, .75, i === 3 ? .36 : .22); }); if (t > T.h[1]) p.roll = (p.roll || 0) + Math.sin(t * 4.6) * .06; if (t > PP[24]) { p.roll = Math.sin(t * 5) * .12; p.lean = -.12 + Math.cos(t * 4) * .06; if (t > T.core + .4) p.x += Math.sin(t * 50) * .2; } return p;
}
// ---- Ricky in the arena
const PIV = i => i === 3 ? [-10, 3, 15] : [-1.5, 3.5, 12.6];
function rickyArena(p, t, k) {
  const S = (x, z) => { p.x = x; p.z = z; p.ry = faceTo(x, z, HX, HZ); return p; };
  if (t < PP[7]) { p.x = 0; p.z = 16; if (t < T.champ) { p.armR = [-1.6, .9]; p.armL = [-.4, .6]; p.look = Math.sin(t * 3) * .5; return p; } if (t < T.face) { champ(p); p.y = 2.4 * pulse(t, T.champ, 1.2); return p; } p.ry = PI + .3 * Math.sin(t * 1.3); crossed(p); return p; }
  if (t < PP[8]) { const r = rickVs(t); p.x = r.x; p.z = r.z; if (r.i === 9) { champ(p); if (t > T.every) p.y = Math.abs(Math.sin(t * 7)) * .8; return p; } p.ry = PI / 2 + .2; run(p, t, k); p.lean = .35; const h = T.c.find(x => inn(t, x - .1, x + .12)); if (h) { p.ry = PI; p.armR = [-1.7, 0]; p.lean = .2; } return p; }
  if (t < PP[9]) { p.x = -14; p.z = 14; if (t < T.boom - .4) { p.ry = .2; return champ(p); } S(-14, 14); p.y = pulse(t, T.boom, .5) * 4; p.armL = p.armR = t < T.name ? [-2.4, .6] : [-1.0, .5]; p.lean = -.05; if (t > T.sucks) { p.armL = p.armR = [-1.9, .9]; p.x += Math.sin(t * 30) * .06; } return p; }
  if (t < PP[10]) { S(-14, 14); return t > T.always ? huh(p) : crossed(p); }
  if (t < PP[11]) { if (t < T.crack - .6) { const u = clamp(seg(t, PP[10] + .2, T.crack - .7), 0, 1); S(lerp(-26, -10, u), 13); if (u < 1) { run(p, t, k); p.lean = .25; } return p; } const u = leap(p, t, T.crack, [-10, 13], [-13, 13]); p.ry = faceTo(-10, 13, HX, HZ); if (u > 0 && u <= 1) { p.armR = [lerp(-3, -1.4, u), 0]; p.lean = .25; p.legs = [.5, -.5]; } else if (u < 2 && u > 1) flipA(p, -(u - 1) * PI * 2); else if (u >= 2) { p.armR = [-1.6, -.1]; p.lean = .1; } return p; }
  if (t < PP[12]) { S(-15, 13); if (t < T.oh + 1.1) { p.ry = .3; p.armL = p.armR = [-2.4, -.5]; p.y = 1.6 * pulse(t, T.oh, .5); return p; } p.armR = [-1.5 - .9 * (1 - up(t, T.blast - .25, T.blast)), 0]; p.armL = [-.5, .8]; p.lean = .18 * pulse(t, T.blast - .1, .7); if (t > T.dodge + .3) huh(p); return p; }
  if (t < PP[13]) { S(-17, 13); if (t < T.hit) { p.armR = [-2.0 + Math.sin(t * 3) * .3, -.2]; p.armL = [-.5, .9]; if (t > T.know) p.look = Math.sin(t * 5) * .15; return p; } return cheerA(p, t, k); }
  if (t < PP[14]) { S(-24, 14); return t > T.suck1 ? scared(p, t, k) : cheerA(p, t, k); }
  if (t < PP[15]) { S(-15, 14); if (t < T.dance) { p.armR = [-1.6, 0]; p.armL = [-1.6, 0]; p.lean = .1; return p; } if (inDance(t)) { p.ry = .3; return dance(p, t, k); } p.armR = [-1.5, 0]; p.armL = [-.5, .8]; [...T.bl, T.helm - .2].forEach(x => p.lean = (p.lean || 0) + .16 * pulse(t, x - .1, .4)); if (t > T.helm + .3) return cheerA(p, t, k); return p; }
  if (t < PP[16]) { S(-24, 14); return t > T.suck2 ? scared(p, t, k) : cheerA(p, t, k); }
  if (t < PP[17]) { S(-25, 14); if (t > T.most) { p.ry = PI / 2; return clap(p, t, k); } return T.miss.some(x => inn(t, x, x + .5)) ? cheerA(p, t, k) : p; }
  if (t < PP[18]) { if (t < T.put[0] - .6) { const u = leap(p, t, T.chest, [-9, 13], [-6, 14], [9.5, 1, 11.4], .5, .6); p.ry = faceTo(-9, 13, HX, HZ); kickP(p, u); if (u >= 2) p.armR = [-1.4, .1]; return p; } S(-6, 14); p.armL = [-1.3, .1]; p.armR = [-1.4, 0]; T.put.forEach(x => { p.armR = [p.armR[0] - 1.2 * pulse(t, x - .55, .4), 0]; }); return p; }
  if (t < PP[19]) { S(-13, 14); if (t < T.nope) { p.armL = p.armR = [-2.3, -.45]; p.lean = -.12; return p; } return huh(p); }
  if (t < PP[20]) { S(-13, 14); if (t < T.gone) { p.ry = .35; p.armR = [-2.35, -.45]; p.armL = [-.6, .4]; p.look = Math.sin(t * 2.5) * .4; return p; } p.armR = [-1.9, 0]; p.armL = [-.5, .9]; p.y = 1.5 * pulse(t, T.gone, .5); return p; }
  if (t < PP[21]) { S(-15, 14); p.armR = [-1.85, 0]; p.armL = [-1.7, -.35]; p.lean = .05 + .15 * pulse(t, T.bonk - .3, .6); if (t > T.serious) return champ(p); return p; }
  if (t < PP[22]) { p.x = -10; p.z = 15; if (t < T.usb - .8) { S(-10, 15); p.armL = p.armR = [-2.4, .8]; p.nod = -.25; return p; } p.ry = -1.35; p.armL = p.armR = [-1.5, .45]; if (t > T.kind) { p.ry = -.6; return wave(p, t, k); } return p; }
  if (t < PP[23]) { S(-14, 14); if (t < T.all) return huh(p); p.armL = p.armR = [-2.8, .8]; p.y = 1 + Math.abs(Math.sin(t * 6)) * .5; return p; }
  if (t < PP[24]) { const i = T.h.findIndex(x => t < x + .3), j = i < 0 ? 3 : i, tH = T.h[j], [px, pz, py] = PIV(j), a = j ? T.h[j - 1] + .3 : PP[23], b = tH - .3; S(-14, 13); const u = up(t, a, Math.min(b, a + .7)), dn = up(t, tH + .3, tH + .8); p.ry = PI / 2 - .3; const G = [-14, 13, 0], C = [px - .8, pz, py - 6.6]; const w = j < 3 && t > tH + .3 ? 0 : u; const base = j ? [PIV(j - 1)[0] - 4, 8, 2] : G; [p.x, p.z, p.y] = [0, 1, 2].map(q => lerp(base[q], C[q], w)); if (j === 3) { p.y *= 1 - dn; } const sw = clamp(seg(t, tH - .24, tH), 0, 1); p.armR = [lerp(-3, -1.55, sw), 0]; p.armL = [lerp(-2.9, -1.5, sw), -.25]; p.legs = [.6, -.5]; p.lean = lerp(-.15, .25, sw); if (dn >= 1) champ(p); return p; }
  if (t < PP[25]) { S(-15, 13); p.y = 7 * (1 - up(t, T.fall + .5, T.fall + 1)); if (t < T.core + .35) { p.armL = p.armR = [-2.75, .25]; return p; } if (t < T.fall + .5) { p.armL = p.armR = [-1.55, -.1]; p.lean = .15; p.legs = [.3, -.3]; return p; } p.ry = .3; return t > T.fall + 1 ? cheerA(p, t, k) : p; }
  return p;
}
function teamArena(p, n, t, k) {
  const A = ACT[n], c = A.c, i = A.i, ci = CO.indexOf(c);
  if (t < PP[8]) { p.x = CX(ci) + (NAT[c] > 1 ? [0, -4.6, 4.6][i] : 0); p.z = CZ(ci) - (i ? 3 : 0); p.ry = -p.x * .01; if (t < PP[7]) { if (t > T.strong) { p.armL = p.armR = [-2.0 + Math.sin(t * 7 + k) * .15, .95]; return p; } return t > T.face ? wave(p, t, k) : p; } const h = T.c[ci]; if (t < h - .05) { p.armL = p.armR = [-1.15 + Math.sin(t * 5 + k) * .1, .3]; p.legs = [.35, -.35]; return p; } if (t < T.every) { const u = clamp((t - h) / .35, 0, 1); p.y = Math.sin(u * PI) * 3 - .1 * u; p.z -= u * 2; p.sit = u > .5 ? 1 : 0; p.roll = Math.sin(t * 5 + k) * .12; p.look = Math.sin(t * 6 + k) * .5; p.armL = p.armR = u < 1 ? [-2.5, .5] : [-.2, .4]; return p; } p.z -= 2; return clap(p, t, k); }
  const inUs = c === 'us' && t > PP[13] || c === 'fr' && t > PP[15], isC = c === 'cn' && inn(t, PP[16], PP[17]), [rw, rx] = ROWS[n], [z, y] = ROW(rw), stand = () => { p.x = rx; p.z = z; p.y = y + .3; p.ry = .25; return p; };
  const help = (t0) => { const H0 = TEAMP[c][i], u = clamp(seg(t, t0 + .1 + i * .08, t0 + 1.5 + i * .08), 0, 1); p.x = lerp(-72 - i * 6, H0[0], u); p.z = H0[1]; p.ry = PI / 2 - .3; if (u < 1) { run(p, t, k); p.armR = [-2.7, .2]; return 0; } p.armL = p.armR = [-1.2 + Math.sin(t * 5 + k) * .1, .3]; p.legs = [.35, -.35]; return 1; };
  if (isC) { help(PP[16]); if (t > T.miss[i] - .1 && t < T.miss[i] + .55) { const u = clamp(seg(t, T.miss[i] - .1, T.miss[i] + .55), 0, 1); p.ry = -.3; p.x -= [8, 7, 9][i] * ss(u); p.z += [3, 4, -6][i] * u; p.y = Math.sin(u * PI) * 6; flipA(p, (i % 2 ? -1 : 1) * u * PI * 2); p.armL = p.armR = [-2.6, .4]; return p; } if (t >= T.miss[i] + .55) { p.x -= [8, 7, 9][i]; p.z += [3, 4, -6][i]; } if (t > T.dodged) { p.ry = .1; return t > T.most ? (i ? cheerA(p, t, k) : (champ(p), p.y = Math.abs(Math.sin(t * 7)) * .7, p)) : crossed(p); } return p; }
  if (inUs) {
    const t0 = c === 'us' ? PP[13] : PP[15], s0 = c === 'us' ? T.suck1 : T.suck2, e0 = c === 'us' ? T.end1 : T.end2, nx = c === 'us' ? PP[14] : PP[16], bk = c === 'us' ? T.usb : T.frb;
    if (t < nx) { help(t0); if (t > s0) { const v = up(t, s0, s0 + .4) * (1 - up(t, e0 - .1, e0 + .3)); p.ry = faceTo(p.x, p.z, HX, HZ); p.lean = .55 * v; p.y = 2.2 * v + Math.sin(t * 17 + k) * .4 * v; p.legs = [.7 * v, .5 * v]; p.armL = p.armR = [-1.9 * v - .1, .25]; if (t > e0) { const w = up(t, e0, e0 + .4); p.sit = w > .4 ? 1 : 0; p.y = -.1 * w; p.nod = .45 * w; p.armL = p.armR = [0, .1]; } } return p; }
    if (inn(t, PP[21], PP[22])) { [p.x, p.z] = BACKP[c][i]; p.ry = .6; if (t < bk + .5) { p.sit = 1; p.y = -.1; p.nod = .4 - .7 * up(t, T.flew, T.flew + 1); p.armL = p.armR = [0, .1]; return p; } p.y = 3.4 * pulse(t, bk + .5, .7); return cheerA(p, t, k); }
    stand(); if (t < PP[21]) { p.y -= .1; p.sit = 1; p.nod = .4; p.armL = p.armR = [0, .1]; return p; } return crowd(p, n, t, k); }
  stand(); return crowd(p, n, t, k);
}
const crowd = (p, n, t, k) => { const fig = ACT[n].type === 'fig'; if (inDance(t)) return fig ? dance(p, t, k) : glad(p, n, t, k); if (SCW.some(w => inn(t, ...w))) return fig ? scared(p, t, k) : p; if (GLADW.some(w => inn(t, ...w))) return fig ? cheerA(p, t, k) : glad(p, n, t, k); if (fig && SHR.some(w => inn(t, ...w))) return huh(p); return p; };

function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, pl = placeAt(t), fig = ty === 'fig', ric = n === 'ricky', ri = RIDE.indexOf(n);
  const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25;
  const party = pl === 'arena' && t > PP[25];
  if (ty === 'hulk') return pl === 'arena' && !party ? hulkPose({ ...p, armL: 0, armR: 0, look: 0 }, t) : OFF;
  if (n === 'iron') {
    if (pl !== 'arena' || t < T.helm || party) return OFF; if (t < FALLT) { p.inside = 1; p.look = Math.sin(t * 3) * .3; if (t > T.bonk) { p.look = Math.sin(t * 9) * .6; p.tilt = Math.cos(t * 9) * .3; } else if (t > T.gone) p.look = Math.sin(t * 8) * .5; return p; }
    const u = clamp(seg(t, FALLT, FALLT + .8), 0, 1); p.x = lerp(HX, 5, u); p.z = lerp(HZ, 15, u); p.y = lerp(13, 0, u) + Math.sin(u * PI) * 5; p.ry = -.2; p.armL = p.armR = [0, .05]; if (u < 1) return flipA(p, u * PI * 2); p.sit = 1; p.y = -.1; p.look = Math.sin(t * 5) * .55; p.tilt = Math.cos(t * 5) * .2; p.roll = Math.sin(t * 3) * .08; return p; }
  if (pl === 'yard') {
    const C = { ricky: [0, 16], steve: [-9, 15], moo: [8, 17], toast: [17, 14], snaky: [-17, 18], gon: [-25, 11], goku: [26, 12], spider: [34, 15], opm: [-34, 14], chill: [-42, 17], mayor: [-14, 4], ncdo: [-5, 3], own1: [6, 3], own2: [15, 4], own3: [24, 2], bot0: [-24, 2] }[n]; if (!C) return OFF; [p.x, p.z] = C; p.ry = -C[0] * .012;
    if (t < T.idea - .15) { if (t < 7.8) { if (ric && inn(t, .8, 5.6)) { champ(p); p.y = Math.abs(Math.sin(t * 6.5)) * .7; return p; } return fig ? wave(p, t, k) : glad(p, n, t, k); } if (fig && C[1] > 8) { p.sit = 1; p.y = -.1; p.armL = p.armR = [.5, .5]; p.legs = [0, 0]; p.nod = -.15; p.roll = Math.sin(t * 1.8 + k) * .05; } return p; }
    if (t < PP[3]) { if (ric) { p.y = 3.4 * pulse(t, T.idea, .6); p.armR = [-2.9, .15]; p.armL = t > T.explore ? [-2.9, .15] : [-.4, .7]; return p; } if (t < T.explore) { p.ry = faceTo(...C, 0, 16) * .7; p.nod = -.1; return p; } return fig ? cheerA(p, t, k) : glad(p, n, t, k); }
    if (ri >= 0) { seat(p, n, t); if (t < T.wait) return fig ? (p.armL = p.armR = [-2.7 + Math.sin(t * 9 + k) * .2, .4], p) : p; if (t < T.already) { p.look = Math.sin(t * 6 + k) * .9; if (fig) p.armL = p.armR = [-1.2, .8]; return p; } p.ry += -.1; if (ric) { p.armR = [-2.5, -.45]; p.armL = [-.6, .3]; p.nod = .15; return p; } if (fig) p.armL = p.armR = [-1.9, 1]; return p; }
    if (Math.abs(C[0]) < 20 && C[1] < 8) return OFF; if (C[0] > 0) p.x += 6; if (t < T.wait) return fig ? wave(p, t, k) : p; return t > T.already ? (fig ? cheerA(p, t, k) : glad(p, n, t, k)) : p; }
  if (pl === 'fly') { if (ri < 0) return OFF; seat(p, n, t); if (fig) p.armL = p.armR = [-2.7 + Math.sin(t * 9 + k) * .2, .4]; return p; }
  if (pl === 'china') {
    const C = { ricky: [0, -7.5], steve: [-8, -6.5], moo: [8, -6.5], toast: [14, 1], snaky: [-13.5, 4], cn0: [-22, -1], cn1: [22, -3], cn2: [-29, 5] }[n]; if (!C) return OFF; [p.x, p.z] = C; p.ry = n === 'toast' ? -.7 : n === 'snaky' ? .7 : -C[0] * .02; if (n === 'moo') p.y = 3.2;
    if (A.c) { if (t < T.rice) { p.lean = .3 * Math.sin(clamp(seg(t, PP[3] + .3, PP[3] + 1.6), 0, 1) * PI); return wave(p, t, k); } return t > T.good ? clap(p, t, k) : p; }
    if (t < T.rice - .2) return fig ? cheerA(p, t, k) : glad(p, n, t, k); if (t < T.good) { if (fig) { const s = Math.sin(t * 11 + k); p.armL = [-1.35, -.35]; p.armR = [-1.75 + s * .45, -.45]; p.nod = .12 + .08 * s; } else p.nod = Math.sin(t * 9 + k) * .2; return p; } if (ric && t < T.lie) { p.armR = [-1.9, .5]; p.armL = [-1.35, -.3]; p.y = Math.abs(Math.sin(t * 7)) * .6; return p; } return fig ? cheerA(p, t, k) : glad(p, n, t, k); }
  if (pl === 'hawaii') { const C = { ricky: [-3, 16], snaky: [6, 18], steve: [-13, 13], toast: [16, 13], moo: [24, 16] }[n]; if (!C) return OFF; [p.x, p.z] = C; p.ry = -C[0] * .012; if (n === 'snaky') { p.rise = 1; p.y = t < T.city ? Math.abs(Math.sin(t * 7)) * 1.4 : 0; return p; } if (t < T.city - .1) return fig ? cheerA(p, t, k) : glad(p, n, t, k); if (t < T.isle) { if (ric) { p.armR = [-2.35, -.45]; p.armL = [-.6, .4]; p.look = Math.sin(t * 4) * .7; return p; } if (fig) p.armL = p.armR = [-1.9, 1]; return p; } return fig ? cheerA(p, t, k) : glad(p, n, t, k); }
  if (party) {
    const S = PARTY[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = -S[0] * .01; if (inn(t, PP[26], PP[27])) { if (t < T.six) p.ry = PI + S[0] * .01; if (t < T.three) return p; if (t < T.six - .1) { p.look = Math.sin(t * 6 + k) * .4; } return fig ? cheerA(p, t, k) : glad(p, n, t, k); }
    if (t > PP[28]) { const M = n === 'mayor', C = n === 'ceo'; if ((M || C) && t < PP[29]) { p.x = M ? -10 : 10; p.z = 13; if (t > (M ? T.mayor : T.ceo)) { champ(p); p.y = Math.abs(Math.sin(t * 7)) * 1; return p; } return wave(p, t, k); } if (t < PP[29]) { p.x = { steve: -31, moo: 32, gon: -38, snaky: 40, toast: -46, goku: 48, spider: -53, opm: 55 }[n] ?? p.x; if (ric) p.z = 17; return fig ? clap(p, t, k) : glad(p, n, t, k); } if (ric) { p.armL = [-.4, .9]; return wave(p, t, k); } return fig ? (k % 2 ? dance(p, t, k) : wave(p, t, k)) : glad(p, n, t, k); }
    return ric ? (champ(p), p.y = Math.abs(Math.sin(t * 6.5)) * .7, p) : fig ? dance(p, t, k) : glad(p, n, t, k); }
  if (pl === 'arena') {
    if (ric) return rickyArena(p, t, k); if (A.c) return teamArena(p, n, t, k); const S = ROWS[n]; if (!S) return OFF; const [z, y] = ROW(S[0]); p.x = S[1]; p.z = z; p.y = y + .3; p.ry = -.02 * (S[1] - 10) * .5; if (t < PP[8]) { if (t > PP[7] || inn(t, T.champ, T.face)) return fig ? cheerA(p, t, k) : glad(p, n, t, k); return fig ? wave(p, t, k) : p; } return crowd(p, n, t, k); }
  if (pl === 'spa') { const S = TUBP[n]; if (!S) return OFF; [p.x, p.z] = S; p.y = .3 + Math.sin(t * 3 + k) * .25; if (n === 'moo' || n === 'snaky') p.y = 2.6 + Math.sin(t * 3 + k) * .25; if (fig) p.armL = p.armR = S[0] > 30 ? [-2.5, -.35] : [-2.7 + Math.sin(t * 8 + k) * .3, .5]; if (S[0] > 30) p.x += Math.sin(t * 38 + k) * .09; return p; }
  if (pl === 'night') { const S = NIGHT[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = PI + S[0] * .012; p.nod = -.25; if (fig) { p.sit = 1; p.y = -.1; } return p; }
  if (pl === 'news') { const S = { ricky: [-4, 3.6], moo: [4.5, 4.5] }[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = .08; if (ric) { p.y = 2.4; p.armR = [-1.5 + Math.sin(t * 6) * .4, .4]; p.armL = [-1.1, .2]; p.nod = Math.sin(t * 7) * .05; } else { p.y = 5.1 + Math.abs(Math.sin(t * 6)) * .3; p.z = 8; p.tilt = Math.sin(t * 5) * .12; } return p; }
  return OFF;
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return (f.arms[i].hand).localToWorld(V(0, dy, 0)); };
const HB = (x, y, z) => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.body.localToWorld(V(x, y, z)); }, NOZ = () => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.arms[1].localToWorld(V(0, -12.6, 0)); };
const above = (dy = 11.8, dx = 0, dz = 0) => ACT.ricky.f.root.position.clone().add(V(dx, dy, dz));
const poseHulk = (r, t0) => { const h = ACT.hulk.f; h.pose({ ...W3(r), t: t0 }); if (r.vis === false) return; h.head.rotation.x = r.nodH || 0; h.head.rotation.y = r.look || 0; h.arms[0].rotation.z = -(r.spread || 0); h.arms[1].rotation.z = Math.max(r.spread || 0, r.spR || 0); };
// ---- the plates of the armor: [piece, when it comes off, where it lands]
const HF1 = [['helmet', T.helm, 47, 0], ['chest', T.chest, 3, 3], ['sh1', T.h[0], 1, 1], ['sh0', T.h[1], 40, 6], ['up1', T.h[1], 34, 15], ['shin1', T.h[2], 31, 9], ['up0', T.h[2], 43, 1], ['belly', T.h[3], 28, 16], ['fo0', T.h[3], 46, 9], ['th0', T.h[3], 36, 4]];
const PIECES = []; { const S = suit.parts, seen = new Set(HF1.map(a => a[0])); HF1.forEach(([k, t, x, z]) => S[k].forEach((m, i) => PIECES.push({ m, t, x: x + i * .4, z: z + (k === 'helmet' ? 0 : i), grp: k === 'helmet' }))); let i = 0; const rest = [...Object.entries(S).filter(([k]) => !seen.has(k)).flatMap(([, v]) => v), ...suit.F.filter(m => !S.tag.includes(m))]; rest.forEach(m => { i++; const a = i * 2.4, r = 6 + (i % 5) * 3.4; PIECES.push({ m, t: FALLT + (i % 6) * .05, x: m === S.torso[0] ? 30 : HX + 6 + Math.cos(a) * r * 1.2, z: m === S.torso[0] ? -9 : -3 + Math.sin(a) * r * .5 }); }); }
PIECES.forEach((o, i) => { o.c = o.m.clone(); o.c.visible = false; o.c.castShadow = true; scene.add(o.c); o.ax = V(Math.sin(i * 3.1), Math.cos(i * 1.7), Math.sin(i * 5.3)).normalize(); });
let pieceReady = false; const QA = new THREE.Quaternion();
function readyPieces() { pieceReady = true; const done = {}; PIECES.forEach(o => { const tt = q(Math.min(o.t, FALLT - .02)); if (done.t !== tt) { poseHulk(actorPose('hulk', tt), tt); ACT.hulk.f.root.updateMatrixWorld(true); done.t = tt; } o.p0 = V(); o.q0 = new THREE.Quaternion(); o.s0 = V(); o.m.matrixWorld.decompose(o.p0, o.q0, o.s0); const g = o.m.geometry.parameters || {}, flat = !o.grp && g.height > 1.4 * (g.width || 9), hh = (flat ? g.depth || g.width : g.height || g.radius * 2 || 1.5) / 2; o.q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(flat ? PI / 2 : 0, o.x * 2.1, 0, 'YXZ')); o.p1 = N(o.x, o.z, hh * HS + .25); });
  const H = PIECES.filter(o => o.grp), a = H[0]; H.forEach(o => { const d = o.p0.clone().sub(a.p0).applyQuaternion(a.q0.clone().invert()).applyQuaternion(a.q1); o.q1 = a.q1; o.p1 = a.p1.clone().add(d); o.ax = a.ax; o.hd = o.p0.clone().sub(a.p0); }); }


// ============ state ============
const LOOK = { yard: ['#fff4e0', 2.6, 3.0, .6, .5], fly: ['#fff8ec', 2.8, 3.0, .6, .4], china: ['#ffe8c4', 2.5, 2.8, .54, .5], hawaii: ['#fff4dc', 2.8, 3.0, .6, .4], arena: ['#fff4e0', 2.6, 3.0, .56, .5], party: ['#ffd0a8', 2.0, 2.7, .5, .6], spa: ['#fff0dc', 2.2, 2.8, .54, .5], night: ['#b8c8ff', 1.1, 1.9, .36, .6], news: ['#fff0e0', 1.7, 2.4, .46, .8] };
// the core: where it is and how big
function coreAt(t) {
  if (placeAt(t) !== 'arena' || t > PP[25] || t < PP[11]) return null; const hold = () => handOf('ricky', 1, -1.7);
  if (t < T.oh + 1.1) return [above(13 + Math.sin(t * 3) * .3), 1.3 + .4 * pulse(t, T.oh, .6)]; if (t < T.blast) { const u = up(t, T.oh + 1.1, T.oh + 1.6); return [above(13).lerp(hold(), u), 1.2]; } if (t < PP[14]) return null; if (t < T.dance) return [hold(), 1.2]; if (inDance(t)) return [above(13.4 + Math.sin(t * 7) * .6), 1.3]; if (t < T.helm) return [hold(), 1.2]; if (t < PP[20]) return null; if (t < T.bonk + .4) return [hold(), 1.1]; if (t < PP[24]) return null; if (t < T.fall + .5) { const u = up(t, PP[24], T.core + .3); return t < T.core + .35 ? [above(12.8), 1 + 2.4 * u] : [handOf('ricky', 1, -3.4), 2.6]; } return null;
}
const RH = () => handOf('ricky', 1, -2);
function state(t0) {
  const t = q(t0), st = shotAt(t0), pl = placeAt(t0), pa = pl === 'arena' && t0 > PP[25], ar = pl === 'arena' && !pa, [kc, ki, sk, env, hl] = LOOK[pa ? 'party' : pl], R0 = ACT.ricky.f.root.position; if (!pieceReady) readyPieces();
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = sk; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl);
  Object.entries(SETS).forEach(([k, g]) => g.visible = k === pl); new Set([...Object.values(SKY), dusk]).forEach(m => m.visible = false); (pa ? dusk : SKY[pl]).visible = true; DESK.forEach(o => o.visible = false);
  if (pl === 'yard') { yard.set(t0, 0); globe.visible = inn(t0, T.idea, PP[3]); if (globe.visible) { globe.set(t0); globe.scale.setScalar(Math.max(.01, eo(clamp(seg(t0, T.idea, T.idea + .4), 0, 1)))); globe.position.y = NY + 17.5 + Math.sin(t0 * 2) * .4; } const k = eo(clamp(seg(t0, T.already - .1, T.already + .35), 0, 1)); canada.visible = k > .01 && t0 > PP[5]; canada.position.y = NY - 28 * (1 - k); }
  if (pl === 'fly') big.set(t0 * (t0 < 22 ? .3 : .3) + (t0 < 22 ? 0 : 2)); if (pl === 'china') china.set(t0); if (pl === 'hawaii') hawaii.set(t0); if (pl === 'spa') spa.set(t0);
  if (pl === 'arena') { arena.set(t0, pa); disco.visible = pa && !inn(t0, PP[28], PP[29]) || ar && inn(t0, T.dance - .2, T.stop + .3); if (disco.visible) disco.set(t0, ar ? up(t0, T.dance - .2, T.dance) * (1 - up(t0, T.stop, T.stop + .3)) : 1); const bd = pa && t0 > PP[28]; cakes.forEach((c, i) => { c.visible = bd; const w = eo(clamp(seg(t0, T.bday - .5 + i * .3, T.bday - .1 + i * .3), 0, 1)); c.scale.setScalar(Math.max(.01, .72 * w)); c.set(t0, 1); }); bdayB.visible = bd; if (bd) arena.b2.visible = false; cans.forEach((c, i) => { const b = i > 2, u = clamp(seg(t0, T.six - .95 + (i % 3) * .12, T.six - .6 + (i % 3) * .12), 0, 1); c.visible = pa && t0 > PP[26] && (!b || u > 0); if (c.visible) c.position.y = NY + (b ? 40 * (1 - u * u) : 0); c.scale.y = 1.5 * (1 - .25 * (i < 3 ? pulse(t0, T.three - .06, .3) : 0) - .25 * pulse(t0, T.six - .06, .3)); }); }
  if (pl === 'night') movie.set(t0, T.movie + .55, 1e9); if (pl === 'news') show.set(t0, T.news - 40, T.news - 20, T.news - 10, 1e9);
  // the cast
  hats.forEach(h => h.visible = pa); lei.visible = pl === 'hawaii'; leiR.visible = leiS.visible = pl === 'hawaii'; let inside = null;
  Object.entries(ACT).forEach(([n, a]) => { const r = actorPose(n, t); if (a.type === 'hulk') return poseHulk(r, t0); if (r.inside) { inside = r; return; } a.f.pose({ ...W3(r), t: t0, blink: r.blink || (blink(t, a.k) && a.type === 'fig') }); });
  if (inside) { const f = ACT.iron.f, h = ACT.hulk.f, base = HB(0, 13.05, .3); f.pose({ ...W3({ ...inside, x: 0, z: 0, ry: h.root.rotation.y }), t: t0 }); f.root.scale.multiplyScalar(1.6); f.root.updateMatrixWorld(true); const hw = f.head.getWorldPosition(V()); f.root.position.add(base.sub(hw)); f.body.visible = true; }
  if (lei.visible) { const s = ACT.snaky.f; s.root.updateMatrixWorld(true); lei.position.copy(s.head.getWorldPosition(V())).add(V(0, -1.6, -.2)); lei.rotation.set(.2, 0, 0); }
  // the plane and the rice bowls
  { const s = planeAt(t0); plane.visible = !!s; if (s) { plane.position.copy(N(s.x, s.z, s.y)); plane.rotation.set(0, s.ry, 0); } }
  bowls.forEach((b, i) => { const n = ['ricky', 'steve'][i >> 1]; b.visible = pl === 'china' && i % 2 === 0 && t0 > T.rice - .2; if (b.visible) { b.position.copy(handOf(n, 0, -.3)).add(V(0, -.1, .3)); } });
  // the suit
  { const live = ar && ACT.hulk.f.root.visible, us = up(t0, T.suck1 + .3, T.end1) * (1 - up(t0, T.flew, T.flew + 1)), fr = up(t0, T.suck2 + .3, T.end2) * (1 - up(t0, T.flew, T.flew + 1)), on = inn(t0, T.sucks, PP[9]) || inn(t0, T.suck1 - .3, T.end1) || inn(t0, T.suck2 - .3, T.end2) || inn(t0, T.miss[0] - .6, T.dodged) ? 1 : 0; dress.set(t0, { on, us, fr, open: t0 > T.chest, gone: !live });
    crk.set(t0, { gone: !live || t0 > T.chest, hole: 0, sockets: 0, cracks: t0 < T.crack ? 0 : t0 < T.hit ? 1 : t0 < T.bl[0] ? 4 : t0 < T.bl[1] ? 5 : 6, sparks: inn(t0, T.hit, PP[13]) }); }
  PIECES.forEach(o => { const off = t0 >= o.t; o.m.visible = !off; const v = ar && off; o.c.visible = v; if (!v) return; const e = clamp((t0 - o.t) / 1.15, 0, 1); o.c.scale.copy(o.s0); QA.setFromAxisAngle(o.ax, (1 - e) * 11 * Math.min(1, e * 6)); o.c.quaternion.copy(o.q0).slerp(o.q1, e).premultiply(QA); if (o.grp) { const a = PIECES[0], b = a.p0.clone().lerp(a.p1, e); b.y += Math.sin(e * PI) * 14; const d = o.hd.clone().applyQuaternion(a.q0.clone().invert()).applyQuaternion(o.c.quaternion); o.c.position.copy(b.add(d)); } else { o.c.position.copy(o.p0).lerp(o.p1, e); o.c.position.y += Math.sin(e * PI) * 9; } if (e >= 1) { const w = t0 - o.t - 1.15; o.c.position.y += Math.abs(Math.sin(w * 9)) * Math.max(0, .5 - w) * 2.4; } }); suit.lt.emissiveIntensity = 1.8 + .6 * Math.sin(t0 * 7); suit.core.material.emissiveIntensity = 1.1 + .4 * Math.sin(t0 * 8);
  // sucking up power
  { const s1 = ar && inn(t0, T.suck1 - .2, T.end1), s2 = ar && inn(t0, T.suck2 - .2, T.end2), mi = ar ? T.miss.findIndex(x => inn(t0, x - .55, x + .4)) : -1, demo = ar && inn(t0, T.sucks, PP[9]); let k = 0, b = N(-5, 6, 5); if (s1 || s2) k = up(t0, (s1 ? T.suck1 : T.suck2) - .2, (s1 ? T.suck1 : T.suck2) + .2) * (1 - up(t0, (s1 ? T.end1 : T.end2) - .2, s1 ? T.end1 : T.end2)); if (mi >= 0) { k = up(t0, T.miss[mi] - .55, T.miss[mi] - .25) * (1 - up(t0, T.miss[mi] + .2, T.miss[mi] + .4)); b = N(CT3[mi][0], CT3[mi][1], 4); } const a = NOZ(); if (demo) { k = up(t0, T.sucks, T.sucks + .3) * (1 - up(t0, PP[9] - .3, PP[9])); const h = ACT.hulk.f, d = h.arms[1].localToWorld(V(0, -26, 0)); b = d; } suck.draw(a, b, ar ? k : 0, t0, mi >= 0 ? 6 : 9);
    const tm = (c, i) => ACT[c + i % 3].f.root.position.clone().add(V((hash(i) - .5) * 2, 2 + hash(i + 5) * 5, (hash(i + 9) - .5) * 2)), tank = s => { const v = HB(s * 3.5, 14.6, -3.9); return () => v.clone(); }, orb = (o, c, s, s0, e0, bk) => { const cl2 = V(...N(-10, 15, 20).toArray()); if (ar && inn(t0, s0, e0)) o.draw(seg(t0, s0, e0), i => tm(c, i), () => NOZ(), t0, 8); else if (ar && inn(t0, T.flew, T.flew + 1.3)) o.draw(seg(t0, T.flew, T.flew + 1.3), tank(s), i => cl2.clone().add(V((hash(i) - .5) * 9, (hash(i + 3) - .5) * 5 + s * 1.5, (hash(i + 6) - .5) * 6)), t0, 14); else if (ar && inn(t0, bk - .4, bk + .9)) o.draw(seg(t0, bk - .4, bk + .9), i => cl2.clone().add(V((hash(i) - .5) * 9, (hash(i + 3) - .5) * 5, (hash(i + 6) - .5) * 6)), i => tm(c, i), t0, 8); else o.visible = false; }; orb(orbU, 'us', -1, T.suck1, T.end1, T.usb); orb(orbF, 'fr', 1, T.suck2, T.end2, T.frb); }
  // the cores
  { const c = coreAt(t0); core.visible = !!c; if (c) { core.position.copy(c[0]); core.scale.setScalar(c[1]); core.set(t0, .5); } }
  four.forEach((c, i) => { const a = T.put[i] - .4, v = ar && inn(t0, PP[17], FALLT); c.visible = v && t0 > a; if (!c.visible) return; c.set(t0, 0); const d = HB(...SOCK[i], 2.7); const u = clamp((t0 - a) / .4, 0, 1); c.position.copy(RH().lerp(d, u)); c.position.y += Math.sin(u * PI) * 4; const pu = t0 > PP[18] && t0 < T.nope ? .18 * Math.sin(t0 * 30) : 0; c.scale.setScalar(1.02 * (1 + pu)); });
  // hammers: first they all show up around Ricky, then he swings them one after the other
  HAM.forEach((h, i) => { const k = h.userData.k, tH = T.h[i], [px, pz, py] = PIV(i); let v = false; if (ar && inn(t0, T.all - .1, PP[24])) { const s = eo(clamp(seg(t0, T.all - .1 + i * .13, T.all + .3 + i * .13), 0, 1)), wait = above(20 - Math.abs(i - 1.5) * 3 + Math.sin(t0 * 3 + i) * .5, (i - 1.5) * 9.5, -3), a = tH - .85, u = up(t0, a, tH - .35); if (t0 < tH + .4 && s > .01) { v = true; const sw = clamp(seg(t0, tH - .24, tH), 0, 1), z0 = PI; const kk = lerp(.62, k, u) * s; const fl = N(-14 + (i - 1.5) * 9.5, 9, 23 - Math.abs(i - 1.5) * 3 + Math.sin(t0 * 3 + i) * .5); const w = t0 < PP[23] ? wait : fl; h.scale.setScalar(Math.max(.01, kk)); h.position.copy(w).add(V(0, -6 * (1 - u), 0)).lerp(N(px, pz, py), u); h.rotation.set(0, -.12 * u, 0); h.rotation.z = lerp(PI, lerp(PI + .35, PI / 2 + .1, sw * sw), u); } } h.visible = v; });
  // comets and beams
  const pw = (a, b) => up(t0, a, a + .1) * (1 - up(t0, b - .15, b)), go = (c, a, b, path, len) => { const u = (t0 - a) / (b - a); if (!ar || u <= 0 || u >= 1.25) { c.visible = false; return; } c.draw(path(), Math.min(1, u) + Math.max(0, u - 1), len, 1 - Math.max(0, u - 1) * 4, t0); };
  if (t0 < PP[12] - .25) go(comet, T.blast, PP[12] - .3, () => curve([RH(), N(-2, 8, 17), N(16, 0, 18), N(38, -14, 24), N(70, -20, 34)]), .22); else if (t0 < PP[13]) go(comet, T.homing - .6, T.hit, () => curve([N(78, -12, 30), N(48, 2, 37), N(20, 18, 32), N(-8, 24, 25), N(-14, 16, 15), N(2, 8, 13), HB(0, 10.6, 3.2)]), .2); else if (inn(t0, T.helm - .55, T.helm + .2)) go(comet, T.helm - .5, T.helm, () => curve([RH(), N(-4, 14, 14), N(6, 7, 24), HB(0, 14, 2)]), .4); else comet.visible = false;
  comet2.visible = false; rbeam.visible = hbeam.visible = gbeam.visible = false; if (ar) { T.bl.forEach((x, i) => { if (inn(t0, x, x + .45)) rbeam.update(RH(), HB([-1.5, 2, 0][i], [10, 12, 9][i], 2.8), pw(x, x + .45), t0); }); if (inn(t0, PP[14] + .3, T.dance)) rbeam.update(RH(), HB(0, 10.6, 2.9), .35 * pw(PP[14] + .3, T.dance), t0); if (inn(t0, T.bonk - .22, T.bonk + .7)) hbeam.update(RH(), HB(0, 14.3, 1.3), pw(T.bonk - .22, T.bonk + .7), t0); if (inn(t0, T.core + .4, T.fall + .35)) gbeam.update(handOf('ricky', 1, -4.5), t0 < FALLT ? HB(0, 10, 2) : N(HX, HZ, 15), pw(T.core + .4, T.fall + .35), t0); }
  // sparks round the hero
  { let on = false; for (let i = 0; i < MN; i++) { let s = 0, v = V(0, -500, 0); const h1 = hash(i * 3 + 1), h2 = hash(i * 7 + 5); if (ar && (inn(t0, T.champ - .1, T.face) || inn(t0, PP[11], T.blast) || inn(t0, T.all, PP[23]) || inn(t0, PP[24], T.core + .5))) { on = true; const u = (t0 * .7 + h1) % 1, a = h2 * PI * 2 + t0 * 2; v = R0.clone().add(V(Math.sin(a) * 5, u * 15 - 1, Math.cos(a) * 5)); s = (1 - u) * .8; } if (ar && inn(t0, T.usb + .5, T.usb + 1.6)) { on = true; const u = seg(t0, T.usb + .5, T.usb + 1.6), a = h2 * PI * 2; v = N(-26, 8, 5).add(V(Math.cos(a) * u * 14 * h1, u * 12 * h2, Math.sin(a) * u * 8)); s = (1 - u) * .9; } mote(i, v, s); } motes.visible = on; motes.instanceMatrix.needsUpdate = true; }
  { let k = 0; if (ar) k = inn(t0, T.champ, T.face) ? .45 : inn(t0, T.all, PP[24]) ? .55 : inn(t0, PP[24], T.fall + .4) ? .8 : 0; [auraR, auraR2].forEach(a => { a.set(t0, k); a.position.copy(R0).add(V(0, 4, 0)); }); }
  { let k = 0, dx = 1, dz = 0; if (ar && inn(t, T.c[0] - .3, T.c[8] + .1)) k = 13; if (ar && inn(t, PP[10] + .25, T.crack - .7)) k = 9; streak.set(k, 1); streak.position.copy(R0); streak.rotation.y = Math.atan2(-dz, dx); }
  swirl.set(t0, 0);
  { const d = t0 > FALLT, v = ar && t0 > T.bonk + .15 && (t0 < PP[22] || d); stars.visible = v; if (v) { stars.scale.setScalar(d ? 1 : 1.7); stars.position.copy(d ? ACT.iron.f.root.position.clone().add(V(0, 7.6, 0)) : HB(0, 17.6, 0)); stars.rotation.y = t0 * 5; } dizzyS.forEach((s, i) => { let n = null; if (ar && inn(t0, T.c[0], T.every)) { const j = T.c.filter(x => t0 > x).length - 1 - i; if (j >= 0) n = CO[j] + '0'; } s.visible = !!n; if (n) { s.position.copy(ACT[n].f.root.position).add(V(0, 7.4, 0)); s.rotation.y = t0 * 5 + i; } }); }
  { const a = pa && t0 > T.six; blasts.forEach((b, i) => { const t1 = a ? T.six + (i % 3) * .06 : T.three + i * .08; b.update(t0, t1, pa && inn(t0, PP[26], PP[27]) && (a || i < 3) ? 1e4 : 0, Nc(CANX[i], 13, -17), V(-(CANX[i]) * .008, 1.05, .35)); }); if (pa && t0 > PP[28]) blasts.forEach((b, i) => { const x = [T.mayor, T.ceo, T.see][i % 3]; if (i < 3) b.update(t0, x + .1, 1e4, Nc([-21, 21, 0][i], 8, 0), V([.1, -.1, 0][i], 1.05, 0)); }); }
  { let c = '#fff0d0', v = 60, p = Nc(0, 18, 18); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }, DC = ['#ff4ad8', '#3ad8ff', '#ffd23a', '#7dff7a'][Math.floor(t0 * 3.6) % 4]; if (pl === 'yard') { v = 90; F(T.idea, T.idea + .5, '#fff0a0', 420, Nc(0, 20, 24)); } if (pl === 'fly') { v = 160; p = Nc(0, 40, 40); } if (pl === 'china') { c = '#ffd8a0'; v = 200; p = Nc(0, 20, 20); } if (pl === 'hawaii') { v = 110; p = Nc(0, 20, 30); }
    if (ar) { v = 100; F(T.champ, T.face, '#d86aff', 240, Nc(0, 18, 26)); F(T.boom, T.boom + .5, '#ffb05a', 500, Nc(14, 8, 8)); F(T.crack, T.crack + .4, '#ffe0a0', 420, Nc(8, 20, 8)); F(PP[11], T.blast, '#d86aff', 240, Nc(-13, 20, 22)); F(T.hit, T.hit + .5, '#e8a0ff', 520, Nc(8, 18, 8)); F(T.suck1, T.end1, '#7ff0ff', 300, Nc(0, 14, 16)); F(T.suck2, T.end2, '#7ff0ff', 300, Nc(0, 14, 16)); F(T.dance, T.stop, DC, 320, Nc(4, 20, 18)); T.bl.forEach(x => F(x, x + .35, '#d86aff', 380, Nc(8, 18, 8))); F(T.helm, T.helm + .4, '#ffe0a0', 520, Nc(10, 26, 8)); F(T.chest, T.chest + .4, '#ffe0a0', 480, Nc(8, 18, 8)); F(T.put[0], PP[18], '#ffffff', 220, Nc(6, 20, 14)); F(PP[18], T.nope, ['#ff6a5a', '#ffd23a', '#5ab8ff', '#7dff7a'][Math.floor(t0 * 10) % 4], 420, Nc(8, 20, 12)); F(T.bonk, T.bonk + .6, '#ffe070', 520, Nc(10, 28, 8)); F(T.flew, T.usb, '#a8c8ff', 300, Nc(0, 24, 16)); T.h.forEach((x, i) => F(x, x + .35, ['#7ab0ff', '#d86aff', '#ff7a6a', '#ffd23a'][i], i === 3 ? 700 : 460, Nc(8, 20, 10))); F(T.core + .4, T.fall + .6, '#f0a0ff', 650, Nc(6, 18, 10)); }
    if (pa) { c = DC; v = 220; p = Nc(4, 20, 18); F(T.six, T.six + .5, '#fff0c0', 500, Nc(0, 24, 10)); F(PP[28], PP[29], '#fff0d0', 240, Nc(0, 20, 28)); } if (pl === 'spa') { v = 220; p = Nc(cam.x ?? 0, 20, 20); } if (pl === 'night') { c = '#a8c0ff'; v = 260; p = Nc(0, 18, 0); } if (pl === 'news') { c = '#ffe8d0'; v = 300; p = Nc(0, 20, 30); } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s), CH = (dx = 0, dy = 0) => N(12 + dx, 0, 16 + dy);
  pf(T.idea, N(0, 14, 17), 22, '#ffd23a', 1.6); for (let i = 0; i < 6; i++) pf(T.already + i * .03, N(-10 + i * 5, -6, .5), 12, '#e8d8b0', 1.7); [0, .3, .6, .9, 1.2].forEach((x, i) => { pf(T.fly1 + x + .1, N(-40 + i * 13, 13, 21 + i), 8, '#ffffff', 1.6); pf(T.fly2 + x + .1, N(-40 + i * 13, 13, 21 + i), 8, '#ffffff', 1.6); });
  pf(T.champ, N(0, 16, 8), 24, '#ffd23a', 1.8); T.c.forEach((x, i) => pf(x, N(CX(i), CZ(i) + 3, 4), 18, i % 2 ? '#ffd23a' : '#7ff0ff', 1.6)); for (let i = 0; i < 8; i++) pf(T.boom + i * .02, N(HX + Math.cos(i * .8) * 11, HZ + 3 + Math.sin(i * .8) * 9, 1), 16, i % 2 ? '#e8d8b0' : '#ffae5a', 2.4);
  pf(T.crack, CH(-1, 0), 22, '#ffd23a', 1.7); pf(T.crack + 1, N(-13, 13, .5), 12, '#e8d8b0', 1.2); pf(T.blast + .05, N(-10, 11, 9), 14, '#e8a0ff', 1.4); pf(T.dodge + .35, N(27, 2, .5), 16, '#d8c8a8', 1.8); pf(T.hit, CH(), 30, '#e8a0ff', 2.2); pf(T.hit + .08, CH(1, 2), 22, '#ffd23a', 2);
  T.bl.forEach((x, i) => pf(x + .12, CH(i, [0, 3, -2][i]), 22, i % 2 ? '#ffd23a' : '#e8a0ff', 1.8)); pf(T.helm, N(14, -1, 22), 30, '#ffd23a', 2.2); pf(T.helm + 1.15, N(47, 0, .5), 14, '#e8d8b0', 1.4); [T.end1, T.end2].forEach((x, j) => TEAMP.us.forEach(([a, b]) => pf(x + .3, N(a, b, .5), 9, '#e8d8b0', 1.1))); T.miss.forEach((x, i) => { pf(x, N(CT3[i][0], CT3[i][1], 1), 18, '#d8f8ff', 1.6); pf(x + .55, N(CT3[i][0] - 8, CT3[i][1] + 3, .5), 10, '#e8d8b0', 1.2); });
  pf(T.chest, CH(), 30, '#ffd23a', 2.1); T.put.forEach((x, i) => pf(x, CH(i % 2 ? 2 : 0, i < 2 ? 1 : -1), 12, ['#ff6a5a', '#ffd23a', '#5ab8ff', '#7dff7a'][i], 1.3)); pf(T.bonk, N(13, -1, 23), 28, '#ffd23a', 2); pf(T.flew, N(20, -8, 24), 24, '#a8e8ff', 2); pf(T.flew + .1, N(22, -8, 26), 20, '#ffffff', 2);
  T.h.forEach((x, i) => { pf(x, CH(-1, 1), i === 3 ? 34 : 24, ['#7ab0ff', '#d86aff', '#ff7a6a', '#ffd23a'][i], i === 3 ? 2.8 : 2); pf(x + .05, CH(1, 4), 14, '#ffffff', 1.6); }); for (let i = 0; i < 8; i++) pf(FALLT + i * .06, N(HX - 6 + (i % 4) * 4, HZ + 6, 5 + i * 2.4), 20, ['#ffd23a', '#ffb0ff', '#ffffff', '#ff9a5a'][i % 4], 2.6); for (let i = 0; i < 5; i++) pf(FALLT + 1.1 + i * .05, N(8 + i * 6, 8 + (i % 2) * 5, .5), 10, '#e8d8b0', 1.4);
  CANX.forEach((x, i) => { const a = x; if (i < 3) pf(T.three, N(a, -15, 14), 16, '#ffffff', 1.8); else pf(T.six - .6 + (i % 3) * .12, N(a, -14, .5), 14, '#e8d8b0', 1.6); pf(T.six, N(a, -15, 14), 18, '#ffffff', 2); }); pf(T.mayor, N(-21, 11, 9), 16, '#ffd23a', 1.5); pf(T.ceo, N(21, 11, 9), 16, '#7ff0ff', 1.5);
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; };
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 7.8)); pos = Nc(-46, 50, 112).lerp(Nc(0, 11, 56), w); look = Nc(0, 10, -14).lerp(Nc(0, 11, -6), w); fov = 54; span = 100; focus = Nc(0, 7, 8); aper = 3; break; }
    case 'chill': S(Nc(-16, 9, 44), Nc(-4, 9, 42), Nc(-6, 6, 4), Nc(0, 6, 6), 52, Nc(0, 4, 15), 4, 80); break;
    case 'idea': S(Nc(0, 11, 50), Nc(-3, 13, 56), Nc(0, 9.4, 8), Nc(-3, 9, 4), 54, Nc(0, 9, 14), 4, 84); break;
    case 'fly1': S(Nc(-8, 28, 74), Nc(8, 29, 72), Nc(-6, 24, 0), Nc(6, 25, 0), 54, Nc(0, 22, 14), 2.5, 90); break;
    case 'fly2': S(Nc(-8, 28, 74), Nc(8, 29, 72), Nc(-6, 24, 0), Nc(6, 25, 0), 54, Nc(0, 22, 14), 2.5, 90); break;
    case 'china': S(Nc(-26, 26, 66), Nc(-12, 17, 56), Nc(-4, 15, -14), Nc(-2, 12, -10), 58, Nc(0, 8, 0), 2.5, 104); break;
    case 'rice': S(Nc(-6, 13.4, 26), Nc(5, 13, 24), Nc(-1, 6.2, -4), Nc(1, 6.2, -4), 54, Nc(0, 6, -4), 4, 72); break;
    case 'hawaii': S(Nc(-22, 12, 58), Nc(-8, 11, 52), Nc(-4, 11, -8), Nc(0, 11, -8), 58, Nc(0, 6, 12), 2.5, 104); break;
    case 'city': S(Nc(2, 7.4, 36), Nc(1, 7.2, 33), Nc(1, 6, 12), Nc(1, 6, 12), 46, Nc(0, 5, 16), 5, 64); break;
    case 'isle': { const w = eio(clamp(seg(t, a + .1, a + 2.2), 0, 1)); pos = Nc(1, 12, 48).lerp(Nc(-10, 88, 146), w); look = Nc(1, 6, 8).lerp(Nc(4, 0, -22), w); fov = 48; focus = Nc(0, 4, 0); aper = 1.5; span = 130; break; }
    case 'plane': S(Nc(4, 11, 50), Nc(-2, 10, 45), Nc(-4, 7, 12), Nc(-6, 7, 14), 50, Nc(-8, 6, 17), 4, 76); break;
    case 'sign': S(Nc(4, 13, 56), Nc(2, 14, 60), Nc(-2, 9.6, 2), Nc(0, 10, 0), 54, Nc(-2, 8, 8), 2.5, 90); break;
    case 'arena': { const w = eio(u); pos = Nc(-54, 40, 96).lerp(Nc(-10, 20, 66), w); look = Nc(0, 10, -12).lerp(Nc(0, 11, -10), w); fov = 56; focus = Nc(0, 6, 4); aper = 2; span = 110; break; }
    case 'champ': S(Nc(-3, 6.4, 37), Nc(2, 6, 33), Nc(0, 7, 10), Nc(0, 7.4, 10), 48, Nc(0, 6, 16), 5, 64); break;
    case 'face': S(Nc(-26, 13, 44), Nc(18, 13, 46), Nc(-14, 7, -6), Nc(8, 7, -6), 56, Nc(0, 6, -4), 3, 96); break;
    case 'versus': { const x = rickVs(t).x; pos = Nc(lerp(x, 0, .3), 12, 47); look = Nc(lerp(x, 0, .25), 7, -4); fov = 54; focus = Nc(x, 6, 0); aper = 3; span = 92; shake = sk(T.c, .12, .4); break; }
    case 'every': S(Nc(0, 15, 60), Nc(0, 17, 66), Nc(0, 9, -8), Nc(0, 9.4, -8), 58, Nc(0, 6, 4), 2.5, 104); break;
    case 'boom': { const w = eo(clamp((t - T.boom) / .8, 0, 1)); pos = Nc(-10, 10, 52).lerp(Nc(-12, 10, 47), w); look = Nc(0, 9, 0).lerp(Nc(5, 13, -2), w); fov = 58; focus = Nc(4, 9, 6); aper = 3; span = 88; shake = sk([T.boom], .9, 2.2); break; }
    case 'name': S(Nc(-6, 14, 34), Nc(0, 16, 27), Nc(14, 15, -4), Nc(15, 16, -4), 54, Nc(14, 15, -2), 4, 74); break;
    case 'nozzle': S(Nc(-20, 10, 36), Nc(-16, 9, 39), Nc(4, 11, 2), Nc(4, 11, 2), 56, Nc(6, 10, 4), 3.5, 80); break;
    case 'who': S(Nc(0, 19, 26), Nc(4, 20.6, 19), Nc(15, 19.6, -5), Nc(16, 20.8, -5), 50, Nc(16, 20, -4), 4, 66); break;
    case 'iron': S(Nc(-12, 13, 44), Nc(-14, 12, 48), Nc(6, 14, -2), Nc(4, 13, -2), 54, Nc(8, 13, 2), 3, 86); break;
    case 'climb': S(Nc(-16, 10, 46), Nc(-6, 11, 44), Nc(-10, 9, 2), Nc(2, 11, 0), 56, Nc(-6, 7, 10), 3, 86); break;
    case 'crack': S(Nc(-6, 16, 36), Nc(-2, 17, 31), Nc(9, 14, 0), Nc(12, 15.6, -2), 52, Nc(11, 14, 3), 4, 74); shake = sk([T.crack], .3, .9); break;
    case 'core': S(Nc(-8, 9, 38), Nc(-10, 9, 34), Nc(-13, 9, 8), Nc(-13.6, 9.4, 9), 50, Nc(-14, 8, 13), 5, 64); break;
    case 'dodge': S(Nc(-4, 17, 60), Nc(4, 17, 62), Nc(3, 13, -2), Nc(10, 14, -2), 58, Nc(4, 13, 2), 2.5, 100); shake = sk([T.dodge + .35], .35, .9); break;
    case 'homing': S(Nc(-4, 22, 66), Nc(-8, 21, 66), Nc(14, 18, 0), Nc(4, 17, 0), 60, Nc(8, 18, 4), 2, 110); break;
    case 'hit': S(Nc(-6, 15, 42), Nc(-3, 16, 36), Nc(9, 14, 0), Nc(11, 15, -2), 54, Nc(11, 14, 3), 4, 78); shake = sk([T.hit], .6, 1.5); break;
    case 'usa': S(Nc(-24, 11, 46), Nc(-6, 12, 52), Nc(-24, 7, 2), Nc(0, 9, 0), 56, Nc(-8, 6, 6), 3, 94); break;
    case 'suck1': S(Nc(-12, 14, 46), Nc(-8, 15, 49), Nc(3, 11, 0), Nc(5, 12, -1), 56, Nc(2, 9, 4), 3, 88); shake = inn(t, T.suck1, T.end1) ? .3 : 0; break;
    case 'ctrl': S(Nc(-16, 13, 46), Nc(-12, 13, 48), Nc(0, 11, 2), Nc(2, 12, 0), 56, Nc(0, 10, 6), 3, 88); break;
    case 'dance': S(Nc(-6, 12, 56), Nc(6, 14, 60), Nc(4, 12, -4), Nc(6, 13, -4), 58, Nc(6, 10, 4), 2.5, 96); break;
    case 'blasting': S(Nc(-12, 16, 48), Nc(-6, 17, 44), Nc(4, 13, 0), Nc(8, 14.6, -1), 56, Nc(4, 12, 4), 3, 86); shake = sk(T.bl, .3, .9); break;
    case 'helm': S(Nc(2, 18, 40), Nc(4, 21, 33), Nc(14, 19, -3), Nc(16, 21, -3), 54, Nc(15, 20, -2), 3.5, 78); shake = sk([T.helm], .5, 1.4); break;
    case 'fr': S(Nc(-24, 11, 46), Nc(-6, 12, 52), Nc(-24, 7, 2), Nc(0, 9, 0), 56, Nc(-8, 6, 6), 3, 94); break;
    case 'suck2': S(Nc(-18, 10, 44), Nc(-14, 10, 41), Nc(3, 11, 0), Nc(5, 12, -1), 58, Nc(2, 9, 4), 3, 88); shake = inn(t, T.suck2, T.end2) ? .3 : 0; break;
    case 'cn': S(Nc(-26, 11, 46), Nc(-10, 11, 48), Nc(-26, 7, 2), Nc(-4, 8.6, 0), 56, Nc(-10, 6, 6), 3, 94); break;
    case 'miss': S(Nc(-12, 14, 52), Nc(-18, 13, 52), Nc(0, 10, 0), Nc(-3, 10, 0), 58, Nc(-4, 8, 6), 3, 92); shake = sk(T.miss, .15, .4); break;
    case 'most': S(Nc(-14, 8.6, 41), Nc(-13, 8, 36), Nc(-13, 7, 8), Nc(-13, 7, 9), 52, Nc(-13, 6, 11), 4, 72); break;
    case 'chest': S(Nc(-10, 14, 44), Nc(-4, 16, 36), Nc(6, 13, 0), Nc(11, 15, -2), 54, Nc(9, 13, 3), 3.5, 78); shake = sk([T.chest], .45, 1.3); break;
    case 'put': S(Nc(-8, 16.6, 34), Nc(-2, 17, 27), Nc(8, 14.6, 0), Nc(12, 16, -2), 54, Nc(12, 15, 1), 3.5, 72); shake = sk(T.put, .14, .4); break;
    case 'wait': S(Nc(0, 17, 25), Nc(2, 17, 21), Nc(14.6, 16, -3), Nc(14.6, 16, -3), 50, Nc(14, 16, -1), 4, 66); break;
    case 'nope': S(Nc(-10, 12, 50), Nc(-13, 11, 54), Nc(5, 13, -2), Nc(4, 13, -2), 56, Nc(6, 12, 2), 3, 90); break;
    case 'think': S(Nc(-9, 8, 35), Nc(-10, 7.6, 31), Nc(-12, 7.4, 9), Nc(-12.6, 7.4, 10), 48, Nc(-13, 6, 14), 5, 60); break;
    case 'sticks': S(Nc(-6, 14, 40), Nc(7, 23, 20), Nc(12, 18, -2), Nc(16.6, 23, -4), 50, Nc(16, 22, -3), 4, 66); break;
    case 'aim': S(Nc(-26, 13, 31), Nc(-24, 13, 30), Nc(4, 14, 0), Nc(6, 15, -1), 54, Nc(-14, 8, 13), 3, 80); break;
    case 'bonk': S(Nc(1, 20, 34), Nc(4, 21, 27), Nc(13, 20, -3), Nc(15, 21.4, -4), 52, Nc(15, 21, -3), 4, 70); shake = sk([T.bonk], .5, 1.6); break;
    case 'flew': S(Nc(-14, 14, 56), Nc(-16, 16, 58), Nc(2, 15, -2), Nc(-4, 15, 0), 58, Nc(0, 14, 4), 2.5, 96); shake = sk([T.flew], .4, .9); break;
    case 'back': S(Nc(-24, 12, 50), Nc(-32, 11, 48), Nc(-24, 9, 6), Nc(-32, 7.6, 6), 56, Nc(-28, 7, 10), 3, 88); break;
    case 'still': S(Nc(-8, 13, 48), Nc(-10, 12, 50), Nc(5, 13, -2), Nc(4, 13, -2), 56, Nc(6, 12, 2), 3, 90); break;
    case 'all': S(Nc(-16, 11, 52), Nc(-12, 13, 58), Nc(-13, 14, 8), Nc(-11, 15, 6), 54, Nc(-14, 12, 12), 3, 86); break;
    case 'hammers': S(Nc(-12, 17, 58), Nc(-6, 18, 54), Nc(1, 16, 0), Nc(3, 17, 0), 58, Nc(4, 15, 4), 2.5, 96); shake = sk(T.h, .3, 1.3); break;
    case 'champh': S(Nc(-10, 20, 70), Nc(-6, 20, 64), Nc(1, 20, 0), Nc(3, 18, 0), 60, Nc(4, 17, 4), 2.5, 110); shake = sk([T.h[3]], .6, 2.4); break;
    case 'core2': S(Nc(-22, 13, 52), Nc(-14, 14, 54), Nc(-8, 13, 4), Nc(0, 13, 2), 58, Nc(-4, 12, 8), 3, 90); shake = inn(t, T.core + .4, T.fall) ? .6 : 0; break;
    case 'fall': S(Nc(-4, 15, 56), Nc(2, 13, 60), Nc(8, 13, -2), Nc(6, 9, 0), 58, Nc(8, 10, 4), 2.5, 96); shake = sk([T.fall], 1, 2.4); break;
    case 'party': { const w = eio(u); pos = Nc(-34, 26, 80).lerp(Nc(4, 16, 60), w); look = Nc(0, 11, -8).lerp(Nc(0, 10, -6), w); fov = 58; focus = Nc(0, 7, 8); aper = 2.5; span = 104; break; }
    case 'cannons': S(Nc(0, 20, 76), Nc(0, 26, 88), Nc(0, 13, -12), Nc(0, 17, -14), 60, Nc(0, 10, -4), 2, 116); shake = sk([T.three], .3, .8) + sk([T.six], .6, 1.8); break;
    case 'spa': { const x = lerp(-50, 50, eio(clamp(u * 1.1 - .05, 0, 1))); cam.x = x; pos = Nc(x * .94, 14, 38); look = Nc(x, 8.4, -8); fov = 58; focus = Nc(x, 6, -4); aper = 2.5; span = 90; break; }
    case 'movie': S(Nc(-4, 13, 50), Nc(0, 13, 45), Nc(0, 14, -14), Nc(0, 15, -16), 56, Nc(0, 14, -16), 2.5, 84); break;
    case 'news': S(Nc(2, 13, 42), Nc(4, 13, 36), Nc(3, 11.6, -6), Nc(4, 12, -6), 56, Nc(0, 8, 6), 3, 76); break;
    case 'bday': S(Nc(0, 13, 54), Nc(0, 13, 51), Nc(0, 9.4, 0), Nc(0, 9.4, 0), 54, Nc(0, 7, 11), 3, 84); break;
    case 'mayor': S(Nc(-12, 9.4, 40), Nc(-13, 9, 36), Nc(-14.6, 7.8, 8), Nc(-14.6, 7.8, 8), 48, Nc(-12, 6, 12), 4, 66); break;
    case 'ceo': S(Nc(12, 9.4, 40), Nc(13, 9, 36), Nc(14.6, 7.8, 8), Nc(14.6, 7.8, 8), 48, Nc(12, 6, 12), 4, 66); break;
    case 'happy': S(Nc(-16, 15, 58), Nc(8, 15, 60), Nc(-4, 9.4, -2), Nc(3, 9.4, -2), 58, Nc(0, 7, 8), 2.5, 96); break;
    case 'see': S(Nc(2, 9, 43), Nc(1, 8.4, 37), Nc(1, 8, 9), Nc(1, 8, 10), 50, Nc(1, 6, 15), 4, 68); break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 30', 0, cy - 118 * sc);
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
function gauge(t, a, b) { if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .25, (b - t) / .25), hit = [T.chest, ...T.put, T.bonk, ...T.h].reduce((s, x) => s + pulse(t, x, .35), 0), v = t < FALLT ? 1 - .06 * Math.min(1, hit) : Math.max(0, 1 - (t - FALLT) / .5), col = v > .5 ? '#2fbf4a' : '#e4231b'; g.save(); g.globalAlpha = al; g.translate(1190 + Math.sin(t * 60) * 6 * hit, 40); g.fillStyle = 'rgba(16,14,34,.8)'; g.beginPath(); g.roundRect(0, 0, 640, 116, 26); g.fill(); g.textBaseline = 'middle'; g.font = '700 42px Fredoka'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText('ARMOR STABLE?', 30, 34, 400); g.textAlign = 'right'; g.fillStyle = v > .5 ? '#8dff9a' : '#ff9a8a'; g.fillText(`${Math.round((t < FALLT ? 1 : v) * 100)}%`, 610, 34); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(30, 66, 580, 30, 15); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(30, 66, Math.max(30, 580 * v), 30, 15); g.fill(); g.restore(); }
// how many countries Ricky has beaten
function countries(t, a, b) { if (!inn(t, a, b)) return; const n = T.c.filter(x => t >= x).length, l = n ? T.c[n - 1] : a, al = Math.min(1, (t - a) / .2, (b - t) / .25), s = 1 + .3 * Math.max(0, 1 - (t - l) / .22); g.save(); g.globalAlpha = al; g.translate(1590, 150); g.fillStyle = 'rgba(16,24,60,.85)'; g.beginPath(); g.roundRect(-230, -92, 460, 184, 34); g.fill(); g.lineWidth = 8; g.strokeStyle = '#ffd23a'; g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#cfe0ff'; g.font = '700 42px Fredoka'; g.fillText('COUNTRIES', 0, -52); g.scale(s, s); g.fillStyle = '#ffd23a'; g.font = '700 104px Fredoka'; g.fillText(`${n} / 9`, 0, 32); g.restore(); }
// a battery that shows how much power a country has left
function battery(t, a, b, y, k, name, v) { if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .25, (b - t) / .25), col = v > .6 ? '#3fdf6a' : v > .25 ? '#ffb02a' : '#ff4a3a'; g.save(); g.globalAlpha = al; g.translate(1240, y); g.fillStyle = 'rgba(16,14,34,.82)'; g.beginPath(); g.roundRect(0, 0, 600, 112, 26); g.fill(); g.save(); g.translate(22, 21); g.beginPath(); g.roundRect(0, 0, 112, 70, 8); g.clip(); drawFlag(g, 112, 70, k); g.restore(); g.fillStyle = '#fff'; g.font = '700 38px Fredoka'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(name, 156, 34); g.textAlign = 'right'; g.fillStyle = col; g.fillText(`${Math.round(v * 100)}%`, 552, 34); g.lineWidth = 5; g.strokeStyle = '#fff'; g.beginPath(); g.roundRect(156, 60, 396, 34, 9); g.stroke(); g.fillStyle = '#fff'; g.fillRect(555, 69, 10, 16); g.fillStyle = col; g.beginPath(); g.roundRect(162, 66, Math.max(8, 384 * v), 22, 5); g.fill(); g.restore(); }
// a row of screens for all the servers
function servers(t, a, b) { if (!inn(t, a, b)) return; ['Mayor Server', 'Workout Server', 'Cool Server', 'Normal Server', 'Country Server', 'Server World'].forEach((s, i) => { const u = eo(clamp(seg(t, a + i * .3, a + i * .3 + .25), 0, 1)); if (u <= 0) return; g.save(); g.globalAlpha = u * (1 - seg(t, b - .3, b)); g.translate(230 + (i % 3) * 330, 110 + Math.floor(i / 3) * 96); g.scale(u, u); g.fillStyle = RBH2[i]; g.beginPath(); g.roundRect(-154, -38, 308, 76, 38); g.fill(); g.lineWidth = 5; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#fff'; g.font = '700 36px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 3, 280); g.restore(); }); }
const RBH2 = ['#c98a10', '#c91a09', '#14709a', '#2f9e44', '#1d4fc8', '#8a2ad0'];
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } }, lf = (...a) => { g.save(); g.translate(-400, 0); stamp(...a); g.restore(); };
  flash(T.idea, .35, '255,245,190', .6); T.c.forEach(x => flash(x, .12, '255,245,200', .22)); flash(T.boom, .5, '255,230,190', .95); flash(T.champ, .4, '235,190,255', .5); flash(T.crack, .25, '255,240,200', .6); flash(T.hit, .4, '240,200,255', .85); T.bl.forEach(x => flash(x + .1, .2, '240,200,255', .4)); flash(T.helm, .35, '255,240,200', .8); flash(T.chest, .3, '255,240,200', .75); T.put.forEach(x => flash(x, .15, '255,255,255', .25)); flash(T.bonk, .35, '255,240,170', .85); flash(T.flew, .3, '200,235,255', .6); T.h.forEach((x, i) => flash(x, .28, '255,245,210', i === 3 ? .72 : .5)); flash(T.core + .4, .4, '250,220,255', .8); flash(FALLT, .6, '255,255,255', 1); flash(T.three, .2, '255,240,220', .4); flash(T.six, .35, '255,240,220', .7); [2, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 29].forEach(i => flash(PP[i], .3, '255,255,255', .55)); flash(T.movie, .3); flash(T.news, .3);
  nameTag(t, T.snaky, T.city - .15, 'Snaky', headOf('snaky', 8.4), '#2f9e44'); nameTag(t, T.iron, PP[10], 'Iron Man', HB(0, 19.4, 0), '#b3121b'); nameTag(t, T.helm + .5, PP[15], 'Iron Man', HB(0, 19.4, 0), '#b3121b'); nameTag(t, T.usa + .5, T.suck1 - .2, 'Team USA', headOf('us0', 9.8), '#2a4ab0'); nameTag(t, T.fr + .5, T.suck2 - .2, 'Team France', headOf('fr0', 9.8), '#1f5ac8'); nameTag(t, T.cn + .5, T.miss[0] - .55, 'Team China', headOf('cn0', 9.8), '#de2910'); nameTag(t, T.mayor + .1, PP[29], 'The first Mayor', headOf('mayor', 11), '#c98a10'); nameTag(t, T.ceo + .1, PP[29], 'The CEO', headOf('ceo', 11.6), '#26407a');
  countries(t, PP[7] + .1, PP[8]); gauge(t, PP[17] + .2, FALLT + 1.7);
  battery(t, T.usa + .2, PP[14], 40, 'us', 'USA POWER', 1 - up(t, T.suck1 + .2, T.end1)); battery(t, T.fr + .2, PP[16], 40, 'fr', 'FRANCE POWER', 1 - up(t, T.suck2 + .2, T.end2)); battery(t, T.usb - .8, PP[22], 176, 'us', 'USA POWER', up(t, T.usb + .1, T.usb + 1)); battery(t, T.usb - .8, PP[22], 306, 'fr', 'FRANCE POWER', up(t, T.frb + .1, T.frb + 1));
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
  burst(t, T.idea, 1340, 300, 'IDEA!', '#ffd23a', 1.3); stamp(t, T.explore, T.fly1 - .1, "LET'S GO!", '#1d6fd6', 780, 165);
  stamp(t, T.fly1 + .25, PP[3] - .05, 'TO CHINA!', '#de2910', 820, 165); stamp(t, T.fly2 + .2, PP[4] - .05, 'TO HAWAII!', '#e4508a', 860, 165); burst(t, T.rice + .3, 420, 330, 'NOM NOM!', '#ffffff', 1.1); burst(t, T.good, 1480, 320, 'YUMMY!', '#ffd23a', 1.1); stamp(t, T.lie, T.fly2 - .1, 'NOT GONNA LIE!', '#2fa84a', 1040, 165);
  burst(t, T.city + .1, 1340, 300, 'A CITY?', '#d8d8e8', 1.1); stamp(t, T.isle + .5, PP[5] - .05, "IT'S AN ISLAND!", '#1f9fb8', 1080, 165); stamp(t, PP[5] + .3, T.wait - .15, 'TO CANADA!', '#d80621', 900, 165); burst(t, T.wait, 1400, 300, 'WAIT...', '#d8d8e8', .9); stamp(t, T.already + .2, PP[6] - .05, "WE'RE ALREADY HERE!", '#d80621', 1300, 165);
  stamp(t, T.champ, T.face - .1, 'UNMATCHED CHAMPION!', '#8a2ad0', 1340, 165); stamp(t, T.strong, PP[7] - .05, 'HOW STRONG ARE THEY?', '#1d6fd6', 1380, 165); T.c.forEach((x, i) => burst(t, x, 760 + (i % 3) * 170, [330, 260, 400][i % 3], ['POW!', 'ZOOM!', 'BOP!', 'ZAP!', 'WHOOSH!', 'BONK!', 'TAG!', 'ZIP!', 'BOOM!'][i], RBH[i % 6], .36)); lf(t, T.every + .1, PP[8] - .05, 'EVERY COUNTRY!', '#d99a10', 1040, 165);
  bigWord(t, T.boom, 1.1, 'BOOM!', '#ffd23a'); stamp(t, T.name, T.sucks - .1, 'THE COUNTRY SUCKER!', '#24449a', 1320, 165); burst(t, T.sucks + .5, 480, 330, 'SLUUURP!', '#7ff0ff', 1.6); stamp(t, T.always, PP[10] - .05, "IT'S ALWAYS HIM!", '#b3121b', 1100, 165);
  burst(t, T.crack, 620, 330, 'CRACK!', '#ffd23a', 1); burst(t, T.just + .3, 1400, 760, 'tiny!', '#d8d8e8', .9); burst(t, T.oh + .1, 1340, 300, 'OH!', '#ff9af0', 1); stamp(t, T.oh + 1, T.blast - .1, 'THE CORE!', '#8a2ad0', 800, 165); burst(t, T.blast + .1, 560, 420, 'BLAST!', '#e8a0ff', .8); burst(t, T.dodge, 1440, 300, 'DODGE!', '#d8d8e8', 1); stamp(t, T.homing, T.hit - .7, 'HOMING BLAST!', '#8a2ad0', 1020, 165); if (inn(t, T.know - .6, T.hit - .05)) reticle(HB(0, 10.6, 2.8), up(t, T.know - .6, T.know), '#ff3a2a', 120, 'LOCKED ON'); bigWord(t, T.hit, .8, 'CRACK!', '#ffd23a'); stamp(t, T.hit + .85, PP[13] - .05, 'EVEN MORE CRACKS!', '#e4231b', 1240, 165);
  burst(t, T.usa + .5, 430, 330, 'GO USA!', '#ffffff', 1); burst(t, T.suck1 + .3, 560, 330, 'SLUUURP!', '#7ff0ff', 1.6); burst(t, PP[14] + .4, 560, 330, 'BZZZT!', '#e8a0ff', .9); stamp(t, T.dance, T.stop - .05, 'DANCE, IRON MAN!', '#e0308a', 1180, 165); T.bl.forEach((x, i) => burst(t, x + .1, [1340, 640, 1280][i], [330, 280, 430][i], ['ZAP!', 'BLAST!', 'POW!'][i], ['#e8a0ff', '#ffd23a', '#ff9a6a'][i], .55)); bigWord(t, T.helm, .8, 'POP!', '#ffd23a'); stamp(t, T.helm + .85, PP[15] - .05, 'HELMET OFF!', '#1d6fd6', 920, 165);
  burst(t, T.fr + .5, 430, 330, 'ALLEZ!', '#ffffff', 1); burst(t, T.suck2 + .3, 560, 330, 'SLUUURP!', '#7ff0ff', 1.5); T.miss.forEach((x, i) => burst(t, x, [760, 1240, 700][i], [330, 280, 420][i], 'MISS!', ['#7dff7a', '#ffd23a', '#ff9af0'][i], .8)); stamp(t, T.dodged, T.most - .1, 'DODGED IT ALL!', '#2fa84a', 1040, 165); stamp(t, T.most, PP[17] - .05, 'MOST POWERFUL!', '#de2910', 1100, 165);
  burst(t, T.chest, 640, 330, 'CRACK!', '#ffd23a', 1); T.put.forEach((x, i) => { const e = i < 3 ? T.put[i + 1] : PP[18] - .2, u = seg(t, x, e); if (u > 0 && u < 1) { const s = 1.6 - .6 * eo(clamp((t - x) / .15, 0, 1)); g.save(); g.translate(420, 420); g.scale(s, s); g.font = '700 320px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 28; g.lineJoin = 'round'; g.strokeStyle = '#1b1b22'; g.strokeText(String(i + 1), 0, 0); g.fillStyle = ['#ff6a5a', '#ffb02a', '#5ab8ff', '#7dff5a'][i]; g.fillText(String(i + 1), 0, 0); g.restore(); } });
  bigWord(t, T.nope, .75, 'NOPE!', '#ff6a5a'); lf(t, T.stable + .1, PP[19] - .05, 'STILL 100% STABLE!', '#2fbf4a', 1080, 260); burst(t, PP[19] + .6, 1340, 330, 'HMMM...', '#d8d8e8', 1.4); if (inn(t, T.sticks, PP[21] - .1) && t < T.bonk) reticle(HB(0, 14.6, .6), up(t, T.sticks, T.sticks + .3), '#ff3a2a', 120, 'THE HEAD!');
  bigWord(t, T.bonk, .8, 'BONK!', '#ffd23a'); lf(t, T.serious, PP[21] - .05, 'SERIOUS DAMAGE!', '#e4231b', 1060, 260); burst(t, T.flew, 1140, 330, 'WHOOSH!', '#7ff0ff', 1); lf(t, T.usb - .5, T.kind - .05, 'POWER BACK!', '#2fa84a', 860, 260); lf(t, T.kind, PP[22] - .05, 'SO KIND!', '#e0308a', 760, 260);
  lf(t, T.still + .5, T.all - .1, 'STILL STANDING?!', '#e4231b', 1060, 260); lf(t, T.all, PP[23] - .05, 'USE EVERYTHING!', '#8a2ad0', 1060, 260); T.h.forEach((x, i) => i < 3 && burst(t, x, [760, 560, 760][i], [330, 420, 300][i], ['MAYOR!', 'CDO!', 'BANNED!'][i], ['#9ac8ff', '#e8a0ff', '#ff9a8a'][i], .75)); bigWord(t, T.h[3], .8, 'CHAMPION!', '#ffd23a');
  lf(t, T.core, T.fall - .15, 'AND THE CORE!', '#8a2ad0', 960, 260); burst(t, FALLT + .1, 800, 330, 'KA-BOOOM!', '#ffd23a', 1.2); stamp(t, FALLT + 1.7, PP[25] - .05, 'DEFEATED!', '#2fa84a', 840, 165); stamp(t, T.party, PP[26] - .05, 'THE BIGGEST PARTY!', '#e0308a', 1260, 165);
  if (inn(t, T.three - .2, PP[27])) { const six = t > T.six, n = six ? '6' : '3', u = clamp((t - (six ? T.six : T.three - .2)) / .2, 0, 1), s = 1.8 - .8 * eo(u); g.save(); g.globalAlpha = 1 - seg(t, PP[27] - .3, PP[27]); g.translate(W / 2, 200); g.scale(s, s); g.font = '700 260px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 26; g.lineJoin = 'round'; g.strokeStyle = '#1b1b22'; g.strokeText(n, 0, 0); g.fillStyle = six ? '#ffd23a' : '#d8d8e8'; g.fillText(n, 0, 0); if (!six && t > T.six - .7) { g.strokeStyle = '#e4231b'; g.lineWidth = 24; g.beginPath(); g.moveTo(-110, 90); g.lineTo(110, -90); g.stroke(); } g.restore(); } burst(t, T.six + .1, 460, 330, 'BOOM!', '#ff9af0', .9); burst(t, T.six + .3, 1460, 330, 'BOOM!', '#7ff0ff', .9);
  stamp(t, PP[27] + .25, T.movie - .1, 'ALL THE TUBS!', '#1f9fb8', 940, 165); servers(t, T.news + .5, PP[28]); burst(t, PP[28] + .5, 330, 260, 'HOORAY!', '#ff9ad0', 1.2); stamp(t, T.happy, T.see - .1, 'EVERYBODY IS HAPPY!', '#2fa84a', 1280, 165);
  [T.fly1, PP[3], T.fly2, PP[4], PP[5], PP[6], PP[27], PP[28]].forEach(x => wipe(t, x));
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 31!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6, d = .26) => { for (let x = a; x < b; x += d) A('step', x, { v }); }, DISCO = (a, b, v = .7) => { for (let x = a, i = 0; x < b; x += .419, i++) { A('thump', x, { v }); if (i % 2) A('clack', x, { v: v * .7 }); } };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('cheer', 1, { d: 4, v: .5 }); A('horn', T.title[0], { v: .6 }); A('ding', T.idea); A('shimmer', T.idea); A('pop', T.idea, { v: .7 }); A('stamp', T.explore); A('cheer', T.explore, { d: 2.2, v: .7 }); A('propeller', T.explore + .3, { d: 1.6, v: .4 });
  [[T.fly1, PP[3]], [T.fly2, PP[4]]].forEach(([a, b]) => { A('whoosh', a); A('propeller', a, { d: b - a, v: .5 }); A('wind', a, { d: b - a, v: .5 }); A('stamp', a + .25); }); A('sting', PP[3] + .1, { v: .35 }); A('ding', PP[3] + .3, { v: .6 }); A('ding', PP[3] + .8, { v: .5 }); for (let i = 0; i < 7; i++) A('tick', T.rice + i * .18, { v: .8 }); A('shimmer', T.good, { v: .6 }); A('stamp', T.lie); A('cheer', T.lie + .2, { d: 1.4, v: .7 });
  A('wave', PP[4], { v: .8 }); A('splash', PP[4] + .2, { v: .5 }); A('boing', T.snaky); A('wave', T.city, { v: .5 }); A('groan', T.city + .3, { v: .4 }); A('whoosh', T.isle + .1); A('wave', T.isle + .8, { v: .9 }); A('stamp', T.isle + .5); A('horn', T.isle + .5, { v: .5 }); A('propeller', PP[5], { d: T.wait - PP[5], v: .5 }); A('stamp', PP[5] + .3); A('groan', T.wait, { v: .5 }); A('sad', T.wait + .1, { v: .3 }); A('rumble', T.already - .1, { d: .6 }); A('thud', T.already + .3); A('stamp', T.already + .2); A('cheer', T.already + .7, { d: 2, v: .7 }); A('boing', T.already + .4);
  A('horn', PP[6] + .3, { v: .7 }); A('cheer', PP[6] + .2, { d: 3, v: .6 }); A('power', T.champ, { d: 1.2, v: .6 }); A('stamp', T.champ); A('magic', T.champ, { v: .6 }); A('stamp', T.strong); W0(PP[7], T.c[8], .6, .09); T.c.forEach((x, i) => { A('whoosh', x - .15, { v: .7 }); A(i % 2 ? 'bonk' : 'thwack', x); A('pop', x, { v: .7 }); A('ding', x + .05, { v: .4 }); }); A('horn', T.every); A('stamp', T.every + .1); A('cheer', T.every, { d: 2, v: .9 });
  A('fall', T.boom - .8, { v: .8 }); A('boom', T.boom); A('crash', T.boom); A('rumble', T.boom, { d: 1.6 }); A('stamp', T.name); A('sting', T.name, { v: .5 }); A('jet', T.sucks, { d: 2.6, v: .7 }); A('wind', T.sucks, { d: 2.6, v: .9 }); A('buzz', T.sucks, { v: .5 }); A('sting', T.iron, { v: .5 }); A('stamp', T.always); A('groan', T.always + .4, { v: .7 });
  W0(PP[10] + .2, T.crack - .7, .8, .1); A('whoosh', T.crack - .4); A('thwack', T.crack); A('crack', T.crack, { d: .5 }); A('tick', T.just); A('tick', T.just + .2); A('pop', T.just + .3, { v: .5 }); A('ding', T.oh + .1); A('power', T.oh + .1, { d: T.blast - T.oh, v: .7 }); A('stamp', T.oh + 1); A('beam', T.blast, { d: .6 }); A('whoosh', T.blast + .4); A('jet', T.dodge - .1, { d: .5 }); A('whoosh', T.dodge); A('thud', T.dodge + .35);
  A('zip', T.homing - .5, { d: 1.2 }); A('stamp', T.homing); [0, .5, 1, 1.4, 1.7, 1.95, 2.15, 2.3].forEach(x => A('ding', T.homing + .5 + x, { v: .5 })); A('whoosh', T.hit - .5); A('boom', T.hit); A('crack', T.hit, { d: .8 }); A('crash', T.hit + .04, { v: .7 }); A('stamp', T.hit + .85); A('cheer', T.hit + .5, { d: 2, v: .8 });
  [[PP[13], T.usa, T.suck1, T.end1], [PP[15], T.fr, T.suck2, T.end2]].forEach(([p, a, s, e]) => { W0(p + .1, p + 1.6, .7, .1); A('horn', a + .3, { v: .6 }); A('cheer', a + .3, { d: 1.8, v: .7 }); A('jet', s, { d: e - s, v: .9 }); A('wind', s, { d: e - s }); A('alarm', s + .2, { d: 1, v: .4 }); for (let i = 0; i < 12; i++) A('pop', s + .3 + i * (e - s - .3) / 12, { v: .45 }); A('sad', e, { v: .8 }); A('thud', e + .3); A('thud', e + .4, { v: .7 }); });
  A('zap', PP[14] + .4, { d: 1.2, v: .8 }); A('power', PP[14] + .2, { d: T.dance - PP[14], v: .7 }); A('stamp', T.dance); DISCO(T.dance, T.stop, .9); for (let x = T.dance; x < T.stop; x += .419) A('thud', x + .2, { v: .7 }); A('cheer', T.dance, { d: 2.2, v: .7 }); T.bl.forEach(x => { A('beam', x, { d: .4 }); A('boom', x + .1, { v: .6 }); A('crack', x + .1, { d: .3 }); }); A('whoosh', T.helm - .4); A('boom', T.helm); A('pop', T.helm); A('clang', T.helm); A('clang', T.helm + 1.15); A('wobble', T.helm + 1.3, { d: .7 }); A('stamp', T.helm + .85); A('cheer', T.helm + .4, { d: 2.4, v: .8 });
  W0(PP[16] + .1, PP[16] + 1.6, .7, .1); A('horn', T.cn + .3, { v: .6 }); T.miss.forEach(x => { A('jet', x - .5, { d: .8, v: .8 }); A('whoosh', x); A('boing', x + .1); A('thud', x + .55, { v: .5 }); }); A('stamp', T.dodged); A('cheer', T.dodged + .2, { d: 1.6, v: .7 }); A('stamp', T.most); A('horn', T.most); A('cheer', T.most + .2, { d: 2, v: 1 });
  A('whoosh', T.chest - .4); A('thwack', T.chest); A('crack', T.chest, { d: .7 }); A('crash', T.chest); A('clang', T.chest + 1.15, { v: .7 }); T.put.forEach((x, i) => { A('whoosh', x - .4, { v: .6 }); A('clunk', x); A('ding', x); A('zap', x, { d: .2, v: .4 }); }); A('power', PP[18] - .4, { d: 1.8 }); A('rumble', PP[18], { d: T.nope - PP[18] }); A('buzz', T.nope); A('groan', T.nope + .1, { v: .8 }); A('stamp', T.stable + .1); A('ding', T.stable + .2, { v: .6 }); A('shimmer', T.tech, { v: .4 });
  [0, .4, .8].forEach(x => A('tick', PP[19] + .5 + x, { v: .8 })); A('ding', T.gone); A('shimmer', T.gone, { v: .6 }); A('sting', T.sticks, { v: .5 }); [.2, .6, 1].forEach(x => A('ding', T.sticks + x, { v: .45 })); A('power', PP[20] + .2, { d: T.bonk - PP[20] - .4, v: .8 }); A('beam', T.bonk - .22, { d: .7 }); A('bonk', T.bonk); A('boom', T.bonk); A('wobble', T.bonk + .3, { d: 1 }); A('stamp', T.serious); [.5, .8, 1.1].forEach(x => A('ding', T.bonk + x, { v: .5 })); A('groan', T.serious + .8);
  A('glass', T.flew); A('glass', T.flew + .1, { v: .7 }); A('jet', T.flew, { d: 1.2, v: .6 }); A('magic', T.flew + .5); A('shimmer', T.usb - .4); A('magic', T.usb); A('ding', T.usb + .5); A('cheer', T.usb + .6, { d: 1.4, v: .7 }); A('magic', T.frb); A('ding', T.frb + .5); A('stamp', T.usb - .5); A('stamp', T.kind); A('cheer', T.kind, { d: 2, v: .8 });
  A('rumble', T.still, { d: 1, v: .8 }); A('stamp', T.still + .5); A('beast', T.still + .7, { v: .5 }); [0, 1, 2, 3].forEach(i => A('shing', T.all + i * .13)); A('power', T.all, { d: 1.8, v: .8 }); A('stamp', T.all); T.h.forEach((x, i) => { A('whoosh', x - .25); A('boom', x, { v: i === 3 ? 1 : .8 }); A('bonk', x); A('clang', x); A('crack', x, { d: .5 }); A('clang', x + 1.15, { v: .5 }); if (i === 3) { A('crash', x); A('rumble', x, { d: 1.2 }); } });
  A('power', PP[24], { d: T.core + .4 - PP[24] }); A('stamp', T.core); A('beam', T.core + .4, { d: T.fall - T.core }); A('rumble', T.core + .4, { d: 2.4 }); A('strain', T.core + 1, { d: 1.2 }); A('boom', T.fall); A('crash', T.fall); A('boom', T.fall + .25); for (let i = 0; i < 9; i++) A('clang', T.fall + .6 + i * .12, { v: .5 }); A('crash', T.fall + 1.1, { v: .7 }); A('boing', T.fall + .8); A('stamp', T.fall + 1.7); A('horn', T.fall + 1.7); A('cheer', T.fall + 1.2, { d: 3, v: 1 }); A('firework', T.fall + 1.8);
  DISCO(PP[25] + .1, PP[26], .6); A('cheer', PP[25] + .2, { d: 4, v: .6 }); [.6, 2.4, 4.6].forEach(x => A('firework', PP[25] + x, { v: .5 })); A('stamp', T.party); A('horn', T.party, { v: .7 }); [0, .08, .16].forEach(x => { A('boom', T.three + x, { v: .5 }); A('pop', T.three + x); }); A('buzz', T.six - .7, { v: .5 }); [0, .12, .24].forEach(x => A('thud', T.six - .6 + x)); [0, .06, .12, .18].forEach(x => { A('boom', T.six + x, { v: .7 }); A('pop', T.six + x); }); A('firework', T.six + .2); A('firework', T.six + .8); A('horn', T.six + .1); A('cheer', T.six + .2, { d: 2.8, v: 1 });
  A('bubble', PP[27], { d: 2.1 }); A('splash', PP[27] + .2); A('stamp', PP[27] + .25); A('cheer', PP[27] + .3, { d: 1.6, v: .5 }); A('motor', T.movie, { d: 1.1, v: .7 }); A('ding', T.news); for (let i = 0; i < 6; i++) A('pop', T.news + .5 + i * .3, { v: .7 }); A('moo', T.news + 3.4, { v: .7 });
  A('horn', PP[28] + .3, { v: .7 }); A('cheer', PP[28] + .2, { d: 1.8, v: .7 }); [T.mayor, T.ceo].forEach(x => { A('horn', x, { v: .7 }); A('firework', x + .1, { v: .7 }); A('cheer', x + .3, { d: 1.6, v: .7 }); }); DISCO(PP[29], T.end, .5); A('cheer', PP[29] + .1, { d: 4, v: .7 }); A('stamp', T.happy); A('firework', T.happy, { v: .6 }); [.2, 1.6, 3.2, 5].forEach(x => A('firework', T.see + x, { v: .5 })); A('moo', T.see + 1.9); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
